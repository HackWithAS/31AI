const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const docs=new Map(),status={};
const sdk={
 auth:{},db:'store',
 a:{signInWithEmailAndPassword:async(_,uid)=>({user:{uid,displayName:uid}}),signOut:async()=>{}},
 f:{doc:(...parts)=>parts.join('/'),runTransaction:async(_,fn)=>fn({
  get:async k=>({data:()=>docs.get(k)}),set:(k,v)=>docs.set(k,v),delete:k=>docs.delete(k)
 })}
};
const code=fs.readFileSync(__dirname+'/../frontend/cloud.js','utf8').replace('async function start(){','async function start(){return sdk=mock;');
const api=vm.runInNewContext(code+';Cloud31',{mock:sdk,document:{querySelector:()=>status},confirm:()=>true});
(async()=>{
 const save=id=>api.save({active:id,limits:{chats:1,messages:10},chats:[{id,title:'Test',messages:[]}]});
 await api.login('one');save('a');save('b');await api.logout();
 assert.equal(docs.has('store/users/one/chats/a'),false);
 assert.equal((await api.login('two')).chats.length,0);save('c');await api.logout();
 assert.equal((await api.login('one')).chats[0].id,'b');
 docs.get('store/users/one').rev++;save('z');await api.logout();
 assert.match(status.textContent,/Sync stopped/);assert.equal(docs.has('store/users/one/chats/z'),false);
 console.log('Mock Firebase save, cleanup, account separation and revision conflict checks passed.');
})();
