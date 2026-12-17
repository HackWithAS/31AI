const $=s=>document.querySelector(s),box=$('#chat-box'),input=$('#user-input'),form=$('#chat-form'),B=document.body;
const rd=k=>{try{return localStorage.getItem(k)}catch{return null}},wr=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const welcome={text:'Hello! Welcome to 31AI. How can I assist you today?',sender:'bot'};
let history=[welcome],busy=false,typer,gt,tt,ct;
let cloud=false,display='',profile='guest', chats=[], active=null, limits={chats:50,messages:100};
const storeKey=()=> '31ai-v9:'+profile;
function persist(){if(cloud)return Cloud31.save({chats,active,limits});try{localStorage.setItem(storeKey(),JSON.stringify({chats,active,limits}))}catch{toast('Storage full or unavailable. Export your chat.')}}
function load(){try{const d=JSON.parse(rd(storeKey())||'{}');chats=Array.isArray(d.chats)?d.chats:[];active=d.active;limits=d.limits||{chats:50,messages:100}}catch{chats=[];active=null}if(!chats.some(c=>c.id===active))active=chats[0]?.id;if(!active)newChat(false);history=chats.find(c=>c.id===active).messages;listChats();redraw()}
function newChat(warn=true){if(busy)return;if(warn&&chats.length>=limits.chats-1&&!confirm('Chat limit nearly reached. At the limit, oldest chats will be deleted. Continue?'))return;active=crypto.randomUUID();history=[{...welcome}];chats.unshift({id:active,title:'New chat',messages:history});chats=chats.slice(0,limits.chats);persist();listChats();redraw()}
function listChats(){const list=document.querySelector('#chatlist');list.replaceChildren();for(const c of chats){if(![c.title,...c.messages.map(m=>m.text)].join(' ').toLowerCase().includes($('#filter').value.toLowerCase()))continue;const row=document.createElement('div');const b=document.createElement('button');b.textContent=c.title;b.className=c.id===active?'selected':'';b.onclick=()=>{if(busy)return;active=c.id;history=c.messages;persist();listChats();redraw()};const r=document.createElement('button');r.textContent='✎';r.title='Rename';r.onclick=()=>{const n=prompt('Chat name',c.title);if(n?.trim()){c.title=n.trim().slice(0,80);persist();listChats()}};const d=document.createElement('button');d.textContent='×';d.title='Delete';d.onclick=()=>{if(busy||!confirm('Delete this chat?'))return;chats=chats.filter(x=>x.id!==c.id);if(active===c.id){active=chats[0]?.id;if(!active){newChat(false);return}history=chats[0].messages;redraw()}persist();listChats()};row.append(b,r,d);list.append(row)}}
const save=()=>{const c=chats.find(c=>c.id===active);if(c){c.messages=history;if(c.title==='New chat')c.title=history.find(m=>m.sender==='user')?.text.slice(0,48)||c.title}persist();listChats()};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const hm=t=>t?new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'';
const scroll=()=>{box.scrollTop=box.scrollHeight};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2000)}
/* safe mini-markdown: **bold**, `code`, links, - lists (no innerHTML) */
function inline(p,s){s.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g).forEach(t=>{if(!t)return;if(t.startsWith('**')&&t.length>4)p.append(el('strong','',t.slice(2,-2)));else if(t[0]==='`'&&t.length>2)p.append(el('code','',t.slice(1,-1)));else if(/^https?:/.test(t)){const a=el('a','',t);a.href=t;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}else if(t.includes('HackwithAS')){const parts=t.split('HackwithAS');p.append(parts.shift());for(const part of parts){const a=el('a','','HackwithAS');a.href='https://hackwithas.in';a.target='_blank';a.rel='noopener';p.append(a,part)}}else p.append(t)})}
function md(text){const f=document.createDocumentFragment();let ul=null;text.split('\n').forEach(l=>{const m=l.match(/^\s*[-*•]\s+(.*)/);if(m){if(!ul){ul=el('ul');f.append(ul)}const li=el('li');inline(li,m[1]);ul.append(li)}else{ul=null;if(l.trim()){const p=el('p');inline(p,l);f.append(p)}}});return f}
function render(m,anim){
 if(typer){clearInterval(typer);typer=null;const pending=box.querySelector("[data-pending]");if(pending){pending.replaceChildren(md(pending.dataset.pending));delete pending.dataset.pending}}
 const row=el('div','row '+m.sender),b=el('div','bubble'),wrap=el('div','wrap'),meta=el('div','meta');
 if(m.sender==='bot')row.append(el('span','av','31'));
 if(m.ts)meta.append(el('time','',hm(m.ts)));
 if(m.source){const g=el('span','tag '+m.source,m.source==='local'?'31AI engine':m.source==='ai'?'Legacy AI answer':'FAQ answer');if(m.intent)g.title='Topic: '+m.intent;meta.append(g)}
 if(m.sender==='bot'){const c=el('button','ghost','Copy');c.onclick=()=>navigator.clipboard?navigator.clipboard.writeText(m.text).then(()=>toast('Copied'),()=>toast('Copy failed')):toast('Please select the text to copy');meta.append(c)}
 wrap.append(b,meta);row.append(wrap);box.append(row);
 if(anim&&m.sender==='bot'&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let i=0;const full=m.text,done=()=>{delete b.dataset.pending;clearInterval(typer);typer=null;b.replaceChildren(md(full));scroll()};
  b.dataset.pending=full;typer=setInterval(()=>{i+=Math.max(3,Math.ceil(full.length/70));b.textContent=full.slice(0,i);scroll();if(i>=full.length)done()},16);b.onclick=()=>b.hasAttribute('data-pending')&&done();
 }else b.append(md(m.text));
 scroll();return row}
