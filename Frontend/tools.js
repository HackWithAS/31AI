// Offline tools. No eval, remote inference or model downloads.
const Tutor31=(()=>{
 const out=(reply,intent='tool')=>({reply,intent,source:'local'});
 const clean=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
 const stop=new Set('can you me explain what is a an the please of in i tell how about does do are hai kya ka ki ke ko se aur mujhe bhai batao samjhao samjha de h yeh mera hain to notes my from'.split(' '));
 const words=s=>[...new Set(clean(s).split(' ').filter(x=>x&&!stop.has(x)))];
 function math(q){
  const expr=q.toLowerCase().replace(/^(?:calculate|solve|what is)\s+/,'').replace(/\?$/,'').replace(/[×x]/g,'*').replace(/÷/g,'/').trim();
  if(!/^[0-9.+\-*/^()\s]+$/.test(expr)||!/[+\-*/^]/.test(expr)||expr.length>160)return;
  const tokens=expr.match(/\d*\.?\d+|[^\s]/g);let i=0;
  function atom(){
   if(tokens[i]==='('){i++;const v=sum();if(tokens[i++]!==')')throw Error();return v}
   const n=Number(tokens[i++]);if(!Number.isFinite(n))throw Error();return n
  }
  function power(){if(tokens[i]==='-'){i++;return -power()}const a=atom();if(tokens[i]!=='^')return a;i++;return a**power()}
  function product(){let n=power();while(['*','/'].includes(tokens[i]))n=tokens[i++]==='*'?n*power():n/power();return n}
  function sum(){let n=product();while(['+','-'].includes(tokens[i]))n=tokens[i++]==='+'?n+product():n-product();return n}
  try{const n=sum();if(i!==tokens.length)throw Error();return out(Number.isFinite(n)?expr+' = '+Number(n.toPrecision(13)):'This result is undefined or out of range.','math')}
  catch{return out('Check your parentheses and operators. Try (1250 + 350) * 0.18.')}
 }
 const code={
 fibonacci:['Fibonacci','Each term is the sum of the two before it.','a, b = 0, 1\nfor _ in range(10):\n    print(a, end=" ")\n    a, b = b, a + b','0 1 1 2 3 5 8 13 21 34'],
 factorial:['Factorial','Multiply the integers from 1 through n. The product starts at 1, which also handles 0!.','n = 5\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)','120'],
 palindrome:['Palindrome','Compare the text with its reverse.','text = "Level".casefold()\nprint(text == text[::-1])','True'],
 prime:['Prime number','If n is composite, it has a factor no larger than its square root.','from math import isqrt\nn = 29\nprime = n > 1 and all(n % d for d in range(2, isqrt(n) + 1))\nprint(prime)','True'],
 'binary search':['Binary search','Each comparison removes half the remaining sorted values.','def find(a, key):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == key:\n            return mid\n        if a[mid] < key:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(find([2, 5, 8, 11], 8))','2'],
 'bubble sort':['Bubble sort','Move the largest remaining element to the end on each pass.','a = [7, 3, 1, 4]\nfor end in range(len(a)-1, 0, -1):\n    for i in range(end):\n        if a[i] > a[i+1]:\n            a[i], a[i+1] = a[i+1], a[i]\nprint(a)','[1, 3, 4, 7]'],
 'reverse string':['Reverse a string','A slice with a step of -1 visits the characters in reverse.','print("hello"[::-1])','olleh']
 };
 const examples={
 stack:'Push A, then B. Pop returns B first. Think of Undo in a text editor.',
 queue:'Enqueue A, then B. Dequeue returns A first, like a line at a ticket counter.',
 'binary search':'Find 8 in [2, 5, 8, 11, 14]. The middle is 8, so you found it in one comparison. The list must be sorted.',
 'primary key':'Two students may share a name, but roll numbers 101 and 102 identify them separately.',
 'foreign key':'An enrolment with student_id 101 refers to the student whose primary key is 101.',
 sql:'SELECT city, COUNT(*) FROM students GROUP BY city;',
 dbms:'A library records books, borrowers and loan dates in related tables. A DBMS can find overdue loans.',
 python:'print(sum([10, 20, 30])) displays 60.',
 html:'<h1>31AI</h1> creates a top-level heading.',
 css:'h1 { color: green } changes heading text to green.',
 javascript:'console.log([1, 2, 3].map(n => n * 2)) prints [2, 4, 6].',
 'data analytics':'Group sales by city and compare each total to last month. Check missing dates before drawing conclusions.',
 normalization:'Keep a course title in Courses once. Enrolments store its course ID, so renaming a course requires one edit.',
 recursion:'factorial(3) = 3 × factorial(2) = 3 × 2 × 1 = 6.',
 'machine learning':'A classifier learns from labelled emails. Test it on separate emails to estimate how often it identifies spam correctly.'
 };
 function findTopic(s,rows){
  const key=words(s).join(' ');
  if(!key)return;
  return rows.find(r=>words(r.questions[1]||r.questions[0]).join(' ')===key)
 }
 function example(q,h,rows){
  const n=clean(q).replace(/\b(?:pls|plz|please|bhai|yaar)\b/g,'').replace(/\s+/g,' ').trim();
  const named=n.match(/^(?:give (?:me )?(?:an )?)?(?:example (?:of|for) (.+)|(.+) (?:ka|ke) (?:ek )?example(?: (?:do|de|dijiye|dikhao))?)$/);
  const bare=/^(?:(?:give (?:me )?(?:an )?|for |iska |ek |aur )?(?:example|eg)(?: (?:do|de|dijiye|bata|batao|dikhao))?|(?:इसका |एक )?उदाहरण(?: (?:दो|दीजिए|दिखाओ))?)$/u.test(n);
  if(!named&&!bare)return;
  const previous=[...h].reverse().find(m=>m.sender==='bot'&&m.intent);
  const subject=named&&(named[1]||named[2]);
  const last=subject?findTopic(subject,rows):rows.find(r=>previous?.intent==='custom:'+r.id);
  const term=last?clean(last.questions[1]||last.questions[0]):subject;
  if(term&&Object.hasOwn(examples,term))return out(examples[term],last?'custom:'+last.id:'example');
  if(term)return out('I don’t have a verified worked example for '+term+' yet.',last?'custom:'+last.id:'clarify');
  return out(/[\u0900-\u097f]/u.test(n)?'किस विषय का उदाहरण चाहिए? विषय का नाम बताइए।':/\b(?:iska|ek|aur|do|de|dijiye|bata|batao|dikhao)\b/.test(n)?'Kis topic ka example chahiye? Topic ka naam batao.':'Which topic would you like an example for?','clarify')
 }
 function languageFollowup(q,h,rows){
  const n=clean(q).replace(/\b(?:please|pls|plz|bhai|yaar)\b/g,'').replace(/\s+/g,' ').trim();
  const match=n.match(/^(?:(?:explain|say|repeat)(?: (?:it|that))? in |(?:in|isko|ise) )?(hindi|hinglish|english)(?: (?:me|mein|main))?(?: (?:bata|batao|samjhao|bol|bolo|likho))?$/)||
   n.match(/^(?:इसे |इसको )?(हिंदी|हिन्दी|हिंग्लिश|अंग्रेज़ी|अंग्रेजी|इंग्लिश)(?: में)?(?: (?:बताओ|बताइए|समझाओ|समझाइए|बोलो|लिखो))?$/u);
  if(!match)return;
  const desired=match[1],lang=/^(?:hindi|हिंदी|हिन्दी)$/u.test(desired)?'hi':/^(?:hinglish|हिंग्लिश)$/u.test(desired)?'hinglish':'en';
  const previous=[...h].reverse().find(m=>m.sender==='bot'&&m.intent);
  const last=rows.find(r=>previous?.intent==='custom:'+r.id);
  const notice=last?{
   hi:'इस विषय का सत्यापित हिंदी उत्तर अभी उपलब्ध नहीं है।',
   hinglish:'Is topic ka verified Hinglish answer abhi available nahi hai.',
   en:'I don’t have a verified English answer for this topic yet.'
  }:{
   hi:'किस विषय को हिंदी में समझाऊँ? विषय का नाम बताइए।',
   hinglish:'Kis topic ko Hinglish mein samjhaun? Topic ka naam batao.',
   en:'Which topic should I explain in English?'
  };
  return out(last?.answers?.[lang]||notice[lang],last?'custom:'+last.id:'clarify')
 }
 const sqlJs={
  en:'**SQL** is used to query and update data in a database. **JavaScript** is a general-purpose programming language used for tasks such as responding to clicks or running application logic. In a dashboard, JavaScript can request a report from the server, while SQL selects the rows for that report.',
  hi:'**SQL** से डेटाबेस में डेटा खोजते और बदलते हैं। **JavaScript** एक प्रोग्रामिंग भाषा है, जिससे बटन क्लिक जैसे काम और ऐप का लॉजिक संभालते हैं। डैशबोर्ड में JavaScript रिपोर्ट माँग सकती है और SQL उसके लिए डेटाबेस से रिकॉर्ड चुन सकती है।',
  hinglish:'**SQL** database mein data query aur update karti hai. **JavaScript** ek general-purpose programming language hai jo button clicks aur app logic handle karti hai. Dashboard mein JavaScript report maang sakti hai aur SQL us report ke records nikal sakti hai.'
 };
 function compareFollowup(q,h,rows){
  const n=clean(q).replace(/ (?:please|pls|plz)$/,'');
  const en=n.match(/^compare (?:it|that|this) (?:to|with|and|versus|vs) (.+)$/);
  const hi=n.match(/^(?:इसे|इसकी|इसको|उसकी|उसे) (.+) (?:से|के साथ) तुलना (?:करो|कीजिए|करें)$/u);
  const hl=n.match(/^(?:isko|ise|usko|iski) (.+) (?:se|ke saath) compare (?:karo|kar|karo na)$/);
  if(!en&&!hi&&!hl)return;
  const lang=hi?'hi':hl?'hinglish':'en', subject=(en||hi||hl)[1];
  const previous=[...h].reverse().find(m=>m.sender==='bot'&&m.intent);
  const active=rows.find(r=>previous?.intent==='custom:'+r.id);
  const target=findTopic(subject==='js'?'javascript':subject,rows);
  const name=r=>r.questions[1]||r.questions[0];
  if(!active)return out(lang==='hi'?'किस विषय की तुलना करनी है?':lang==='hinglish'?'Kis topic ko compare karna hai?':'What should I compare with '+(target?name(target):'the other topic')+'?','comparison-needs-context');
  if(!target)return out(lang==='hi'?'इस जोड़ी की भरोसेमंद तुलना अभी उपलब्ध नहीं है।':lang==='hinglish'?'Is pair ka verified comparison abhi available nahi hai.':'I don’t have a verified comparison for that pair yet.','comparison-unavailable');
  if(active===target)return out(lang==='hi'?'ये दोनों एक ही विषय हैं।':lang==='hinglish'?'Yeh dono ek hi topic hain.':'Those refer to the same topic.','comparison');
  const pair=[active,target].map(r=>clean(name(r))).sort().join('|');
  if(pair==='javascript|sql')return out(sqlJs[lang],'comparison');
  const summary=r=>r.answers?.[lang]||r.answers?.en||r.answers?.hinglish||r.answers?.hi;
  return out([active,target].map(r=>'**'+name(r)+'**\n'+summary(r)).join('\n\n'),'comparison');
 }
 const stepGuides={
  photosynthesis:{
   en:['Chlorophyll absorbs light energy.','The light-powered reactions use water and release oxygen.','The plant uses the energy to turn carbon dioxide into sugars.'],
   hi:['क्लोरोफिल प्रकाश की ऊर्जा सोखता है।','प्रकाश से चलने वाली अभिक्रियाएँ पानी का उपयोग करती हैं और ऑक्सीजन छोड़ती हैं।','पौधा इस ऊर्जा का इस्तेमाल करके कार्बन डाइऑक्साइड से शर्करा बनाता है।'],
   hinglish:['Chlorophyll light ki energy absorb karta hai.','Light se chalne wali reactions paani use karti hain aur oxygen release karti hain.','Plant isi energy se carbon dioxide ko sugars banane ke liye use karta hai.']
  },
  'binary search':{
   en:['Start with a sorted list, for example [2, 5, 8, 11, 14], and look for 11.','Check the middle: 8. Since 11 is bigger, keep only the right half [11, 14].','Check its middle (rounding down): 11. If there is no element left to check instead, the target is absent.'],
   hi:['क्रम में लगी सूची [2, 5, 8, 11, 14] से शुरू करें। हमें 11 ढूँढना है।','बीच का अंक 8 है। 11 बड़ा है, इसलिए सिर्फ़ दायाँ आधा [11, 14] रखें।','फिर बीच का स्थान चुनें (दो स्थान हों तो पहला): 11 मिल गया। अगर कोई स्थान न बचे तो लक्ष्य सूची में नहीं है।'],
   hinglish:['Sorted list [2, 5, 8, 11, 14] mein 11 dhundho.','Middle 8 hai. 11 bada hai, toh sirf right half [11, 14] rakho.','Is half ka middle check karo (do positions mein pehli): 11 mil gaya. Kabhi positions khatam ho jaayein toh target list mein nahi hai.']
  }
 };
 function stepsFollowup(q,h,rows){
  const n=clean(q).replace(/^(?:please|pls|plz|bhai) | (?:please|pls|plz)$/g,'');
  const hi=/^(?:(?:इसे|इसको|उसको) )?(?:चरण दर चरण|कदम दर कदम) (?:समझाओ|समझाइए|बताओ|बताइए)$/u.test(n);
  const hl=/^(?:(?:isko|ise|usko) )?step by step (?:samjhao|samjha do|samjha de|batao|bata do)$/.test(n);
  const en=/^(?:(?:explain (?:it|this|that)|walk me through (?:it|this|that)|show me) )?step by step$/.test(n);
  if(!hi&&!hl&&!en)return;
  const lang=hi?'hi':hl?'hinglish':'en';
  const previous=[...h].reverse().find(m=>m.sender==='bot'&&m.intent);
  const active=rows.find(r=>previous?.intent==='custom:'+r.id);
  if(!active)return out(hi?'किस विषय को चरण दर चरण समझाऊँ?':hl?'Kis topic ko step by step samjhaun?':'Which topic should I explain step by step?','steps-needs-context');
  const title=active.questions[1]||active.questions[0],key=clean(title);
  const steps=Object.hasOwn(stepGuides,key)?stepGuides[key][lang]:null;
  if(!steps)return out(hi?'इस विषय की भरोसेमंद चरण-दर-चरण व्याख्या अभी उपलब्ध नहीं है।':hl?'Is topic ki verified step-by-step guide abhi available nahi hai.':'I don’t have a verified step-by-step guide for that topic yet.','custom:'+active.id);
  return out('**'+title+'**\n'+steps.map((step,i)=>'- '+(i+1)+'. '+step).join('\n'),'custom:'+active.id);
 }
 function ask(q,h,rows){
  const n=clean(q),previous=[...h].reverse().find(m=>m.sender==='bot'&&m.intent);
  if(n==='show answer'||n==='quiz me')return;
  const m=math(q);if(m)return m;
  const conv=n.match(/^(?:convert )?([0-9a-f]+) (?:from )?(binary|decimal|hex|hexadecimal|octal) (?:to|in) (binary|decimal|hex|hexadecimal|octal)$/);
  if(conv){const bases={binary:2,decimal:10,hex:16,hexadecimal:16,octal:8},[,digits,from,to]=conv;
   if(digits.length>128||[...digits].some(c=>parseInt(c,16)>=bases[from]))return out('Check the digits for '+from+' input.');
   const val=[...digits].reduce((v,c)=>v*BigInt(bases[from])+BigInt(parseInt(c,16)),0n);
   return out(digits+' ('+from+') = **'+val.toString(bases[to]).toUpperCase()+'** ('+to+')')}
  if(/\b(code|python|program|script)\b/.test(n)&&!/\b(java|javascript|cpp|c|sql)\b/.test(n)){
   for(const [name,[title,why,body,result]] of Object.entries(code))if(n.includes(name))return out('**'+title+' in Python**\n'+why+'\n~~~python\n'+body+'\n~~~\nOutput: '+result,'code:'+name)
  }
  const pair=n.replace(/^(difference between|compare|differentiate) /,'').split(/ (?:and|vs|versus|aur|with) /);
  if(pair.length===2){
   const [a,b]=pair.map(x=>findTopic(x,rows));
   if(a&&b&&a!==b)return out([a,b].map(r=>'**'+(r.questions[1]||r.questions[0])+'**\n'+(r.answers.en||r.answers.hinglish||r.answers.hi)).join('\n\n'),'comparison')
  }
  const requestedExample=example(q,h,rows);if(requestedExample)return requestedExample;
  const language=languageFollowup(q,h,rows);if(language)return language;
  const last=rows.find(r=>previous?.intent==='custom:'+r.id);
  if(last&&n==='explain again')return out(last.answers.en||last.answers.hinglish||last.answers.hi,previous.intent);
  if(/^(?:what is |explain |define |mujhe |tell me about )/.test(n)||/ (kya hai|kya h|samjhao|samjha de)$/.test(n)){
   const r=findTopic(n,rows);
   if(r){const a=r.answers;return out((/\b(kya|samjha|samjhao|mujhe)\b/.test(n)&&a.hinglish)||a.en||a.hinglish||a.hi,'custom:'+r.id)}
  }
 }
 function notes(text,q){
  const keys=words(q);
  const parts=text.replace(/\r/g,'').split(/\n+|(?<=[.!?।])\s+/).map(s=>s.trim()).filter(Boolean);
  if(!parts.length)return out('No readable text in this file.');
  const freq=new Map(),summary=/^(summarize|summarise|summary|short notes|summary do)\b/i.test(q);
  const docs=parts.map((t,i)=>{const set=words(t);for(const w of set)freq.set(w,(freq.get(w)||0)+1);return {t,i,set}});
  for(const d of docs)d.score=summary?d.set.reduce((s,w)=>s+Math.log(1+freq.get(w)),0)/Math.sqrt(d.set.length||1):keys.reduce((s,w)=>s+(d.set.includes(w)?1:0),0);
  const hits=docs.filter(d=>summary||d.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
  if(summary)hits.sort((a,b)=>a.i-b.i);
  return out(hits.length?'**'+(summary?'Key sentences':'Matching passages')+'**\n'+hits.map(d=>'- ['+(d.i+1)+'] '+d.t.slice(0,550)).join('\n'):'I couldn’t find those terms in your notes. Try a keyword from the file.','notes')
 }
 return {ask,notes,example,languageFollowup,compareFollowup,stepsFollowup};
})();
