// Load Firebase only on an explicit cloud action.
const Cloud31=(()=>{
 let pending=0,sdk,session,queue=Promise.resolve(),failed=false;
 async function start(){
  if(!window.firebaseConfig)throw Error('Firebase setup pending. Use Local profile or Guest.');
  if(sdk)return sdk;
  const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
  const [app,a,f]=await Promise.all(['app','auth','firestore'].map(x=>import(base+x+'.js')));
  const firebase=app.initializeApp(window.firebaseConfig);
  const auth=a.initializeAuth(firebase,{persistence:a.inMemoryPersistence});
  return sdk={auth,a,f,db:f.getFirestore(firebase)};
 }
 async function login(email,password,create,name){
  const {auth,a,f,db}=await start();
  if(create&&!name.trim())throw Error('Add a display name to sign up.');
  try{
   const {user}=await (create?a.createUserWithEmailAndPassword:a.signInWithEmailAndPassword)(auth,email.trim(),password);
   if(create)await a.updateProfile(user,{displayName:name.trim()});
   const ref=f.doc(db,'users',user.uid);
   const data=await f.runTransaction(db,async tx=>{
    const meta=(await tx.get(ref)).data()||{ids:[],rev:0};
    const chats=[];
    for(const id of meta.ids){
     const snap=await tx.get(f.doc(ref,'chats',id));
     chats.push(JSON.parse(snap.data().body));
    }
    return {chats,active:meta.active,limits:meta.limits,rev:meta.rev};
   });
   failed=false;pending=0;
   session={ref,rev:data.rev,old:new Map(data.chats.map(c=>[c.id,JSON.stringify(c)]))};
   return {...data,name:user.displayName||email.split('@')[0]};
  }catch(err){await a.signOut(auth);throw err}
 }
 function save(state){
  const {f,db}=sdk,s=session;
  const next=new Map(state.chats.map(c=>[c.id,JSON.stringify(c)]));
  const label=document.querySelector('#sync');
  pending++;label.textContent='Saving…';
  queue=queue.then(async()=>{
   if(failed)throw Error('Sync stopped');
   await f.runTransaction(db,async tx=>{
    const current=(await tx.get(s.ref)).data();
    if((current?.rev||0)!==s.rev)throw Error('Newer version on another device');
    tx.set(s.ref,{rev:s.rev+1,ids:[...next.keys()],limits:state.limits,active:state.active});
    for(const [id,body] of next)if(s.old.get(id)!==body)tx.set(f.doc(s.ref,'chats',id),{body});
    for(const id of s.old.keys())if(!next.has(id))tx.delete(f.doc(s.ref,'chats',id));
   });
   s.rev++;s.old=next;if(!--pending)label.textContent='Saved to Firebase';
  }).catch(()=>{failed=true;label.textContent='Sync stopped. Export changes, then sign in again.'});
 }
 return {login,save,async reset(email){const {a,auth}=await start();await a.sendPasswordResetEmail(auth,email.trim())},
 async logout(){await queue;if(failed&&!confirm('Unsaved changes will be lost. Sign out anyway?'))return false;await sdk.a.signOut(sdk.auth);session=null;return true}};
})();
