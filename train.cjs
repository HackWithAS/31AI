// Only the local training session may update Frontend/knowledge.js.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const dir=path.join(__dirname,'Frontend'),file=path.join(dir,'knowledge.js');
const training=require('./Frontend/training.js');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const token=crypto.randomBytes(32).toString('hex');
const current=()=>fs.readFileSync(file,'utf8');
const make=()=>http.createServer((req,res)=>{
 const addr='127.0.0.1:'+req.socket.localPort;
 const end=(code,str,type='text/plain')=>{res.writeHead(code,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff'});res.end(str)};
 if(req.headers.host!==addr)return end(403,'Use the printed localhost link.');
 if(req.method==='POST'&&req.url==='/save'){
  if(req.headers.origin!=='http://'+addr||req.headers['x-training-key']!==token||req.headers['content-type']!=='application/json')return end(403,'Invalid training session.');
  let raw='',large=false;req.setEncoding('utf8');
  req.on('data',chunk=>{if(raw.length+chunk.length>8000000)large=true;else raw+=chunk});
  req.on('end',()=>{
   if(large)return end(413,'File too large.');
   try{
    const {revision,rows}=JSON.parse(raw);
    const old=current();if(digest(old)!==revision)return end(409,'File changed. Export your draft, reload and retry.');
    const records=training.validate(rows);
    training.checkDuplicates(records);
    if(!records.length)return end(400,'At least one entry is required.');
    const next='globalThis.KNOWLEDGE31 = '+JSON.stringify(records,null,1).replace(/</g,'\\u003c')+';\n';
    if(Buffer.byteLength(next)>8000000)return end(413,'Reduce the library to 8 MB.');
    if(next!==old){
     const temp=file+'.'+crypto.randomUUID()+'.tmp';
     fs.writeFileSync(path.join(__dirname,'.knowledge-backup'),old);
     fs.writeFileSync(temp,next,{flag:'wx'});
     fs.renameSync(temp,file);
    }
    end(200,digest(next))
   }catch(e){end(400,e.message)}
  });return
 }
 if(req.method!=='GET')return end(405,'Method not allowed');
 const name=req.url.split('?')[0].slice(1)||'index.html';
 if(!/^(?:support\/)?[\w.-]+\.(?:html|js|css|svg)$/.test(name))return end(404,'Missing file');
 try{
  let body=fs.readFileSync(path.join(dir,name),'utf8');
  if(name==='admin.html')body=body.replace('<head>','<head><meta name="session31" content="'+token+'"><meta name="rev31" content="'+digest(current())+'">');
  end(200,body,{'html':'text/html','css':'text/css','js':'text/javascript','svg':'image/svg+xml'}[path.extname(name).slice(1)])
 }catch{end(404,'Missing file')}
});
if(require.main===module)make().listen(3131,'127.0.0.1',()=>console.log('Training Studio  http://127.0.0.1:3131/admin.html\nTest chat        http://127.0.0.1:3131/'));
module.exports=make;
