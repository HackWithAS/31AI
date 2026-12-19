const Brain31=(()=>{
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
 const out=(reply,intent='chat')=>({reply,intent,source:'local'});
 const short={hlw:'hello',hlo:'hello',helo:'hello',hii:'hi',hiii:'hi',heyy:'hey',hy:'hi',bro:'bhai',bhaai:'bhai',bhiyaa:'bhai',bhyi:'bhai',yr:'yaar',yrr:'yaar',yar:'yaar',gm:'good morning',gn:'good night',gud:'good',kyaaa:'kya',ky:'kya',kyaa:'kya',kese:'kaise',kse:'kaise',kaisa:'kaise',h:'hai',hn:'haan',hu:'hoon',hun:'hoon',kr:'kar',rha:'raha',rhi:'rahi',rhe:'rahe',kro:'karo',pls:'please',plz:'please',plzz:'please',mje:'mujhe',mjhe:'mujhe',muje:'mujhe',mujko:'mujhe',mujhe:'mujhe',nhi:'nahi',ni:'nahi',nai:'nahi',smjh:'samajh',smjha:'samjha',samjh:'samajh',bta:'bata',btao:'batao',btana:'batana',btaana:'batana',thx:'thanks',ty:'thanks',tnx:'thanks',thnx:'thanks',thik:'theek',thk:'theek',okk:'ok',okkk:'ok',eg:'example',ex:'example',kch:'kuch',koii:'koi',aurrr:'aur',wht:'what',u:'you',ur:'your',pdhai:'padhai',clg:'college',ppr:'paper',frnd:'friend',gya:'gaya',acha:'accha',achha:'accha',nind:'neend',lg:'lag',kkrh:'kya kar rahe ho',wyd:'what are you doing',hru:'how are you',nm:'naam',py:'python',js:'javascript'};
 const expand=q=>norm(q).split(' ').map(t=>Object.hasOwn(short,t)?short[t]:t).join(' ').replace(/\b(kesi|kaisi|kase)\b/g,'kaise').replace(/\bk h\b/g,'kya hai').replace(/^kya (?:hai )?hal/,'kya haal').replace(/\b(bhai|yaar|please|zara|bro)\b/g,' ').replace(/\s+/g,' ').trim();
 const daily=[
 [/^(hello|hi|hey|namaste|नमस्ते|hola|suno|sun|oye|are|ji|ji bol|hanji|bol|hello ji|hlo ji|सुनो)$/,['Haan, bolo! Aaj kya chal raha hai?','Hey! Padhai, coding ya bas thodi baat?','Haan, sun raha hoon. Batao!']],
 [/^(kaise (ho|hai|hain|chal raha hai)|tu kaise hai|aap kaise (ho|hain)|kya haal( hai| chaal)?|kaise ho tum|how are you|how r you|kaise|sab badhiya|कैसे हो|क्या हाल है)$/,['Main ready hoon! Tum batao, din kaisa ja raha hai?','Badhiya! Tum kaise ho?']],
 [/^(kya (kar (raha|rahe|rahi) (hai|ho)|chal raha( hai)?|scene( hai)?|ho raha hai)|what are you doing|whats up|sup|aur bata|or bata|aur sunao|aur batao)$/,['Abhi tumse baat kar raha hoon. Aaj kuch naya hua?','Chalo tum batao, aaj ka best part kya tha?']],
 [/^(good morning|morning|suprabhat|सुप्रभात)$/,['Good morning! Aaj ka ek important kaam kya hai?']],
 [/^(good night|night|gn ji|sone ja raha hoon|शुभ रात्रि)$/,['Good night! Aaram se sona. Kal phir milte hain.']],
 [/^(good afternoon|good evening)$/,['Hey! Din kaisa raha?']],
 [/^(m |me |mai |main |sab )?(badiya|badhiya|mast|theek|accha|sahi|fine|i am fine|im fine|great|awesome)( hoon| hai| tha| ho| gaya)?$/,['Badhiya! Aage kya karna hai?','Accha laga sunke. Kuch discuss karein?']],
 [/^(ok|okay|done|haan|ha|hmm+|oh|accha ji|yup|yes|samajh (gaya|aaya)|ठीक है)$/,['Theek hai. Agla sawaal bhejo jab ready ho.','Got it!']],
 [/^(no|nahi|na|nope|nah)$/,['Theek hai. Kis cheez par baat karein?']],
 [/^(thanks|thank you|tysm|thankyou|dhanyawad|shukriya|धन्यवाद)( so much)?$/,['Kabhi bhi!','You’re welcome!']],
 [/^(bye|bye bye|goodbye|alvida|milte hai|phir milte hai|tata)$/,['Phir milte hain! Apna khayal rakhna.']],
 [/^(sorry|sry|my bad|galti ho gai)$/,['Koi baat nahi. Aage badhte hain.']],
 [/(udaas|udas|sad|tension|mood (kharab|off)|akela|lonely|pareshan|stress|theek nahi|accha nahi lag|मन उदास)/,['Kya hua? Chaaho toh bas batao, ya hum milkar ek chhota next step soch sakte hain.']],
 [/(bore ho|bor ho|bored|boring|time pass|timepass)/,['Ek quick riddle karein? Aisi kya cheez hai jo tumhari hai par doosre log zyada use karte hain?','Ek chhota challenge karein? “Quiz me” likho, ya “joke” bolo.'],'riddle'],
 [/(khana kha|khaya|kha liya|lunch kiya)/,['Main software hoon, khana nahi khata. Tumne kya khaya?']],
 [/(bhook|bhukh|kya (khau|banau|khaun)|hungry)/,['Jaldi banana hai toh poha ya besan chilla try karo. Kitchen mein kya pada hai?']],
 [/(padhai|padhne|padhne ka|padhna).*(man|mann|mood|focus).*nahi|focus nahi|padhai nahi/,['Bas 10 minute ke liye ek easy question lo. Phone side mein rakho, pehle khud try karo aur phir solution check karo. Kaunsa subject hai?']],
 [/(kal|kl|tomorrow).*(exam|paper|test)|(paper|exam).*kal/,['Pehle important topics chuno. 25 minute revision, 5 minute break, phir bina notes ek question solve karo. Kaunsa subject hai?']],
 [/(joke|chutkula|jok suna|meme suna)/,['Programmer ne chai ka cup kyun badla? Purane cup mein Java ka bug tha.','Teacher: Homework kahan hai? Student: Localhost pe hai, deploy karna reh gaya.']],
 [/^(are you human|tum insan ho|tu insaan hai|kya tum insan ho)$/,['Main 31AI hoon, ek software assistant. Main local rules, examples aur calculations se reply karta hoon.']],
 [/^(tum kaha rehte ho|kaha se ho|where do you live|kaha ho)$/,['Main tumhare browser mein chalta hoon. Mere liye alag se laptop chalu rakhna zaroori nahi hai.']],
 [/(tum kya kar sakte ho|kya kya kar|kya aata|kya ata|help me|madad|help chahiye|kya karu)/,['Padhai, coding, maths ya daily life? Ek example bhejo. Jaise “SQL kya h”, “500 ka 15%” ya “kal exam h”.']]
 ];
 const topic=r=>r.id.startsWith('lesson')?r.questions[1]||r.questions[0]:r.questions[0];
 const answer=(r,q,requested)=>{const a=r.answers;const lang=requested||(/[\u0900-\u097f]/.test(q)?'hi':/\b(kya|hai|h|bata|batao|samjha|kaise|hinglish)\b/.test(q)?'hinglish':'en');return out(a[lang]||a.en||a.hinglish||a.hi,'custom:'+r.id)};
 const terms=q=>norm(q).split(' ').filter(t=>t&&!/^(tell|about|please|me|is|a|an|the|of|what|in|hai|ka|ki|ke|do|de|kya|kise|explain|define|bata|batao|batana|samjha|samjhao|hota|hoti|mujhe|short|mein|me|simple|easy|bhai|yaar|matlab|mtlb|meaning|bhi|thoda|detail|se|kr|kar|ko|h|k|baare|bare|can|you|तो|क्या|है)$/.test(t));
 // Strip complete, recognized definition wrappers, never arbitrary unmatched terms.
 function definitionLookup(text,rows){
  const n=norm(text);
  const prompt=n.match(/^give me (?:the |a )?definition of (.+)$/)
   ||n.match(/^(?:what (?:is|are) |explain |define )?(.+?) in simple (?:words|terms)$/)
   ||n.match(/^how does (?:an? )?(.+?) request work$/)
   ||n.match(/^(.+?) ka (?:meaning|matlab) (?:bta|bata|batao|batana)$/)
   ||n.match(/^(.+?) (?:का मतलब )?क्या (?:है|होता है|होती है|होते हैं)$/u);
  if(!prompt)return;
  const aliases=new Map([['प्राथमिक कुंजी','primary key'],['विदेशी कुंजी','foreign key']]);
  const key=aliases.get(prompt[1])||prompt[1];
  const matched=rows.filter(r=>r.questions.some(v=>norm(v)===key));
  // Request-shaped questions only use this shortcut for topics whose definitions include requests.
  if(/^how does /.test(n)&&!['http','https'].includes(key))return;
  if(matched.length===1)return answer(matched[0],n,/ ka (?:meaning|matlab) /.test(n)?'hinglish':undefined);
 }
 function close(a,b){
  if(a===b)return true;
  if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1||!(/^[a-z]+$/.test(a+b)))return false;
  let i=0;while(a[i]===b[i])i++;
  if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&b[i]===a[i+1]&&a.slice(i+2)===b.slice(i+2));
  return a.length>b.length?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)
 }
 function respond(q,h=[],name='',rows=globalThis.KNOWLEDGE31){
  const prev=h.filter(x=>x.sender==='bot'&&x.intent).at(-1);
  const last=rows.find(r=>'custom:'+r.id===prev?.intent);
  const raw=norm(q),s=expand(q),clean=s.replace(/^(hi|hey|hello) /,'');
  if(/^(hello|hi|hey|good morning|good afternoon|good evening|good night)$/.test(s)&&!/\b(bhai|yaar|ji|kya)\b/.test(raw)){
   const greetings={'good morning':'Good morning! How can I help you today?','good afternoon':'Good afternoon! How can I help?','good evening':'Good evening! How can I help?','good night':'Good night! Sleep well.'};
   return out(greetings[s]||('Hello'+(name?', '+name:'')+'! How can I help you?'),'greeting')
  }
  if(/^(नमस्ते|सुप्रभात)$/.test(s))return out('नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?','greeting');
  if(/^(?:help|commands|features|what can you do)$/.test(s))return out('Try one of these\n- “bhai dbms kya h”, then “eg de”\n- “Compare stack and queue”\n- “Python fibonacci code”\n- “sqrt(144) + 5!”, then “ans * 2”\n- “10 km to m” or “2x + 5 = 17”\n- “Quiz me” or “Plan SQL for 5 days”\n- Add a text file and type Summarize.');
  if(/^(?:hahaha+|haha|lol|😂|🤣|😄|😆)/.test(q.toLowerCase()))return out('Haha! Ek aur joke sunoge?','jokeOffer');
  if(prev?.intent==='jokeOffer'&&/^(haan|ha|yes|ok|sunao)$/.test(s))return out('Teacher: Homework kahan hai? Student: Localhost pe hai, deploy karna reh gaya.');
  if(/^(?:👍|🙏|❤️|❤)/.test(q))return out('Bilkul! Jab ready ho, agla sawaal bhej do.');
  if(/^(?:😢|😭|😔)/.test(q))return out('Kya hua? Tum chaho toh bata sakte ho.');
  if(/(?:kaise|kese).*(?:learn|yaad|sikh|seekh|padhu|padhe)/.test(s))return out('Ek chhota topic chuno. Pehle ek example dekho, phir notes band karke khud try karo. Kal wahi sawaal dobara karo. Kis topic se start karna hai?');
  const calc=Calc31.solve(q,h);if(calc)return calc;
  const steps=Tutor31.stepsFollowup?.(q,h,rows);if(steps)return steps;
  const comparison=Tutor31.compareFollowup?.(q,h,rows);if(comparison)return comparison;
  const requestedExample=Tutor31.example?.(q,h,rows);if(requestedExample)return requestedExample;
  const language=Tutor31.languageFollowup?.(q,h,rows);if(language)return language;
  const exact=rows.find(r=>r.questions.some(v=>norm(v)===raw));
  if(exact)return answer(exact,clean);
  const definition=definitionLookup(q,rows);if(definition)return definition;
  const daily15=globalThis.Conversation15?.reply(q,h);if(daily15)return daily15;
  if(/^(math|maths|calculator|calculation|math help|math help me)$/.test(s))return out('Try 2x + 5 = 17, sqrt(144), sin(30), 12!, 5C2, 1200 ka 18%, mean 2 4 6, HCF 12 16 or area circle 7. Use ans * 2 for the last result.');
  if(!name&&/^(mera (nam|naam)|my name|who am i|what is my name)/.test(s)){
   const intro=h.filter(x=>x.sender==='user').map(x=>x.text.match(/^(?:mera na+m|my name is)\s+([\p{L}\p{M}]+(?: [\p{L}\p{M}]+)?)(?: hai| h)?$/iu)).filter(m=>m&&!/^(kya|bata|bta|kaun|ky|what)/i.test(m[1])).at(-1);
   if(intro&&/kya|who am i|what is|bata/.test(s))return out('Tumne apna naam '+intro[1].replace(/ (hai|h)$/i,'')+' bataya tha.');
  }
  if(/^(mera|my) (nam|naam|name)( kya( hai)?| bata| batao| kya tha)?$|^(who am i|main kaun hoon|mai kon hoon|what is my name)$/.test(s))return personal('who am i',name,h);
  if(/^(?:tu|tum|aap) (kon|kaun)|^(tera|tumhara|apka|aapka) (naam|nam)|^who r you/.test(s))return personal('who are you',name,h);
  if(/(kisne|kis ne|kon).*(banaya|bnaya|banaya hai)|creator|hackwithas|ayush sharma/.test(s))return personal('who created 31ai',name,h);
  if(/^(?:mera (?:naam|nam)|my name is) /.test(s))return name?out('Your signed-in profile is '+name+'.'):out('Nice to meet you! I can refer to your name in this chat.');
  if(prev?.intent==='riddle'&&/^(kya|bata|batao|answer|naam|name|pata nahi|show answer)$/.test(s))return out('Tumhara naam! Doosre log tumhe bulaate waqt use karte hain.');
  if(last&&/^(short( me| mein)?|easy|easy me|simple( me)?|samajh nahi (aaya|aya|aa raha)|samjha de|fir se|short answer|one line|aur simple|thoda easy|short me bata|nahi samjha)$/.test(s)){
   const a=last.answers.hinglish||last.answers.en||last.answers.hi;
   const ex=Tutor31.ask('example',h,rows);
   return out(a.split(/(?<=[.!?।])\s+/)[0]+(!s.includes('short')&&ex&&!ex.reply.includes('don’t have')?'\n'+ex.reply:''),prev.intent)
  }
  if(!s&&raw)return out('Haan bhai, bolo!');
  if(/^(kk rh|kkr|kkrh|kkrh ho|kya kar rahe|kya kar raha|kya karte ho|kya krre ho|kya krre|ka kar rahe ho)$/.test(clean))return out('Tumse baat kar raha hoon. Tum kya kar rahe ho?');
  if(/^(abhi |aaj |aaj ki )?(time|date|din|tarikh|samay|waqt|kitne baje)( kya| kitna| kaun sa)?( hua| ho rahe)?( hai| hain)?$/.test(clean))return out(new Date().toLocaleString('en-IN',{dateStyle:'full',timeStyle:'short'}));
  if(/^(aaj|kal|parso|tomorrow|yesterday) (kya din hai|kaun sa din hai|konsa din hai|day|date kya hai|kya din hoga)$/.test(clean)){
   const d=new Date();d.setDate(d.getDate()+({aaj:0,kal:1,parso:2,tomorrow:1,yesterday:-1})[clean.split(' ')[0]]);
   return out(d.toLocaleDateString('en-IN',{dateStyle:'full'})+' (device calendar)')
  }
  if(/^(?:mera nam|mera naam|my name is) /.test(clean)&&name)return out('Your profile name is '+name+'.');
  if(/^(?:mera nam|mera naam|my name is) /.test(clean))return out('Nice to meet you! I can remember that in this chat.');
  if(/^(ab |or |aur )?(kuch|kuch aur|kuch bata|kuch naya bata|kuch batao|batao|bata|bol|sunao)$/.test(clean))return out('Ek interesting fact sunoge ya riddle try karoge?');
  if(/^(fact|interesting fact|fun fact|fact bata)$/.test(clean))return out('Binary mein 10 ka matlab decimal 2 hota hai. Har position do ki power hoti hai. Try “convert 1010 from binary to decimal”.');
  if(/^(riddle|paheli|paheli suna)$/.test(clean))return out('Aisi kaunsi cheez hai jo tumhari hai lekin dusre log zyada use karte hain?','riddle');
  if(/^(kya|kyu|kyun|why|kaise|how|matlab|mtlb)$/.test(clean)&&last)return out('**'+topic(last)+'**\n'+(last.answers.hinglish||last.answers.en||last.answers.hi)+'\nKya tum ek example chahte ho?',prev.intent);
  const pair=clean.replace(/^(?:diff|difference) (?:between |btw )?/,'').replace(/ (?:m |me |mein )?(?:diff|difference|antar|farak|fark)(?: kya hai)?$/,'').replace(/\b(?:aur|or|and|vs)\b/,'vs');
  if(pair.includes(' vs ')){const d=Tutor31.ask(pair,h,rows);if(d?.intent==='comparison')return d}
  if(/^\d+$/.test(s))return out('Is number ke saath kya karna hai? Jaise '+s+' * 2, sqrt('+s+') ya '+s+' ka 10%.');
  if(/^(hi|hello|hey|namaste|नमस्ते)$/.test(s)&&name)return personal(s,name,h);
  for(const [pattern,options,id] of daily)if(pattern.test(clean))return out(options.filter(t=>t!==prev?.text)[0]||options[0],id);
  const core=personal(q,name,h)||Tutor31.ask(q,h,rows)||Training31.answer(q,h,rows)||Assistant31.reply(q,h);
  if(core)return core;
  const tokens=terms(clean);
  const matches=[];
  if(tokens.length&&tokens.length<=14&&!tokens.some(t=>/^\d+$/.test(t))){
   for(const r of rows){
    let best=0;
    for(const variant of r.questions){
     const a=terms(variant);if(!a.length||a.some(t=>/^\d+$/.test(t)))continue;
     const hits=a.filter(x=>tokens.some(y=>close(x,y))).length;
     const score=hits/Math.max(a.length,tokens.length);
     if(score>best)best=score;
    }
    if(best>=.47)matches.push({r,score:best})
   }
  }
  matches.sort((a,b)=>b.score-a.score);
  if(matches.length){
   const top=matches[0];
   if(top.score===1&&matches[1]?.score!==1){
    const a=answer(top.r,clean);
    return tokens.every(t=>top.r.questions.some(v=>terms(v).includes(t)))?a:out('Closest match • **'+topic(top.r)+'**\n'+a.reply,a.intent)
   }
   if(matches[1]?.score===top.score)return out('Kaunsa topic samajhna hai? '+matches.slice(0,3).map(x=>topic(x.r)).join(' / '));
   const a=answer(top.r,clean);return out('Related topic • **'+topic(top.r)+'**\n'+a.reply+'\nIs this the part you meant?',a.intent)
  }
  if(/(error|issue|bug|failed|nahi chal)/.test(s))return out('Error kis app ya command mein aaya? Pehli error line aur usse pehle ka step bhejo. Password ya API key hata dena.');
  if(/(today|live|weather|latest|mausam|news|score)/.test(s))return out('Mere paas live feed nahi hai. Latest report ka text paste karke “Summarize:” lagao, main main points nikaal sakta hoon.','clarify');
  if(/[\u0900-\u097f]/u.test(raw))return out('इस सवाल का भरोसेमंद जवाब मेरे पास अभी नहीं है। क्या आप विषय या थोड़ा संदर्भ बता सकते हैं?','clarify');
  if(/\b(kaise|kya|hai|nahi|ka|ki|me|bhai|h|kar)\b/.test(raw))return out('Thoda context dena. Tumhe iska matlab chahiye, example chahiye ya kisi problem ke steps? Topic ka naam bhi likh do.','clarify');
  return out('Which part should we work on — a definition, a comparison or a calculation? Send the topic or attach your notes so I can find relevant lines.','clarify')
 }
 return {respond};
})();
