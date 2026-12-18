'use strict';
/* Only public-topic questions go to the same-origin search endpoint. Never send chat history. */
(function(root){
 const key='31ai-web-search-v14', ttl=1000*60*60*24*3, cap=24;
 const sensitive=/(?:@|https?:|\bwww\.|\b(?:my|meri|mera|mere|mujhe|our|hamara)\b|मेरा|मेरी|मेरे|मुझे|अपना|पासवर्ड|ओटीपी|\b(?:password|otp|verification code|api[ _-]?key|bearer|secret|access[ _-]?token|private[ _-]?key|aadhaar|aadhar|passport|credit card|debit card|bank account|phone number)\b|(?:\d[\s().-]*){7,}|\b[A-Za-z0-9_-]{29,}\b)/iu;
 function clean(value){
  if(typeof value!=='string'||value.length>260||sensitive.test(value))return '';
  const q=value.normalize('NFKC').trim().replace(/\s+/g,' ');
  return q.length>=4&&q.length<=200&&!sensitive.test(q)&&/[\p{L}]/u.test(q)&&!/[<>\[\]{}\\]/.test(q)?q:'';
 }
 function sources(value){
  if(!Array.isArray(value))return [];
  const safe=(s,length)=>typeof s==='string'?s.replace(/https?:\/\/\S+|[<>~*`\u0000-\u001f\u007f]/gi,' ').replace(/\s+/g,' ').trim().slice(0,length):'';
  return value.slice(0,3).flatMap(s=>{
   try{
    const url=new URL(s.url), title=safe(s.title,108), snippet=safe(s.snippet,155);
    if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash||url.search||
     !/^([a-z\d-]+\.)+[a-z]{2,24}$/i.test(url.hostname)||/[()]/.test(url.href)||
     /\.(?:local|internal|localhost|test|example|invalid|onion)$/i.test(url.hostname)||!title||!snippet)return [];
    return [{title,url:url.href,snippet}];
   }catch{return []}
  });
 }
 function cache(){
  try{
   const rows=JSON.parse(root.localStorage.getItem(key)||'[]');
   return Array.isArray(rows)?rows.filter(r=>r&&clean(r.q)===r.q&&Number.isFinite(r.t)&&r.t<=Date.now()&&Date.now()-r.t<ttl&&sources(r.s).length>=2).slice(0,cap):[];
  }catch{return []}
 }
 const wording={
  en:['I found these excerpts from Google search results. I haven’t checked the full pages:','Saved excerpts from matching public sources. I haven’t checked the full pages:'],
  hi:['Google खोज में ये अंश मिले। मैंने पूरे पेज नहीं जाँचे हैं:','मिलते-जुलते सार्वजनिक स्रोतों के सहेजे हुए अंश। मैंने पूरे पेज नहीं जाँचे हैं:'],
  hinglish:['Google search mein ye excerpts mile. Maine poore pages check nahi kiye hain:','Matching public sources ke saved excerpts. Maine poore pages check nahi kiye hain:']
 };
 function response(list,cached,language){
  const w=wording[language]||wording.en;
  return {text:w[cached?1:0]+'\n\n'+list.map(s=>s.title+'\n'+s.snippet+'\n'+s.url).join('\n\n'),sources:list,cached};
 }
 async function lookup(value,getToken,opts={}){
  const q=clean(value);
  if(!q||typeof getToken!=='function'||opts.enabled===false)return null;
  try{
   const token=await getToken();
   if(typeof token!=='string'||!token)return null;
   const qKey=q.toLowerCase(),old=cache(),saved=old.find(r=>r.q===qKey);
   if(saved)return response(sources(saved.s),true,opts.language);
   const controller=new AbortController();
   const timeout=setTimeout(()=>controller.abort(),9800);
   try{
    const r=await root.fetch('/api/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
     body:JSON.stringify({query:q}),cache:'no-store',redirect:'error',signal:controller.signal});
    if(!r.ok)return null;
    const payload=await r.json(),list=sources(payload.sources);
    if(!list.length)return null;
    if(payload.cacheable===true&&list.length>=2){
     try{root.localStorage.setItem(key,JSON.stringify([{q:qKey,t:Date.now(),s:list},...old].slice(0,cap)));}catch{}
    }
    return response(list,false,opts.language);
   }finally{clearTimeout(timeout);}
  }catch{return null}
 }
 function clearCache(){
  try{root.localStorage.removeItem(key);}catch{}
 }
 root.WebSearch31=Object.freeze({lookup,clearCache});
})(globalThis);
