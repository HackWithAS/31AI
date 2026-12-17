const assert=require('node:assert/strict');
const b=require('./check13.cjs');
const checks=[
 ['mere paas 10 apple h mene 3 kha liye kitne bache',/7/],
 ['15 log 24 din me kaam karte hain 8 din baad 5 chle jate hain',/32/],
 ['convert 10 km to m',/10000 m/],['25 c to f',/77 F/],
 ['1 gb to mb',/1000 mb/],['1 gib to mib',/1024 mib/],['12:18',/2 : 3/],
 ['1200 pe 18% gst',/1416/],['2000 split 4 people',/500/],['sin(30) + sqrt(81)',/9\.5/],
 ['5!',/120/],['2+3*4',/14$/],['sqrt(144)',/12$/],['sin(30)',/0.5$/],['tan(90)',/undefined/],['log(100)',/2$/],['1000 ka 20 percent',/200\*/],['500 pe 10% discount',/450/],['5C2',/^10$/],['6P2',/^30$/],['2x + 5 = 17',/\*\*6/],['x^2-5x+6=0',/3 or 2/],['1 / 0',/zero/],['mean 3 4 5',/\*\*4/],['lcm 6 9',/18/],['HCF 12 18',/6/],['median 1 5 7',/5/],['area circle 7',/153\.9/],['si 1000 10 2',/1200/],['ci 1000 10 2',/1210/],['1 kg iron vs 1 kg cotton',/barabar/],['10 kg ka 200 toh 5 kg ka',/100/],['dbms or sql m diff',/SQL/],['pythn kya h',/Python/],['bhai internet kya h',/Internet/],['hlo bhai',/bolo/],['kese ho',/ready/],['kya kr rha h',/baat/],['m thik hu',/Badhiya/],['kl exam h',/revision/],['gn',/night/],['thanks',/Kabhi/],['abhi time kya hua hai',/\d/],['unknownblabla',/definition/],['compare stack and queue',/Queue|queue/],['what is my name',/Guest/],['who made you',/Ayush/],['2 kg 100 rs toh 5 kg',/250/]
];
for(const [q,re] of checks)assert.match(b.respond(q).reply,re,q);
assert.match(b.respond('mera naam kya h',[{sender:'user',text:'mera naam Rohan hai'},{sender:'user',text:'mera naam kya h'}]).reply,/Rohan/);
assert.match(b.respond('isme 5 jod do',[{sender:'bot',...b.respond('5!')}]).reply,/125/);
assert.match(b.respond('example do',[{sender:'bot',...b.respond('dbms kya hai')}]).reply,/library/);
assert.match(b.respond('mera naam kya h',[],'Neha').reply,/Neha/);
console.log(checks.length+4,'V13 conversation and calculation tests passed.');
