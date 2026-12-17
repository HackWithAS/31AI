const $=x=>document.querySelector(x);
let topic='All topics';
function search(){
 const term=$('#query').value.toLowerCase().trim();let total=0;
 for(const a of document.querySelectorAll('article')){
  let count=0;
  for(const d of a.querySelectorAll('details')){
   d.hidden=!(topic==='All topics'||topic===a.dataset.topic)||!(a.dataset.topic+' '+d.textContent).toLowerCase().includes(term);
   if(!d.hidden)count++;
   d.open=!!term&&!d.hidden;
  }
  a.hidden=!count;total+=count;
 }
 $('#results').textContent=total?total+' help articles':'No results. Try a shorter search or choose All topics.';
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===topic));
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{topic=b.textContent;search()});
$('#query').oninput=search;search();
if(location.hash==='#privacy'){$('#privacy details').open=true;$('#privacy').scrollIntoView()}
$('#copy').onclick=async()=>{
 const text=$('#issue').value.trim();if(!text)return $('#result').textContent='Describe the issue first.';
 try{await navigator.clipboard.writeText('31AI v10 • '+text);$('#result').textContent='Report copied. You can now share it.'}
 catch{$('#issue').select();$('#result').textContent='Copy the selected text manually.'}
};
