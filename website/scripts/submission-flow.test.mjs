import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {importTs} from './ts-module.mjs';
const flow=await importTs(fileURLToPath(new URL('../src/submission-flow.ts',import.meta.url)));
const {answer,confirm,emptyDraft,fields,fileKind,isWrong,nextStep,openQuestion,previousStep,questions,readDraft,readLink,tidyUrl,toSubmission}=flow;
const fill=(d,values)=>Object.entries(values).reduce((x,[f,v])=>confirm(answer(x,f,v),f),d);
const full={url:'https://work.example/p',title:'Work',category:'landing','media.url':'https://media.example/a','media.kind':'image','media.alt':'A test block',notes:'','credit.name':'Artist','credit.url':'https://artist.example/','permission.grantor':'Artist','permission.authority':'Made for this test.','permission.date':'2026-11-04','permission.display':'yes'};

test('a pasted link is recognised, and only a real account on it becomes a suggested credit',()=>{
 assert.deepEqual(readLink('https://x.com/someone/status/1'),{kind:'x',host:'x.com',author:{name:'@someone',url:'https://x.com/someone'}});
 assert.equal(readLink('https://mobile.twitter.com/someone/status/1').author.url,'https://x.com/someone');
 for(const u of ['https://x.com/i/status/1','https://x.com/search?q=a','https://x.com/'])assert.equal(readLink(u).author,undefined,u);
 assert.deepEqual(readLink('https://www.threads.net/@some.one/post/1').author,{name:'@some.one',url:'https://www.threads.com/@some.one'});
 assert.deepEqual(readLink('https://www.work.example/p'),{kind:'web',host:'work.example'});
 for(const u of ['','x.com/someone','http://x.com/someone','https://x.com.evil.example/someone'])assert.notEqual(readLink(u)?.kind,'x',u);
 assert.equal(tidyUrl(' work.example/p?a=1 '),'https://work.example/p?a=1');for(const u of ['http://work.example','javascript:alert(1)','hello','two words.example'])assert.equal(tidyUrl(u),u);
});

test('suggestions never replace an answer the visitor gave or passed',()=>{
 let d=answer(emptyDraft(),'url','https://x.com/first/status/1');assert.equal(d.answers['credit.name'],'@first');assert.equal(d.answers['permission.grantor'],'@first');
 d=answer(d,'url','https://x.com/second/status/1');assert.equal(d.answers['credit.url'],'https://x.com/second');
 d=answer(d,'url','https://work.example');assert.equal(d.answers['credit.name'],undefined);assert.equal(d.answers['permission.grantor'],undefined);
 d=confirm(answer(answer(d,'url','https://x.com/second/status/1'),'credit.name','Real name'),'credit.name');assert.equal(d.answers['permission.grantor'],'Real name');
 d=confirm(d,'permission.grantor');d=answer(d,'credit.name','Studio');assert.equal(d.answers['permission.grantor'],'Real name');
 d=answer(d,'url','https://x.com/third/status/1');assert.equal(d.answers['credit.name'],'Studio');
});

test('questions that do not apply are skipped, and a change in the review opens the ones it needs',()=>{
 assert.equal(fileKind('https://media.example/a.MP4?x=1'),'video');assert.equal(fileKind('https://media.example/a.webp'),'image');assert.equal(fileKind('https://media.example/a'),undefined);
 const image=answer(emptyDraft(),'media.url','https://media.example/a.png');assert.ok(!questions(image).includes('media.kind')&&!questions(image).includes('media.poster'));
 const video=answer(emptyDraft(),'media.url','https://media.example/a.mp4');assert.ok(!questions(video).includes('media.kind')&&questions(video).includes('media.poster'));
 const d=fill(emptyDraft(),full);assert.equal(openQuestion(d),undefined);assert.equal(nextStep({...d,step:'title'},true),'review');
 assert.equal(nextStep({...answer(d,'media.kind','video'),step:'media.kind'},true),'media.poster');
 assert.equal(previousStep({...d,step:'review'}),'permission.display');assert.equal(previousStep({...d,step:'url'}),'welcome');
});

test('the rules stay submission-model’s: every required answer blocks, the grant included, and the payload has the same fields',()=>{
 for(const f of fields.filter(f=>!['notes','media.poster','permission.withdrawal'].includes(f)))assert.equal(openQuestion(answer(fill(emptyDraft(),full),f,'')),f);
 assert.equal(isWrong(answer(emptyDraft(),'permission.withdrawal','  '),'permission.withdrawal'),true);assert.equal(isWrong(answer(emptyDraft(),'url','http://work.example'),'url'),true);
 assert.deepEqual(toSubmission(fill(emptyDraft(),full),'en','Reply'),{schemaVersion:1,title:'Work',url:full.url,category:'landing',media:{kind:'image',url:full['media.url'],alt:'A test block'},credit:{name:'Artist',url:'https://artist.example/'},permission:{grantor:'Artist',authority:'Made for this test.',date:'2026-11-04',withdrawal:'Reply',display:true},notes:'',language:'en'});
});

test('a kept draft comes back where it was; a broken or outdated one never reaches the review',()=>{
 const d={...fill(emptyDraft(),full),step:'review'};assert.equal(readDraft(JSON.stringify(d)).step,'review');
 assert.equal(readDraft(JSON.stringify({...d,answers:{...d.answers,title:''}})).step,'title');
 assert.deepEqual(readDraft(JSON.stringify({answers:{title:'A',evil:'x',url:3},auto:['title','nope'],step:'nope'})),{answers:{title:'A'},auto:['title'],step:'welcome'});
 for(const bad of [null,'','{','[]','3','{"answers":null}'])assert.equal(readDraft(bad),null);
});
