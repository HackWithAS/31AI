(function(root){
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').trim().replace(/\s+/g,' ');
function validate(data){if(!Array.isArray(data)||data.length>500)throw Error('Expected an array of up to 500 FAQs');const ids=new Set();return data.map(r=>{if(!r||typeof r.id!=='string'||!/^[-\w]{1,80}$/.test(r.id)||ids.has(r.id))throw Error('Invalid or duplicate FAQ ID');ids.add(r.id);if(!Array.isArray(r.questions)||!r.questions.length||r.questions.length>20||r.questions.some(q=>typeof q!=='string'||!normalize(q)||q.length>300))throw Error('Each FAQ needs 1–20 questions, max 300 characters each');const answers={};for(const l of ['en','hi','hinglish']){const a=r.answers?.[l]??'';if(typeof a!=='string'||a.length>4000)throw Error('Invalid answer');answers[l]=a.trim()}if(!Object.values(answers).some(Boolean))throw Error('At least one answer required');return {id:r.id,questions:r.questions.map(q=>q.trim()),answers}})}
const stop=new Set('a an the is are your you what how can i please tell me ka ki ke hai hain kya aap mujhe batao'.split(' '));
const tokens=s=>[...new Set(normalize(s).split(' ').filter(w=>w&&!stop.has(w)))];
function match(q,rows){const n=normalize(q),a=tokens(q);if(!n)return null;let best=null,score=0,tie=false;for(const r of rows){let rs=0;for(const p of r.questions){const b=tokens(p);if(a.filter(w=>/^\d+$/.test(w)).join()!==b.filter(w=>/^\d+$/.test(w)).join())continue;let common=a.filter(w=>b.includes(w)).length;let v=n===normalize(p)?1: a.length&&b.length&&common>=2?common/Math.sqrt(a.length*b.length)*.95:0;rs=Math.max(rs,v)}if(rs>score){best=r;score=rs;tie=false}else if(rs===score&&rs>0)tie=true}return score>=.78&&!tie?{row:best,score}:null}
function answer(q,history,rows){let m=match(q,rows);if(!m&&/^(aur iska|aur uska|and this|what about it|और इसका)[?\s]*$/i.test(q.trim())){const prev=[...history].reverse().find(x=>x.sender==='bot');const r=rows.find(x=>'custom:'+x.id===prev?.intent);if(r)m={row:r,score:.8}}if(!m)return null;const l=/[\u0900-\u097f]/.test(q)?'hi':/\b(kya|hai|hain|aap|ka|ki|ke|kitne|kitna|mujhe|batao|aur|kab|hogi)\b/i.test(q)?'hinglish':'en';return {reply:m.row.answers[l]||m.row.answers.en||m.row.answers.hinglish||m.row.answers.hi,intent:'custom:'+m.row.id,source:'local',confidence:m.score}}
function checkDuplicates(data){
  const unique=new Map();
  for(const row of data)for(const q of row.questions){
    const k=q.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();
    if(unique.has(k)&&unique.get(k)!==row.id)throw Error('Duplicate question: '+q+'. Edit the existing FAQ.');
    unique.set(k,row.id);
  }
}
root.Training31={validate,match,answer,checkDuplicates};if(typeof module!=='undefined')module.exports=root.Training31;
})(globalThis);
