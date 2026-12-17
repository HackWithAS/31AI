/* 31AI independent engine: no network requests or external models. */
(function(root){
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const entries=[
['identity','name|naam|नाम|who are you|tum kaun|कौन हो|31ai','I am 31AI, an independent personal assistant. HackwithAS','Main 31AI hoon, ek independent personal assistant. HackwithAS','मैं 31AI हूँ, एक स्वतंत्र व्यक्तिगत सहायक। HackwithAS'],
['pricing','price|pricing|cost|rate|charges|kitne|kitna|paise|daam|कीमत|दाम|कितने|शुल्क','Please contact the business for a customized quotation.','Quotation ke liye business team se contact karein.','कृपया मूल्य जानने के लिए व्यवसाय से संपर्क करें।'],
['services','service|services|seva|सेवा|सेवाएं|सेवाएँ|kya kaam','Business services have not been configured yet.','Business ki services abhi configure nahi hain.','व्यवसाय की सेवाओं की जानकारी अभी उपलब्ध नहीं है।'],
['contact','contact|phone|email|number|sampark|संपर्क|फोन|नंबर','Please use the business website contact page if available.','Business website ka contact page dekhein.','कृपया व्यवसाय की वेबसाइट का संपर्क पृष्ठ देखें।'],
['hours','hours|timing|open|time|samay|kab|समय|कब','Business hours have not been configured yet.','Business timings abhi configure nahi hain.','कार्य समय की जानकारी अभी उपलब्ध नहीं है।'],
['complaint','complaint|problem|issue|shikayat|दिक्कत|शिकायत|समस्या','Sorry for the inconvenience. Please contact the business support team.','Asuvidha ke liye maaf karein. Business support team se contact karein.','असुविधा के लिए क्षमा करें। कृपया सहायता टीम से संपर्क करें।'],
['refund','refund|return|cancel|wapas|वापस|रिफंड|रद्द','Refund and cancellation policies have not been configured. Please contact the business.','Refund policy abhi configure nahi hai. Business se contact karein.','रिफंड नीति अभी उपलब्ध नहीं है। कृपया व्यवसाय से संपर्क करें।'],
['greeting','hello|hi|hey|namaste|नमस्ते','Hello! How can I help you?','Namaste! Main aapki kya help kar sakta hoon?','नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ?'],
['thanks','thanks|thank you|shukriya|dhanyawad|धन्यवाद','You are welcome!','Aapka swagat hai!','आपका स्वागत है!'],
['goodbye','bye|goodbye|alvida|अलविदा','Thank you for contacting us.','Contact karne ke liye dhanyawad.','संपर्क करने के लिए धन्यवाद।']];
function distance(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(q[j-1]+1,p[j]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
function reply(message,history=[],custom={}){const s=normalize(message),words=s.split(' ');const lang=/[\u0900-\u097f]/.test(s)?4:/\b(kya|hai|hain|aap|bhai|ka|ki|ke|kitne|kitna|mujhe|batao|naam|namaste|wapas|kab)\b/.test(s)?3:2;let best=null,score=0;for(const e of entries){let n=0;for(const k of e[1].split('|')){if((' '+s+' ').includes(' '+k+' '))n=Math.max(n,2+k.split(' ').length);else if(/^[a-z]{5,}$/.test(k)&&words.some(w=>w.length>=5&&distance(w,k)<=1))n=Math.max(n,1)}if(n>score){score=n;best=e}}
if((!best||best[0]==='greeting')&&/^(and|aur|और|what about|uska|iska)\b/.test(s)){const prev=[...history].reverse().find(m=>m.sender==='bot'&&m.intent&&m.intent!=='unknown');if(prev)best=entries.find(e=>e[0]===prev.intent)||best}
if(!best)return {reply:['','','I do not have that information yet. Try a trained topic or a basic calculation.','Mere paas abhi ye jaankari nahi hai. Koi trained topic ya basic calculation try karein.','यह जानकारी अभी उपलब्ध नहीं है। कृपया कोई ज्ञात विषय या गणना पूछें।'][lang],intent:'unknown',source:'local'};
const override=custom[best[0]];return {reply:typeof override?.[lang===4?'hi':lang===3?'hinglish':'en']==='string'&&override[lang===4?'hi':lang===3?'hinglish':'en'].trim()?override[lang===4?'hi':lang===3?'hinglish':'en']:best[lang],intent:best[0],source:'local'};}
root.Engine31={reply};if(typeof module!=='undefined')module.exports=root.Engine31;
})(globalThis);
