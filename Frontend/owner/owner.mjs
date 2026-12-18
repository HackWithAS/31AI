/* Private owner UI. All permissions are enforced by the same-origin knowledge API. */
export function sourceURL(value){
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||u.port||!/^([a-z0-9-]+\.)+[a-z]{2,24}$/i.test(u.hostname))return '';
  u.hash='';return u.href;
 }catch{return ''}
}
export function prettyError(error){
 return ({
  unconfigured:'The knowledge service is not configured. The owner should check the Vercel environment variables.',
  forbidden:'This Firebase account is not on the owner allowlist.',
  sign_in:'Sign in again with a verified account.',
  rate_limit:'Too many requests. Wait a moment and try again.',
  capacity:'The knowledge store is full. Review existing entries before adding more.',
  oversize:'This entry is too long. Shorten your question or answer.',
  provider:'The service could not finish the request. Try again later.',
  unavailable:'The knowledge service is unavailable. Refresh and try again.',
  invalid:'Check your question, answer and their lengths, then retry.',
  not_found:'This item was already handled or removed. Refresh the list.',
  'auth/invalid-email':'Enter a valid email address.',
  'auth/invalid-credential':'The email and password did not match.',
  'auth/unauthorized-domain':'Add this hostname to Firebase Authentication Authorized domains.',
  'auth/operation-not-allowed':'Enable the sign-in method in Firebase Authentication.',
  'auth/network-request-failed':'Could not reach Firebase. Check your connection.',
  'auth/popup-blocked':'Allow the Google sign-in window for this site.',
  'auth/popup-closed-by-user':'The Google sign-in window was closed.',
  'auth/verification-required':'Open the verification link from your original 31AI account before signing in here.',
  'owner/no-config':'Firebase Web app configuration is missing. See the owner setup guide.',
  'owner/session-changed':'Your sign-in changed. Open the workspace again.'
 })[error?.code]||'Could not finish the request. Please try again.';
}
export function mutationFor(mode,{id,question,answer},publish){
 const clean=s=>typeof s==='string'?s.trim():'';
 if(mode==='review')return {action:'accept',id,answer:clean(answer)};
 const payload={action:'upsert',question:clean(question),answer:clean(answer),published:!!publish};
 if(id)payload.id=id;
 return payload;
}
function coded(code){return Object.assign(new Error(code),{code})}

export async function adminRequest(user,payload,request=fetch){
 if(!user?.emailVerified)throw coded('sign_in');
 const token=await user.getIdToken();
 if(typeof token!=='string'||!token)throw coded('sign_in');
 const response=await request('/api/knowledge',{
  method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
  body:JSON.stringify(payload)
 });
 let value;try{value=await response.json()}catch{throw coded('unavailable')}
 if(!response.ok)throw coded(typeof value?.error==='string'?value.error:(response.status===403?'forbidden':'unavailable'));
 if(!value||typeof value!=='object')throw coded('unavailable');
 return value;
}

