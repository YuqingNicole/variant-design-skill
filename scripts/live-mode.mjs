#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createHash, randomUUID, randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readContext, localFile, prepareVariant, validateCandidate, applyVariant, undoVariant } from './variant-history.mjs';
import { fingerprintArtifact } from './artifact-verification.mjs';
import { buildPreview } from './build-preview.mjs';

const ids = ['A', 'B', 'C'];
export const liveActions = ['vary subtle', 'vary strong', 'shuffle layout', 'remix colors', 'polish'];
const hash = value => createHash('sha256').update(value).digest('hex');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const apiPrefix = '/__variant_live__';
const virtualPrefix = '\0variant-live/';
const terminal = request => ['accepted', 'discarded'].includes(request.status);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function jsonWrite(file, data) {
  const text = JSON.stringify(data, null, 2) + '\n', temporary = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temporary, text, { flag:'wx', flush:true });
    if (fs.readFileSync(temporary, 'utf8') !== text) throw new Error('Live state verification failed.');
    fs.renameSync(temporary, file);
  } finally { if (fs.existsSync(temporary)) fs.unlinkSync(temporary); }
}
function bounded(value, name, max = 2000) {
  if (typeof value !== 'string' || value.length > max || value.includes('\0')) throw new Error('Invalid ' + name + '.');
  return value.trim();
}
export function createLiveWorkspace(output, project = path.dirname(path.resolve(output))) {
  const root = fs.realpathSync(output), base = fs.realpathSync(project);
  if (!root.startsWith(base + path.sep)) throw new Error('Project root must contain variant output.');
  const prefix = '.variant-work/live-mode/' + hash(root).slice(0, 24);
  const directory = localFile(base, prefix);
  fs.mkdirSync(directory, {recursive:true});
  const file = name => localFile(base, prefix + '/' + name);
  const requestFile = id => {
    if (!/^live-[a-f0-9-]{36}$/.test(id)) throw new Error('Invalid live request id.');
    return file(id + '/request.json');
  };
  const read = id => {
    const request = JSON.parse(fs.readFileSync(requestFile(id), 'utf8'));
    if (request.id !== id || request.output !== root || request.project !== base) throw new Error('Live request identity mismatch.');
    return request;
  };
  const save = request => { jsonWrite(requestFile(request.id), request); return request; };
  function locked(action) {
    const lock = file('operation.lock');
    try { fs.mkdirSync(lock); }
    catch (error) { if (error.code === 'EEXIST') throw new Error('Another live operation is running; retain the request and try again.'); throw error; }
    try { return action(); } finally { fs.rmdirSync(lock); }
  }
  function variants() {
    const state = readContext(root);
    return Object.fromEntries(ids.map(id => {
      const variant = state.variants?.[id];
      if (!variant?.entry || !variant.files?.includes(variant.entry)) throw new Error('Register all three variants first.');
      if (!/\.(html|[jt]sx)$/.test(variant.entry)) throw new Error('Live Mode supports HTML and portable React previews. Use a native adapter for other frameworks.');
      const zones = new Set();
      for (const name of variant.files) {
        if (!/\.(html|[jt]sx|css)$/.test(name)) continue;
        const source = fs.readFileSync(localFile(root, name), 'utf8');
        for (const match of source.matchAll(/data-zone=["']([\w-]+)["']|zone:([\w-]+):start/g)) zones.add(match[1] ?? match[2]);
      }
      return [id, {entry:variant.entry, version:variant.version, zones:[...zones]}];
    }));
  }
  const all = () => fs.readdirSync(directory).filter(name => /^live-[a-f0-9-]{36}$/.test(name))
    .map(read).sort((a,b) => a.createdAt.localeCompare(b.createdAt));
  const change = request => ({summary:'Live: ' + request.action + (request.zone ? ' — ' + request.zone : ''), ...(request.zone ? {zone:request.zone} : {}), request:request.id});
  function current(request) {
    if (!same(request.fingerprint, fingerprintArtifact(root, request.variant, {projectRoot:base}))) throw new Error('Live candidate conflict: source, tracked dependencies or design context changed. Keep this request and prepare a new one.');
  }
  function publicRequest(request) {
    return {id:request.id, variant:request.variant, zone:request.zone, action:request.action, instruction:request.instruction,
      status:request.status, createdAt:request.createdAt, readyAt:request.readyAt ?? null, error:request.error ?? null, acceptedChoice:request.acceptedChoice ?? null,
      choices:request.choices.map(choice => ({id:choice.id,label:choice.label,url:apiPrefix+'/preview/'+request.id+'/'+choice.id+'/'}))};
  }
  function state() {
    let lastPoll = 0;
    try { lastPoll = JSON.parse(fs.readFileSync(file('worker.json'),'utf8')).at; } catch {}
    const context = readContext(root);
    return {variants:variants(), selectedVariant:context.selectedVariant ?? null, activeVariant:context.activeVariant ?? null,
      requests:all().slice(-30).map(publicRequest), agentConnected:Date.now()-lastPoll < 65000};
  }
  function request(input) {
    return locked(() => {
      const info = variants(), variant = input?.variant, zone = input?.zone === null ? null : bounded(input?.zone, 'zone', 80);
      if (!ids.includes(variant) || (zone !== null && !info[variant].zones.includes(zone))) throw new Error('Select an existing variant zone or explicitly request the whole direction.');
      if (!liveActions.includes(input.action)) throw new Error('Unknown live action.');
      if (all().some(item => item.variant === variant && !terminal(item))) throw new Error('Resolve or discard the current request for this direction first.');
      const instruction = bounded(input.instruction ?? '', 'instruction');
      const fingerprint = fingerprintArtifact(root,variant,{projectRoot:base});
      const id = 'live-' + randomUUID();
      fs.mkdirSync(file(id));
      const draft = {id,output:root,project:base,variant,zone,action:input.action,instruction,status:'error',
        error:'Candidate preparation did not complete. Retain this request and discard it before trying again.',
        createdAt:new Date().toISOString(),fingerprint,choices:[]};
      save(draft);
      for (const choice of [1,2,3]) {
        const candidate = file(id+'/candidate-'+choice);
        prepareVariant(root,variant,candidate,base);
        draft.choices.push({id:choice,label:(readContext(root).language==='zh'?'版本 ':'Option ')+choice,candidate});
        save(draft);
      }
      draft.status='queued'; delete draft.error;
      return publicRequest(save(draft));
    });
  }
  function claim() {
    return locked(() => {
      let previous = 0;
      try { previous = JSON.parse(fs.readFileSync(file('worker.json'),'utf8')).at; } catch {}
      if (Date.now()-previous > 5000) jsonWrite(file('worker.json'), {at:Date.now()});
      const queued = all().find(item => item.status === 'queued');
      if (!queued) return null;
      current(queued);
      queued.status = 'generating'; save(queued);
      return {...queued, context:readContext(root), next:{
        instruction:'Edit all three prepared candidates only, keeping the zone boundaries, shared data, brand tokens and every other zone unchanged. Preserve candidate baselines. Publish when all three real alternatives are ready. Never apply, select or integrate for the browser user.',
        publish:[process.execPath,fileURLToPath(import.meta.url),'publish',root,queued.id,base],
        fail:[process.execPath,fileURLToPath(import.meta.url),'error',root,queued.id,'Reason',base]}};
    });
  }
  function publish(id) {
    return locked(() => {
      const request = read(id);
      if (terminal(request)) throw new Error('Live request already resolved.');
      if (request.choices.length !== 3) throw new Error('Candidate preparation is incomplete. Retain and discard this request.');
      current(request);
      const original = readContext(root).variants[request.variant];
      const seen = new Set();
      for (const choice of request.choices) {
        choice.digests = validateCandidate(root,request.variant,choice.candidate,change(request));
        const signature = hash(JSON.stringify(choice.digests));
        if (seen.has(signature)) throw new Error('Publish three distinct alternatives; identical candidate files were found.');
        seen.add(signature);
        if (original.files.every(name => hash(fs.readFileSync(localFile(root,name))) === choice.digests[name])) throw new Error('A candidate is unchanged. Generate a real alternative before publishing.');
      }
      request.status='ready'; request.readyAt=new Date().toISOString(); delete request.error;
      return publicRequest(save(request));
    });
  }
  function accept(id, choiceId) {
    return locked(() => {
      const request = read(id);
      const recorded = readContext(root).variants[request.variant].history?.find(item => item.request === id && item.action === 'apply');
      if (request.status === 'accepted') {
        if (request.acceptedChoice !== choiceId) throw new Error('This request was accepted with a different choice.');
        return publicRequest(request);
      }
      // If the process stopped after the history commit, reconcile its durable intent without applying twice.
      if (recorded) {
        if (request.acceptingChoice !== choiceId) throw new Error('Accepted history exists for a different or unknown choice. Preserve the request for reconciliation.');
        request.status='accepted'; request.acceptedChoice=choiceId; return publicRequest(save(request));
      }
      if (request.status !== 'ready') throw new Error('Generate and publish candidates before accepting.');
      const choice = request.choices.find(item => item.id === choiceId);
      if (!choice) throw new Error('Invalid candidate choice.');
      current(request);
      if (!same(choice.digests, validateCandidate(root,request.variant,choice.candidate,change(request)))) throw new Error('Candidate changed after publication. Publish it again before accepting.');
      request.acceptingChoice=choiceId; save(request);
      applyVariant(root,request.variant,choice.candidate,change(request));
      request.status='accepted'; request.acceptedChoice=choiceId; delete request.error; save(request);
      return publicRequest(request);
    });
  }
  function discard(id) {
    return locked(() => {
      const request=read(id);
      if (request.status==='accepted' || readContext(root).variants[request.variant].history?.some(item=>item.request===id)) throw new Error('The request is already applied. Use undo instead.');
      request.status='discarded'; return publicRequest(save(request));
    });
  }
  function fail(id, reason) {
    return locked(() => {
      const request=read(id);
      if (terminal(request)) throw new Error('Live request already resolved.');
      request.status='error';request.error=bounded(reason,'error',2000);
      return publicRequest(save(request));
    });
  }
  function undo(variant) {
    if (!ids.includes(variant)) throw new Error('Invalid variant.');
    return locked(() => {
      undoVariant(root,variant);
      return state();
    });
  }
  function previewFile(id, choiceId, relative) {
    const request=read(id), choice=request.choices.find(item=>item.id===Number(choiceId));
    if (!choice || !['ready','accepted'].includes(request.status)) throw new Error('Candidate preview is not ready.');
    const owned=readContext(root).variants[request.variant].files;
    return {request, choice, file:localFile(owned.includes(relative)?choice.candidate:root,relative),relative};
  }
  return {root,project:base,directory,state,request,claim,publish,accept,discard,fail,undo,read,previewFile};
}
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
export async function startLiveMode(output, project, options={}) {
  const live=createLiveWorkspace(output,project);
  const comparison=buildPreview(live.root,live.project);
  const { liveBrowser }=await import('./live-browser.mjs');
  const token=randomBytes(24).toString('hex');
  let vite=null, origin=null;
  function inject(html,variant=null) {
    const script='<script src="'+apiPrefix+'/client.js'+(variant?'?variant='+variant:'')+'"></script>';
    return /<\/body>/i.test(html)?html.replace(/<\/body>/i,()=>script+'</body>'):html+script;
  }
  function virtual(id,choice,relative) {
    const sealed=live.read(id).choices.find(item=>item.id===Number(choice))?.digests??{};
    return virtualPrefix+id+'/'+choice+'/'+relative+'?live-version='+hash(JSON.stringify(sealed)).slice(0,16);
  }
  function parseVirtual(id) {
    const match=id.split('?')[0].slice(virtualPrefix.length).match(/^(live-[a-f0-9-]{36})\/([123])\/(.+)$/);
    if (!match) throw new Error('Invalid preview module.');
    return {id:match[1],choice:Number(match[2]),relative:match[3]};
  }
  if (comparison.react) {
    const require=createRequire(path.join(live.project,'package.json'));
    for(const name of ['react','react-dom/client']) require.resolve(name);
    const bundler=options.viteRoot?createRequire(path.join(path.resolve(options.viteRoot),'package.json')):require;
    let module;
    try {module=await import(pathToFileURL(bundler.resolve('vite')).href);}
    catch {throw new Error('Live React preview needs the project Vite, or --vite-root pointing to the existing isolated preview harness.');}
    vite=await module.createServer({configFile:false,root:live.root,publicDir:path.join(live.project,'public'),appType:'mpa',
      esbuild:{jsx:'automatic'},resolve:{dedupe:['react','react-dom'],alias:[
        {find:/^react-dom(?=\/|$)/,replacement:path.dirname(require.resolve('react-dom/package.json'))},
        {find:/^react(?=\/|$)/,replacement:path.dirname(require.resolve('react/package.json'))}]},
      server:{middlewareMode:true,host:'127.0.0.1',fs:{allow:[live.project],deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.variant-work/**','**/.history/**','**/.variant-context.json']},watch:{awaitWriteFinish:{stabilityThreshold:50,pollInterval:10}}},
      plugins:[{name:'variant-live-candidates',enforce:'pre',
        async resolveId(id,importer) {
          if(id.startsWith(virtualPrefix))return id;
          if(!importer?.startsWith(virtualPrefix))return null;
          const parent=parseVirtual(importer);
          if(id.startsWith('.')) {
            const relative=path.posix.normalize(path.posix.join(path.posix.dirname(parent.relative),id));
            if(!relative.startsWith('../') && !path.posix.isAbsolute(relative)) {
              const candidates=[relative,relative+'.tsx',relative+'.ts',relative+'.jsx',relative+'.js',relative+'/index.tsx',relative+'/index.js'];
              for(const name of candidates) {
                const resolved=live.previewFile(parent.id,parent.choice,name);
                if(fs.existsSync(resolved.file) && fs.statSync(resolved.file).isFile())
                  return /\.(?:[jt]sx?|css)$/.test(name)?virtual(parent.id,parent.choice,name):resolved.file;
              }
            }
            const original=path.resolve(live.root,relative);
            const file=localFile(live.project,path.relative(live.project,original).split(path.sep).join('/'));
            return this.resolve(file,undefined,{skipSelf:true});
          }
          return this.resolve(id,path.join(live.root,parent.relative),{skipSelf:true});
        },
        async load(id) {
          if(!id.startsWith(virtualPrefix))return null;
          const data=parseVirtual(id),request=live.read(data.id);
          const sourceFile=data.relative==='__mount.tsx'?null:live.previewFile(data.id,data.choice,data.relative).file;
          if(sourceFile)this.addWatchFile(sourceFile);
          const source=data.relative==='__mount.tsx'
            ? "import React from 'react';import{createRoot}from'react-dom/client';import Variant from "+JSON.stringify(virtual(data.id,data.choice,readContext(live.root).variants[request.variant].entry))+";createRoot(document.getElementById('root')).render(<Variant/>);"
            : fs.readFileSync(sourceFile,'utf8');
          if(/\.[jt]sx?$/.test(data.relative)) {
            const loader=path.extname(data.relative).slice(1);
            return module.transformWithEsbuild(source,id.slice(1),{loader,jsx:'automatic',sourcemap:true});
          }
          return source;
        }}]});
  }
  function respond(response,status,data) {
    response.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}).end(JSON.stringify(data));
  }
  async function body(request) {
    let text='';
    for await(const chunk of request){text+=chunk;if(Buffer.byteLength(text)>12000)throw new Error('Live request is too large.');}
    return JSON.parse(text||'{}');
  }
  async function handler(request,response) {
    try {
      if(!origin || request.headers.host!==new URL(origin).host) return respond(response,403,{error:'Use the printed loopback URL.'});
      const url=new URL(request.url,origin),pathname=decodeURIComponent(url.pathname);
      if(pathname===apiPrefix+'/client.js') {
        const requested=url.searchParams.get('variant'),variant=ids.includes(requested)?requested:null;
        const code='('+liveBrowser.toString()+')('+JSON.stringify({token,variant,language:readContext(live.root).language==='zh'?'zh':'en',apiPrefix,comparisonPath:'/_compare.html'})+');';
        response.writeHead(200,{'Content-Type':types['.js'],'Cache-Control':'no-store'}).end(code);return;
      }
      if(pathname===apiPrefix+'/state' && request.method==='GET') return respond(response,200,live.state());
      if(pathname.startsWith(apiPrefix+'/') && request.method==='POST') {
        if(request.headers['x-variant-live-token']!==token || (request.headers.origin && request.headers.origin!==origin)) return respond(response,403,{error:'Live request token or origin rejected.'});
        const data=await body(request);
        let result;
        const match=pathname.match(/^\/__variant_live__\/requests\/(live-[a-f0-9-]{36})\/(accept|discard)$/);
        if(pathname===apiPrefix+'/request')result=live.request(data);
        else if(pathname===apiPrefix+'/undo')result=live.undo(data.variant);
        else if(match)result=match[2]==='accept'?live.accept(match[1],data.choice):live.discard(match[1]);
        else return respond(response,404,{error:'Unknown live operation.'});
        return respond(response,200,result);
      }
      if(!['GET','HEAD'].includes(request.method))return respond(response,405,{error:'Method not allowed.'});
      const preview=pathname.match(/^\/__variant_live__\/preview\/(live-[a-f0-9-]{36})\/([123])\/(.*)$/);
      if(preview) {
        const session=live.read(preview[1]),entry=readContext(live.root).variants[session.variant].entry,relative=preview[3]||entry;
        if(relative.split('/').some(part=>part.startsWith('.')))return respond(response,403,{error:'Private preview paths are not served.'});
        if(!preview[3] && /\.[jt]sx$/.test(entry)) {
          let html='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Live candidate</title></head><body><div id="root"></div><script type="module" src="/@id/__x00__'+virtual(preview[1],Number(preview[2]),'__mount.tsx').slice(1)+'"></script></body></html>';
          html=await vite.transformIndexHtml(url.pathname,html);
          response.writeHead(200,{'Content-Type':types['.html'],'Cache-Control':'no-store'}).end(html);return;
        }
        const target=live.previewFile(preview[1],preview[2],relative).file;
        if(!fs.existsSync(target)||!fs.statSync(target).isFile())return respond(response,404,{error:'Preview resource not found.'});
        response.writeHead(200,{'Content-Type':types[path.extname(target)]??'application/octet-stream','Cache-Control':'no-store'});
        fs.createReadStream(target).pipe(response);return;
      }
      if(vite && (/^\/@(?:fs|id|vite)\//.test(pathname) || pathname.startsWith('/node_modules/.vite/'))) {
        vite.middlewares(request,response,error=>respond(response,error?500:404,{error:error?.message??'Vite resource not found.'}));
        return;
      }
      if(pathname.split('/').some(part=>part.startsWith('.') && part!=='.'))return respond(response,403,{error:'Private preview paths are not served.'});
      const relative=pathname==='/'?'_compare.html':pathname.replace(/^\/+/,'');
      if(relative.endsWith('.html')) {
        const target=localFile(live.root,relative);
        if(!fs.existsSync(target))return respond(response,404,{error:'Preview not found.'});
        let html=fs.readFileSync(target,'utf8');
        const variant=ids.find(id=>comparison.urls[id]===relative)??null;
        html=inject(html,variant);
        if(vite)html=await vite.transformIndexHtml(url.pathname,html);
        response.writeHead(200,{'Content-Type':types['.html'],'Cache-Control':'no-store'}).end(html);return;
      }
      const serve=()=>{
        const target=localFile(live.root,relative);
        if(!fs.existsSync(target)||!fs.statSync(target).isFile())return respond(response,404,{error:'Preview resource not found.'});
        response.writeHead(200,{'Content-Type':types[path.extname(target)]??'application/octet-stream','Cache-Control':'no-store'});
        fs.createReadStream(target).pipe(response);
      };
      if(vite) vite.middlewares(request,response,error=>error?respond(response,500,{error:error.message}):serve());else serve();
    } catch(error){if(!response.headersSent)respond(response,409,{error:error.message});else response.end();}
  }
  const server=http.createServer(handler);
  try {
    let port=options.port??3333;
    for(let attempts=0;;attempts++) {
      try {await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',()=>{server.removeListener('error',reject);resolve();});});break;}
      catch(error){if(error.code!=='EADDRINUSE'||attempts>=20)throw error;port++;}
    }
    origin='http://127.0.0.1:'+server.address().port;
    return {live,server,url:origin+'/_compare.html',close:async()=>{
      await vite?.close();
      const closed=new Promise(resolve=>server.close(resolve));
      server.closeAllConnections();
      await closed;
    }};
  } catch(error){await vite?.close();throw error;}
}
export async function runLiveCli(args) {
  const [action,output='variant-output',...rest]=args;
  if(action==='start') {
    const value=flag=>{const at=rest.indexOf(flag);return at<0?undefined:rest[at+1];};
    const project=rest[0]&&!rest[0].startsWith('--')?rest[0]:undefined;
    const port=value('--port')===undefined?3333:Number(value('--port'));
    if(!Number.isInteger(port)||port<0||port>65535)throw new Error('Use a valid port.');
    const running=await startLiveMode(output,project,{port,viteRoot:value('--vite-root')});
    console.log(JSON.stringify({url:running.url,project:running.live.project,output:running.live.root,next:'Keep an agent polling with live-mode.mjs poll '+running.live.root+'. Browser actions queue work; the server never launches a model.'},null,2));
    const stop=async()=>{await running.close();process.exit(0);};
    process.once('SIGINT',stop);process.once('SIGTERM',stop);return;
  }
  if(action==='poll') {
    const project=rest[0]&&!rest[0].startsWith('--')?rest[0]:undefined;
    const index=rest.indexOf('--timeout'),timeout=index<0?55000:Number(rest[index+1]);
    if(!Number.isFinite(timeout)||timeout<0||timeout>55000)throw new Error('Poll timeout must be 0–55000 ms.');
    const live=createLiveWorkspace(output,project),deadline=Date.now()+timeout;
    for(;;){const request=live.claim();if(request){console.log(JSON.stringify(request,null,2));return;}if(Date.now()>=deadline){console.log(JSON.stringify({status:'idle',next:'Poll again while Live Mode is active.'}));return;}await new Promise(resolve=>setTimeout(resolve,500));}
  }
  const project=action==='error'?rest[2]:action==='status'?rest[0]:rest[1],live=createLiveWorkspace(output,project);
  let result;
  if(action==='publish')result=live.publish(rest[0]);
  else if(action==='error')result=live.fail(rest[0],rest[1]);
  else if(action==='status')result=live.state();
  else if(action==='resume')result=live.read(rest[0]);
  else throw new Error('Usage: live-mode.mjs start|poll|status <output> [project] | publish|resume <output> <request-id> [project] | error <output> <request-id> <reason> [project]');
  console.log(JSON.stringify(result,null,2));
}
if(process.argv[1] && import.meta.url===pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  runLiveCli(process.argv.slice(2)).catch(error=>{console.error(error.message);process.exitCode=1;});
}
