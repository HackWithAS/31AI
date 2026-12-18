// Firebase session and private chat sync. Never expose a server credential here.
const Cloud31=(()=>{
 let sdk, starting, session, queue=Promise.resolve();
 const verification=()=>Object.assign(Error('Verify your email using the link in your inbox, then sign in.'),{code:'auth/verification-required'});
 function start(){
  if(!window.firebaseConfig)return Promise.reject(Error('Sign-in is not configured for this site.'));
  return starting||=(async()=>{
   const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
   const [app,a,f]=await Promise.all(['app','auth','firestore'].map(x=>import(base+x+'.js')));
   const firebase=app.getApps().length?app.getApp():app.initializeApp(window.firebaseConfig);
   const auth=a.getAuth(firebase);
   await auth.authStateReady();
   return sdk={auth,a,f,db:f.getFirestore(firebase)};
  })().catch(error=>{starting=null;throw error});
 }
 async function openSession(user){
  if(!user.emailVerified)throw verification();
  const {f,db}=sdk;
  const ref=f.doc(db,'users',user.uid);
  const data=await f.runTransaction(db,async tx=>{
   const meta=(await tx.get(ref)).data()||{ids:[],rev:0};
   const chats=[];
   for(const id of meta.ids){
    const snap=await tx.get(f.doc(ref,'chats',id));
    const body=snap.data()?.body;
    if(typeof body!=='string')continue;
    try{const chat=JSON.parse(body);if(chat?.id===id&&Array.isArray(chat.messages))chats.push(chat)}catch{/* ignore corrupt record */}
   }
   return {chats,active:meta.active,limits:meta.limits,rev:meta.rev};
  });
  session={ref,rev:data.rev,uid:user.uid,pending:0,failed:false,old:new Map(data.chats.map(c=>[c.id,JSON.stringify(c)]))};
  queue=Promise.resolve();
  return {...data,uid:user.uid,email:user.email||'',name:user.displayName||user.email?.split('@')[0]||'Account'};
 }
 async function login(email,password,create,name=''){
  const {auth,a}=await start();
  await a.setPersistence?.(auth,a.browserLocalPersistence);
  const {user}=await (create?a.createUserWithEmailAndPassword:a.signInWithEmailAndPassword)(auth,email.trim(),password);
  if(create){
   try{
    if(name.trim())await a.updateProfile(user,{displayName:name.trim()});
    await a.sendEmailVerification(user);
   }finally{await a.signOut(auth)}
   return {verify:true};
  }
  if(!user.emailVerified){await a.signOut(auth);throw verification()}
  return openSession(user);
 }
 async function google(){
  const {auth,a}=await start();
  const provider=new a.GoogleAuthProvider();
  const {user}=await a.signInWithPopup(auth,provider);
  if(!user.emailVerified){await a.signOut(auth);throw verification()}
  return openSession(user);
 }
 async function restore(){
  const {auth,a}=await start();
  await a.setPersistence?.(auth,a.browserLocalPersistence);
  if(!auth.currentUser)return null;
  if(!auth.currentUser.emailVerified){await a.signOut(auth);return null}
  return openSession(auth.currentUser);
 }
 function save(state){
  const {f,db}=sdk,s=session;
  if(!s||!state.chats.length)return Promise.resolve();
  const active=state.chats.some(c=>c.id===state.active)?state.active:state.chats[0].id;
  const next=new Map(state.chats.map(c=>[c.id,JSON.stringify(c)]));
  const label=document.querySelector('#sync');
  s.pending++;label.textContent='Saving…';
  queue=queue.then(async()=>{
   if(s.failed)throw Error('Sync stopped');
   await f.runTransaction(db,async tx=>{
    const current=(await tx.get(s.ref)).data();
    if((current?.rev||0)!==s.rev)throw Error('Newer version on another device');
    tx.set(s.ref,{rev:s.rev+1,ids:[...next.keys()],limits:state.limits,active});
    for(const [id,body] of next)if(s.old.get(id)!==body)tx.set(f.doc(s.ref,'chats',id),{body});
    for(const id of s.old.keys())if(!next.has(id))tx.delete(f.doc(s.ref,'chats',id));
   });
   s.rev++;s.old=next;
  }).catch(()=>{s.failed=true}).finally(()=>{
   s.pending--;
   if(s!==session)return;
   if(s.failed)label.textContent='Sync stopped. Export changes, then sign in again.';
   else if(!s.pending)label.textContent='Saved';
  });
  return queue;
 }
 function watchSignOut(callback){
  const {auth,a}=sdk;
  return a.onAuthStateChanged(auth,user=>{if(session&&user?.uid!==session.uid){session=null;callback()}});
 }
 return {login,google,restore,save,watchSignOut,
  async token(){return sdk?.auth.currentUser?.getIdToken?.()||null},
  async reset(email){const {a,auth}=await start();await a.sendPasswordResetEmail(auth,email.trim())},
  async setName(name){
   const user=sdk?.auth.currentUser;
   if(!user||user.uid!==session?.uid)throw Error('Sign in first');
   await sdk.a.updateProfile(user,{displayName:name});
   return user.displayName||name;
  },
  async resend(email,password){
   const {a,auth}=await start();
   if(auth.currentUser)throw Error('Sign out first');
   const {user}=await a.signInWithEmailAndPassword(auth,email.trim(),password);
   try{if(user.emailVerified)return {verified:true};await a.sendEmailVerification(user);return {verified:false}}
   finally{await a.signOut(auth)}
  },
  async logout(confirmDiscard){await queue;if(session?.failed&&(!confirmDiscard||!await confirmDiscard()))return false;
   if(sdk){session=null;await sdk.a.signOut(sdk.auth)}return true}
 };
})();
