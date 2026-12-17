const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const code=file=>fs.readFileSync(__dirname+'/../Frontend/'+file+'.js','utf8');
const nodes=new Map(),storage=new Map(), byId=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)};
function node(){return {setAttribute(){},children:[],value:'',classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},style:{},addEventListener(){},focus(){},querySelector(){return null},querySelectorAll(){return []},append(...args){this.children.push(...args);for(const a of args)if(typeof a==='object')a.remove=()=>this.children.splice(this.children.indexOf(a),1)},get firstChild(){return this.children[0]},replaceChildren(...items){this.children=items},close(){},showModal(){}}}
const c=vm.createContext({console,crypto,TextEncoder,URLSearchParams,location:{search:''},document:{body:node(),querySelector:byId,querySelectorAll:()=>[],createElement:node,createDocumentFragment:node},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},matchMedia:()=>({matches:true}),setInterval(){},clearInterval(){},setTimeout,clearTimeout,addEventListener(){},confirm:()=>true});
c.window=c;
const run=x=>vm.runInContext(x,c);
for(const f of ['knowledge','training','engine','business','accounts','assistant','config','cloud','skills','tools','calc','brain','script'])run(code(f));
(async()=>{
 assert.equal(run('Training31.validate(KNOWLEDGE31).length')>=1,true);
 assert.equal(run("personal('mera naam kya hai','Neha').reply"),'Aapka naam Neha hai.');
 assert.match(run("personal('31AI kisne banaya','Neha').reply"),/Ayush Sharma/);
 assert.doesNotMatch(run("personal('Who am I?','').reply"),/Ayush/);
 assert.equal(run("personal('18% of 1500').reply"),'270');
 assert.equal(run("personal('1 km to m').reply"),'1000 m');
 assert.match(run("personal('Plan Java for 3 days').reply"),/Day 3/);
 assert.equal(run("Training31.answer('Atomic number of iron',[],KNOWLEDGE31).reply"),'Iron (Fe) has atomic number 26.');
 assert.match(run("Training31.answer('SQL kya hai',[],KNOWLEDGE31).reply"),/karte/);
 const login=async(name,action)=>{
  byId('#username').value=name;byId('#password').value='test-1234';
  await byId('#authform').onsubmit({target:node(),submitter:{value:action},preventDefault(){}});
 };
 byId('#mode').value='local';byId('#mode').onchange();
 await login('Neha','signup');assert.equal(run('profile'),'neha');
 await run("send('who am i')");assert.equal(run('history.at(-1).text'),'Your profile name is neha.');
 run("limits={chats:2,messages:10};newChat();newChat()");assert.equal(run('chats.length'),2);
 for(let i=0;i<6;i++)await run("send('3 + 5')");
 assert.equal(run("history.length"),10);assert.match(run("history.at(-1).text"),/= 8/);
 await byId('#account').onclick();assert.equal(run('profile'),'guest');assert.equal(run('history.length'),1);
 await login('Neha','login');assert.equal(run('history.length'),10);
 console.log('V10 identity, knowledge, limits and local profile checks passed in a simulated DOM.');
})().catch(e=>{console.error(e);process.exitCode=1});
