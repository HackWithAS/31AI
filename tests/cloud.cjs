const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const docs=new Map(),status={};
let verifySent=0,signedOut=0;
const sdk={
 auth:{},db:'store',
 a:{
  signInWithEmailAndPassword:async(_,uid)=>({user:{uid,displayName:uid,emailVerified:uid!=='unverified'}}),
  createUserWithEmailAndPassword:async(_,uid)=>({user:{uid,emailVerified:false}}),
  sendEmailVerification:async()=>{verifySent++},updateProfile:async()=>{},
  signOut:async a=>{a.currentUser=null;signedOut++},
  GoogleAuthProvider:class{},signInWithPopup:async()=>({user:{uid:'google',emailVerified:true,displayName:'Google Name'}})
 },
 f:{doc:(...parts)=>parts.join('/'),runTransaction:async(_,fn)=>fn({
  get:async k=>({data:()=>docs.get(k)}),set:(k,v)=>docs.set(k,v),delete:k=>docs.delete(k)
 })}
};
const code=fs.readFileSync(__dirname+'/../Frontend/cloud.js','utf8').replace('function start(){','function start(){return Promise.resolve(sdk=mock);');
const api=vm.runInNewContext(code+';Cloud31',{mock:sdk,document:{querySelector:()=>status},confirm:()=>true});
(async()=>{
 const created=await api.login('new@example.test','password',true,'New');
 assert.equal(created.verify,true);assert.equal(verifySent,1);assert.equal(signedOut,1);
 await assert.rejects(api.login('unverified','password'),{code:'auth/verification-required'});
 assert.equal((await api.google()).name,'Google Name');await api.logout();
 sdk.auth.currentUser={uid:'restored',emailVerified:true,displayName:'Returning User'};
 assert.equal((await api.restore()).uid,'restored');await api.logout();
 const save=id=>api.save({active:id,limits:{chats:1,messages:10},chats:[{id,title:'Test',messages:[]}]});
 await api.login('one');save('a');save('b');await api.logout();
 assert.equal(docs.has('store/users/one/chats/a'),false);
 assert.equal((await api.login('two')).chats.length,0);save('c');await api.logout();
 assert.equal((await api.login('one')).chats[0].id,'b');
 docs.get('store/users/one').rev++;save('z');await api.logout();
 assert.match(status.textContent,/Sync stopped/);assert.equal(docs.has('store/users/one/chats/z'),false);
 console.log('Mock Firebase save, cleanup, account separation and revision conflict checks passed.');
})();
