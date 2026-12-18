const $=s=>document.querySelector(s),box=$('#chat-box'),input=$('#user-input'),form=$('#chat-form'),B=document.body;
const rd=k=>{try{return localStorage.getItem(k)}catch{return null}},wr=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const welcome={text:'Hello! Welcome to 31AI. How can I assist you today?',sender:'bot'};
let history=[welcome],busy=false,typer,gt,tt,ct;
let note=null;
let cloud=false,display='',profile='guest', chats=[], active=null, limits={chats:50,messages:100};
const storeKey=()=> '31ai-v9:'+profile;
function persist(){if(cloud)return Cloud31.save({chats,active,limits});try{localStorage.setItem(storeKey(),JSON.stringify({chats,active,limits}))}catch{toast('Storage full or unavailable. Export your chat.')}}
function load(){
 try{const d=JSON.parse(rd(storeKey())||'{}');chats=Array.isArray(d.chats)?d.chats:[];limits=d.limits||{chats:50,messages:100}}
 catch{chats=[];limits={chats:50,messages:100}}
 home();
}
function home(){
 active=null;history=[{...welcome}];listChats();redraw();
}
function newChat(){
 if(busy)return;
 $('#filter').value='';home();
}
function startChat(){
 if(active)return true;
 if(chats.length>=limits.chats&&!confirm('Chat limit reached. Creating a new chat will delete the oldest chat. Continue?'))return false;
 active=crypto.randomUUID();history=[{...welcome}];
 chats.unshift({id:active,title:'New chat',messages:history});chats=chats.slice(0,limits.chats);
 return true;
}
function listChats(){updateTitle();const list=document.querySelector('#chatlist');list.replaceChildren();for(const c of chats){if(![c.title,...c.messages.map(m=>m.text)].join(' ').toLowerCase().includes($('#filter').value.toLowerCase()))continue;const row=document.createElement('div');const b=document.createElement('button');b.textContent=c.title;b.title=c.title;b.className=c.id===active?'selected':'';b.onclick=()=>{if(busy)return;active=c.id;history=c.messages;persist();listChats();redraw()};const r=document.createElement('button');r.textContent='✎';r.title='Rename chat';r.onclick=()=>{const n=prompt('Chat name',c.title);if(n?.trim()){c.title=n.trim().slice(0,80);persist();listChats()}};const d=document.createElement('button');d.textContent='×';d.title='Delete chat';d.onclick=()=>{if(busy||!confirm('Delete this chat?'))return;chats=chats.filter(x=>x.id!==c.id);if(!chats.length&&cloud)chats=[{id:crypto.randomUUID(),title:'New chat',messages:[{...welcome}]}];if(active===c.id)home();persist();listChats()};row.append(b,r,d);list.append(row)}if(!list.children.length)list.append(el('p','noresults','No matching chats'))}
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
 if(m.source){const g=el('span','tag '+m.source,m.source==='local'?'31AI engine':m.source==='web'?'Web sources':m.source==='ai'?'Legacy AI answer':'FAQ answer');if(m.intent)g.title='Topic: '+m.intent;meta.append(g)}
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
 updateTitle();removeNote();input.value='';grow();
 if(!empty)history.filter(m=>m.ts||m.text!==welcome.text).forEach(m=>render(m))
}
function add(m,anim){m.ts=Date.now();history.push(m);history=history.slice(-limits.messages);if(m.sender==="bot")save();render(m,anim)}
const lock=v=>document.querySelectorAll('#send,.topics button,#clear').forEach(b=>b.disabled=v);
async function send(v,again){
 const selectedNote=note;const text=v.trim();if(!text||busy||text.length>1000)return;if(!cloud&&(guestRemaining()===0||advancedPrompt31(text))){promptAuth(guestRemaining()===0?'Your 5 guest messages are used. Sign in to continue.':'Sign in to use 31AI for this detailed task.');return;}if(history.length>=limits.messages-2&&!confirm("Message limit reached soon. Oldest messages will be removed. Continue?"))return;busy=true;lock(true);
 if(note&&cloud&&!confirm('Your question and matching excerpts will be saved to Firebase. The file itself stays on this device. Continue?')){busy=false;lock(false);return}if(!startChat()){busy=false;lock(false);return}touchActivity();B.classList.toggle('empty',false);if(!again){if(!cloud)useGuestMessage();add({text,sender:'user'});input.value='';grow()}
 const t=el('div','row'),d=el('div','bubble dots');d.append(el('i'),el('i'),el('i'));t.append(el('span','av','31'),d);box.append(t);scroll();
 const sendAs=profile, activeWhenSent=active;
 try{await new Promise(resolve=>setTimeout(resolve,220));if(profile!==sendAs||active!==activeWhenSent){t.remove();return}let d=selectedNote?Tutor31.notes(selectedNote.text,text):Brain31.respond(text,history,display,KNOWLEDGE31);
  if(!selectedNote&&webEnabled()&&cloud&&d?.intent==='clarify'){
   try{const result=await window.WebSearch31?.lookup(text,()=>Cloud31.token(),{enabled:true,language:/[\u0900-\u097f]/.test(text)?'hi':/\b(kya|kaise|bhai|batao|hai)\b/i.test(text)?'hinglish':'en'});if(result?.text)d={reply:result.text,source:'web',intent:'web'}}catch{/* use local clarification */}
  }
  t.remove();if(profile!==sendAs||active!==activeWhenSent)return;add({text:d.reply,sender:'bot',source:d.source,intent:d.intent,...(Number.isFinite(d.value)?{value:d.value}:{})},true);while(box.children.length>history.filter(m=>m.ts||m.text!==welcome.text).length)box.firstChild.remove()}catch{t.remove();if(profile===sendAs&&active===activeWhenSent)add({text:'Unable to process this message. Please retry.',sender:'bot'})}finally{busy=false;lock(false);if(!matchMedia('(max-width:820px)').matches)input.focus()}}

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

