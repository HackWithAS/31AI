'use strict';
const assert=require('node:assert/strict');
const search=require('../api/search.js').test;
const {make}=require('../api/knowledge.js').test;
const store=require('../lib/knowledge-store.js');
const now=Date.now();
const demo={id:store.idFor('What is photosynthesis?'),question:'What is photosynthesis?',answer:'It converts light energy to chemical energy in plants.',sources:[{title:'NASA',url:'https://science.nasa.gov/photosynthesis'}],updatedAt:now,published:true};
const env={FIREBASE_PROJECT_ID:'ai-31-ad',ADMIN_FIREBASE_UIDS:'actual-owner secondary-owner',UPSTASH_REDIS_REST_URL:'https://mock.upstash.io',UPSTASH_REDIS_REST_TOKEN:'mock-token'};
const ops=[];
async function fakeStore(op,body){
 ops.push([op,body]);
 if(op==='list'||op==='public')return {items:{a:demo,b:{...demo,id:'private-draft',published:false}},pending:{c:demo}};
 return {ok:true,item:{...demo,...body}};
}
const verify=async(token)=>token==='mock-owner'?'actual-owner':token==='mock-user'?'not-an-admin':null;
async function call(handler,method,token,body=null,additional={}){
 const r={status(status){this.code=status;return this},setHeader(){},json(data){this.data=data;return this}};
 await handler({method,headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{}),...additional},body},r);
 return r;
}
async function main(){
 const api=make(env,fetch,fakeStore,verify);
 const w=await search.wikipedia('photosynthesis',async(url,opts)=>{
  assert.match(url,/^https:\/\/en.wikipedia.org\/w\/api.php\?/);
  assert.equal(opts.redirect,'error'); assert.match(opts.headers['User-Agent'],/31AI/);
  return new Response(JSON.stringify({query:{search:[{pageid:17,title:'Photosynthesis',snippet:'<span>Photosynthesis</span> converts solar energy into chemical energy in plants.'}]}}));
 });
 assert.equal(w.provider,'wikipedia');assert.equal(w.cacheable,false);assert.equal(w.sources.length,1);
 assert.equal(w.sources[0].url,'https://en.wikipedia.org/wiki/Photosynthesis');
 const p=await call(api,'GET');
 assert.equal(p.code,200);assert.deepEqual(p.data.items.map(x=>x.id),[demo.id]);assert(!('published' in p.data.items[0]));
 assert.equal((await call(api,'POST',null,{action:'list'})).code,401);
 assert.equal((await call(api,'POST','mock-user',{action:'list'})).code,403);
 assert.equal((await call(api,'POST','mock-owner',{action:'list'},{'sec-fetch-site':'cross-site'})).code,403);
 assert.equal((await call(api,'POST','mock-owner',{action:'list'})).data.pending.length,1);
 assert.equal((await call(api,'POST','mock-owner',{action:'accept',id:demo.id,answer:'email john@example.org'})).code,400);
 assert.equal((await call(api,'POST','mock-owner',{action:'accept',id:demo.id,answer:'Plants convert sunlight into chemical energy.'})).code,200);
 assert.equal(ops.at(-1)[0],'accept');
 assert.equal((await call(api,'POST','mock-owner',{action:'upsert',question:'What is SQL?',answer:'SQL is a query language.',published:false})).code,200);
 assert.equal(ops.at(-1)[1].published,false);
 assert.equal((await call(api,'POST','mock-owner',{action:'unpublish',id:demo.id})).code,200);
 let called=0;
 await search.queue('private user query',{cacheable:true,sources:[{},{}]},env,()=>{called++;});
 assert.equal(called,0);
 const result={cacheable:true,sources:[{title:'NASA',url:'https://www.nasa.gov/a',snippet:demo.answer},{title:'University',url:'https://science.example.edu/a',snippet:demo.answer}]};
 assert.equal(await search.queue(demo.question,result,env,async(url,req)=>{
  const [kind,lua,n,key,op,item]=JSON.parse(req.body);
  assert.equal(op,'candidate');
  assert.match(lua,/s.pending\[x.id\]=x/);
  assert.match(key,/knowledge:v15/);
  const x=JSON.parse(item);
  assert.deepEqual(Object.keys(x).sort(),['answer','id','question','sources','updatedAt']);
  assert.equal(x.id,demo.id);
  return new Response(JSON.stringify({result:'{"ok":true,"enqueued":true}'}));
 }),true);
 console.log('V15 knowledge: public isolation, owner authentication, action validation, MediaWiki fallback and candidate privacy passed');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
