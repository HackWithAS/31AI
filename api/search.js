'use strict';
const {verify,createHash}=require('node:crypto');
const CERTS='https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const K=require('../lib/knowledge-store.js');
const SEARCH='https://google.serper.dev/search';
let certificates={}, certUntil=0;
const safeText=(v,max)=>typeof v==='string'?v.replace(/<[^>]*>|https?:\/\/\S+/gi,' ').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069`~*]/g,' ').replace(/\s+/g,' ').trim().slice(0,max):'';
const sensitive=/(?:@|https?:|\bwww\.|\b(?:my|meri|mera|mere|mujhe|our|hamara)\b|मेरा|मेरी|मेरे|मुझे|अपना|पासवर्ड|ओटीपी|\b(?:password|otp|verification code|api[ _-]?key|bearer|secret|access[ _-]?token|private[ _-]?key|aadhaar|aadhar|passport|credit card|debit card|bank account|phone number)\b|(?:\d[\s().-]*){7,}|\b[A-Za-z0-9_-]{29,}\b)/iu;
function cleanQuery(input){
 if(typeof input!=='string'||input.length>260||sensitive.test(input))return null;
 const q=input.normalize('NFKC').trim().replace(/\s+/g,' ');
 if(q.length<4||q.length>200||sensitive.test(q)||!/[\p{L}]/u.test(q)||/[<>\[\]{}\\]/.test(q))return null;
 return q;
}
const trustedOrg=/^(?:[a-z0-9-]+\.)*(?:w3\.org|mozilla\.org|python\.org|nist\.gov|nasa\.gov|britannica\.com|wikimedia\.org|wikipedia\.org|who\.int|un\.org|microsoft\.com|google\.com|nodejs\.org|postgresql\.org|sqlite\.org)$/;
const trustGovernment=/(?:^|\.)(?:gov|edu|gov\.in|ac\.in|gov\.uk|ac\.uk)$/;
const transient=/\b(?:today|yesterday|tomorrow|latest|current|recent|live|price|cost|stock|weather|news|version|as of|admission|vacancy|release|score|winner|near me)\b|आज|अभी|मौसम|खबर/iu;
const promptNoise=/(?:ignore (?:all |any |the )?(?:prior|previous|system) instructions|system prompt|developer message|reveal (?:the|your) (?:key|token|secret)|execute this command)/i;
const stop=new Set('what where when why whom whose which how define meaning show tell me of for the a an is are in and or on to was will were at from by kya kai kaise bata batao samjhao hai hota hoti aur kya ka ki ke mein mujhe matlab ye yeh explain simple'.split(' '));
const key=(s)=>s.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}\p{M}]+/gu)?.join(' ')||'';
function publicUrl(raw){
 if(typeof raw!=='string'||raw.length>420)return null;
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:'||u.username||u.password||u.port||!/^([a-z\d-]+\.)+[a-z]{2,24}$/i.test(u.hostname)||/\.(?:local|internal|localhost|test|example|invalid|onion)$/i.test(u.hostname))return null;
  if(/(?:^|\.)(?:bit\.ly|t\.co|tinyurl\.com|goo\.gl|ow\.ly|t\.ly)$/i.test(u.hostname)||/(?:^|\/)(?:redirect|url|out|link|redirector)(?:[/.]|$)/i.test(u.pathname))return null;
  u.hash='';u.search='';
  return u;
 }catch{return null}
}
function org(host){
 const p=host.split('.');
 return (/(?:\.gov\.in|\.ac\.in|\.edu\.au|\.gov\.uk|\.ac\.uk)$/.test(host)?p.slice(-3):p.slice(-2)).join('.');
}
function filter(organic,q){
 if(!Array.isArray(organic))return {sources:[],cacheable:false};
 const terms=key(q).split(' ').filter(t=>t.length>=2&&!stop.has(t));
 if(!terms.length)return {sources:[],cacheable:false};
 const result=[],groups=new Map(),urls=new Set(),hosts=new Set();
 for(const item of organic.slice(0,14)){
  const u=publicUrl(item?.link), title=safeText(item?.title,108);
  const snippet=safeText(item?.snippet,155).split(' ').slice(0,20).join(' ');
  if(!u||!title||snippet.length<28||promptNoise.test(title+' '+snippet)||urls.has(u.href)||hosts.has(org(u.hostname)))continue;
  const termText=new Set(key(title+' '+snippet).split(' '));
  if(!terms.some(t=>termText.has(t)))continue;
  const source={title,url:u.href,snippet};
  urls.add(u.href);hosts.add(org(u.hostname));result.push(source);
  if(!(trustedOrg.test(u.hostname)||trustGovernment.test(u.hostname)))continue;
  const marker=key(snippet),group=groups.get(marker)||[];
  if(marker.split(' ').length<7)continue;
  group.push(source);groups.set(marker,group);
 }
 const agree=[...groups.values()].find(group=>group.length>=2);
 return agree&&!transient.test(q)?{sources:agree.slice(0,3),cacheable:true}:{sources:result.slice(0,3),cacheable:false};
}
function parsePart(value){
 if(!/^[a-zA-Z0-9_-]+$/.test(value))throw Error('Malformed JWT');
 return JSON.parse(Buffer.from(value,'base64url').toString('utf8'));
}
async function verifiedUser(token,project,io=fetch,now=Date.now()){
 if(!token||token.length>6500||!project||!/^[a-z][a-z0-9-]{4,62}$/.test(project))return null;
 const parts=token.split('.');
 if(parts.length!==3||!/^[A-Za-z0-9_-]{30,}$/.test(parts[2]))return null;
 let h,p;
 try{h=parsePart(parts[0]);p=parsePart(parts[1]);}catch{return null}
 const sec=Math.floor(now/1000);
 if(!h||!p||h.alg!=='RS256'||typeof h.kid!=='string'||!h.kid||p.aud!==project||p.iss!=='https://securetoken.google.com/'+project||
  typeof p.sub!=='string'||!p.sub||p.sub.length>128||!Number.isFinite(p.iat)||!Number.isFinite(p.exp)||!Number.isFinite(p.auth_time)||
  p.iat>sec+10||p.auth_time>sec+10||p.exp<=sec||p.exp-p.iat>3700||p.email_verified!==true||!['password','google.com'].includes(p.firebase?.sign_in_provider))return null;
 if(now>=certUntil){
  const res=await io(CERTS,{signal:AbortSignal.timeout(2800),redirect:'error'});
  if(!res.ok)throw Error('Certificate fetch');
  certificates=await res.json();
  const max=Number(res.headers.get('cache-control')?.match(/max-age=(\d+)/i)?.[1]||0);
  certUntil=now+Math.min(max,21600)*1000;
 }
 if(!Object.hasOwn(certificates,h.kid)||typeof certificates[h.kid]!=='string')return null;
 try{return verify('RSA-SHA256',Buffer.from(parts[0]+'.'+parts[1]),certificates[h.kid],Buffer.from(parts[2],'base64url'))?p.sub:null}catch{return null}
}
const quotaScript=`
local u=tonumber(redis.call('GET',KEYS[1]) or '0')
local g=tonumber(redis.call('GET',KEYS[2]) or '0')
if u>=8 or g>=150 then return 0 end
if redis.call('INCR',KEYS[1])==1 then redis.call('EXPIRE',KEYS[1],3700) end
if redis.call('INCR',KEYS[2])==1 then redis.call('EXPIRE',KEYS[2],86500) end
return 1
`;
async function allowed(uid,env,io=fetch,now=Date.now()){
 const dest=new URL(env.UPSTASH_REDIS_REST_URL);
 if(dest.protocol!=='https:'||!dest.hostname.endsWith('.upstash.io')||dest.username||dest.password||dest.port||dest.pathname!=='/')throw Error('Quota configuration');
 const project=env.FIREBASE_PROJECT_ID;
 const who=createHash('sha256').update(uid).digest('hex');
 const res=await io(dest.origin,{method:'POST',headers:{Authorization:'Bearer '+env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
  body:JSON.stringify(['EVAL',quotaScript,'2','31ai:'+project+':h:'+Math.floor(now/3600000)+':'+who,'31ai:'+project+':d:'+Math.floor(now/86400000)]),
  signal:AbortSignal.timeout(2500),redirect:'error'});
 if(!res.ok)throw Error('Quota unavailable');
 const {result}=await res.json();
 if(result!==0&&result!==1)throw Error('Quota response');
 return result===1;
}
// Wikipedia is a fixed, unaffiliated fallback. In-memory limits apply per
// server instance only; paid Serper calls always require distributed limits.
let memory={hour:0,total:0,users:new Map()};
function wikiAllowed(uid,now=Date.now()){
 const hour=Math.floor(now/3600000);
 if(memory.hour!==hour)memory={hour,total:0,users:new Map()};
 const n=memory.users.get(uid)||0;
 if(n>=4||memory.total>=80)return false;
 memory.total++;memory.users.set(uid,n+1);
 return true;
}
async function wikipedia(q,io){
 const lang=/[\u0900-\u097f]/.test(q)?'hi':'en';
 const u=new URL('https://'+lang+'.wikipedia.org/w/api.php');
 u.search=new URLSearchParams({action:'query',list:'search',srsearch:q.replace(/[\":]/g,' '),srnamespace:'0',srlimit:'5',format:'json',formatversion:'2'});
 const res=await io(u.href,{headers:{'User-Agent':'31AI/15 (https://github.com/HackWithAS/31AI; public knowledge search)'},signal:AbortSignal.timeout(3800),redirect:'error'});
 if(!res.ok)throw Error('Wikipedia unavailable');
 const data=await res.json();
 const hits=Array.isArray(data?.query?.search)?data.query.search:[];
 const organic=hits.filter(x=>Number.isSafeInteger(x?.pageid)&&x.pageid>0&&typeof x.title==='string').map(x=>({title:x.title,snippet:x.snippet,link:'https://'+lang+'.wikipedia.org/wiki/'+encodeURIComponent(x.title.replace(/ /g,'_'))}));
 return {...filter(organic,q),cacheable:false,provider:'wikipedia'};
}
// Only generic educational topics enter the durable queue. Other requests
// may still get an on-demand response without being saved as training material.
const teachable=/^(?:what (?:is|are) |define |explain )?(?:photosynthesis|mitosis|meiosis|osmosis|gravity|newton[’']?s laws|periodic table|binary search|merge sort|quicksort|recursion|data structures|regular expressions|big o notation|sql joins|database normalization|acid properties|html|css|javascript|python|http|https|dns)(?:\s+(?:definition|meaning|overview|basics|examples?|kya (?:hai|h)|ka matlab))?\s*[?.!]*$/i;
async function queue(q, result, env, io){
 if(!teachable.test(q)||result.cacheable!==true||result.sources.length<2||transient.test(q)||sensitive.test(q))return false;
 const answer=result.sources[0].snippet;
 if(sensitive.test(answer)||/(?:\.\.\.|…)\s*$/.test(answer)||result.sources.some(x=>sensitive.test(x.title)))return false;
 const row={id:K.idFor(q),question:q,answer,sources:result.sources.map(({title,url})=>({title,url})),updatedAt:Date.now()};
 try{return (await K.run('candidate',row,env,io)).enqueued===true;}catch{return false;}
}
function createHandler(env=process.env,io=fetch){
 return async function search(req,res){
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  const respond=(code,result)=>res.status(code).json(result);
  if(req.method!=='POST'){res.setHeader('Allow','POST');return respond(405,{error:'method'});}
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return respond(415,{error:'content_type'});
  if(Number(req.headers['content-length'])>2300)return respond(413,{error:'oversize'});
  if(req.headers['sec-fetch-site']&&!['same-origin','none'].includes(req.headers['sec-fetch-site']))return respond(403,{error:'origin'});
  if(!env.FIREBASE_PROJECT_ID)return respond(503,{error:'unconfigured'});
  let body=req.body;
  if(typeof body==='string'){if(body.length>2300)return respond(413,{error:'oversize'});try{body=JSON.parse(body);}catch{return respond(400,{error:'query'});}}
  const q=cleanQuery(body?.query);
  if(!q)return respond(400,{error:'query'});
  const token=typeof req.headers.authorization==='string'?req.headers.authorization.match(/^Bearer ([A-Za-z0-9_.-]+)$/)?.[1]:null;
  try{
   const uid=await verifiedUser(token,env.FIREBASE_PROJECT_ID,io);
   if(!uid)return respond(401,{error:'sign_in'});
   const redis=K.configured(env);
   if(!(redis?await allowed(uid,env,io):wikiAllowed(uid)))return respond(429,{error:'rate_limit'});
   if(!redis||!env.SERPER_API_KEY){
    if(transient.test(q))return respond(503,{error:'unconfigured'});
    try{return respond(200,await wikipedia(q,io));}catch{return respond(503,{error:'provider'});}
   }
   const upstream=await io(SEARCH,{method:'POST',headers:{'X-API-KEY':env.SERPER_API_KEY,'Content-Type':'application/json'},
     body:JSON.stringify({q,num:10,gl:'in',...( /[\u0900-\u097f]/.test(q)?{hl:'hi'}:{hl:'en'})}),signal:AbortSignal.timeout(3900),redirect:'error'});
   if(!upstream.ok)return respond(503,{error:'provider'});
   const data=await upstream.json();
   const result=filter(data.organic,q);
   const reviewQueued=await queue(q,result,env,io);
   return respond(200,{...result,provider:'serper',reviewQueued});
  }catch{return respond(503,{error:'unavailable'});}
 };
}
module.exports=createHandler();
module.exports.test={cleanQuery,publicUrl,filter,verifiedUser,allowed,createHandler,wikipedia,queue};
