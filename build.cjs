const fs=require('node:fs');
const origin=new URL(process.env.SITE_URL||('https://'+(process.env.VERCEL_PROJECT_PRODUCTION_URL||process.env.VERCEL_URL||'localhost:8000'))).origin;
fs.mkdirSync('public',{recursive:true});
fs.cpSync('frontend','public',{recursive:true,filter:path=>!/(?:^|\/)admin\./.test(path)});
const pages=['','about.html','support/'];
for(const path of pages){
 const file='public/'+path+(path.endsWith('html')?'':'index.html');
 const src=fs.readFileSync(file,'utf8'),url=origin+'/'+path;
 const title=src.match(/<title>(.*?)<\/title>/)[1];
 const desc=src.match(/name="description" content="(.*?)"/)?.[1]||'Learn with 31AI by HackwithAS. Ask study questions, take quizzes, calculate, summarize and save conversations with optional Firebase login.';
 const data={'@context':'https://schema.org','@type':path?'WebPage':'WebApplication',name:title,url,description:desc,creator:{'@type':'Person',name:'Ayush Sharma',url:'https://hackwithas.in'}};
 const tags='<link rel="canonical" href="'+url+'"><link rel="icon" href="/icon.svg"><meta property="og:url" content="'+url+'"><meta property="og:type" content="website"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(data)+'</script>';
 fs.writeFileSync(file,src.replace('</head>',tags+'</head>'));
}
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
fs.writeFileSync('public/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+origin+'/'+p+'</loc></url>').join('')+'</urlset>');
