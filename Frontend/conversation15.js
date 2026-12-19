/* Everyday conversation for 31AI. No network calls or shared user memory. */
(() => {
 const norm = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[’']/g,'')
   .replace(/[०-९]/gu,d=>String(d.charCodeAt(0)-0x0966))
   .replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
 const words = {
  yr:'yaar',yrr:'yaar',bhaii:'bhai',bro:'bhai',broo:'bhai',thx:'thanks',tys:'thanks',tysm:'thanks so much',
  rply:'reply',msg:'message',msgs:'messages',tmrw:'tomorrow',tdy:'today',hw:'homework',
  kse:'kaise',kese:'kaise',ky:'kya',kyaa:'kya',mje:'mujhe',mjhe:'mujhe',nhi:'nahi',ni:'nahi',
  krna:'karna',krne:'karne',krdo:'kar do',rha:'raha',rhi:'rahi',h:'hai',hn:'haan',
  smjh:'samajh',smjha:'samjha',pdna:'padhna',pdhna:'padhna',pdhai:'padhai',prblm:'problem',
  bta:'bata',btao:'batao',pls:'please',plz:'please',bja:'baja',clg:'college',moodd:'mood',
  meraa:'mera',rkhna:'rakhna',pura:'poora',kalka:'kal ka',chota:'chhota',
 };
 const expand = value => norm(value).split(' ').map(w => Object.hasOwn(words,w)?words[w]:w).join(' ')
   .replace(/^(?:(?:bhai|yaar|ji|please) )+/,'').replace(/(?: (?:bhai|yaar|ji|please))+$/,'').trim();
 const langOf = value => /[\u0900-\u097f]/u.test(value)?'hi':
   /\b(?:kaise|kya|hai|hain|bhai|bro|yaar|mera|meri|mujhe|karna|karne|kar|mein|waqt|bata|batao|theek|abhi|aaj|kal|nahi|haan|namaste|dhanyawad|shukriya|chalo|likh|kitna|kitni|kitne|chhota|padhai|padhna|hindi|hoon|milte|mil|gayi|gaya|likh|samajh|rahe|rahi|raha|jaa|jo|jaldi|yaad)\b/.test(value)?'hinglish':'en';
 const local = (reply,intent='chat') => ({reply,intent,source:'local'});
 function safeQuote(value,max=110){
  const clean=String(value??'').replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/gu,' ')
    .replace(/https?:\/\/\S+|www\.\S+|\S+@\S+|(?:\d[.() -]*){7,}|\b[A-Za-z0-9_-]{29,}\b/gi,'[removed]')
    .replace(/[<>{}~`*_]/g,'').replace(/\s+/g,' ').trim();
  if(!clean||/\b(?:password|passcode|otp|api[ -]?key|access[ -]?token|secret|aadhaar|bank account)\b|(?:पासवर्ड|ओटीपी|आधार)/i.test(clean)) return '';
  return [...clean].slice(0,max).join('');
 }
 // Use explicit requests only; ordinary conversation is not a memory write.
 const planRequest = /^(?:remember (?:that )?(?:my plan is(?: to)?|i need to|i have to)|yaad r(?:akho|kho) (?:(?:ki )?mujhe|mera plan(?: hai)?)|याद रखो(?: कि)? (?:मेरा प्लान है|मुझे))\s+(.+)$/iu;
 const planClear = /^(?:forget (?:that|my plan)|clear (?:my )?plan|plan bhool jao|योजना भूल जाओ|मेरा प्लान भूल जाओ)$/u;
 function safePlan(value) {
  const raw=String(value??'');
  if([...raw].length>110||/\p{Nd}{4,}|(?:\p{Nd}[.() -]*){7,}|(?:https?:\/\/|www\.|\S+@\S+)|\b[A-Za-z0-9_-]{29,}\b/iu.test(raw))return '';
  return safeQuote(raw);
 }
 function readPlan(turns) {
  for(let i=turns.length-1;i>=0;i--){
   const t=turns[i];
   if(t?.sender!=='user')continue;
   if(planClear.test(expand(t.text)))return '';
   const match=String(t.text??'').trim().match(planRequest);
   const task=match&&safePlan(match[1]);
   if(task)return task;
  }
  return '';
 }
 function durationPlan(s){
  const hit=s.match(/^(?:i (?:only )?have|ive got|make me a|make a|give me a|mere paas(?: sirf)?|mujhe|मेरे पास|मुझे)\s+(\d{1,3})\s*(minutes?|mins?|minute|min|मिनट|hours?|hrs?|hr|घंटा|घंटे)(?:\s+(.*))?$/u);
  if(!hit)return null;
  const minutes=Number(hit[1])*(/^(?:hours?|hrs?|घंट[ाे])$/u.test(hit[2])?60:1);
  const context=hit[3]||'';
  if(minutes<5||minutes>180||!/(?:study|revise|review|learn|prep|practice|focus|read|padh|revision|padhna|पढ़|दोहर|तैयारी)/u.test(context))return null;
  const start=Math.max(1,Math.floor(minutes/6));
  const review=Math.max(1,Math.floor(minutes/5));
  return [start,minutes-start-review,review];
 }
 const simple = [
  [/^(?:how are you|how r u|hru|how are you doing|how is it going|how are things|hows your day|whats up|sup)$/,[
   'I’m here and ready to help. How’s your day going?','मैं तैयार हूँ। आपका दिन कैसा चल रहा है?','Main ready hoon. Tumhara din kaisa ja raha hai?']],
  [/^(?:whats your name|what is your name|what should i call you|aapka naam kya hai|tumhara naam kya hai|आपका नाम क्या है|तुम्हारा नाम क्या है)$/,[
   'You can call me 31AI.','आप मुझे 31AI कह सकते हैं।','Mujhe 31AI bula sakte ho.']],
  [/^(?:i am (?:fine|good|well)|im (?:fine|good|well)|doing (?:well|good)|all good|pretty good|not bad|मैं ठीक हूँ|मैं ठीक हूं|सब ठीक है)$/,[
   'Glad you’re doing okay. What would you like to talk about?','अच्छा लगा सुनकर। आप किस बारे में बात करना चाहेंगे?','Accha laga sunke. Batao, aaj kis baare mein baat karein?']],
  [/^(?:i feel (?:sad|low|upset|down|lonely)|im feeling (?:sad|low|upset|down|lonely)|had a bad day|its been a rough day|mood off hai|mera mood kharab hai|main (?:udaas|pareshan) hoon|मन उदास है|मेरा मन उदास है|आज मन उदास है)$/,[
   'That sounds like a rough moment. Do you want to talk about what happened, or think through one small thing you can do next?','यह मुश्किल लग रहा है। क्या आप बताना चाहेंगे कि क्या हुआ, या हम साथ में एक छोटा अगला कदम सोचें?','Mushkil lag raha hai. Jo hua woh batana chahoge, ya ek chhota next step saath mein sochein?']],
  [/^(?:i am (?:tired|exhausted)|im (?:tired|exhausted)|so tired|bahut thak gaya hoon|thak gayi hoon|मैं थक गया हूँ|मैं थक गई हूँ)$/,[
   'Sounds like you could use a break. If something still needs doing, what can wait and what needs just a small first step?','लगता है थोड़ा आराम ठीक रहेगा। अगर कोई काम अभी करना है, तो उसका सबसे छोटा पहला कदम क्या हो सकता है?','Thoda break le lo. Agar abhi kuch zaroori hai, toh uska sabse chhota step kya ho sakta hai?']],
  [/^(?:i am (?:happy|excited)|im (?:happy|excited)|i got some good news|i have good news|aaj bahut khush hoon|मैं बहुत खुश हूँ|एक अच्छी खबर है)$/,[
   'Glad to hear it! What happened?','सुनकर अच्छा लगा! क्या हुआ?','Sunke accha laga! Kya hua?']],
  [/^(?:i got (?:an internship|the job|selected)|i passed(?: my exam)?|internship mil gayi(?: hai)?|mujhe internship mil gayi(?: hai)?|मैं पास हो गया|मुझे इंटर्नशिप मिल गई)$/,[
   'Congratulations! What’s the next step for you?','बधाई हो! आपका अगला कदम क्या है?','Badhai ho! Ab next step kya hai?']],
  [/^(?:thanks(?: so much| a lot| for (?:your |the )?help)?|thank you(?: so much| very much| for (?:your |the )?help)?|much appreciated|bahut shukriya|dhanyawad|shukriya|बहुत धन्यवाद|धन्यवाद|शुक्रिया)$/,[
   'You’re welcome!','आपका स्वागत है!','Kabhi bhi!']],
  [/^(?:sorry for (?:the|my) mistake|my apologies|my bad|galti ho gayi|maaf karna|माफ़ करना|माफ करना)$/,[
   'No problem. Let’s take it from here.','कोई बात नहीं। यहीं से आगे बढ़ते हैं।','Koi baat nahi. Yahin se aage badhte hain.']],
  [/^(?:sounds good|all right|alright|got it|understood|thats clear|samajh aa gaya|ab samajh aaya|समझ आया|अब समझ आया)$/,[
   'Got it. Send the next bit when you’re ready.','ठीक है। जब चाहें, अगली बात पूछें।','Theek hai. Agla sawaal jab ready ho tab bhejo.']],
  [/^(?:can you hear me|are you there|still there|hello can you hear me|sun rahe ho|sun rahi ho|tum yahan ho|आप सुन रहे हो|क्या तुम सुन रहे हो)$/,[
   'I’m here. I can read what reached the chat. What would you like to ask?','मैं यहाँ हूँ और चैट में आया संदेश पढ़ सकता हूँ। आप क्या पूछना चाहते हैं?','Main yahin hoon. Jo chat mein aaya, woh padh sakta hoon. Batao kya poochna hai?']],
  [/^(?:talk to you later|see you later|bye for now|take care|phir milenge|baad mein baat karte hain|फिर मिलेंगे|बाद में बात करते हैं)$/,[
   'See you later. Take care!','फिर मिलेंगे। अपना ध्यान रखें!','Phir milenge. Apna khayal rakhna!']],
  [/^(?:who are you really|are you chatgpt|are you gemini|are you an llm|are you a real person|kya tum chatgpt ho|क्या तुम इंसान हो)$/,[
   'I’m 31AI, a rule-based chatbot. I use local answers and tools, not a connected ChatGPT or Gemini model.','मैं 31AI हूँ, नियमों पर चलने वाला चैटबॉट। मैं स्थानीय जवाब और टूल इस्तेमाल करता हूँ, ChatGPT या Gemini का मॉडल नहीं।','Main 31AI hoon, rules par chalne wala chatbot. Local answers aur tools use karta hoon, ChatGPT ya Gemini ka model nahi.']],
 ];
 function reply(q,h){
  if(typeof q!=='string'||q.length>1000)return null;
  const raw=norm(q),s=expand(q),lang=langOf(norm(q+' '+s));
  const select=(en,hi,hinglish)=>({en,hi,hinglish}[lang]);
  const turns=Array.isArray(h)?h.slice(-100):[];
  if(turns.at(-1)?.sender==='user'&&norm(turns.at(-1)?.text)===raw)turns.pop();
  const lastBot=turns.findLast(t=>t?.sender==='bot'&&typeof t.text==='string'&&t.intent);

  if(/^(?:namaste|namaskar|नमस्कार|नमस्ते)$/.test(s)) {
   return local(select('Hello! How can I help?','नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?','Namaste! Batao, main kya madad kar sakta hoon?'),'greeting');
  }

  const proposed=String(q).trim().match(planRequest);
  if(proposed&&!safePlan(proposed[1]))return local(select(
   'I didn’t note that as a plan. Use a short task description without passwords, private IDs, links or codes. The original message stays in the chat.',
   'इसे योजना के रूप में नोट नहीं किया। पासवर्ड, निजी पहचान, लिंक या कोड के बिना काम का छोटा विवरण लिखें। मूल संदेश चैट में रहेगा।',
   'Isse plan ke liye note nahi kiya. Password, personal ID, link ya code ke bina chhota description do. Original message chat mein rahega.'),'daily:plan-private');
  if(proposed)return local(select(
   'Noted for this chat. I can refer back to it here, but I won’t send a reminder.',
   'इसे इसी चैट में ध्यान में रखूँगा। मैं इसका ज़िक्र फिर कर सकता हूँ, लेकिन कोई रिमाइंडर नहीं भेजूँगा।',
   'Isi chat mein note kar liya. Yahin dobara bata sakta hoon, par reminder nahi bhejunga.'),'daily:plan-note');
  if(/^(?:what(?:s| is| was) my plan|what did i plan|what did i say i needed to do|remind me of my plan|mera(?: aaj ka)? plan(?: kya hai| kya tha| batao)?|plan yaad hai|मेरा प्लान क्या था|मेरी योजना क्या थी)$/.test(s)){
   const task=readPlan(turns);
   return local(task?select(
    'In this chat, you said: “'+task+'”.',
    'इस चैट में आपने कहा था: “'+task+'”।',
    'Isi chat mein tumne kaha tha: “'+task+'”.'
   ):select(
    'I don’t have a plan from you in this chat yet. To note one, say “Remember my plan is to revise arrays.”',
    'इस चैट में आपने अभी तक कोई योजना नहीं बताई है। आप क्या करना चाहते हैं?',
    'Is chat mein abhi tumne plan nahi bataya. Kya karna hai?'
   ),'daily:plan-recall');
  }
  if(planClear.test(s))return local(select(
   'I won’t use that plan going forward in this chat. It still appears in your chat history unless you remove the conversation.',
   'अब इस चैट में उस योजना का इस्तेमाल नहीं करूँगा। चैट हटाए बिना वह पुराने संदेशों में दिखती रहेगी।',
   'Ab is chat mein woh plan use nahi karunga. Purane messages mein dikhega jab tak chat delete nahi karte.'
  ),'daily:plan-clear');

  if(/^(?:what is my name|whats my name|mera na+m kya hai|mera na+m batao|मेरा नाम क्या है|मुझे मेरा नाम बताओ)$/.test(s)){
   for(let i=turns.length-1;i>=0;i--){
    if(turns[i]?.sender!=='user')continue;
    const prior=String(turns[i].text??'').trim().match(/^(?:my name is|mera na+m(?: hai)?|मेरा नाम)\s+(.+)$/iu);
    const name=prior?.[1]?.replace(/\s+(?:hai|h|है)[.!]?$/iu,'').replace(/[.!]$/,'').trim();
    if(!name||name.length>45||!/^\p{L}[\p{L}\p{M}’' -]*$/u.test(name)||/\b(?:what|kya|batao|bata|password|secret|token|unknown|please|hai)\b|क्या|बताओ|पासवर्ड/u.test(name.toLowerCase()))continue;
    return local(select('You told me in this chat that your name is '+name+'.','इस चैट में आपने अपना नाम '+name+' बताया था।','Is chat mein tumne apna naam '+name+' bataya tha.'),'daily:name-recall');
   }
  }
  if(/^(?:remind me to\b|set (?:me )?a reminder\b|mujhe yaad dila\b|yaad dila dena\b|मुझे याद दिला|रिमाइंडर लगा)/u.test(s))return local(select(
   'I can keep a note in this chat, but I can’t schedule a notification. Set a reminder in your phone’s clock or calendar.',
   'मैं इस चैट में नोट रख सकता हूँ, लेकिन समय पर सूचना नहीं भेज सकता। फ़ोन के कैलेंडर या घड़ी में रिमाइंडर लगाएँ।',
   'Main chat mein note rakh sakta hoon, par notification schedule nahi kar sakta. Phone ki Clock ya Calendar app mein reminder laga lo.'
  ),'daily:reminder-limit');

  if(/^(?:what time is it(?: now)?|current time|whats the time(?: now)?|time right now|abhi (?:kitne|kitna) baj[ae](?: hain| hai)?|अभी कितने बजे हैं|अभी क्या समय है)$/.test(s)) {
   const fmt=new Intl.DateTimeFormat(lang==='hi'?'hi-IN':'en-IN',{hour:'numeric',minute:'2-digit'});
   return local(select('Device time: ','डिवाइस का समय: ','Device ka time: ')+fmt.format(new Date()),'daily:clock');
  }
  const date=s.match(/^(?:whats |what is )?(today|tomorrow|yesterday)(?: ?s)? (?:date|day)$|^(?:what (?:date|day) (?:is|was) it |what (?:date|day) (?:is|was) )(today|tomorrow|yesterday)$|^(आज|कल) (?:क्या तारीख है|कौन सा दिन है|तारीख क्या है|कौन सी तारीख थी|कौन सी तारीख होगी)$|^(aaj|kal|parso) (?:ki date|kya date hai|kya din hai|kaun sa din hai|konsa din hai|day|date kya hai|kya din hoga)$/u);
  if(date){
   const when=date.slice(1).find(Boolean);
   if(['kal','parso','कल'].includes(when)&&!/\b(?:hoga|tha)\b|थी|होगी/u.test(s))return local(select(
    'Do you mean a past or upcoming date?',when==='कल'?'यहाँ “कल” से मतलब बीता हुआ दिन है या आने वाला दिन?':'बीती तारीख या आने वाली तारीख?',
    'Beeta hua din pooch rahe ho ya aane wala?'),'daily:date-clarify');
   const future=/\bhoga\b|होगी/u.test(s);
   const offset={today:0,tomorrow:1,yesterday:-1,aaj:0,'आज':0,kal:future?1:-1,'कल':future?1:-1,parso:future?2:-2}[when];
   const day=new Date();day.setDate(day.getDate()+offset);
   return local(select('Device calendar: ','डिवाइस का कैलेंडर: ','Device calendar: ')+new Intl.DateTimeFormat(lang==='hi'?'hi-IN':'en-IN',{dateStyle:'full'}).format(day),'daily:calendar');
  }

  const plan=durationPlan(s);
  if(plan){
   const [a,b,c]=plan;
   return local(select(
    'Try one focused study block:\n- '+a+' min: Pick one topic and a small goal.\n- '+b+' min: Work through examples without switching topics.\n- '+c+' min: Close the notes, recall the main points and mark what still needs work.',
    'एक छोटा अध्ययन सत्र रखें:\n- '+a+' मिनट: एक विषय और छोटा लक्ष्य चुनें।\n- '+b+' मिनट: उसी विषय के उदाहरण हल करें।\n- '+c+' मिनट: नोट्स बंद करके मुख्य बातें याद करें और बाकी सवाल लिखें।',
    'Ek focused study block try karo:\n- '+a+' min: Ek topic aur chhota goal chuno.\n- '+b+' min: Usi topic ke examples solve karo.\n- '+c+' min: Notes band karke recall karo aur jo nahi aaya use likh lo.'
   ),'daily:study-block');
  }

  if(/^(?:repeat (?:that|your (?:last|previous) answer)|say that again|what did you just say|fir se batao|dobara batao|फिर से बताओ|दोबारा बताओ)$/.test(s)){
   if(lastBot?.text&&lastBot.source!=='web'&&!/daily:plan-/.test(lastBot.intent))return local(lastBot.text,lastBot.intent);
   return local(select('Which part should I repeat?','कौन-सी बात दोहराऊँ?','Kaunsa point dobara bataun?'),'daily:repeat');
  }
  if(/^(?:make it shorter|give me the short version|one sentence please|make that brief|isko chhota karo|short mein batao|इसे छोटा करो|छोटे में बताओ)$/.test(s)&&lastBot){
   const clean=safeQuote(lastBot.text.split(/(?<=[.!?।])\s+/u)[0],180);
   if(clean&&lastBot.source!=='web'&&!lastBot.text.includes('~~~')&&!/daily:plan-/.test(lastBot.intent))
    return local(clean,lastBot.intent);
  }
  if(/^(?:help me say thank you|write a short (?:thank you|thanks) (?:text|message)|thank you (?:message|msg) likh(?: do)?|धन्यवाद का छोटा संदेश लिखो)$/.test(s))return local(select(
   'Thanks for taking the time to help me. I really appreciate it.',
   'मेरी मदद के लिए समय निकालने का धन्यवाद। मैं इसकी सच में क़द्र करता हूँ।',
   'Meri help karne ke liye thank you. Tumne jo time nikala, main uski sach mein kadar karta hoon.'
  ),'daily:thanks-draft');
  if(/^(?:write a short sorry (?:text|message)|help me apologize(?: to (?:a|my) friend)?|sorry (?:message|msg) likh(?: do)?|माफ़ी का छोटा संदेश लिखो)$/.test(s))return local(select(
   'I’m sorry about what happened. I’d like to hear how it felt from your side and talk it through when you’re ready.',
   'जो हुआ, उसके लिए मुझे खेद है। जब आप तैयार हों, मैं आपकी बात सुनना और इस बारे में बात करना चाहूँगा।',
   'Jo hua uske liye sorry. Jab tum ready ho, main tumhari side sunna aur baat karna chahta hoon.'
  ),'daily:apology-draft');
  for(const [pattern,copy] of simple)if(pattern.test(s))return local(select(...copy),'daily:talk');
  return null;
 }
 globalThis.Conversation15=Object.freeze({reply});
})();