function mount(){
 const $=id=>document.getElementById(id);
 const text=(id,value,show=true)=>{const target=$(id);target.textContent=value;target.hidden=!show||!value};
 const create=(tag,value,className)=>{const node=document.createElement(tag);if(value!=null)node.textContent=value;if(className)node.className=className;return node};
 const btn=(label,action,look)=>{const node=create('button',label,look);node.type='button';node.addEventListener('click',action);return node};
 let auth,sdk,operator=null,items=[],pending=[],view='pending',accessGeneration=0,editTarget=null,working=false,currentRefresh=0,booting=false;
 const editDialog=$('editDialog'),confirmDialog=$('confirmDialog');
 function formState(disabled){for(const id of ['google','email','password','emailSubmit'])$(id).disabled=disabled}
 function error(err){text('accessError',prettyError(err))}
 function feedback(message){text('feedback',message)}
 function safeTime(value){
  if(typeof value!=='number'&&typeof value!=='string')return '';
  const d=new Date(value);return Number.isNaN(d.getTime())?'':d.toLocaleString();
 }
 function sourcesFor(data){
  const list=create('ul');
  for(const s of (Array.isArray(data)?data.slice(0,6):[])){
   const url=sourceURL(s?.url);if(!url)continue;
   const entry=create('li'),ln=create('a',String(s.title||'Public source').slice(0,180));
   ln.href=url;ln.rel='noopener noreferrer';ln.referrerPolicy='no-referrer';ln.target='_blank';
   entry.append(ln);if(typeof s.snippet==='string'&&s.snippet.trim())entry.append(create('p',s.snippet.slice(0,300)));
   list.append(entry);
  }
  return list.children.length?list:null;
 }
 function card(row,review){
  const node=create('article',null,'card');
  node.append(create('p',(review?'Review candidate':row.published?'Published':'Draft')+(safeTime(row.updatedAt)?' · '+safeTime(row.updatedAt):''),'meta'));
  node.append(create('h2',typeof row.question==='string'?row.question.slice(0,200):'Untitled question'));
  if(!review&&typeof row.answer==='string'&&row.answer.trim())node.append(create('p',row.answer.slice(0,800)));
  const sources=sourcesFor(row.sources);if(sources)node.append(sources);
  const controls=create('div',null,'actions');
  if(review){
   controls.append(btn('Review & write answer',()=>openEditor('review',row),'primary'),
    btn('Reject',()=>actWithConfirm('Reject this candidate?', 'This removes the candidate from the review queue without publishing it.', 'Reject', {action:'reject',id:row.id}, 'Candidate rejected.')));
  }else{
   controls.append(btn('Edit Q&A',()=>openEditor('edit',row)),
    btn(row.published?'Unpublish':'Publish',()=>actWithConfirm(row.published?'Unpublish this answer?':'Publish this answer?',
     row.published?'31AI will no longer use this answer. A draft remains here.':'This makes the answer public for 31AI users.',
     row.published?'Unpublish':'Publish',{action:row.published?'unpublish':'publish',id:row.id},row.published?'Answer unpublished.':'Answer published.')));
  }
  node.append(controls);return node;
 }
 function render(){
  $('viewPending').setAttribute('aria-pressed',String(view==='pending'));
  $('viewItems').setAttribute('aria-pressed',String(view==='items'));
  $('pendingCount').textContent=String(pending.length);
  $('itemsCount').textContent=String(items.length);
  const review=view==='pending', rows=review?pending:items;
  const visible=rows.filter(row=>row&&typeof row.id==='string').slice(0,200);
  $('list').replaceChildren(...(visible.length?visible.map(row=>card(row,review)):[
   create('p',review?'No review candidates yet. Only qualifying public web results appear here.':'No saved Q&A yet. Use New Q&A to write the first answer.','card empty')
  ]));
 }
 async function load(showFeedback=true){
  if(!operator?.emailVerified)return false;
  const generation=accessGeneration, seq=++currentRefresh, user=operator, wasOpen=!$('workspace').hidden, current=()=>generation===accessGeneration&&seq===currentRefresh;
  text('accessError','',false);$('retry').hidden=true;$('refresh').disabled=true;
  if(wasOpen&&showFeedback)feedback('Refreshing…');
  if(!wasOpen)text('loading','Checking owner access…');
  try{
   const data=await adminRequest(user,{action:'list'});
   if(!current())return false;
   items=Array.isArray(data.items)?data.items:[];pending=Array.isArray(data.pending)?data.pending:[];
   render();$('workspace').hidden=false;if(showFeedback)feedback('');return true;
  }catch(e){
   if(!current())return false;
   error(e);$('retry').hidden=false;$('workspace').hidden=true;return false;
  }finally{if(current()){$('loading').hidden=true;$('refresh').disabled=false}}
 }
 function accessState(user){
  accessGeneration++;operator=user;items=[];pending=[];view='pending';editTarget=null;
  $('list').replaceChildren();$('workspace').hidden=true;$('loading').hidden=true;$('retry').hidden=true;
  $('identity').hidden=!user;$('identityEmail').textContent=user?.email||'';
  $('signIn').hidden=!!user;
  if(editDialog.open&&!$('editPublish').disabled)editDialog.close();
  if(confirmDialog.open)confirmDialog.close('cancel');
  if(!user){feedback('');return}
  if(!user.emailVerified){error(coded('auth/verification-required'));return}
  void load();
 }
 function openEditor(mode,row={}){
  if(working||!operator)return;
  editTarget={mode,id:row.id,published:!!row.published};
  $('editTitle').textContent=mode==='review'?'Review a search candidate':mode==='edit'?'Edit knowledge':'Write a new answer';
  $('editHint').textContent=mode==='review'?'Verify the public sources and write the answer in your own words. Publishing makes this answer available to users.':'Write a public, factual answer. Do not include private names, identifiers, secrets or chat history.';
  $('editQuestion').value=typeof row.question==='string'?row.question:'';
  $('editQuestion').readOnly=mode==='review';
  $('editAnswer').value=mode==='review'?'':(typeof row.answer==='string'?row.answer:'');
  $('editSave').hidden=mode==='review';
  $('editSave').textContent=row.published?'Unpublish and save draft':'Save draft';
  $('editPublish').textContent=row.published?'Save published answer':'Publish answer';
  text('editError','',false);
  editDialog.showModal();
  $(mode==='review'?'editAnswer':'editQuestion').focus();
 }
 function setEditWorking(b){
  for(const id of ['editQuestion','editAnswer','editSave','editPublish','editCancel','editClose'])$(id).disabled=b;
 }
 function ask(title,desc,label){
  if(confirmDialog.open)return Promise.resolve(false);
  $('confirmTitle').textContent=title;$('confirmText').textContent=desc;$('confirmAction').textContent=label;
  confirmDialog.returnValue='cancel';confirmDialog.showModal();
  confirmDialog.querySelector('button[value=cancel]').focus();
  return new Promise(resolve=>confirmDialog.addEventListener('close',()=>resolve(confirmDialog.returnValue==='yes'),{once:true}));
 }
 async function mutate(payload){
  if(!operator)throw coded('sign_in');
  const g=accessGeneration,u=operator;
  const result=await adminRequest(u,payload);
  if(g!==accessGeneration)throw coded('owner/session-changed');
  if(result.ok!==true)throw coded('unavailable');
 }
 async function actWithConfirm(title,desc,label,payload,success){
  if(working||!await ask(title,desc,label)||working)return;
  working=true;feedback('Saving…');
  try{await mutate(payload);if(await load(false))feedback(success)}
  catch(err){feedback(prettyError(err))}
  finally{working=false}
 }
 function cancelEditor(){if(!working)editDialog.close()}
 $('editClose').onclick=$('editCancel').onclick=cancelEditor;
 editDialog.addEventListener('cancel',event=>{if(working)event.preventDefault()});
 $('editForm').addEventListener('submit',async event=>{
  event.preventDefault();const target=editTarget;if(working||!target)return;
  const publish=target.mode==='review'||event.submitter?.dataset.mode==='publish';
  const question=$('editQuestion').value.trim(),answer=$('editAnswer').value.trim();
  if(question.length<4||question.length>200){text('editError','Enter a question between 4 and 200 characters.');$('editQuestion').focus();return}
  if(answer.length<8||answer.length>800){text('editError','Write an answer between 8 and 800 characters in your own words.');$('editAnswer').focus();return}
  working=true;setEditWorking(true);text('editError','',false);
  try{
   await mutate(mutationFor(target.mode,{id:target.id,question,answer},publish));
   editDialog.close();view='items';
   if(await load(false))feedback(publish?'Answer published to 31AI.':'Draft saved.');
  }catch(err){text('editError',prettyError(err))}
  finally{working=false;setEditWorking(false);if(!operator&&editDialog.open)editDialog.close()}
 });
 $('viewPending').onclick=()=>{view='pending';render()};
 $('viewItems').onclick=()=>{view='items';render()};
 $('newItem').onclick=()=>openEditor('new');
 $('refresh').onclick=()=>{if(!working)void load()};
 $('retry').onclick=()=>{if(!auth)void boot();else if(operator)void load()};
 $('signOut').onclick=async()=>{
  if(!auth)return;
  $('signOut').disabled=true;text('accessError','',false);
  try{await sdk.signOut(auth)}catch(e){error(e)}
  finally{$('signOut').disabled=false}
 };
 async function login(fn){
  if(!auth)return;formState(true);text('accessError','',false);
  try{
   const result=await fn();
   if(!result.user.emailVerified){await sdk.signOut(auth);throw coded('auth/verification-required')}
  }catch(e){error(e)}
  finally{$('password').value='';formState(false)}
 }
 $('google').onclick=()=>void login(()=>sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider()));
 $('signIn').addEventListener('submit',event=>{
  event.preventDefault();
  const email=$('email').value.trim(),pw=$('password').value;
  if(!email||!$('email').validity.valid||!pw){
   text('accessError','Enter your account email address and password.');
   (email&&$('email').validity.valid?$('password'):$('email')).focus();return;
  }
  void login(()=>sdk.signInWithEmailAndPassword(auth,email,pw));
 });
 async function boot(){
  if(booting||auth)return;
  booting=true;text('accessError','',false);$('retry').hidden=true;text('loading','Checking your sign-in…');
  try{
   if(!window.firebaseConfig?.projectId||!window.firebaseConfig?.apiKey)throw coded('owner/no-config');
   // A named app with tab-scoped persistence keeps owner sessions separate from the chatbot.
   const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
   const [app,module]=await Promise.all([import(base+'app.js'),import(base+'auth.js')]);
   const ownerApp=app.getApps().find(a=>a.name==='31ai-owner-console')||app.initializeApp(window.firebaseConfig,'31ai-owner-console');
   sdk=module;auth=sdk.initializeAuth(ownerApp,{persistence:sdk.browserSessionPersistence,popupRedirectResolver:sdk.browserPopupRedirectResolver});
   sdk.onAuthStateChanged(auth,accessState,err=>{error(err);$('loading').hidden=true;});
  }catch(err){error(err);$('retry').hidden=false;$('loading').hidden=true}
  finally{booting=false}
 }
 void boot();
}
if(typeof document!=='undefined')mount();
