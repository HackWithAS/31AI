'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const data=(body,status=200)=>new Response(JSON.stringify(body),{status});
const calls=[];
const sandbox={URL,URLSearchParams,AbortController,setTimeout,clearTimeout,fetch:async(url,opt)=>{
 calls.push({url,opt});
 if(url==='/api/knowledge'){
  assert.equal(opt.credentials,'omit'); assert(!opt.headers);
  return data({items:[
   {question:'What is leaf magic?', answer:'A plain admin-approved answer.',sources:[{url:'https://science.nasa.gov/example'}, {url:'javascript:alert(1)'}]},
   {question:'What is leaf magic?', answer:'An older duplicate',sources:[]}
  ]});
 }
 if(url==='/api/search'){
  assert.equal(opt.headers.Authorization,'Bearer verified-mock');
  assert.equal(Object.keys(JSON.parse(opt.body)).join(','),'query');
  const q=JSON.parse(opt.body).query;
  if(q==='rate limited')return data({error:'rate_limit'},429);
  return data({error:'unconfigured'},503);
 }
 assert(url.startsWith('https://en.wikipedia.org/w/api.php?'));
 assert.equal(new URL(url).searchParams.get('origin'),'*');
 assert.equal(opt.credentials,'omit');assert(!opt.headers);
 return data({query:{pages:[{title:'Photosynthesis',index:1,extract:'Photosynthesis converts light to chemical energy in plants and algae.'}]}});
}};
vm.runInNewContext(fs.readFileSync(require.resolve('../Frontend/web-search.js'),'utf8'),sandbox);
(async()=>{
 const api=sandbox.WebSearch31, get=async()=>'verified-mock', opt={wikipediaFallback:true};
 assert.equal((await api.lookupDetailed('my email me@example.com',get,opt)).error,'private_or_invalid');
 assert.equal((await api.lookupDetailed('photosynthesis',async()=>null,opt)).error,'sign_in');
 assert.equal(calls.length,0);
 let result=await api.lookupDetailed('what is photosynthesis',get,opt);
 assert.equal(result.provider,'wikipedia');assert.match(result.text,/not a live Google search/);
 assert.equal(calls.filter(c=>c.url.startsWith('https://')).length,1);
 result=await api.lookupDetailed('weather today',get,opt);assert.equal(result.error,'unconfigured');
 result=await api.lookupDetailed('rate limited',get,opt);assert.equal(result.error,'rate_limit');
 assert.equal(calls.filter(c=>c.url.startsWith('https://')).length,1);
 await api.refreshKnowledge();
 const row=api.approvedReply('What is leaf magic?!');
 assert.equal(row.source,'knowledge');assert.match(row.reply,/admin-approved/);
 assert(!row.reply.includes('javascript'));assert(!row.reply.includes('older'));
 assert.equal(api.approvedReply('leaf magic'),undefined);
 console.log('V15 client fallback, consent boundary, limits and published knowledge checks passed.');
})().catch(err=>{console.error(err);process.exitCode=1});
