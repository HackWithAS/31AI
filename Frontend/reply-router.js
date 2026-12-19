// Shared offline entry point and response shape. No network, storage or UI here.
const Reply31=(()=>{
 const sources=new Set(['local','notes','knowledge','web','unavailable']);
 const providers=new Set(['serper','wikipedia']);
 function normalize(answer){
  const reply=typeof answer?.reply==='string'?answer.reply.trim():'';
  if(!reply)return {reply:'I couldn’t prepare an answer. Please try rephrasing.',intent:'unavailable',source:'unavailable'};
  const source=sources.has(answer.source)?answer.source:'local';
  const intent=typeof answer.intent==='string'&&/^[\w:-]{1,100}$/.test(answer.intent)?answer.intent:'chat';
  return {reply,intent,source,
   ...(Number.isFinite(answer.value)?{value:answer.value}:{}),
   ...(typeof answer.confidence==='number'&&answer.confidence>=0&&answer.confidence<=1?{confidence:answer.confidence}:{}),
   ...(source==='web'&&providers.has(answer.provider)?{provider:answer.provider}:{}),
   ...(source==='web'&&answer.cached===true?{cached:true}:{})};
 }
 function local({text,history=[],name='',rows=globalThis.KNOWLEDGE31,noteText}){
  if(typeof noteText==='string')return normalize({...Tutor31.notes(noteText,text),source:'notes'});
  return normalize(Brain31.respond(text,history,name,rows));
 }
 function label({source,provider}){
  if(source==='web')return provider==='wikipedia'?'Wikipedia':provider==='serper'?'Google search excerpts':'Web sources';
  const labels={local:'31AI engine',notes:'Attached notes',knowledge:'Owner-approved',ai:'Legacy AI answer',unavailable:'No source'};
  return Object.hasOwn(labels,source)?labels[source]:'FAQ answer';
 }
 function details(message){
  const {source,provider,cached}=message;
  if(source==='notes')return 'Based on text in your attached notes. Web search was not used for this answer.';
  if(source==='knowledge')return 'From a shared answer published by the owner. This was not a fresh search.';
  if(source==='unavailable')return 'No source could be used to answer this request.';
  if(source==='web'){
   if(cached===true)return 'Based on saved excerpts, not a new search. Check the linked pages for current details.';
   if(provider==='wikipedia')return 'Wikipedia reference results, not a live Google search.';
   if(provider==='serper')return 'Excerpts from Google search results. The full linked pages were not checked.';
   return 'Recorded as web-based. This message does not name its provider.';
  }
  if(source==='local')return message.intent==='calculation'?'Calculated on this device. No web source used.':'From the built-in 31AI engine. No web source used for this answer.';
  return '';
 }
 function canCheckKnowledge(answer){
  return !['unavailable','notes'].includes(answer.source)&&!['greeting','calculation'].includes(answer.intent)&&!Number.isFinite(answer.value);
 }
 return {local,normalize,label,details,canCheckKnowledge};
})();
