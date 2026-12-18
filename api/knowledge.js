'use strict';
const K=require('../lib/knowledge-store.js');
const {cleanQuery,verifiedUser}=require('./search.js').test;
const looksPrivate=/(?:[\p{L}\p{N}._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|(?:\d[ ().-]*){7,}|\b[A-Za-z0-9_-]{29,}\b)/iu;
function plain(s,max){
 if(typeof s!=='string'||s.length>max||looksPrivate.test(s)||/[<>\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s)||/\b(?:bearer|password|api[ _-]?key|secret|otp)\s*[:=]/i.test(s))return null;
 return s.trim()||null;
}
const rows=x=>x&&typeof x==='object'?Object.values(x).sort((a,b)=>b.updatedAt-a.updatedAt):[];
function make(env=process.env,io=fetch,store=K.run,verify=verifiedUser){
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(status,body)=>res.status(status).json(body);
  if(!['GET','POST'].includes(req.method)){res.setHeader('Allow','GET, POST');return reply(405,{error:'method'});}
  if(!K.configured(env))return reply(503,{error:'unconfigured'});
  try{
   if(req.method==='GET'){
    const r=await store('public',{},env,io);
    return reply(200,{items:rows(r.items).filter(x=>x.published===true).map(({id,question,answer,sources,updatedAt})=>({id,question,answer,sources:rows(sources),updatedAt}))});
   }
   if(!env.ADMIN_FIREBASE_UIDS?.trim())return reply(503,{error:'unconfigured'});
   if(req.headers['sec-fetch-site']&&!['same-origin','none'].includes(req.headers['sec-fetch-site']))return reply(403,{error:'forbidden'});
   if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return reply(415,{error:'content_type'});
   if(Number(req.headers['content-length'])>4500)return reply(413,{error:'oversize'});
   const token=req.headers.authorization?.match?.(/^Bearer ([A-Za-z0-9_.-]+)$/)?.[1];
   const uid=await verify(token,env.FIREBASE_PROJECT_ID,io);
   if(!uid)return reply(401,{error:'sign_in'});
   if(!env.ADMIN_FIREBASE_UIDS.split(/[\s,]+/).includes(uid))return reply(403,{error:'forbidden'});
   let b=req.body;
   if(typeof b==='string'){if(b.length>4500)return reply(413,{error:'oversize'});try{b=JSON.parse(b);}catch{return reply(400,{error:'invalid'});}}
   if(b?.action==='list'){
    const r=await store('list',{},env,io);
    const fix=x=>({...x,sources:Object.values(x.sources||{})});
    return reply(200,{items:rows(r.items).map(fix),pending:rows(r.pending).map(fix)});
   }
   const op=b?.action;
   if(!['upsert','publish','unpublish','accept','reject'].includes(op))return reply(400,{error:'invalid'});
   const id=typeof b.id==='string'&&/^[a-f0-9]{32}$/.test(b.id)?b.id:null;
   if((op!=='upsert'||b.id!=null)&&!id)return reply(400,{error:'invalid'});
   const x={id,updatedAt:Date.now()};
   if(op==='upsert'){
    x.question=cleanQuery(b.question);x.answer=plain(b.answer,1600);
    if(!x.question||!x.answer||b.published!=null&&typeof b.published!=='boolean')return reply(400,{error:'invalid'});
    if(typeof b.published==='boolean')x.published=b.published;
    x.mustExist=Boolean(id); x.id=id||K.idFor(x.question);
   }
   if(op==='accept'&&b.answer!=null){
    if(!(x.answer=plain(b.answer,1600)))return reply(400,{error:'invalid'});
   }
   const r=await store(op,x,env,io);
   if(r.ok!==true)return reply(r.error==='not_found'?404:409,{error:r.error==='not_found'?'not_found':'capacity'});
   return reply(200,{ok:true,...(r.item?{item:{...r.item,sources:Object.values(r.item.sources||{})}}:{})});
  }catch{return reply(503,{error:'unavailable'});}
 };
}
module.exports=make();
module.exports.test={make,plain};