const greet=['Hello','नमस्ते','Namaste'];
function hero(){const h=el('div','hero'),g=el('h2','greet in',greet[0]+(display?', '+display:''));let i=0;
 gt=setInterval(()=>{g.classList.remove('in');void g.offsetWidth;g.textContent=greet[++i%3]+(display?', '+display:'');g.classList.add('in')},2800);
 h.append(el('div','bigmark','31'),g,el('p','','Study a topic, summarize text or try a calculation.'));return h}
function redraw(){clearInterval(typer);clearInterval(gt);box.replaceChildren();
 if(!history.some(m=>m.sender==='user'))box.append(hero());else history.filter(m=>m.ts||m.text!==welcome.text).forEach(m=>render(m))}
function add(m,anim){m.ts=Date.now();history.push(m);history=history.slice(-limits.messages);if(m.sender==="bot")save();render(m,anim)}
const lock=v=>document.querySelectorAll('#send,.topics button,#clear').forEach(b=>b.disabled=v);
async function send(v,again){
 const text=v.trim();if(!text||busy||text.length>1000)return;if(history.length>=limits.messages-2&&!confirm("Message limit reached soon. Oldest messages will be removed. Continue?"))return;busy=true;lock(true);
 if(!again){clearInterval(gt);box.querySelector('.hero')?.remove();add({text,sender:'user'});input.value='';grow()}
 const t=el('div','row'),d=el('div','bubble dots');d.append(el('i'),el('i'),el('i'));t.append(el('span','av','31'),d);box.append(t);scroll();
 try{await new Promise(resolve=>setTimeout(resolve,220));const d=personal(text,display,history)||Training31.answer(text,history,window.KNOWLEDGE31||[])||Assistant31.reply(text,history)||fallback31(text);t.remove();add({text:d.reply,sender:'bot',source:d.source,intent:d.intent},true);while(box.children.length>history.filter(m=>m!==welcome&&!(!m.ts&&m.text===welcome.text)).length)box.firstChild.remove()}catch{t.remove();add({text:'Unable to process this message. Please retry.',sender:'bot'})}finally{busy=false;lock(false);input.focus()}}

