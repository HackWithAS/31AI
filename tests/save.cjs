const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'31-training-'));
for(const item of ['Frontend','train.cjs'])fs.cpSync(path.resolve(item),path.join(tmp,item),{recursive:true});
const server=require(path.join(tmp,'train.cjs'))();
server.listen(0,'127.0.0.1',async()=>{
 try{
 const base='http://127.0.0.1:'+server.address().port;
 const html=await (await fetch(base+'/admin.html')).text();
 const token=html.match(/name="session31" content="(\w+)"/)[1];
 const revision=html.match(/name="rev31" content="(\w+)"/)[1];
 const read=()=>fs.readFileSync(path.join(tmp,'Frontend','knowledge.js'),'utf8');
 const old=read();
 const rows=JSON.parse(old.slice(old.indexOf('=')+1).trim().replace(/;$/,''));
 const post=(key=token,origin=base)=>fetch(base+'/save',{method:'POST',headers:{'X-Training-Key':key,Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({rows,revision})});
 rows.push({id:'v13test',questions:['What is trial 31?'],answers:{en:'A local save test.'}});
 assert.equal((await post('bad')).status,403);
 assert.equal((await post(token,'https://other.example')).status,403);
 assert.equal(read(),old);
 rows.push({id:'collision',questions:['What is trial 31'],answers:{en:'Duplicate'}});
 assert.equal((await post()).status,400);rows.pop();
 assert.equal(read(),old);
 const result=await post();assert.equal(result.status,200);
 assert.equal(fs.readFileSync(path.join(tmp,'.knowledge-backup'),'utf8'),old);
 assert.equal((await post()).status,409);
 const saved=await (await fetch(base+'/knowledge.js')).text();
 assert.equal(saved,read());assert.match(saved,/A local save test/);
 const b=require('./check13.cjs');
 assert.equal(b.respond('What is trial 31?',[],'',JSON.parse(saved.slice(saved.indexOf('=')+1).trim().slice(0,-1))).reply,'A local save test.');
 console.log('Local write, backup, reload, conflict and authorization checks passed.');
 }finally{server.close();fs.rmSync(tmp,{recursive:true,force:true})}
});
