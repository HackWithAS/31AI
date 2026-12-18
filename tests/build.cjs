const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'31-build-'));
try{
 for(const file of ['Frontend','build.cjs','vercel.json'])fs.cpSync(path.join(__dirname,'..',file),path.join(tmp,file),{recursive:true});
 const output=path.join(tmp,'public');
 const run=(site='',prod='',url='')=>execFileSync(process.execPath,[path.join(tmp,'build.cjs')],{env:{...process.env,SITE_URL:site,VERCEL_PROJECT_PRODUCTION_URL:prod,VERCEL_URL:url},stdio:'pipe'});
 for(const [input,prod,url,expected] of [
 ['demo.vercel.app','','','https://demo.vercel.app'],
 [' "https://demo.vercel.app/" ','','','https://demo.vercel.app'],
 ['https://demo.vercel.app/path','','','https://demo.vercel.app'],
 ['bad url','project.vercel.app','','https://project.vercel.app'],
 ['https://','','deploy.vercel.app','https://deploy.vercel.app'],
 ['','https://project.vercel.app','','https://project.vercel.app'],
 ['','','','']]){
  run(input,prod,url);
  const html=fs.readFileSync(path.join(output,'index.html'),'utf8');
  assert.equal(html.includes('rel="canonical"'),Boolean(expected));
  assert.equal(fs.existsSync(path.join(output,'sitemap.xml')),Boolean(expected));
  if(expected)assert(html.includes('rel="canonical" href="'+expected+'/"'));
  for(const file of ['admin.html','admin.js','admin.css','firestore.rules'])assert(!fs.existsSync(path.join(output,file)));
  for(const file of ['index.html','support/index.html','about.html','config.js','tools.js','script.js','owner/index.html','owner/owner.mjs'])assert(fs.existsSync(path.join(output,file)));
 }
 assert(fs.readFileSync(path.join(output,'robots.txt'),'utf8').includes('Disallow: /owner/'));
 console.log('7 clean build variants passed.');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
