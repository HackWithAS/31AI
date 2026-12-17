// Small, bounded expression parser. Functions take degrees unless labelled rad.
const Calc31=(()=>{
 const out=(reply,value)=>({reply,intent:'calculation',source:'local',...(Number.isFinite(value)?{value}:{})});
 const fmt=n=>String(+n.toPrecision(13));
 const fail=msg=>{throw Error(msg)};
 const finite=n=>Number.isFinite(n)?n:fail('Result undefined or too large. Check the range and denominator.');
 const fact=n=>{if(!Number.isInteger(n)||n<0||n>170)fail('Use a whole number from 0 to 170 for factorials.');let a=1;for(let i=2;i<=n;i++)a*=i;return a};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a)};
 const deg=x=>x*Math.PI/180;
 const functions={sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,ln:Math.log,log:Math.log10,log10:Math.log10,log2:Math.log2,exp:Math.exp,round:Math.round,floor:Math.floor,ceil:Math.ceil,
 sin:x=>x%180===0?0:Math.sin(deg(x)),cos:x=>Math.abs(x%180)===90?0:Math.cos(deg(x)),tan:x=>Math.abs(x%180)===90?NaN:Math.tan(deg(x)),sinrad:Math.sin,cosrad:Math.cos,tanrad:Math.tan,fact};
 function evaluate(expr){
  const t=expr.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|log10|log2|[a-z]+|[^\s]/g)||[];
  if(!t.length||t.length>150)fail('Split this expression into smaller steps.');
  let i=0;
  function group(){i++;const a=sum();if(t[i++]!==')')fail('Check the brackets. Try (5 + 2) * 3.');return a}
  function atom(){
   const token=t[i];let v;
   if(token==='(')v=group();
   else if(token==='pi'||token==='e'){i++;v=token==='pi'?Math.PI:Math.E}
   else if(Object.hasOwn(functions,token)){i++;v=functions[token](t[i]==='('?group():atom())}
   else{if(!/^[0-9.]/.test(token))fail('Check the numbers and operators. Try 2 * (3 + 4).');v=Number(t[i++])}
   while(t[i]==='!'||t[i]==='%'){v=t[i++]==='!'?fact(v):v/100}
   return finite(v);
  }
  function power(){if(t[i]==='-'){i++;return -power()}if(t[i]==='+'){i++;return power()}const a=atom();if(t[i]!=='^')return a;i++;return finite(a**power())}
  function product(){let a=power();while(['*','/','mod','(','pi'].includes(t[i])){const op=t[i];if(op!=='('&&op!=='pi')i++;const b=power();if(!b&&(op==='/'||op==='mod'))fail('Division by zero is undefined. Use a non-zero divisor.');a=finite(op==='/'?a/b:op==='mod'?a%b:a*b)}return a}
  function sum(){let n=product();while(['+','-'].includes(t[i])){const sign=t[i++];let a=product();if(t[i-1]==='%')a*=n;n=finite(n+(sign==='+'?a:-a))}return n}
  const n=sum();if(i!==t.length)fail('Check this expression. Use * for multiplication and ^ for powers.');return n
 }
 function solve(raw,h=[]){
  let s=raw.toLowerCase().trim().replace(/[?=।]+$/,'').replace(/^(?:bhai\s+)?(?:calculate|calc|solve|what is|kitna hai|find)\s+/,'').replace(/\s+(?:kitna|kitne|kitna h|kitna hai|kitna hoga|bta|batao|nikalo|bta de|karo|krdo)$/,'').replace(/[₹]/g,'').replace(/[×✕]/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt ').replace(/\*\*/g,'^').replace(/(?<=\d)\s*x\s*(?=\d)/g,'*').replace(/\b(plus|jod|add)\b/g,'+').replace(/\b(minus|subtract)\b/g,'-').replace(/\b(times|multiplied by|guna)\b/g,'*').replace(/\bdivided by\b/g,'/').replace(/\s*(?:percent|prcnt|प्रतिशत)\b/g,'%').replace(/(\d)\s*%\s*(of|ka|का)\s*/g,'$1% * ').trim();
  const prev=h.slice().reverse().find(m=>m.sender==='bot');
  if(Number.isFinite(prev?.value)){
   s=s.replace(/^(?:isme|usme|plus that)\s+([\d.]+)\s+(?:jodo|jod do|\+|\+ do|\+ de|\+ (?:kro|karo|kar)|jod de)$/,'ans + $1').replace(/^(?:iska|uska)\s+([\d.]+)%$/,'ans ka $1%');
   if(/^[+*/^]/.test(s))s='ans '+s;
   s=s.replace(/\b(?:ans|answer|iska|uska)\b/g,String(prev.value));
  }
  const result=(v,why='')=>out((why?why+'\n':'')+'**'+fmt(finite(v))+'**',v);
  let m;
  if((m=s.match(/^(\d+)\s*(?:people|log|workers|aadmi)\s+(\d+)\s*(?:days|din).*?(\d+)\s*(?:days|din).*?(\d+)\s*(?:leave|chale|chle|kam|go)/))){
   const [workers,days,elapsed,left]=m.slice(1).map(Number);
   if(left>=workers||elapsed>=days)fail('Check the number of workers leaving and the days already completed.');
   const rem=workers*(days-elapsed)/(workers-left);
   return out('Same work rate maan kar:\n- Remaining work = '+workers+' × '+(days-elapsed)+' worker-days\n- Remaining workers = '+(workers-left)+'\n- Extra time = '+fmt(rem)+' days\n- Total = **'+fmt(elapsed+rem)+' days**',elapsed+rem)
  }
  if((m=s.match(/^(?:mere pa+s+|i have) (\d+) ([a-z]+) (?:hai |hain |h )?(?:usme se |i |maine |mene )?(?:gave |spent |lost )?(\d+) .*(?:diye|di|de diye|away|kharch|kha liye|lost|bache|bachege|left|bachega)/))){
   return result(m[1]-m[3],m[1]+' − '+m[3]+' '+m[2])
  }
  if((m=s.match(/^(\d+(?:\.\d+)?)\s*(?:rupees|rs)?\s*(?:split|divide|ko)\s*(\d+)\s*(?:people|ways|log|friends|parts|logo)(?: .*)?$/)))return result(m[1]/m[2],'Equal share = '+m[1]+' ÷ '+m[2]);
  if((m=s.match(/^(?:convert )?(-?\d+(?:\.\d+)?)\s*(km|cm|mm|m|ft|feet|inch|inches|miles|mile|g|gram|kg|mg|lb|lbs|hr|hours|hour|sec|min|minutes|seconds|days|l|ml|litre|liter|kb|mb|gb|tb|bytes|kib|mib|gib|c|f|k)\s+(?:to|in|me)\s+([a-z]+)$/))){
   const n=Number(m[1]),a=m[2],b=m[3];
   for(const group of [{km:1000,m:1,cm:.01,mm:.001,feet:.3048,ft:.3048,inch:.0254,inches:.0254,mile:1609.344,miles:1609.344},{kg:1000,g:1,gram:1,mg:.001,lb:453.59237,lbs:453.59237},{days:86400,hours:3600,hour:3600,hr:3600,min:60,minutes:60,sec:1,seconds:1},{l:1,liter:1,litre:1,ml:.001},{bytes:1,kb:1e3,mb:1e6,gb:1e9,tb:1e12,kib:1024,mib:1048576,gib:1073741824}]){
    if(Object.hasOwn(group,a)&&Object.hasOwn(group,b)){const v=finite(n*group[a]/group[b]);return out(fmt(v)+' '+b,v)}
   }
   if(['c','f','k'].includes(a)&&['c','f','k'].includes(b)){
    const c=a==='c'?n:a==='f'?(n-32)/1.8:n-273.15;
    const v=b==='c'?c:b==='f'?c*1.8+32:c+273.15;return out(fmt(v)+' '+b.toUpperCase(),v)
   }
  }

  if((m=s.match(/^(\d+(?:\.\d+)?)\s*(?:kg|kilo|item|items|piece|pcs|pen|pens|books?)?\s*(?:ka|ki|ke|costs?)?\s*(\d+(?:\.\d+)?)\s*(?:rs|rupees|rupaye)?\s*(?:toh?|then)\s*(\d+(?:\.\d+)?)\s*(?:kg|kilo|items?|pieces?|pcs|pens?|books?)?\s*(?:ka|ke|ki)?$/)))return result(m[2]/m[1]*m[3],m[2]+' ÷ '+m[1]+' × '+m[3]);
  if((m=s.match(/^(\d+(?:\.\d+)?)\s*(kg|g|gram|grams|kilo)\b.*?\b(\d+(?:\.\d+)?)\s*(kg|g|gram|grams|kilo)\b/))&&/(?:bhari|heavy|heavier|jyada|zyada|compare|vs|bada|weight)/.test(s)){
   const grams=(n,unit)=>n*(unit.startsWith('k')?1000:1);
   const a=grams(m[1],m[2]),b=grams(m[3],m[4]);
   return out(a===b?'Dono ka mass barabar hai — '+a+' g each. Material se volume badal sakta hai.':(a>b?'Pehla':'Doosra')+' zyada hai. Difference = '+fmt(Math.abs(a-b))+' g.')
  }
  if((m=s.match(/^(?:speed|distance|time)\s+([\d.]+)\s*(?:km|km\/h|kmph|hours?|h)?\s+([\d.]+)\s*(?:h|hours?|kmph|km\/h)?$/))){
   const [a,b]=[+m[1],+m[2]];return s.startsWith('distance')?out(fmt(a*b)+' km (speed × hours)'):s.startsWith('speed')?out(fmt(finite(a/b))+' km/h (distance ÷ time)'):out(fmt(finite(a/b))+' hours (distance ÷ speed)')
  }
  if((m=s.match(/^([\d.]+)\s*(?:to|se)\s*([\d.]+)\s*(?:% change|kitna %|change %|% increase|% decrease|kitne %)/)))return out(fmt(finite((m[2]-m[1])/m[1]*100))+'% change');
  if((m=s.match(/^(\d+)\s*(?:\/|out of|me se|mein se)\s*(\d+)\s*(?:percentage|%|kitne %|kitna %|marks percentage)$/)))return out(fmt(finite(m[1]/m[2]*100))+'%',m[1]/m[2]*100);

  if((m=s.match(/^(mean|average|avg|median|mode|sum|gcd|hcf|lcm|variance|std|sd|min|max|range)\s*(?:of\s*)?[\[(]?([+\-\d.,\s]+)[\])]?$/))){
   const a=m[2].trim().split(/[,\s]+/).map(Number).sort((x,y)=>x-y);if(!a.length||!a.every(Number.isFinite))fail('Use comma-separated numbers, e.g. mean 2, 5, 8.');
   const k=m[1],n=a.length,total=a.reduce((x,y)=>x+y),mean=total/n,variance=a.reduce((sum,x)=>sum+(x-mean)**2,0)/n;
   if(k==='mode'){const count=a.map(x=>a.filter(y=>x===y).length);return out(Math.max(...count)===1?'No repeated value.':'Mode = '+[...new Set(a.filter((x,i)=>count[i]===Math.max(...count)))].join(', '))}
   if(['gcd','hcf','lcm'].includes(k)){
    if(!a.every(Number.isSafeInteger))fail('Use whole numbers for HCF and LCM.');
    const v=a.map(Math.abs).reduce((x,y)=>k==='lcm'?x&&y?x/gcd(x,y)*y:0:gcd(x,y));if(!Number.isSafeInteger(v))fail('Try smaller numbers for an exact integer result.');return result(v)
   }
   return result(({min:a[0],max:a[n-1],range:a[n-1]-a[0],std:Math.sqrt(variance),sd:Math.sqrt(variance),variance,median:(a[Math.floor(n/2)]+a[Math.floor((n-1)/2)])/2,sum:total})[k]??mean,['std','sd','variance'].includes(k)?'Population statistic':k==='avg'||k==='mean'||k==='average'?fmt(total)+' ÷ '+n:'')
  }
  if((m=s.match(/^(\d+)\s*(ncr|c|npr|p)\s*(\d+)$/))){
   const n=+m[1],r=+m[3];if(n>1000||n<r)fail('Use 0 ≤ r ≤ n ≤ 1000.');
   let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n-i+1)/(m[2].endsWith('c')?BigInt(i):1n);
   return out(String(v),Number.isSafeInteger(Number(v))?Number(v):undefined)
  }
  if((m=s.match(/^(\d+)\s*:\s*(\d+)$/))){let a=+m[1],b=+m[2];if(!a&&!b)fail('0:0 has no defined ratio.');const g=gcd(a,b);return out(a/g+' : '+b/g)}
  if((m=s.match(/^([\d.]+)\s*(?:ka|का|of)\s*([\d.]+)\s*%$/)))return result(+m[1]*m[2]/100,m[1]+' × '+m[2]+' ÷ 100');
  if((m=s.match(/^([\d.]+)\s*(?:out of|is what % of|\/)\s*([\d.]+)\s*(?:%|percentage|marks percentage|percent)?$/))&&!/^[\d.]+\s*\/\s*[\d.]+$/.test(s))return out(fmt(finite(m[1]/m[2]*100))+'%',m[1]/m[2]*100);
  if((m=s.match(/^([\d.]+)\s*(?:pe|par|ka|per)?\s*([\d.]+)%\s*(discount|off|gst|tax|extra)$/))&&/\s/.test(s.replace(/\s*%.*/,'').trim())){
   const a=+m[1],x=a*m[2]/100;return result(a+(/discount|off/.test(m[3])?-x:x),m[3].toUpperCase()+' = '+fmt(x)+'\nFinal amount')
  }
  if((m=s.match(/^(si|ci|simple interest|compound interest)\s+([\d.]+)[, ]+([\d.]+)%?[, ]+([\d.]+)$/))){
   const p=+m[2],r=m[3]/100,t=+m[4],amount=p*(m[1].startsWith('s')?1+r*t:(1+r)**t);return result(amount,'Annual rate, time in years. Interest = '+fmt(amount-p)+'\nTotal')
  }
  if((m=s.match(/^(area|perimeter|volume|circumference)(?: of)? (circle|rectangle|square|triangle|cube|sphere|cylinder) ([\d.]+)(?:[ ,]+([\d.]+))?$/))){
   const a=+m[3],b=+m[4],k=m[1]+m[2];
   const v={areacircle:Math.PI*a*a,circumferencecircle:2*Math.PI*a,perimetercircle:2*Math.PI*a,arearectangle:a*b,perimeterrectangle:2*(a+b),areasquare:a*a,perimetersquare:4*a,areatriangle:a*b/2,volumecube:a**3,volumesphere:4*Math.PI*a**3/3,volumecylinder:Math.PI*a*a*b}[k];
   if(!Number.isFinite(v))fail('Try area triangle 8 5 (base, height) or volume cylinder 3 10 (radius, height).');return result(v,m[1]+' of '+m[2]+(/circle|sphere|cylinder/.test(m[2])?' (radius '+a+')':''))
  }
  if(s.includes('=')&&s.includes('x')){
   const parts=s.replace(/\s/g,'').replace(/\*x/g,'x').split('=');
   if(parts.length!==2)return;
   const coef=[0,0,0];
   for(const [i,part] of parts.entries()){
    if(!part||/[+-]$|[+-]{2}/.test(part))return; for(const term of part.match(/[+-]?[^+-]+/g)||[]){
     const v=term.match(/^([+-]?)(\d*\.?\d*)(x(?:\^2)?)?$/);if(!v||(!v[2]&&!v[3]))return;
     coef[v[3]==='x^2'?2:v[3]?1:0]+=(i?-1:1)*(v[1]==='-'?-1:1)*Number(v[2]||1)
    }
   }
   const [c,b,a]=coef;if(!a){if(!b)return out(c?'No solution.':'Every real x works.');return result(-c/b,'x = '+fmt(-c)+' ÷ '+fmt(b))}
   const d=b*b-4*a*c;if(d<0)return out('x = '+fmt(-b/(2*a))+' ± '+fmt(Math.sqrt(-d)/Math.abs(2*a))+'i');
   return out('x = '+[...new Set([fmt((-b+Math.sqrt(d))/(2*a)),fmt((-b-Math.sqrt(d))/(2*a))])].join(' or '))
  }
  s=s.replace(/(\d)pi/g,'$1*pi').replace(/^(sqrt|sin|cos|tan|log|log10|cbrt|ln)\s+(?:of )?([\d.]+)°?$/,'$1($2)').replace(/^square root of (.+)$/,'sqrt($1)').replace(/^factorial (?:of )?(\d+)$/,'$1!');
  if(!/[\dπ]/.test(s)||s.replace(/\b(?:pi|e|mod|sqrt|sinrad|cosrad|tanrad|sin|cos|tan|log10|log2|log|ln|cbrt|abs|floor|round|ceil|fact|exp)\b/g,'').match(/[^0-9+*/%!().\s^-]/)||/^[\d.]+$/.test(s))return;
  const v=evaluate(s);return out(s+' = '+fmt(v),v)
 }
 return {solve(q,h){try{return solve(q,h)}catch(e){return out(e.message)}}};
})();