function grow(){input.style.height='auto';input.style.height=Math.min(input.scrollHeight,140)+'px';$('#count').textContent=input.value.length>800?input.value.length+'/1000':''}
input.addEventListener('input',grow);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}});
form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
document.querySelectorAll('.topics button').forEach(b=>b.onclick=()=>send(b.textContent));
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();input.focus()}});
box.addEventListener('scroll',()=>{$('#down').hidden=box.scrollHeight-box.scrollTop-box.clientHeight<200});
$('#down').onclick=scroll;
/* theme: follows system until the user picks one */
const setTheme=d=>{B.classList.toggle('dark',d);$('meta[name=theme-color]').content=d?'#090c1d':'#eceefa'},st=rd('31ai-theme');
setTheme(st?st==='dark':matchMedia('(prefers-color-scheme:dark)').matches);
$('#theme').onclick=()=>{const d=!B.classList.contains('dark');setTheme(d);wr('31ai-theme',d?'dark':'light')};
$('#export').onclick=()=>{const t=history.map(m=>`[${hm(m.ts)||'--'}] ${m.sender==='user'?'You':'31AI'}: ${m.text}`).join('\n\n'),a=el('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='31ai-chat.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Chat exported')};
$('#clear').onclick=e=>{if(busy)return;const b=e.currentTarget;
 if(b.dataset.arm){clearTimeout(ct);delete b.dataset.arm;b.textContent='Clear';history=[welcome];save();redraw();toast('Conversation cleared')}
 else{b.dataset.arm=1;b.textContent='Tap again to clear';ct=setTimeout(()=>{delete b.dataset.arm;b.textContent='Clear'},3000)}};
/* Voice recognition is deliberately disabled: browser speech services may use external AI. */
$('#mic').hidden=true;$('#lang').hidden=true;
$('#status').dataset.s='ok';$('#status b').textContent='Local engine';load();
if(new URLSearchParams(location.search).get('embed')==='1')B.classList.add('embed');

$('#newchat').onclick=()=>newChat();$('#limits').onclick=()=>{if(busy)return;const c=prompt('Maximum conversations (1–50)',limits.chats);if(c===null)return;const m=prompt('Maximum messages per chat (10–100)',limits.messages);if(m===null)return;const a=Number(c),b=Number(m);if(!Number.isInteger(a)||a<1||a>50||!Number.isInteger(b)||b<10||b>100)return toast('Invalid limits');if(!confirm('Apply limits? Excess oldest chats and messages will be deleted.'))return;limits={chats:a,messages:b};chats=chats.slice(0,a);for(const x of chats)x.messages=x.messages.slice(-b);if(!chats.some(x=>x.id===active))active=chats[0].id;history=chats.find(x=>x.id===active).messages;persist();listChats();redraw()};
function fallback31(q){
 const d=Engine31.reply(q,history,window.BUSINESS31||{});
 if(['greeting','thanks','goodbye'].includes(d.intent))return d;
 if(/^(who are you|tum kaun ho|आप कौन हैं|your name|तुम्हारा नाम क्या है|31ai)$/i.test(q.trim().replace(/[?।]/g,'')))return {reply:'I am 31AI, a personal study assistant. HackwithAS',intent:'identity',source:'local'};
 return {reply:/[\u0900-\u097f]/.test(q)?'मेरे पास इसका भरोसेमंद उत्तर नहीं है। Help लिखकर उपलब्ध विकल्प देखें।':/\b(hai|kya|bhai|batao)\b/i.test(q)?'Iska verified answer mere paas nahi hai. Help type karke options dekhein.':'I don’t have a reliable answer for this yet. Try a shorter topic or type Help.',intent:'unknown',source:'local'};
}
$('#filter').oninput=listChats;
$('#help').href=window.supportURL;
const mode=$('#mode'),notice=$('#notice'),account=$('#account');
if(!window.firebaseConfig)mode.value='local';
mode.onchange=()=>{
 const remote=mode.value==='cloud';
 $('#username').type=remote?'email':'text';
 $('#username').placeholder=remote?'Email':'Username';
 $('#display').hidden=$('#forgot').hidden=!remote;
 notice.textContent=remote?'Cloud chats save to Firebase. Sign in again after refresh.':'Only on this browser. Local chats are unencrypted.';
 $('#autherror').textContent='';
};
mode.onchange();
function switchUI(){
 input.value='';grow();$('#filter').value='';$('#password').value='';
 account.textContent=display?display+' · Logout':'Login / Signup';
 $('#sync').textContent=cloud?'Firebase · Signed in':display?'Local profile':'Guest · This browser';
}
account.onclick=async()=>{
 if(busy)return;
 if(!display)return $('#auth').showModal();
 busy=true;document.querySelector('main').inert=$('#sidebar').inert=true;
 try{
  if(cloud&&!await Cloud31.logout())return;
  cloud=false;profile='guest';display='';switchUI();load();
 }finally{busy=false;document.querySelector('main').inert=$('#sidebar').inert=false}
};
$('#closeauth').onclick=()=>$('#auth').close();
$('#auth').onclose=()=>$('#password').value='';
$('#forgot').onclick=async()=>{try{await Cloud31.reset($('#username').value);notice.textContent='Check your inbox for a reset link.'}catch(e){notice.textContent=e.code||e.message}};
$('#authform').onsubmit=async e=>{
 e.preventDefault();const create=e.submitter?.value==='signup',remote=mode.value==='cloud';
 const id=$('#username').value.trim(),pass=$('#password').value;
 $('#auth').oncancel=e=>e.preventDefault();
 const controls=[...e.target.querySelectorAll('button,input,select')];controls.forEach(x=>x.disabled=true);
 try{
  if(remote){
   const data=await Cloud31.login(id,pass,create,$('#display').value);
   cloud=true;display=data.name;chats=data.chats;active=data.active;limits=data.limits||{chats:50,messages:100};
   switchUI();
   if(!chats.length)newChat(false);
   else{history=chats.find(c=>c.id===active).messages;listChats();redraw()}
  }else{
   if(['guest','__proto__'].includes(id.toLowerCase()))throw Error('Choose a different username.');
   profile=await Accounts31.login(id,pass,create);display=profile;switchUI();load()
  }
  $('#auth').close();
 }catch(err){$('#autherror').textContent=err.code||err.message}
 finally{controls.forEach(x=>x.disabled=false);$('#auth').oncancel=null}
};
