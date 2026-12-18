const {execFileSync}=require('node:child_process');
process.chdir(__dirname+'/..');
for(const file of ['engine.test.js','training.test.js','assistant.test.js','v10.cjs','tutor.cjs','cloud.cjs','v13.cjs','web-search.cjs','save.cjs','build.cjs'])execFileSync(process.execPath,['tests/'+file],{stdio:'inherit'});
