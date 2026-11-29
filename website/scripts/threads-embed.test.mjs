import test from 'node:test';
import assert from 'node:assert/strict';
import { importTs } from './ts-module.mjs';
const {threadsPostUrl,threadsEmbedUrl,threadsFrameHeight}=await importTs(new URL('../src/threads-post.ts',import.meta.url).pathname);

test('a Threads embed keeps the exact public post identity on the official host',()=>{
 const post={handle:'ota.visual',id:'Dd_6-p_GLtF'};
 assert.equal(threadsPostUrl(post),'https://www.threads.com/@ota.visual/post/Dd_6-p_GLtF');
 assert.equal(threadsEmbedUrl(post),'https://www.threads.com/@ota.visual/post/Dd_6-p_GLtF/embed');
 for(const patch of [{handle:'../elsewhere'},{handle:'a?x=1'},{handle:'https://elsewhere.test'},{id:'bad/post/id'},{id:'short'}])assert.equal(threadsEmbedUrl({...post,...patch}),null);
});
test('an untrusted height cannot turn a post into an unbounded or collapsed frame',()=>{
 assert.equal(threadsFrameHeight({embedHeight:798}),798);
 for(const embedHeight of [undefined,0,-1,100000,NaN,Infinity,798.5,'798'])assert.equal(threadsFrameHeight({embedHeight}),1000);
});
