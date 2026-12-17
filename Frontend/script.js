const $=s=>document.querySelector(s),box=$('#chat-box'),input=$('#user-input'),form=$('#chat-form'),B=document.body;
const rd=k=>{try{return localStorage.getItem(k)}catch{return null}},wr=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const welcome={text:'Hello! Welcome to 31AI. How can I assist you today?',sender:'bot'};
let history=[welcome],busy=false,typer,gt,tt,ct;
let note=null;
let cloud=false,display='',profile='guest', chats=[], active=null, limits={chats:50,messages:100};
const storeKey=()=> '31ai-v9:'+profile;
function persist(){if(cloud)return Cloud31.save({chats,active,limits});try{localStorage.setItem(storeKey(),JSON.stringify({chats,active,limits}))}catch{toast('Storage full or unavailable. Export your chat.')}}
function load(){try{const d=JSON.parse(rd(storeKey())||'{}');chats=Array.isArray(d.chats)?d.chats:[];active=d.active;limits=d.limits||{chats:50,messages:100}}catch{chats=[];active=null}if(!chats.some(c=>c.id===active))active=chats[0]?.id;if(!active)newChat(false);history=chats.find(c=>c.id===active).messages;listChats();redraw()}
function newChat(warn=true){if(busy)return;if(warn)$('#filter').value='';if(warn&&chats.length>=limits.chats-1&&!confirm('Chat limit nearly reached. At the limit, oldest chats will be deleted. Continue?'))return;active=crypto.randomUUID();history=[{...welcome}];chats.unshift({id:active,title:'New chat',messages:history});chats=chats.slice(0,limits.chats);persist();listChats();redraw()}
function listChats(){updateTitle();const list=document.querySelector('#chatlist');list.replaceChildren();for(const c of chats){if(![c.title,...c.messages.map(m=>m.text)].join(' ').toLowerCase().includes($('#filter').value.toLowerCase()))continue;const row=document.createElement('div');const b=document.createElement('button');b.textContent=c.title;b.title=c.title;b.className=c.id===active?'selected':'';b.onclick=()=>{if(busy)return;active=c.id;history=c.messages;persist();listChats();redraw()};const r=document.createElement('button');r.textContent='✎';r.title='Rename chat';r.onclick=()=>{const n=prompt('Chat name',c.title);if(n?.trim()){c.title=n.trim().slice(0,80);persist();listChats()}};const d=document.createElement('button');d.textContent='×';d.title='Delete chat';d.onclick=()=>{if(busy||!confirm('Delete this chat?'))return;chats=chats.filter(x=>x.id!==c.id);if(active===c.id){active=chats[0]?.id;if(!active){newChat(false);return}history=chats[0].messages;redraw()}persist();listChats()};row.append(b,r,d);list.append(row)}if(!list.children.length)list.append(el('p','noresults','No matching chats'))}
const save=()=>{const c=chats.find(c=>c.id===active);if(c){c.messages=history;if(c.title==='New chat')c.title=history.find(m=>m.sender==='user')?.text.slice(0,48)||c.title}persist();listChats()};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const hm=t=>t?new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'';
const scroll=()=>{box.scrollTop=box.scrollHeight};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2000)}
/* safe mini-markdown: **bold**, `code`, links, - lists (no innerHTML) */
function inline(p,s){s.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g).forEach(t=>{if(!t)return;if(t.startsWith('**')&&t.length>4)p.append(el('strong','',t.slice(2,-2)));else if(t[0]==='`'&&t.length>2)p.append(el('code','',t.slice(1,-1)));else if(/^https?:/.test(t)){const a=el('a','',t);a.href=t;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}else if(t.includes('HackwithAS')){const parts=t.split('HackwithAS');p.append(parts.shift());for(const part of parts){const a=el('a','','HackwithAS');a.href='https://hackwithas.in';a.target='_blank';a.rel='noopener';p.append(a,part)}}else p.append(t)})}
function md(text){
 const container=document.createDocumentFragment();
 text.split('~~~').forEach((part,i)=>{
 if(i%2)container.append(el('pre','',part.replace(/^python\n/,'').trimEnd()));
 else container.append(prose(part))
 });return container}