$('#newchat').onclick=()=>newChat();$('#limits').onclick=()=>{if(busy)return;const c=prompt('Maximum conversations (1–50)',limits.chats);if(c===null)return;const m=prompt('Maximum messages per chat (10–100)',limits.messages);if(m===null)return;const a=Number(c),b=Number(m);if(!Number.isInteger(a)||a<1||a>50||!Number.isInteger(b)||b<10||b>100)return toast('Invalid limits');if(!confirm('Apply limits? Excess oldest chats and messages will be deleted.'))return;limits={chats:a,messages:b};chats=chats.slice(0,a);for(const x of chats)x.messages=x.messages.slice(-b);if(active&&!chats.some(x=>x.id===active)){active=null;history=[{...welcome}]}else if(active)history=chats.find(x=>x.id===active).messages;persist();listChats();redraw()};
$('#filter').oninput=listChats;
$('#help').href=window.supportURL;
const mode=$('#mode'),notice=$('#notice'),account=$('#account'),authDialog=$('#auth');
const embed=new URLSearchParams(location.search).get('embed')==='1';
const guestKey='31ai-v14-guest-messages';
let guestCount=Math.max(0,Math.min(5,parseInt(rd(guestKey),10)||0));
const guestRemaining=()=>Math.max(0,5-guestCount);
function advancedPrompt31(text){
 const value=text.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 return value.length>240||/^(?:search (?:the web|online)|web search|browse|look (?:it |this )?up|check (?:online|the website)|google (?:it|search)|google (?:pe|par) search|online (?:check|search)|(?:analy[sz]e|summari[sz]e) (?:my |this |the )?(?:file|attachment|pdf)|(?:create|write|generate|build) (?:me )?(?:(?:a|an|the) )?(?:pdf|website|presentation|report|app|spreadsheet))\b/.test(value);
}
function useGuestMessage(){guestCount=Math.min(5,guestCount+1);wr(guestKey,String(guestCount));updateSync()}
function updateSync(){
 $('#sync').textContent=cloud?'Signed in':'Guest · '+guestRemaining()+' of 5 messages left';
}
function promptAuth(message){
 notice.textContent=embed?message+' Open the full app to sign in.':message;
 showSignIn();
}
const authError=err=>({
 'auth/verification-required':'Verify your email using the link in your inbox, then sign in.',
 'auth/invalid-credential':'Email or password did not match.',
 'auth/popup-blocked':'Allow pop-ups for this site and try Google sign-in again.',
 'auth/popup-closed-by-user':'Google sign-in was closed. Try again when you’re ready.',
 'auth/unauthorized-domain':'This domain is not enabled for sign-in. Contact support.',
 'auth/email-already-in-use':'This email already has an account. Sign in instead.',
 'auth/account-exists-with-different-credential':'This email already has an account. Use your original sign-in method.',
 'auth/operation-not-allowed':'This sign-in method is not enabled. Contact support.',
 'auth/network-request-failed':'Could not connect. Check your internet and try again.',
 'auth/invalid-email':'Enter a valid email address.',
 'auth/weak-password':'Choose a stronger password.'
}[err?.code]||'Could not complete sign-in. Please try again.');
mode.onchange=()=>{
 const remote=mode.value==='cloud';
 $('#username').type=remote?'email':'text';
 $('#username').placeholder=remote?'Email address':'Username';
 $('#display').hidden=$('#forgot').hidden=!remote;
 notice.textContent=remote?'New email accounts must confirm their email before signing in.':'Local profile: only on this browser.';
 $('#autherror').textContent='';
};
mode.value='cloud';mode.onchange();
function showSignIn(){if(!authDialog.open)authDialog.showModal()}
function switchUI(){
 input.value='';grow();$('#filter').value='';$('#password').value='';
 account.textContent=display?display+' · Log out':'Sign in';
 updateSync();
 updateWebButton();
}
function applyCloud(data){
 cloud=true;display=data.name;profile='cloud:'+(data.uid||data.name);chats=data.chats;limits=data.limits||{chats:50,messages:100};
 switchUI();home();if(authDialog.open)authDialog.close();
}
function exitAccount(){
 cloud=false;profile='guest';display='';switchUI();load();
}
account.onclick=async()=>{
 if(busy)return;
 if(!display)return showSignIn();
 busy=true;document.querySelector('main').inert=$('#sidebar').inert=true;
 try{
  if(cloud&&!await Cloud31.logout())return;
  exitAccount();
 }catch{toast('Could not sign out. Please retry.')}
 finally{busy=false;document.querySelector('main').inert=$('#sidebar').inert=false}
};
$('#closeauth').onclick=()=>{if(!authWorking)authDialog.close()};
authDialog.addEventListener('cancel',e=>{if(authWorking)e.preventDefault()});
authDialog.onclose=()=>$('#password').value='';
$('#forgot').onclick=async()=>{
 const email=$('#username').value.trim();
 if(!email)return $('#autherror').textContent='Enter your email address first.';
 try{await Cloud31.reset(email);notice.textContent='If an account matches, check your inbox for a reset link.'}
 catch(e){$('#autherror').textContent=authError(e)}
};
let authWorking=false;
async function authAction(fn){
 if(authWorking)return;
 authWorking=true;
 if(embed){const app=new URL(location.href);app.searchParams.delete('embed');window.open(app.href,'_blank','noopener');authWorking=false;return}
 const controls=[...authDialog.querySelectorAll('button,input,select')];
 const original=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
 $('#autherror').textContent='';
 try{await fn()}catch(e){$('#autherror').textContent=authError(e)}
 finally{authWorking=false;controls.forEach((x,i)=>x.disabled=original[i])}
}
$('#googleauth')?.addEventListener('click',()=>authAction(async()=>applyCloud(await Cloud31.google())));
$('#authform').onsubmit=async e=>{
 e.preventDefault();
 const create=e.submitter?.value==='signup';
 const id=$('#username').value.trim(),pass=$('#password').value;
 await authAction(async()=>{
  const data=await Cloud31.login(id,pass,create,$('#display').value);
  if(data.verify){
   $('#password').value='';notice.textContent='Verification link sent. Verify your email, then come back and sign in.';
   return;
  }
  applyCloud(data);
 });
};

