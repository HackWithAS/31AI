'use strict';
/* Only public-topic questions go to the same-origin search endpoint. Never send chat history. */
(function(root){
 const key='31ai-web-search-v16', legacyKey='31ai-web-search-v15', ttl=1000*60*60*24*3, cap=24;
 try{root.localStorage.removeItem(legacyKey);}catch{}
 const sensitive=/(?:@|https?:|\bwww\.|\b(?:my|meri|mera|mere|mujhe|our|hamara)\b|मेरा|मेरी|मेरे|मुझे|अपना|पासवर्ड|ओटीपी|\b(?:password|otp|verification code|api[ _-]?key|bearer|secret|access[ _-]?token|private[ _-]?key|aadhaar|aadhar|passport|credit card|debit card|bank account|phone number)\b|(?:\d[\s().-]*){7,}|\b[A-Za-z0-9_-]{29,}\b)/iu;
 function clean(value){
  if(typeof value!=='string'||value.length>260||sensitive.test(value))return '';
  const q=value.normalize('NFKC').trim().replace(/\s+/g,' ');
  return q.length>=4&&q.length<=200&&!sensitive.test(q)&&!/(?:\p{Nd}[\s().\p{Pd}\p{Cf}]*){7,}/u.test(q)&&/[\p{L}]/u.test(q)&&!/[<>\[\]{}\\]/.test(q)?q:'';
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
  en:['I found these excerpts from Google search results. I haven’t checked the full pages:','Saved excerpts from matching public sources. I haven’t checked the full pages:','Wikipedia results only (not a live Google search):'],
  hi:['Google खोज में ये अंश मिले। मैंने पूरे पेज नहीं जाँचे हैं:','मिलते-जुलते सार्वजनिक स्रोतों के सहेजे हुए अंश। मैंने पूरे पेज नहीं जाँचे हैं:','ये सिर्फ़ विकिपीडिया के परिणाम हैं, लाइव Google खोज नहीं:'],
  hinglish:['Google search mein ye excerpts mile. Maine poore pages check nahi kiye hain:','Matching public sources ke saved excerpts. Maine poore pages check nahi kiye hain:','Ye sirf Wikipedia results hain, live Google search nahi:']
 };
 function response(list,cached,language,provider='serper'){
  const w=wording[language]||wording.en;
  const shown=provider==='wikipedia'?list.slice(0,1):list;
  const text=shown.map(s=>{
   if(provider!=='wikipedia')return s.title+'\n'+s.snippet+'\n'+s.url;
   const sentence=s.snippet.match(/^.{12,}?[.!?।](?=\s|$)/u)?.[0];
   const excerpt=sentence|| (s.snippet.length>=155?s.snippet.replace(/\s+\S+$/u,'')+'…':s.snippet);
   return excerpt+'\n'+s.url;
  }).join('\n\n');
  return {text:w[cached?1:provider==='wikipedia'?2:0]+'\n\n'+text,sources:shown,cached,provider};
 }
 const timeSensitive=/(?:\b(?:today|yesterday|tomorrow|latest|current|live|price|weather|news|score|stock|vacanc(?:y|ies)|near me|release)\b|आज|अभी|मौसम|खबर|ताज़ा|ताज़ा)/iu;
 const wikiTokens=q=>q.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[];
 const wikiTerms=q=>[...new Set(wikiTokens(q).filter(x=>x.length>=2&&!/^(what|is|are|how|why|do|does|did|can|could|would|should|meaning|tell|about|the|me|of|for|explain|define|example|overview|kya|hai|hain|ka|ki|ke|matlab|bata|batao|kaise|क्या|कैसे|बताओ|बताइए|किसे|है|हैं|का|की|के|में)$/.test(x)))];
 async function wiki(q,lang){
  if(timeSensitive.test(q)||wikiTerms(q).length===0)return [];
  const code=lang==='hi'?'hi':'en', host=code+'.wikipedia.org';
  const u=new URL('https://'+host+'/w/api.php');
  const terms=wikiTerms(q);
  u.search=new URLSearchParams({origin:'*',action:'query',generator:'search',gsrsearch:terms.join(' '),gsrlimit:'4',gsrnamespace:'0',prop:'extracts',exintro:'1',explaintext:'1',exsentences:'2',format:'json',formatversion:'2'}).toString();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500);
  try{
   const res=await root.fetch(u.href,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});
   if(!res.ok)return [];
   const pages=(await res.json()).query?.pages;
   if(!Array.isArray(pages))return [];
   return sources(pages.slice().sort((a,b)=>(a.index||0)-(b.index||0)).filter(x=>{
    if(typeof x.title!=='string'||typeof x.extract!=='string')return false;
    const title=wikiTokens(x.title), evidence=new Set([...title,...wikiTokens(x.extract)]);
    return terms.some(t=>title.includes(t))&&terms.filter(t=>evidence.has(t)).length>=Math.ceil(terms.length*0.75);
   }).map(x=>({title:x.title,snippet:x.extract,url:'https://'+host+'/wiki/'+encodeURIComponent(x.title.replace(/ /g,'_'))})));
  }catch{return []}
  finally{clearTimeout(timeout)}
 }
 async function lookupDetailed(value,getToken,opts={}){
  const q=clean(value);
  if(opts.enabled===false)return {error:'disabled'};
  if(!q)return {error:'private_or_invalid'};
  if(typeof getToken!=='function')return {error:'sign_in'};
  try{
   const allowed=()=>opts.stillAllowed?.()!==false;
   if(!allowed())return {error:'disabled'};
   const token=await getToken();
   if(!allowed())return {error:'disabled'};
   if(typeof token!=='string'||!token)return {error:'sign_in'};
   const qKey=q.toLowerCase(),old=cache(),saved=old.find(r=>r.q===qKey);
   if(saved&&!opts.fresh)return response(sources(saved.s),true,opts.language,saved.provider);
   const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),9800);
   let problem='unavailable';
   try{
    const r=await root.fetch('/api/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
     body:JSON.stringify({query:q}),cache:'no-store',redirect:'error',signal:controller.signal});
    if(!allowed())return {error:'disabled'};
    if(r.ok){
     const payload=await r.json(), list=sources(payload.sources);
     if(!allowed())return {error:'disabled'};
     const provider=payload.provider==='wikipedia'?'wikipedia':'serper';
     if(list.length){
      if(payload.cacheable===true&&list.length>=2&&provider==='serper'&&!timeSensitive.test(q)){
       try{root.localStorage.setItem(key,JSON.stringify([{q:qKey,t:Date.now(),s:list,provider},...old.filter(x=>x.q!==qKey)].slice(0,cap)));}catch{}
      }
      return {...response(list,false,opts.language,provider),reviewQueued:payload.reviewQueued===true};
     }
     problem='no_results';
    }else{
     const payload=await r.json().catch(()=>null);
     problem=({400:'private_or_invalid',401:'sign_in',403:'sign_in',404:'unconfigured',429:'rate_limit'})[r.status]||
      (['unconfigured','provider','unavailable'].includes(payload?.error)?payload.error:'unavailable');
    }
   }catch{/* preview may not have the server function */}
   finally{clearTimeout(timeout)}
   // No authentication token, chat history, attachment, cookies or referrer leaves this origin.
   if(!allowed())return {error:'disabled'};
   if(opts.wikipediaFallback===true&&['unconfigured','provider','unavailable','no_results'].includes(problem)){
    const list=await wiki(q,opts.language);
    if(!allowed())return {error:'disabled'};
    if(list.length)return response(list,false,opts.language,'wikipedia');
   }
   return {error:problem};
  }catch{return {error:'unavailable'}}
 }
 async function lookup(value,getToken,opts={}){
  const result=await lookupDetailed(value,getToken,opts);
  return result.error?null:result;
 }
 const keyForMatch=t=>typeof t==='string'?t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim():'';
 let approved=new Map(),approvedAt=0,loading;
 function refreshKnowledge(){
  if(loading)return loading;
  if(Date.now()-approvedAt<60000)return Promise.resolve();
  const control=new AbortController(),timeout=setTimeout(()=>control.abort(),2500);
  loading=(async()=>{
   try{
    const data=await root.fetch('/api/knowledge',{credentials:'omit',cache:'no-store',redirect:'error',signal:control.signal});
    if(!data.ok){approved=new Map();return}
    const {items}=await data.json();if(!Array.isArray(items))return;
    const updated=new Map();
    for(const x of items.slice(0,120)){
     const q=keyForMatch(x?.question);
     if(!q||updated.has(q)||q.length>250||typeof x.answer!=='string'||!x.answer.trim()||x.answer.length>4000)continue;
     const urls=Array.isArray(x.sources)?x.sources.slice(0,3).flatMap(ref=>{
      const link=typeof ref==='string'?ref:ref?.url;
      return sources([{url:link,title:'Source',snippet:'Reference'}]).map(z=>z.url);
     }):[];
     updated.set(q,{reply:x.answer.trim()+(urls.length?'\n\nSources\n'+urls.join('\n'):''),source:'knowledge',intent:'owner-approved'});
    }
    approved=updated;
   }catch{approved=new Map() /* the bundled knowledge still works */}
   finally{approvedAt=Date.now();clearTimeout(timeout);loading=null}
  })();
  return loading;
 }
 function approvedReply(q){return Date.now()-approvedAt<120000?approved.get(keyForMatch(q)):undefined}
 function clearCache(){
  try{root.localStorage.removeItem(key);root.localStorage.removeItem(legacyKey);}catch{}
 }
 root.WebSearch31=Object.freeze({lookup,lookupDetailed,refreshKnowledge,approvedReply,clearCache,isPublicQuery:value=>!!clean(value)});
})(globalThis);
