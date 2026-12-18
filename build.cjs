'use strict';
const fs=require('node:fs');
const path=require('node:path');
const folder = ['frontend','Frontend'].find(name =>
  fs.existsSync(path.join(__dirname,name,'index.html'))
) || 'frontend';
const src = path.join(__dirname,folder);
const dest = path.join(__dirname,'public');
function domain(input){
 const raw=(input||'').trim().replace(/^['"]|['"]$/g,'').trim();
 if(!raw||raw.startsWith('/')||raw.includes('\\')||/\s/.test(raw))return;
 try{
  const u=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw);
  if(u.username||u.password||!u.hostname.includes('.')&&u.hostname!=='localhost'||!/^([a-z0-9-]+\.)*[a-z0-9-]+$/i.test(u.hostname))return;
  if(!['localhost','127.0.0.1'].includes(u.hostname))u.protocol='https:';
  return u.origin;
 }catch{return}
}
function build(){
 const origin=domain(process.env.SITE_URL)||domain(process.env.VERCEL_PROJECT_PRODUCTION_URL)||domain(process.env.VERCEL_URL);
 if(!domain(process.env.SITE_URL)&&process.env.SITE_URL)console.warn('Ignoring malformed SITE_URL. Using Vercel domain if available.');
 const pages=['','about.html','support/'];
 const required=['index.html','about.html','support/index.html','support/help.js','support/help.css','icon.svg','config.js','script.js','style.css','cloud.js','widget.js','owner/index.html','owner/owner.css','owner/owner.mjs'];
 const home=path.join(src,'index.html');
 if(fs.existsSync(home))for(const [,name] of fs.readFileSync(home,'utf8').matchAll(/<script[^>]*src="([^"]+)"/g))required.push(name);
 const absent=required.filter(name=>!fs.existsSync(path.join(src,name)));
 if(absent.length)throw Error('Missing frontend files: '+absent.join(', ')+'. Upload the entire project and select the directory containing vercel.json as the root.');
 fs.mkdirSync(dest,{recursive:true});
 fs.cpSync(src,dest,{recursive:true,filter:file=>!/^admin\./.test(path.basename(file))});
 for(const page of pages){
  const file=path.join(dest,page.endsWith('.html')?page:page+'index.html');
  const html=fs.readFileSync(file,'utf8');
  const title=html.match(/<title>([^<]+)<\/title>/i)?.[1]||'31AI';
  const description=html.match(/name="description" content="([^"]+)"/)?.[1]||'31AI personal assistant';
  const url=origin?origin+'/'+page:undefined;
  const json={'@context':'https://schema.org','@type':page?'WebPage':'WebApplication',name:title,url,description,creator:{'@type':'Person',name:'Ayush Sharma',url:'https://hackwithas.in'}};
  const canonical=url?'<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'">':'';
  const tags=canonical+'<link rel="icon" href="/icon.svg"><meta property="og:type" content="website"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(json)+'</script>';
  fs.writeFileSync(file,html.replace('</head>',()=>tags+'</head>'));
 }
 fs.writeFileSync(path.join(dest,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /owner/\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''));
 const map=path.join(dest,'sitemap.xml');
 if(origin)fs.writeFileSync(map,'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+origin+'/'+p+'</loc></url>').join('')+'</urlset>');
 else fs.rmSync(map,{force:true});
 console.log('31AI built in public/ for '+(origin||'static preview without canonical URLs'));
}
if(require.main===module)build();
module.exports={domain};

