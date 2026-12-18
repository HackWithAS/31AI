'use strict';
const {createHash}=require('node:crypto');
const configured=e=>Boolean(e.FIREBASE_PROJECT_ID&&e.UPSTASH_REDIS_REST_URL&&e.UPSTASH_REDIS_REST_TOKEN);
const idFor=q=>createHash('sha256').update(q.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()).digest('hex').slice(0,32);
const lua=`
local raw=redis.call('GET',KEYS[1])
local s=raw and cjson.decode(raw) or {items={},pending={},dismissed={}}
local op=ARGV[1]
local x=cjson.decode(ARGV[2])
local function out(v) return cjson.encode(v) end
local function commit(v) redis.call('SET',KEYS[1],cjson.encode(s));return out(v) end
if op=='public' then
 local items={}
 for _,i in pairs(s.items) do if i.published then table.insert(items,i) end end
 return out({items=items})
end
if op=='list' then return out(s) end
if op=='candidate' then
 if s.pending[x.id] or s.items[x.id] or s.dismissed[x.id] then return out({ok=true,enqueued=false}) end
 local count=0
 for id,i in pairs(s.pending) do
  if i.updatedAt<x.updatedAt-1209600000 then s.pending[id]=nil else count=count+1 end
 end
 if count>=40 then return out({ok=false,error='queue_full'}) end
 s.pending[x.id]=x
 return commit({ok=true,enqueued=true})
end
local old=s.items[x.id]
local pending=s.pending[x.id]
if op=='reject' then
 if not pending then return out({ok=false,error='not_found'}) end
 s.pending[x.id]=nil
 local count=0; local oldest=nil
 for id,t in pairs(s.dismissed) do count=count+1; if not oldest or t<s.dismissed[oldest] then oldest=id end end
 if count>=60 then s.dismissed[oldest]=nil end
 s.dismissed[x.id]=x.updatedAt
 return commit({ok=true})
end
if op=='accept' then
 if not pending then return out({ok=false,error='not_found'}) end
 if not x.answer then x.answer=pending.answer end
 x.question=pending.question;x.sources=pending.sources;x.published=true
end
if op=='upsert' then
 if x.mustExist and not old then return out({ok=false,error='not_found'}) end
 if old then
  if x.published==nil then x.published=old.published end
  x.sources=old.sources
 else
  if x.published==nil then x.published=false end
  x.sources={}
 end
 x.mustExist=nil
end
if op=='upsert' or op=='accept' then
 if not old then
  local count=0
  for id,i in pairs(s.items) do count=count+1 end
  if count>=100 then return out({ok=false,error='capacity'}) end
 end
 s.items[x.id]=x;s.pending[x.id]=nil
 return commit({ok=true,item=x})
end
if op=='publish' or op=='unpublish' then
 if not old then return out({ok=false,error='not_found'}) end
 old.published=(op=='publish');old.updatedAt=x.updatedAt
 return commit({ok=true,item=old})
end
return out({ok=false,error='invalid'})
`;
async function run(op,item,env,io=fetch){
 const u=new URL(env.UPSTASH_REDIS_REST_URL);
 if(u.protocol!=='https:'||!u.hostname.endsWith('.upstash.io')||u.username||u.password||u.port||u.pathname!=='/')throw Error('Storage configuration');
 const res=await io(u.origin,{method:'POST',headers:{Authorization:'Bearer '+env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
 body:JSON.stringify(['EVAL',lua,'1','31ai:'+env.FIREBASE_PROJECT_ID+':knowledge:v15',op,JSON.stringify(item||{})]),signal:AbortSignal.timeout(2500),redirect:'error'});
 if(!res.ok)throw Error('Storage unavailable');
 const {result}=await res.json();
 if(typeof result!=='string')throw Error('Storage unavailable');
 return JSON.parse(result);
}
module.exports={configured,idFor,run};