function prose(text){const f=document.createDocumentFragment();let ul=null;text.split('\n').forEach(l=>{const m=l.match(/^\s*[-*•]\s+(.*)/);if(m){if(!ul){ul=el('ul');f.append(ul)}const li=el('li');inline(li,m[1]);ul.append(li)}else{ul=null;if(l.trim()){const p=el('p');inline(p,l);f.append(p)}}});return f}
function render(m,anim){
 if(typer){clearInterval(typer);typer=null;const pending=box.querySelector("[data-pending]");if(pending){pending.replaceChildren(md(pending.dataset.pending));delete pending.dataset.pending}}
 const row=el('div','row '+m.sender),b=el('div','bubble'),wrap=el('div','wrap'),meta=el('div','meta');
 if(m.sender==='bot')row.append(el('span','av','31'));
 if(m.ts)meta.append(el('time','',hm(m.ts)));
 if(m.source){const g=el('span','tag '+m.source,m.source==='local'?'31AI engine':m.source==='ai'?'Legacy AI answer':'FAQ answer');if(m.intent)g.title='Topic: '+m.intent;meta.append(g)}
 if(m.sender==='bot'){const c=el('button','ghost','Copy');c.onclick=()=>navigator.clipboard?navigator.clipboard.writeText(m.text).then(()=>toast('Copied'),()=>toast('Copy failed')):toast('Please select the text to copy');meta.append(c)}
 wrap.append(b,meta);row.append(wrap);if(anim||busy)row.classList.add('arrive');box.append(row);
 if(anim&&m.sender==='bot'&&!motionOff()){
  let i=0;const full=m.text,done=()=>{delete b.dataset.pending;clearInterval(typer);typer=null;b.replaceChildren(md(full));scroll()};
  b.dataset.pending=full;typer=setInterval(()=>{i+=Math.max(3,Math.ceil(full.length/70));b.textContent=full.slice(0,i);scroll();if(i>=full.length)done()},16);b.onclick=()=>b.hasAttribute('data-pending')&&done();
 }else b.append(md(m.text));
 scroll();return row}
function updateTitle(){
 $('#title').textContent=chats.find(x=>x.id===active)?.title||'New chat';
}
function redraw(){
 clearInterval(typer);typer=null;box.replaceChildren();
 const empty=!history.some(m=>m.sender==='user');
 B.classList.toggle('empty',empty);
 $('#hello').textContent=display?'Welcome, '+display:'Welcome to 31AI';
 updateTitle();removeNote();input.value='';grow();
 if(!empty)history.filter(m=>m.ts||m.text!==welcome.text).forEach(m=>render(m))
}
function add(m,anim){m.ts=Date.now();history.push(m);history=history.slice(-limits.messages);if(m.sender==="bot")save();render(m,anim)}
const lock=v=>document.querySelectorAll('#send,.topics button,#clear').forEach(b=>b.disabled=v);
async function send(v,again){
 const selectedNote=note;const text=v.trim();if(!text||busy||text.length>1000)return;if(history.length>=limits.messages-2&&!confirm("Message limit reached soon. Oldest messages will be removed. Continue?"))return;busy=true;lock(true);
 if(note&&cloud&&!confirm('Your question and matching excerpts will be saved to Firebase. The file itself stays on this device. Continue?')){busy=false;lock(false);return}B.classList.toggle('empty',false);if(!again){add({text,sender:'user'});input.value='';grow()}
 const t=el('div','row'),d=el('div','bubble dots');d.append(el('i'),el('i'),el('i'));t.append(el('span','av','31'),d);box.append(t);scroll();
 try{await new Promise(resolve=>setTimeout(resolve,220));const d=selectedNote?Tutor31.notes(selectedNote.text,text):personal(text,display,history)||Tutor31.ask(text,history,KNOWLEDGE31)||Training31.answer(text,history,window.KNOWLEDGE31||[])||Assistant31.reply(text,history)||fallback31(text);t.remove();add({text:d.reply,sender:'bot',source:d.source,intent:d.intent},true);while(box.children.length>history.filter(m=>m.ts||m.text!==welcome.text).length)box.firstChild.remove()}catch{t.remove();add({text:'Unable to process this message. Please retry.',sender:'bot'})}finally{busy=false;lock(false);if(!matchMedia('(max-width:820px)').matches)input.focus()}}

