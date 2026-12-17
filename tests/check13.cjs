const vm=require('node:vm'),fs=require('node:fs');
const c=vm.createContext({});
for(const file of ['knowledge','training','engine','assistant','skills','tools','calc','brain'])vm.runInContext(fs.readFileSync('Frontend/'+file+'.js','utf8'),c);
const B=vm.runInContext('Brain31',c);
const h=[];
for(const q of process.argv.slice(2)){const a=B.respond(q,h);console.log(q,'=>',a?.reply?.slice(0,56));h.push({...a,sender:'bot'})}
module.exports=B;
