function personal(q,name,h=[]){
 const s=q.trim().toLowerCase().replace(/[?!.।]+$/,'');
 const out=(reply,intent='personal')=>({reply,intent,source:'local'});
 const hindi=/[\u0900-\u097f]/.test(s),hing=/\b(kaun|kisne|kya|mera|naam|bhai|batao|bare|hai|banaya)\b/.test(s);
 if(/^(who am i|what('?s| is) my name|mera (naam|nam)( kya (hai|h))?|main kaun hu[n]?|मेरा नाम क्या है|मैं कौन हूँ|my name|mera naam batao|mera nam batao|what is my username)$/.test(s)){
  if(name)return out(hindi?'आपका नाम '+name+' है।':hing?'Aapka naam '+name+' hai.':'Your profile name is '+name+'.');
  const prior=h.slice().reverse().find(m=>m.sender==='user'&&/^(my name is |mera naam (?!kya))/i.test(m.text));
  return out(prior?'You told me '+prior.text.replace(/^(my name is |mera naam )/i,''):'You’re using Guest. Tell me your name or sign in.');
 }
 if(/\b(creator|founder|hackwithas|ayush sharma|who (built|created|made|developed) (you|31ai)|kisne (banaya|banai|bnaaya|bnaya)|tumhe kisne|tumko kisne|who is your developer|31ai developer)\b|किसने बनाया|निर्माता/.test(s))
 return out((hindi?'31AI को आयुष शर्मा (HackwithAS) ने बनाया है। वे Invertis University में B.Tech CSE के छात्र हैं।':hing?'31AI ko Ayush Sharma (HackwithAS) ne banaya hai. Woh Invertis University mein B.Tech CSE student hain. Unki interests cybersecurity, web development aur AI hain.':'Ayush Sharma (HackwithAS) created 31AI. He studies computer science at Invertis University and works on web development, cybersecurity and AI projects.')+'\nhttps://hackwithas.in','creator');
 if(/^(who are you|tumhara naam kya hai|तुम कौन हो|आप कौन हैं|tum kaun ho|तुम्हारा नाम क्या है|your name|31ai)$/.test(s))return out('I am 31AI, an independent personal assistant. HackwithAS');
 if(/^(hey|hello|hi|namaste|नमस्ते)$/.test(s))return out(q+(name?', '+name:'')+'! '+(hindi?'मैं कैसे मदद कर सकता हूँ?':'How can I help?'));
 if(/^(help|features|what can you do)$/.test(s))return out('Try these prompts\n- What is a primary key?\n- 18% of 1500\n- 10 km to miles\n- Plan SQL for 5 days\n- Summarize: paste your paragraph\n- Quiz me\nI use local tools and curated answers. I cannot browse live information.');
 if(/^(time|date|today.s date|what time is it|aaj ki date|kitne baje hain|current time)$/.test(s))return out(new Date().toLocaleString());
 let m=s.match(/^(-?[\d.]+)\s*%\s*(?:of|x)\s*(-?[\d.]+)$/);
 if(m&&Number.isFinite(m[1]*m[2]))return out(String(+((m[1]*m[2])/100).toPrecision(12)));
 m=s.match(/^(-?\d+(?:\.\d+)?)\s*(km|m|cm|miles|kg|g|lb|c|f|hours|min|seconds|ft|in)\s+(?:to|in)\s+(\w+)$/);
 if(m){const [,n,a,b]=m;for(const units of [{m:1,km:1000,cm:.01,miles:1609.344,ft:.3048,in:.0254},{kg:1000,g:1,lb:453.59237},{hours:3600,min:60,seconds:1}])if(units[a]&&Object.hasOwn(units,b))return out(+(n*units[a]/units[b]).toPrecision(9)+' '+b);
 if(a+b==='cf'||a+b==='fc')return out(+((a==='c'?n*1.8+32:(n-32)/1.8)).toPrecision(9)+' °'+b.toUpperCase())}
 m=s.match(/^plan (.{1,50}) for (\d+) days?$/);
 if(m&&+m[2]>0&&+m[2]<=30)return out('**'+m[1]+' study plan**\n'+Array.from({length:+m[2]},(_,i)=>'- Day '+(i+1)+' • '+(i===m[2]-1?'Take a closed-book quiz and review mistakes.':['Write the core definitions and one example each.','Work through a solved example. Repeat without notes.','Build a small example and test edge cases.','Explain the hardest concept aloud and check your gaps.'][i%4])).join('\n'));
 if(/^summari[sz]e:\s*./i.test(q)){
 const sentences=q.slice(q.indexOf(':')+1).trim().split(/(?<=[.!?।])\s+/);
 const words=t=>t.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu)||[],freq=new Map();
 for(const w of words(sentences.join(' ')))freq.set(w,(freq.get(w)||0)+1);
 return out(sentences.map((t,i)=>({t,i,v:words(t).reduce((a,w)=>a+freq.get(w),0)/Math.sqrt(t.length)})).sort((a,b)=>b.v-a.v).slice(0,2).sort((a,b)=>a.i-b.i).map(x=>x.t).join(' '))}
 if(s==='quiz me'){const r=KNOWLEDGE31[Math.floor(Math.random()*KNOWLEDGE31.length)];if(r)return out(r.questions[0]+'\nType “show answer” to check.','quiz:'+r.id)}
 if(s==='show answer'){const last=h.filter(x=>x.sender==='bot').pop();const r=KNOWLEDGE31.find(x=>'quiz:'+x.id===last?.intent);if(r)return out(r.answers.en||r.answers.hinglish||r.answers.hi)}
 return null;
}
