/* 四国めたんの解説（動く図・さわれる説明）と、こえで九九チェック。
   使い方：<script src="metan/metan.js" data-set="kuku" data-koe="1"></script>
   音声は audio/ の mp3（VOICEVOX:四国めたん）。まだ無い文は端末の読み上げで代わりに読みます。 */
(function(){
'use strict';
/* ---------- 解説の中身 ---------- */
const S=(say,sc)=>({say,sc});
const LESSONS={
 five:{t:'5のまとまり　3＋2',st:[
  S('こんにちは、めたんです。赤いまるが、3こあります。',{k:'ten',n:5,a:3,b:0}),
  S('青いまるを、2こ入れます。',{k:'ten',n:5,a:3,b:2}),
  S('箱がいっぱいになりました。3と2で、5です。',{k:'ten',n:5,a:3,b:2,eq:'3＋2＝5'}),
  S('やってみましょう。4こあります。5にするには、あいている所をタップしてください。',{k:'tap',n:5,a:4,eq:'4＋1＝5'})]},
 ten:{t:'10のまとまり　8＋2',st:[
  S('10この箱に、赤いまるが8こあります。',{k:'ten',n:10,a:8,b:0}),
  S('あと2こ入れると、ぴったり10です。',{k:'ten',n:10,a:8,b:2,eq:'8＋2＝10'}),
  S('今度は、あなたの番です。7こあります。あいている所をタップして、10にしてください。',{k:'tap',n:10,a:7,eq:'7＋3＝10'})]},
 up:{t:'くり上がり　9＋4',st:[
  S('9たす4を考えます。10の箱に9こ。箱の外に4こあります。',{k:'up',m:0}),
  S('あと1こで10です。4こから1こ、箱に移します。',{k:'up',m:1,eq:'4は、1と3'}),
  S('10と、のこりの3で、13です。',{k:'up',m:1,eq:'9＋4＝10＋3＝13'})]},
 down:{t:'くり下がり　13－9',st:[
  S('13は、10のまとまりと、ばらが3こです。',{k:'down',m:0}),
  S('10のまとまりから、9こ取ります。',{k:'down',m:1,eq:'10－9＝1'}),
  S('のこった1こと、ばらの3こで、4です。',{k:'down',m:2,eq:'13－9＝4'})]},
 madd:{t:'マス計算　たし算',st:[
  S('マス計算は、左の数と、上の数を、たします。',{k:'grid',op:'＋',n:0}),
  S('左の数と上の数がぶつかるマスに、答えを書きます。',{k:'grid',op:'＋',n:1}),
  S('横に1列ずつ進むと、まちがえにくくなります。',{k:'grid',op:'＋',n:9}),
  S('では、色のついたマスの答えを、えらんでください。',{k:'grid',op:'＋',n:4,q:1})]},
 mmul:{t:'マス計算　かけ算',st:[
  S('かけ算のマス計算は、左の数と、上の数を、かけます。',{k:'grid',op:'×',n:0}),
  S('左の数の段を、順番にとなえながら書きます。',{k:'grid',op:'×',n:3}),
  S('1列できたら、下の段に進みます。',{k:'grid',op:'×',n:9}),
  S('では、色のついたマスの答えを、えらんでください。',{k:'grid',op:'×',n:5,q:1})]},
 kake:{t:'3×4って なに？',st:[
  S('3かける4は、3こずつのかたまりが、4つ分ということです。まず、1つ。',{k:'arr',a:3,b:1,eq:'3'}),
  S('2つ分で、6です。',{k:'arr',a:3,b:2,eq:'3＋3＝6'}),
  S('4つ分で、12になります。',{k:'arr',a:3,b:4,eq:'3×4＝12'}),
  S('問題です。5こずつのかたまりが、3つ分。ぜんぶで何こでしょう。',{k:'arr',a:5,b:3,q:15,eq:'5×3＝□'})]},
 hmul:{t:'かけ算のひっ算　23×4',st:[
  S('23かける4を、ひっ算で書きます。位をそろえて書きます。',{k:'hm',m:0}),
  S('まず一の位です。四三12。2を書いて、1を繰り上げます。',{k:'hm',m:1,eq:'4×3＝12'}),
  S('次に十の位です。四二が8。繰り上げた1をたして、9です。',{k:'hm',m:2,eq:'4×2＋1＝9'}),
  S('答えは92です。',{k:'hm',m:2,eq:'23×4＝92'})]},
 gyaku:{t:'6×□＝12',st:[
  S('りんごが12こあります。6こずつ、ふくろに入れます。',{k:'grp',n:12,d:6,g:0,eq:'6×□＝12'}),
  S('1ふくろで、6こです。',{k:'grp',n:12,d:6,g:1,eq:'6×1＝6'}),
  S('2ふくろで、12こ、ぜんぶ入りました。',{k:'grp',n:12,d:6,g:2,eq:'6×2＝12'}),
  S('だから、四角に入る数は、2です。',{k:'grp',n:12,d:6,g:2,eq:'6×[2]＝12'})]},
 wari:{t:'わり算　12÷3',st:[
  S('12わる3は、12の中に、3がいくつあるか、という意味です。',{k:'grp',n:12,d:3,g:0,eq:'12÷3＝□'}),
  S('3こずつ、まとめていきます。',{k:'grp',n:12,d:3,g:2,eq:'3×2＝6'}),
  S('4つのまとまりができました。12わる3は、4です。3の段の九九を使えば、わかります。',{k:'grp',n:12,d:3,g:4,eq:'12÷3＝4'}),
  S('問題です。20こを、5こずつまとめると、何まとまりでしょう。',{k:'grp',n:20,d:5,g:0,q:4,eq:'20÷5＝□'})]},
 d1:{t:'わり算のひっ算　72÷3',st:[
  S('72わる3の、ひっ算です。大きい位の7から考えます。',{k:'hd',n:'72',d:'3',m:0}),
  S('たてる。7の中に3は2回。十の位に2を立てます。',{k:'hd',n:'72',d:'3',m:1,eq:'たてる　2'}),
  S('かける。三二が6。7の下に6を書きます。',{k:'hd',n:'72',d:'3',m:2,eq:'かける　3×2＝6'}),
  S('ひく。7ひく6は、1です。',{k:'hd',n:'72',d:'3',m:3,eq:'ひく　7－6＝1'}),
  S('おろす。2をおろして、12にします。',{k:'hd',n:'72',d:'3',m:4,eq:'おろす　12'}),
  S('もう一度、たてる。12の中に3は4回です。三四12をひくと0。答えは24です。',{k:'hd',n:'72',d:'3',m:5,eq:'72÷3＝24'})]},
 d2:{t:'わり算のひっ算　96÷24',st:[
  S('96わる24です。2けたでわるときは、見当をつけます。',{k:'hd',n:'96',d:'24',m:0}),
  S('24を約20と考えると、96の中に4回くらいです。一の位に4を立てます。',{k:'hd',n:'96',d:'24',m:1,eq:'たてる　4'}),
  S('かける。24かける4は、96です。',{k:'hd',n:'96',d:'24',m:2,eq:'かける　24×4＝96'}),
  S('ひくと0です。答えは4です。',{k:'hd',n:'96',d:'24',m:3,eq:'96÷24＝4'})]}
};
const SETS={matomari:['five','ten','up','down'],masu:['madd','mmul'],kuku:['kake','hmul','wari'],gyaku:['gyaku','wari'],kukutest:['kake','hmul','wari','d1'],waru:['wari','d1','d2']};
const KUKU=['いんいちがいち いんにがに いんさんがさん いんしがし いんごがご いんろくがろく いんしちがしち いんはちがはち いんくがく','にいちがに ににんがし にさんがろく にしがはち にごじゅう にろくじゅうに にしちじゅうし にはちじゅうろく にくじゅうはち','さんいちがさん さんにがろく さざんがく さんしじゅうに さんごじゅうご さぶろくじゅうはち さんしちにじゅういち さんぱにじゅうし さんくにじゅうしち','しいちがし しにがはち しさんじゅうに ししじゅうろく しごにじゅう しろくにじゅうし ししちにじゅうはち しはさんじゅうに しくさんじゅうろく','ごいちがご ごにじゅう ごさんじゅうご ごしにじゅう ごごにじゅうご ごろくさんじゅう ごしちさんじゅうご ごはしじゅう ごっくしじゅうご','ろくいちがろく ろくにじゅうに ろくさんじゅうはち ろくしにじゅうし ろくごさんじゅう ろくろくさんじゅうろく ろくしちしじゅうに ろくはしじゅうはち ろっくごじゅうし','しちいちがしち しちにじゅうし しちさんにじゅういち しちしにじゅうはち しちごさんじゅうご しちろくしじゅうに しちしちしじゅうく しちはごじゅうろく しちくろくじゅうさん','はちいちがはち はちにじゅうろく はちさんにじゅうし はちしさんじゅうに はちごしじゅう はちろくしじゅうはち はちしちごじゅうろく はっぱろくじゅうし はっくしちじゅうに','くいちがく くにじゅうはち くさんにじゅうしち くしさんじゅうろく くごしじゅうご くろくごじゅうし くしちろくじゅうさん くはしちじゅうに くくはちじゅういち'].map(r=>r.split(' '));
const COMMON={ok:'せいかいです。よくできました。',ng:'おしい。もう一度、考えてみましょう。'};

/* ---------- 声の答えの判定 ---------- */
const KAN=' 一 二 三 四 五 六 七 八 九'.split(' ');
const YA=[[],['いん','いち'],['に'],['さん','さ'],['し','しい','よん'],['ご','ごっ'],['ろく','ろ','ろっ'],['しち','なな'],['はち','は','はっ','はっ'],['く','きゅう']];
const YB=[[],['いち'],['に','にん'],['さん','ざん'],['し','よん'],['ご'],['ろく','ぶろく'],['しち','なな'],['はち','は','ぱ','ぱち'],['く','きゅう','っく']];
const YN=[[],['いち','いっ'],['に'],['さん'],['し','よん'],['ご'],['ろく'],['しち','なな'],['はち','はっ'],['く','きゅう']];
function numForms(n){
  const t=Math.floor(n/10),o=n%10,out=[String(n)];
  if(!t){out.push(KAN[o],...YN[o]);return out}
  out.push((t>1?KAN[t]:'')+'十'+(o?KAN[o]:''));
  const tens=t===1?['じゅう','とお']:YN[t].map(x=>x+'じゅう');
  (o?YN[o]:['']).forEach(y=>tens.forEach(x=>out.push(x+y)));
  return out;
}
const alt=a=>'(?:'+[...new Set(a)].sort((x,y)=>y.length-x.length).join('|')+')';
function norm(s){return String(s).normalize('NFKC').replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).replace(/[\s、。,.!?・ー]/g,'')}
function judge(text,a,b){
  const A=alt([String(a),KAN[a],...YA[a]]),B=alt([String(b),KAN[b],...YB[b]]);
  const re=new RegExp('^(?:'+A+'(?:かける|×|x|の)?'+B+')?(?:は|が|わ|=|いこーる|いこる)?'+alt(numForms(a*b))+'(?:です)?$');
  return re.test(norm(text));
}
const looksNumber=t=>/[0-9一二三四五六七八九十]|じゅう|いち|さん|ろく|しち|はち|きゅう|なな|よん/.test(norm(t));
if(typeof module!=='undefined'){module.exports={LESSONS,SETS,KUKU,COMMON,judge};return}

/* ---------- 音声 ---------- */
const me=document.currentScript, BASE=me.src.replace(/[^/]*$/,'');
let MF={},cur=null,token=0;
fetch(BASE+'audio/manifest.json').then(r=>r.ok?r.json():{}).then(j=>MF=j).catch(()=>{});
function stop(){token++;if(cur){cur.pause();cur=null}try{speechSynthesis.cancel()}catch(e){}}
function speak(key,text,done){
  stop();const my=token;let fin=false;
  const end=()=>{if(!fin&&my===token){fin=true;done&&done()}};
  const tts=()=>{
    if(my!==token)return;
    if(!('speechSynthesis' in window)){setTimeout(end,text.length*180);return}
    const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.95;u.pitch=1.15;u.onend=end;u.onerror=end;
    speechSynthesis.speak(u);setTimeout(end,text.length*300+2500);
  };
  if(MF[key]===text){cur=new Audio(BASE+'audio/'+key+'.mp3');cur.onended=end;cur.onerror=tts;cur.play().catch(tts)}else tts();
}

/* ---------- 画面 ---------- */
const css=`
.mt-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:10px;background:#fff0f6;border-bottom:2px solid #f5a3c7;font-family:"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif}
.mt-bar button,.mt-p button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;background:#d6336c;color:#fff;min-height:44px}
.mt-o{position:fixed;inset:0;z-index:99999;background:rgba(20,30,45,.6);display:flex;align-items:center;justify-content:center;padding:8px;font-family:"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif}
.mt-p{background:#fff;color:#1d2733;border-radius:18px;width:min(560px,100%);max-height:100%;overflow:auto;padding:14px;line-height:1.7;text-align:center}
.mt-p button.sub{background:#e9eef5;color:#1d2733}.mt-p button.on{background:#1d2733;color:#fff}.mt-p button:disabled{opacity:.35}
.mt-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}
.mt-say{display:flex;gap:8px;text-align:left;background:#fff0f6;border-radius:14px;padding:10px}
.mt-say>div+div{flex:1 1 0;min-width:0;overflow-wrap:anywhere}
.mt-ava{flex:0 0 42px;height:42px;border-radius:50%;background:#d6336c;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}
.mt-stage{min-height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.mt-eq{font-size:28px;font-weight:700;min-height:1.6em}
.mt-ten{display:grid;grid-template-columns:repeat(5,40px);gap:3px;border:3px solid #1d2733;padding:3px;border-radius:8px}
.mt-c{width:40px;height:40px;border:1px dashed #b7c2d0;border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:default;background:#fff;padding:0}
.mt-d{width:30px;height:30px;border-radius:50%;background:#e8590c;display:inline-block;animation:mtin .5s both}
.mt-d.b{background:#1c7ed6}.mt-d.x{opacity:.18}.mt-d.s{width:20px;height:20px}
@keyframes mtin{from{transform:translateY(-60px) scale(.3);opacity:0}to{transform:none;opacity:1}}
.mt-grp{display:flex;gap:3px;flex-wrap:wrap;justify-content:center;padding:4px 6px;border:3px solid transparent;border-radius:12px}
.mt-grp.f{border-color:#2f9e44;background:#ebfbee;animation:mtin .5s both}
.mt-t{border-collapse:collapse;font-size:22px;font-weight:700}.mt-t td{border:2px solid #7b8794;width:46px;height:40px;text-align:center}
.mt-t td.h{background:#e7f0ff}.mt-t td.q{background:#ffe066}
.mt-h{border-collapse:collapse;font-size:32px;font-weight:700;line-height:1.3}.mt-h td{width:34px;text-align:center}
.mt-h .new{color:#d6336c;animation:mtin .5s both}
.mt-big{font-size:46px;font-weight:700}.mt-heard{min-height:1.7em;color:#566678}
.mt-mic{font-size:20px}.mt-mic.live{background:#e03131;animation:mtp 1s infinite}@keyframes mtp{50%{transform:scale(1.07)}}
.mt-s{position:fixed;left:50%;transform:translateX(-50%);bottom:0;z-index:99998;max-height:62vh;border:3px solid #d6336c;border-bottom:0;border-radius:18px 18px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.25);font-family:"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif;padding-bottom:max(10px,env(safe-area-inset-bottom))}
.mt-dans{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:8px 0}.mt-dans button{padding:8px 2px!important}
.mt-s ol{list-style:none;margin:0;padding:0;font-size:20px;text-align:left}
.mt-s li{padding:4px 10px;border-radius:8px;cursor:pointer;display:flex;gap:6px;align-items:baseline;flex-wrap:wrap}.mt-s li small{margin-left:auto;font-size:14px;color:#566678}
.mt-s li.now{background:#ffe066}
.mt-f{position:fixed;right:10px;bottom:max(10px,env(safe-area-inset-bottom));z-index:99990;font:700 15px "BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif;border:2px solid #fff;border-radius:999px;background:#d6336c;color:#fff;padding:12px 16px;box-shadow:0 3px 10px rgba(0,0,0,.3);cursor:pointer}
@media print{.mt-f,.mt-s{display:none!important}}
@media (prefers-reduced-motion:reduce){.mt-d,.mt-grp.f,.mt-h .new,.mt-mic.live{animation:none}}
@media print{.mt-bar,.mt-o{display:none!important}}`;
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
const dot=(c,i)=>`<span class="mt-d ${c}" style="animation-delay:${(i||0)*.12}s"></span>`;
const frame=(cells)=>`<div class="mt-ten">${cells.map(c=>`<div class="mt-c">${c}</div>`).join('')}</div>`;
const cells=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function scene(s){
  if(s.k==='ten')return frame(cells(s.n,i=>i<s.a?dot(''):i<s.a+s.b?dot('b',i-s.a+1):''));
  if(s.k==='tap')return `<div class="mt-ten" data-tap="${s.n-s.a}">${cells(s.n,i=>i<s.a?`<div class="mt-c">${dot('')}</div>`:'<button type="button" class="mt-c" aria-label="まるを入れる"></button>').join('')}</div>`;
  if(s.k==='up')return frame(cells(10,i=>i<9?dot(''):s.m?dot('b'):''))+`<div class="mt-grp">${cells(s.m?3:4,i=>dot('b',i)).join('')}</div>`;
  if(s.k==='down')return frame(cells(10,i=>dot(s.m&&i<9?'x':'')))+`<div class="mt-grp${s.m===2?' f':''}">${cells(3,i=>dot('',i)).join('')}</div>`;
  if(s.k==='arr')return cells(s.b,g=>`<div class="mt-grp f" style="animation-delay:${g*.35}s">${cells(s.a,()=>dot('s')).join('')}</div>`).join('');
  if(s.k==='grp')return `<div class="mt-row">${cells(Math.ceil(s.n/s.d),g=>`<div class="mt-grp${g<s.g?' f':''}" style="animation-delay:${g*.3}s">${cells(s.d,()=>dot('s')).join('')}</div>`).join('')}</div>`;
  if(s.k==='grid'){
    const L=[2,4,3],T=[3,1,5],f=(a,b)=>s.op==='×'?a*b:a+b;
    return `<table class="mt-t"><tr><td class="h">${s.op}</td>${T.map(t=>`<td class="h">${t}</td>`).join('')}</tr>${L.map((l,r)=>`<tr><td class="h">${l}</td>${T.map((t,c)=>{const i=r*3+c;return s.q&&i===s.n?'<td class="q">？</td>':`<td>${i<s.n?f(l,t):''}</td>`}).join('')}</tr>`).join('')}</table>`;
  }
  const row=(a,sty)=>'<tr>'+a.map(x=>`<td style="${sty||''}">${x}</td>`).join('')+'</tr>';
  const nw=(x,on)=>on?`<span class="new">${x}</span>`:x;
  const line='border-top:3px solid #1d2733';
  if(s.k==='hm')return `<table class="mt-h">${row(['','2','3'])}${row(['×','',nw('4',0)])}${row(['',s.m===1?nw('<small>1</small>',1):'',''],'height:26px;font-size:20px')}${row(['',s.m>1?nw('9',1):'',s.m?nw('2',s.m===1):''],line)}</table>`;
  if(s.k==='hd'){
    const m=s.m,two=s.d.length===2;
    let h=`<table class="mt-h">`;
    h+=row(two?['','',m>0?nw('',0):'',m>0?nw('4',m===1):'']:['',m>0?nw('2',m===1):'',m>4?nw('4',1):'']);
    h+=`<tr><td style="white-space:nowrap">${s.d}${two?'':' )'}</td>${two?'<td>)</td>':''}<td style="${line}">${s.n[0]}</td><td style="${line}">${s.n[1]}</td></tr>`;
    if(two){if(m>1)h+=row(['','',nw('9',m===2),nw('6',m===2)]);if(m>2)h+=row(['','','',nw('0',1)],line)}
    else{if(m>1)h+=row(['',nw('6',m===2),'']);if(m>2)h+=row(['',nw('1',m===3),m>3?nw('2',m===4):''],line);if(m>4)h+=row(['',nw('1',1),nw('2',1)])+row(['','',nw('0',1)],line)}
    return h+'</table>';
  }
  return '';
}
function modal(){
  closeHyo();stop();
  const o=el('<div class="mt-o" role="dialog" aria-modal="true"><div class="mt-p"></div></div>');
  const close=()=>{stop();o.remove();o.dispatchEvent(new Event('closed'))};
  o.addEventListener('click',e=>{e.stopPropagation();if(e.target===o||e.target.closest('[data-x]'))close()});
  o.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});
  document.body.appendChild(o);return {o,p:o.firstChild};
}
function choices(ans){const s=new Set([ans]);[ans+1,ans-1,ans+2,ans+5].forEach(v=>{if(s.size<4&&v>0)s.add(v)});return [...s].sort((a,b)=>a-b)}
function openLesson(set){
  const {o,p}=modal();let id=SETS[set][0],i=0,auto=false,timer;
  o.addEventListener('closed',()=>{auto=false;clearTimeout(timer)});
  function draw(){
    clearTimeout(timer);const L=LESSONS[id],st=L.st[i],s=st.sc;
    const ans=s.q?(s.k==='grid'?(()=>{const l=[2,4,3][Math.floor(s.n/3)],t=[3,1,5][s.n%3];return s.op==='×'?l*t:l+t})():s.q):0;
    p.innerHTML=`<div class="mt-row">${SETS[set].map(k=>`<button type="button" class="sub${k===id?' on':''}" data-l="${k}">${LESSONS[k].t}</button>`).join('')}</div>
    <div class="mt-stage">${scene(s)}<div class="mt-eq">${s.k==='tap'?'':(s.eq||'')}</div>${ans?`<div class="mt-row">${choices(ans).map(v=>`<button type="button" class="sub" data-c="${v}">${v}</button>`).join('')}</div><div class="mt-res" aria-live="polite"></div>`:''}</div>
    <div class="mt-say"><div class="mt-ava">めたん</div><div>${st.say}</div></div>
    <div class="mt-row"><button type="button" class="sub" data-go="-1"${i?'':' disabled'}>◀ もどる</button><button type="button" class="sub" data-go="0">🔊 もう一度</button><button type="button" data-go="1"${i<L.st.length-1?'':' disabled'}>つぎへ ▶</button></div>
    <div class="mt-row"><button type="button" class="sub" data-auto>${auto?'■ とめる':'▶▶ じどうで見る'}</button><button type="button" class="sub" data-x>とじる</button></div>
    <small>${i+1} / ${L.st.length}　VOICEVOX:四国めたん（音声が無いところは端末の声）</small>`;
    speak(id+'_'+i,st.say,()=>{if(!auto)return;if(!s.q&&s.k!=='tap'&&i<L.st.length-1)timer=setTimeout(()=>{i++;draw()},700);else{auto=false;const b=p.querySelector('[data-auto]');if(b)b.textContent='▶▶ じどうで見る'}});
  }
  p.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.l){id=t.dataset.l;i=0;auto=false;draw()}
    else if(t.dataset.go!==undefined){auto=false;i+=+t.dataset.go;draw()}
    else if(t.hasAttribute('data-auto')){auto=!auto;draw()}
    else if(t.dataset.c){
      const s=LESSONS[id].st[i].sc;
      const l=s.k==='grid'?[2,4,3][Math.floor(s.n/3)]:0,u=s.k==='grid'?[3,1,5][s.n%3]:0;
      const ok=+t.dataset.c===(s.k==='grid'?(s.op==='×'?l*u:l+u):s.q);auto=false;
      p.querySelector('.mt-res').textContent=ok?'⭕ せいかい！':'もう一度 考えてみよう';
      if(ok&&s.k==='grp')p.querySelectorAll('.mt-stage .mt-grp').forEach(g=>g.classList.add('f'));
      speak(ok?'ok':'ng',COMMON[ok?'ok':'ng']);
    }else if(t.classList.contains('mt-c')){
      t.innerHTML=dot('b');t.disabled=true;
      const box=t.parentNode;box.dataset.tap--;
      if(+box.dataset.tap===0){p.querySelector('.mt-eq').textContent=LESSONS[id].st[i].sc.eq;speak('ok',COMMON.ok)}
    }
  });
  draw();
}
/* ---------- こえで九九チェック ---------- */
function openKoe(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const {o,p}=modal();let rec=null,timer;
  const off=()=>{clearTimeout(timer);if(rec){rec.onresult=rec.onend=rec.onerror=null;try{rec.abort()}catch(e){}rec=null}};
  o.addEventListener('closed',off);
  let dan=2,rnd=false,q=[],n=0,good=0,tried=false,missed=[],done=false;
  function home(){
    off();stop();
    p.innerHTML=`<h2 style="margin:4px 0">🎤 こえで九九チェック</h2><p>段をえらんで、答えを声に出して言いましょう。<br>「にさんがろく」でも「ろく」でもOKです。</p>
    <div class="mt-row">${[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" class="sub${d===dan?' on':''}" data-d="${d}">${d}の段</button>`).join('')}</div>
    <div class="mt-row"><button type="button" class="sub${rnd?'':' on'}" data-r="0">じゅんばん</button><button type="button" class="sub${rnd?' on':''}" data-r="1">バラバラ</button></div>
    <div class="mt-row"><button type="button" data-s>はじめる</button><button type="button" class="sub" data-x>とじる</button></div>
    ${SR?'<small>マイクの使用を「許可」してください。声はブラウザの音声認識サービスに送られて、文字になります。</small>':'<small><b>このブラウザは声の聞き取りに対応していません。</b>Chrome・Edge・Safari で開いてください。数字ボタンでは練習できます。</small>'}`;
  }
  function start(list){q=list||[1,2,3,4,5,6,7,8,9];if(rnd)q=q.slice().sort(()=>Math.random()-.5);n=0;good=0;missed=[];ask()}
  function ask(){
    off();stop();tried=false;done=false;const b=q[n];
    p.innerHTML=`<div>${n+1} / ${q.length}問　⭕ ${good}</div><div class="mt-big">${dan} × ${b} ＝ ？</div>
    <div class="mt-row"><button type="button" class="mt-mic" data-m ${SR?'':'disabled'}>🎤 おして 言う</button></div>
    <div class="mt-heard" aria-live="polite"></div><div class="mt-res mt-eq" aria-live="polite"></div>
    <details><summary>数字で答える</summary><div class="mt-row">${opts(dan*b).map(v=>`<button type="button" class="sub" data-v="${v}">${v}</button>`).join('')}</div></details>
    <div class="mt-row"><button type="button" class="sub" data-t>答えを聞く</button><button type="button" class="sub" data-h>段をかえる</button><button type="button" class="sub" data-x>とじる</button></div>`;
  }
  function opts(a){const s=new Set([a]);[a+dan,a-dan,a+1,a-1,a+2].forEach(v=>{if(s.size<4&&v>0)s.add(v)});return [...s].sort((x,y)=>x-y)}
  const chant=b=>({key:'k'+dan+'_'+b,text:KUKU[dan-1][b-1]});
  function result(ok,show){
    if(done)return;const b=q[n],c=chant(b),r=p.querySelector('.mt-res');off();
    if(ok){done=true;if(!tried)good++;r.textContent=`⭕ ${dan}×${b}＝${dan*b}`;speak('ok',COMMON.ok,()=>next());timer=setTimeout(next,4500)}
    else{if(!tried){tried=true;missed.push(b)}r.innerHTML=show?`${dan}×${b}＝${dan*b}<br><small>${c.text}</small>`:'❌ もう一度';show?speak(c.key,c.text):speak('ng',COMMON.ng)}
  }
  let moving=false;
  function next(){
    if(moving||!done)return;moving=true;setTimeout(()=>moving=false,200);off();done=false;n++;
    if(n<q.length){ask();return}
    stop();p.innerHTML=`<div class="mt-big">${good} / ${q.length}</div><p>${missed.length?'もう一度やる問題：'+missed.map(b=>dan+'×'+b).join('、'):'ぜんぶ1回で言えました！'}</p>
    <div class="mt-row">${missed.length?'<button type="button" data-again>まちがいだけ もう一度</button>':''}<button type="button" class="sub" data-h>段をかえる</button><button type="button" class="sub" data-x>とじる</button></div>`;
  }
  function listen(){
    off();stop();
    const mic=p.querySelector('[data-m]'),heard=p.querySelector('.mt-heard');
    rec=new SR();rec.lang='ja-JP';rec.maxAlternatives=5;rec.interimResults=false;
    const reset=()=>{if(mic){mic.classList.remove('live');mic.textContent='🎤 おして 言う'}};
    rec.onresult=e=>{
      const alts=[...e.results[0]].map(a=>a.transcript),b=q[n];
      /* いちばん有力な候補が数でないときだけ、ほかの候補も見る */
      const ok=judge(alts[0],dan,b)||(!looksNumber(alts[0])&&alts.some(t=>judge(t,dan,b)));
      reset();heard.textContent='聞こえた言葉：'+alts[0];
      if(ok||looksNumber(alts[0]))result(ok);else p.querySelector('.mt-res').textContent='聞き取れませんでした。もう一度';
    };
    rec.onerror=e=>{reset();heard.textContent=e.error==='not-allowed'?'マイクが許可されていません。ブラウザの設定で許可してください。':'聞き取れませんでした。もう一度おしてください。'};
    rec.onend=reset;
    mic.classList.add('live');mic.textContent='● 聞いています…';
    try{rec.start()}catch(e){reset()}
  }
  p.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.d){dan=+t.dataset.d;home()}
    else if(t.dataset.r){rnd=t.dataset.r==='1';home()}
    else if(t.hasAttribute('data-s'))start();
    else if(t.hasAttribute('data-again'))start(missed.slice().sort((a,b)=>a-b));
    else if(t.hasAttribute('data-h'))home();
    else if(t.hasAttribute('data-m'))listen();
    else if(t.dataset.v)result(+t.dataset.v===dan*q[n]);
    else if(t.hasAttribute('data-t'))result(false,true);
  });
  home();
}
/* ---------- 九九を思い出す（下から出るポップ。問題は上に見えたまま） ---------- */
let sheet=null;
function closeHyo(){if(!sheet)return;stop();sheet.remove();sheet=null}
function openHyo(){
  if(sheet){closeHyo();return}
  stop();
  sheet=el('<div class="mt-s mt-p" role="dialog" aria-label="九九を思い出す"></div>');
  let dan=0,at=-1;
  function draw(){
    sheet.innerHTML=`<b>何の段を わすれたかな？</b>
    <div class="mt-dans">${[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" class="sub${d===dan?' on':''}" data-d="${d}">${d}の段</button>`).join('')}</div>
    ${dan?`<ol>${KUKU[dan-1].map((t,i)=>`<li data-i="${i}">${dan} × ${i+1} ＝ <b>${dan*(i+1)}</b><small>${t}</small></li>`).join('')}</ol>`:''}
    <div class="mt-row">${dan?'<button type="button" data-play>🔊 はじめから聞く</button><button type="button" class="sub" data-stop>■ とめる</button>':''}<button type="button" class="sub" data-x>とじる</button></div>`;
  }
  function mark(i){at=i;sheet.querySelectorAll('li').forEach((li,k)=>li.classList.toggle('now',k===i));
    const li=sheet.querySelector('li.now');if(li)li.scrollIntoView({block:'nearest'})}
  function play(i){
    if(!sheet)return;
    if(i>8){mark(-1);return}
    mark(i);speak('k'+dan+'_'+(i+1),KUKU[dan-1][i],()=>setTimeout(()=>{if(sheet&&at===i)play(i+1)},250));
  }
  sheet.addEventListener('click',e=>{
    const t=e.target.closest('button,li');if(!t)return;
    if(t.dataset.d){dan=+t.dataset.d;draw();play(0)}
    else if(t.hasAttribute('data-play'))play(0);
    else if(t.hasAttribute('data-stop')){stop();mark(-1)}
    else if(t.hasAttribute('data-x'))closeHyo();
    else if(t.dataset.i!==undefined){const i=+t.dataset.i;stop();mark(-1);mark(i);speak('k'+dan+'_'+(i+1),KUKU[dan-1][i])}
  });
  sheet.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')closeHyo()});
  sheet.addEventListener('click',e=>e.stopPropagation());
  draw();document.body.appendChild(sheet);
}
function init(){
  const set=me.dataset.set;
  document.head.appendChild(el('<style>'+css+'</style>'));
  const bar=el(`<div class="mt-bar"><button type="button" data-k="l">🌸 四国めたんの動く解説</button>${me.dataset.koe?'<button type="button" data-k="v">🎤 こえで九九チェック</button>':''}</div>`);
  bar.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
    try{speechSynthesis.cancel()}catch(x){}
    b.blur();b.dataset.k==='l'?openLesson(set):openKoe()});
  document.body.insertBefore(bar,document.body.firstChild);
  if(me.dataset.hyo){
    const f=el('<button type="button" class="mt-f">❓ 九九を思い出す</button>');
    f.addEventListener('click',e=>{e.stopPropagation();f.blur();openHyo()});
    document.body.appendChild(f);document.body.style.paddingBottom='76px';
  }
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