const v14Idle=5*60*1000;
let lastActivity=Date.now(), idleTimer;
function touchActivity(){
 lastActivity=Date.now();clearTimeout(idleTimer);
 idleTimer=setTimeout(checkIdle,v14Idle);
}
function checkIdle(){
 const wait=v14Idle-(Date.now()-lastActivity);
 clearTimeout(idleTimer);
 if(wait>0)idleTimer=setTimeout(checkIdle,wait);
 else if(busy)idleTimer=setTimeout(checkIdle,1000);
 else if(active)home();
}
for(const kind of ['pointerdown','keydown','input','touchstart'])addEventListener(kind,touchActivity,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkIdle()});

const webKey=()=> '31ai-web-search:'+profile;
const webEnabled=()=>cloud&&rd(webKey())==='on';
function updateWebButton(){
 const button=$('#v14Search');if(!button)return;
 button.setAttribute('aria-pressed',String(webEnabled()));
 button.title=webEnabled()?'Web search on for unknown public questions':'Enable optional web search';
}
const webButton=$('#v14Search');
if(webButton)webButton.onclick=()=>{
 if(!cloud)return promptAuth('Sign in to use web search.');
 if(!webEnabled()&&!confirm('For unknown public questions, 31AI can send the question to its web search provider. Don’t include personal or confidential details. Enable web search?'))return;
 wr(webKey(),webEnabled()?'off':'on');updateWebButton();
};
const mic=$('#v14Mic'),micStatus=$('#v14MicStatus');
if(mic){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 let recognition, micReady=false;
 const setMic=(on,label)=>{
  mic.setAttribute('aria-pressed',String(on));mic.title=label;mic.setAttribute('aria-label',label);
  if(micStatus)micStatus.textContent=label;
 };
 if(!Speech)setMic(false,'Voice input is not supported by this browser');
 mic.onclick=()=>{
  if(busy)return;
  if(!Speech)return toast('Voice input is not supported by this browser. You can still type.');
  if(recognition){try{recognition.stop()}catch{}return}
  if(!micReady){
   if(!confirm('Your browser may send audio to its speech recognition service. 31AI inserts the resulting text for you to review. Start voice input?'))return;
   micReady=true;
  }
  recognition=new Speech();const recognizer=recognition;
  recognizer.lang=(navigator.language||'en-IN').toLowerCase().startsWith('hi')?'hi-IN':'en-IN';
  recognizer.interimResults=false;recognizer.maxAlternatives=1;
  recognizer.onresult=e=>{
   if(recognition!==recognizer)return;
   const spoken=Array.from(e.results).filter(x=>x.isFinal).map(x=>x[0].transcript).join(' ');
   if(spoken){input.value=(input.value.trim()+' '+spoken).trim().slice(0,1000);
    input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
  };
  recognizer.onerror=()=>{toast('Voice input unavailable. Check microphone permission or type instead.');};
  recognizer.onend=()=>{if(recognition===recognizer)recognition=null;setMic(false,'Start voice input')};
  try{recognizer.start();setMic(true,'Stop voice input')}catch{recognition=null;setMic(false,'Start voice input');toast('Could not start voice input.')}
 };
}
async function bootAuth(){
 switchUI();touchActivity();
 if(embed)return;
 document.querySelector('main').inert=$('#sidebar').inert=true;
 try{
  const data=await Cloud31.restore();
  if(data)applyCloud(data);
  Cloud31.watchSignOut(()=>{if(cloud)exitAccount()});
 }catch{$('#autherror').textContent='Could not restore sign-in. Check your connection and try again.'}
 finally{document.querySelector('main').inert=$('#sidebar').inert=false}
}
function removeNote(){
 note=null;$('#notes').value='';$('#attachment').hidden=true;
 input.placeholder='Ask a question or paste your notes…';
}
$('#detach').onclick=removeNote;
$('#attach').onclick=()=>{if(!cloud)return promptAuth('Sign in to analyze a file.');$('#notes').click()};
$('#notes').onchange=async e=>{
 if(!cloud){removeNote();return}const file=e.target.files[0];if(!file)return;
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

void bootAuth();
