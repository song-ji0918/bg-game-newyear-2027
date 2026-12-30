// node scripts/build-event.cjs OUTPUT_DIR
const fs = require('node:fs');
const path = require('node:path');
const { zipSync } = require('fflate');
if (!process.argv[2]) throw Error('Pass an output directory');
const out = path.resolve(process.argv[2]);
const root = path.resolve(__dirname, '..');
const stage = path.join(out, 'web');
const home = 'BG.GAME 新年集五福.html';
const first = '第一期·龙哥贺岁.html';
const files = ['index.html','style.css','rewards.css','assets/motion/motion.css','app.js','entrance.js','event.js','festival.js','locales.js','lights.js','supabase-config.js','lantern-client.js',
 ...fs.readdirSync(path.join(root,'media')).filter(f=>f.endsWith('.webp')).map(f=>'media/'+f)];
const read = f => fs.readFileSync(path.resolve(root,f),'utf8');
const image = f => 'data:image/webp;base64,'+fs.readFileSync(path.join(root,'media',f)).toString('base64');
function inline(file) {
  const asset = src => read(path.join(path.dirname(file),src));
  return read(file)
    .replace(/<link rel="stylesheet" href="(.*?)">/g,(_,src)=>'<style>'+asset(src)+'</style>')
    .replace(/(?:\.\.\/)?media\/([a-z-]+\.webp)/g,(_,name)=>image(name))
    .replace(/<script( type="module")? src="([^"]+)"><\/script>/g,(_,type,src)=>{
      const scriptPath=src.split('?')[0];
      let js=asset(scriptPath);
      if (scriptPath==='app.js') {
        const cards = Array.from({length:7},(_,i)=>image('card'+i+'.webp'));
        js='const cardFiles='+JSON.stringify(cards)+';\n'+js.replaceAll("media/card'+i+'.webp","'+cardFiles[i]+'");
      }
      return '<script'+(type||'')+'>'+js.replace(/<\/script/gi,'<\\/script')+'</script>';
    });
}
fs.mkdirSync(stage,{recursive:true});
const week = inline('previews/week1.html');
fs.writeFileSync(path.join(out,home),inline('index.html').replace('data-week-one="previews/week1.html"','data-week-one="'+first+'"'));
fs.writeFileSync(path.join(out,first),week.replaceAll('../index.html#',home+'#'));
for(const f of files){
  const dest=path.join(stage,f);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  if(f==='index.html') fs.writeFileSync(dest,read(f).replace('data-week-one="previews/week1.html"','data-week-one="week1.html"'));
  else fs.copyFileSync(path.join(root,f),dest);
}
fs.writeFileSync(path.join(stage,'week1.html'),week.replaceAll('../index.html#','index.html#'));
// Use the release allowlist and keep ZIP paths slash-separated on Windows.
const entries = Object.fromEntries([...files, 'week1.html'].map(name => [
  name, fs.readFileSync(path.join(stage, name))
]));
const zip = zipSync(entries);
fs.writeFileSync(path.join(out,'新年集五福-部署包.zip'),zip);
