/* VOICEVOX（四国めたん ノーマル id=2）で metan.js の説明文を mp3 にする。
   VOICEVOXエンジンを localhost:50021 で起動して： node metan/gen-audio.js */
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const {LESSONS,KUKU,COMMON}=require('./metan.js');
const API=process.env.VOICEVOX_URL||'http://localhost:50021',dir=path.join(__dirname,'audio'),mf=path.join(dir,'manifest.json');
fs.mkdirSync(dir,{recursive:true});
const old=fs.existsSync(mf)?JSON.parse(fs.readFileSync(mf,'utf8')):{};
const all={...COMMON};
for(const [id,l] of Object.entries(LESSONS))l.st.forEach((s,i)=>all[id+'_'+i]=s.say);
KUKU.forEach((r,a)=>r.forEach((t,b)=>all['k'+(a+1)+'_'+(b+1)]=t));
(async()=>{
  for(const [key,text] of Object.entries(all)){
    const mp3=path.join(dir,key+'.mp3');
    if(old[key]===text&&fs.existsSync(mp3))continue;
    const q=await fetch(`${API}/audio_query?speaker=2&text=${encodeURIComponent(text)}`,{method:'POST'});
    if(!q.ok)throw new Error('audio_query '+q.status);
    const w=await fetch(`${API}/synthesis?speaker=2`,{method:'POST',headers:{'Content-Type':'application/json'},body:await q.text()});
    if(!w.ok)throw new Error('synthesis '+w.status);
    const tmp=path.join(os.tmpdir(),key+'.wav');fs.writeFileSync(tmp,Buffer.from(await w.arrayBuffer()));
    execFileSync('ffmpeg',['-y','-loglevel','error','-i',tmp,'-ac','1','-ar','24000','-b:a','40k',mp3]);
    console.log(key);
  }
  fs.writeFileSync(mf,JSON.stringify(all));console.log('できました:',Object.keys(all).length,'文');
})().catch(e=>{console.error(e.message);process.exit(1)});
