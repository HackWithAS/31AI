const $=s=>document.querySelector(s), key='31ai-v11-draft';let rows=Training31.validate(globalThis.KNOWLEDGE31||[]),editing=null;const status=m=>$('#status').textContent=m;
const session=$('meta[name=session31]')?.content;
let revision=$('meta[name=rev31]')?.content,saving=false;
$('#connection').textContent=session?'Connected to Frontend/knowledge.js • Save FAQ writes to disk':'Draft mode • For direct saves run node train.cjs and open http://127.0.0.1:3131/admin.html';
if(!session)try{const saved=localStorage.getItem('31ai-v13-draft');if(saved)rows=Training31.validate(JSON.parse(saved))}catch{status('Could not load draft.')}
async function persist(next){
 if(saving)return;
 saving=true;document.querySelector('.layout').inert=true;
 try{
  const data=Training31.validate(next);
  Training31.checkDuplicates(data);
  if(session){
   const r=await fetch('/save',{method:'POST',headers:{'Content-Type':'application/json','X-Training-Key':session},body:JSON.stringify({revision,rows:data})});
   const reply=await r.text();if(!r.ok)throw Error(reply);
   revision=reply;status('Saved to Frontend/knowledge.js. Refresh the local chat. Commit and push when ready.');
  }else{localStorage.setItem('31ai-v13-draft',JSON.stringify(data));status('Local draft saved. Export knowledge.js to publish.')}
  rows=data;render();reset();
 }catch(e){status('Save failed. '+e.message)}
 finally{saving=false;document.querySelector('.layout').inert=false}
}
function studioConfirm(message){
 const dialog=$('#studio-dialog');
 if(dialog.open)return Promise.resolve(false);
 $('#studio-dialog-text').textContent=message;dialog.returnValue='cancel';
 return new Promise(resolve=>{dialog.addEventListener('close',()=>resolve(dialog.returnValue==='confirm'),{once:true});dialog.showModal()});
}
function reset(){editing=null;$('#editor').reset();$('#heading').textContent='Train a new FAQ'}
function render(){$('#total').textContent=rows.length;$('#variants').textContent=rows.reduce((n,r)=>n+r.questions.length,0);const list=$('#list');list.replaceChildren();const q=$('#search').value.toLowerCase();for(const r of rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q))){const d=document.createElement('div');d.className='faq';const title=document.createElement('strong');title.textContent=r.questions.join(' / ');const p=document.createElement('p');p.textContent=Object.values(r.answers).find(Boolean);d.append(title,p);for(const action of ['Edit','Delete']){const b=document.createElement('button');b.textContent=action;b.onclick=async()=>{if(action==='Edit'){editing=r.id;$('#questions').value=r.questions.join('\n');for(const l of ['en','hi','hinglish'])$('#'+l).value=r.answers[l];$('#heading').textContent='Edit FAQ';$('#questions').focus()}else if(await studioConfirm('Delete this FAQ from the draft?')){persist(rows.filter(x=>x.id!==r.id));if(editing===r.id)reset()}};d.append(b)}list.append(d)}if(!list.children.length)list.textContent='No matching custom FAQs.'}
$('#editor').onsubmit=e=>{e.preventDefault();try{const r={id:editing||('faq-'+Date.now()+'-'+Math.random().toString(36).slice(2,9)),questions:$('#questions').value.split('\n').map(x=>x.trim()).filter(Boolean),answers:Object.fromEntries(['en','hi','hinglish'].map(l=>[l,$('#'+l).value]))};persist([...rows.filter(x=>x.id!==r.id),r])}catch(err){status(err.message)}};
$('#reset').onclick=reset;$('#search').oninput=render;
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('#export').onclick=()=>download('31ai-knowledge.json',JSON.stringify(rows,null,2),'application/json');$('#publish').onclick=()=>download('knowledge.js','globalThis.KNOWLEDGE31 = '+JSON.stringify(rows,null,2).replace(/</g,'\\u003c')+';\n','text/javascript');
$('#import').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>8_000_000)throw Error('File too large');const next=Training31.validate(JSON.parse(await f.text()));if(await studioConfirm('Replace all local custom FAQs with '+next.length+' imported FAQs?')){persist(next)}}catch(err){status('Import rejected: '+err.message)}finally{e.target.value=''}};
$('#test').onsubmit=e=>{e.preventDefault();const q=$('#query').value;const r=Brain31.respond(q,[],"",rows);$('#result').textContent=r.reply+'\n\nTopic: '+r.intent+(r.confidence?' · Match score: '+Math.round(r.confidence*100)+'%':'')};render();
