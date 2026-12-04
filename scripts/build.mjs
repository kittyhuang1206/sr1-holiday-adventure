import fs from 'node:fs';
const target='dist';
fs.rmSync(target,{recursive:true,force:true});fs.mkdirSync(target);
for(const f of ['index.html','styles.css','app.js','config.js','logic.js','immersive.js','immersive.css','village.css','polish.css','polish-games.js','release.css','release-games.js','acceptance.css','acceptance-games.js','tree-editor.js','game-rules.js','cake-editor.js','cake-state.js','village-games.js','sr1-connections.js','community.css','public-polish.css','assets'])fs.cpSync(f,target+'/'+f,{recursive:true});
console.log('Single public application built in dist/');