function grow(){input.style.height='auto';input.style.height=Math.min(input.scrollHeight,140)+'px';$('#count').textContent=input.value.length>800?input.value.length+'/1000':''}
input.addEventListener('input',grow);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}});
form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
document.querySelectorAll('.topics button').forEach(b=>b.onclick=()=>send(b.dataset.q));
addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();if(!matchMedia('(max-width:820px)').matches)input.focus()}});
box.addEventListener('scroll',()=>{$('#down').hidden=box.scrollHeight-box.scrollTop-box.clientHeight<200});
$('#down').onclick=scroll;
/* theme: follows system until the user picks one */
const setTheme=d=>{B.classList.toggle('dark',d);$('meta[name=theme-color]').content=d?'#10151f':'#fafbfe'},st=rd('31ai-theme');
setTheme(st?st==='dark':matchMedia('(prefers-color-scheme:dark)').matches);
$('#theme').onclick=()=>{
 const d=!B.classList.contains('dark');
 const apply=()=>{setTheme(d);wr('31ai-theme',d?'dark':'light')};
 if(document.startViewTransition&&!motionOff())document.startViewTransition(apply);else apply()
};
$('#export').onclick=()=>{const t=history.map(m=>`[${hm(m.ts)||'--'}] ${m.sender==='user'?'You':'31AI'}: ${m.text}`).join('\n\n'),a=el('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='31ai-chat.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Chat exported')};
$('#clear').onclick=()=>{if(!busy&&confirm('Clear all messages in this chat?')){history=[welcome];save();redraw();toast('Conversation cleared')}};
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
 account.textContent=display?display+' · Logout':'Sign in / Sign up';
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

function removeNote(){
 note=null;$('#notes').value='';$('#attachment').hidden=true;
 input.placeholder='Ask a question or paste your notes…';
}
$('#detach').onclick=removeNote;
$('#attach').onclick=()=>$('#notes').click();
$('#notes').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 if(file.size>250000||!/\.(txt|md)$/i.test(file.name)){toast('Use a .txt or .md file up to 250 KB.');removeNote();return}
 const scope=[active,profile,display];
 try{
  const text=await file.text();
  if(scope.join()!==[active,profile,display].join())return;
  if(!text.trim())throw Error();
  note={text};$('#attachment').hidden=false;
  $('#attachment span').textContent='Searching '+file.name+' · Remove to exit';
  input.placeholder='Type a keyword or “Summarize”';input.focus();
 }catch{removeNote();toast('Choose a readable, non-empty text file.')}
};
$('#guide').onclick=()=>$('#commands').showModal();
$('#dismiss').onclick=()=>$('#commands').close();
document.querySelectorAll('#commands button:not(#dismiss)').forEach(b=>b.onclick=()=>{
 $('#commands').close();removeNote();input.value=b.textContent;grow();input.focus()
});
const narrow=()=>matchMedia('(max-width:820px)').matches;
function drawer(visible){
 B.classList.toggle('drawer',narrow()&&visible);
 B.classList.toggle('closed',!narrow()&&!visible);
 $('main').inert=narrow()&&visible;
 if(narrow()&&visible)$('#collapse').focus();
}
$('#collapse').onclick=$('#shade').onclick=()=>drawer(false);
$('#open').onclick=()=>drawer(true);
$('#quicknew').onclick=()=>newChat();
$('#sidebar').addEventListener('click',e=>{
 if(narrow()&&e.target.closest('#chatlist button:first-child,#newchat,#account,#help'))drawer(false)
});
addEventListener('resize',()=>{if(!narrow()&&B.classList.contains('drawer'))drawer(true)});
addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&narrow())drawer(false);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='i'){e.preventDefault();newChat();if(narrow())drawer(false);input.focus()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();drawer(true);$('#filter').focus()}
});

function motionOff(){return rd('31ai-motion')==='calm'||matchMedia('(prefers-reduced-motion:reduce)').matches}
function appearance(){
 const palette=rd('31ai-palette')||'blue',motion=rd('31ai-motion')||'full';
 B.dataset.palette=palette;
 B.classList.toggle('calm',motion==='calm');
 for(const id of ['blue','slate','copper','full','calm']){
  const button=$('#'+id);
  button.setAttribute('aria-pressed',String(id===palette||id===motion));
  button.onclick=()=>{wr(['full','calm'].includes(id)?'31ai-motion':'31ai-palette',id);appearance()}
 }
}
$('#look').onclick=()=>$('#appearance').showModal();
$('#lookdone').onclick=()=>$('#appearance').close();
appearance();
form.addEventListener('input',()=>form.classList.toggle('ready',input.value.trim().length>0));
form.addEventListener('submit',()=>form.classList.toggle('ready',false));
