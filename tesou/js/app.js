/* 手相のてならい */
{
const LINES=[
 {id:'life',n:'生命線',y:'せいめいせん',d:'M300 268 C252 300 236 385 262 472',lx:300,ly:500,a:'middle',
  where:'人差し指と親指のあいだから、親指の付け根(金星丘)を囲むように手首へ',mean:'生命力・体力・活力',
  r:[['弧が大きく張り出す','エネルギッシュで行動的'],['弧が小さく親指寄り','慎重で、無理をしないタイプ'],['寄り添う線がある(副生命線)','体力や周りの支えに恵まれる'],['途中で切れて別の線に続く','暮らしや環境の大きな変化']],
  tip:'長さは寿命を表すものではありません。濃さやハリで元気の度合いを見ます。'},
 {id:'head',n:'頭脳線',y:'ずのうせん',d:'M300 274 C250 300 180 322 112 352',lx:80,ly:357,a:'end',
  where:'生命線と同じあたりから始まり、手のひらを小指側へ横切る線',mean:'考え方・才能・判断のくせ',
  r:[['まっすぐ横に伸びる','現実的で論理的'],['月丘へ下がる','想像力が豊かで芸術向き'],['生命線から離れて始まる','大胆で決断が早い'],['先が二股に分かれる','多才で、ものの見方が柔軟']],
  tip:'長い・短いに良し悪しはなく、考え方の向きを示すと読みます。'},
 {id:'heart',n:'感情線',y:'かんじょうせん',d:'M90 290 C140 272 200 262 258 238',lx:80,ly:294,a:'end',
  where:'小指の下の側面から、人差し指の方向へ伸びる線',mean:'感情・愛情表現・人との関わり',
  r:[['人差し指の下まで届く','面倒見がよく、情が深い'],['中指の下で止まる','クールでマイペース'],['上向きのカーブ','気持ちを素直に表に出す'],['鎖のように乱れる','感受性が強く繊細']],
  tip:'手のひらの一番上を横に走る線です。頭脳線と混同しないように。'},
 {id:'fate',n:'運命線',y:'うんめいせん',d:'M196 476 C201 400 206 320 212 242',lx:196,ly:516,a:'middle',
  where:'手首のあたりから中指の付け根へ、縦にのびる線',mean:'人生の流れ・仕事・社会での役割',
  r:[['濃くまっすぐ','目標がはっきりし、着実に進む'],['月丘から始まる','人の助けや人気で道が開ける'],['生命線の内側から始まる','家族や身近な人の支え'],['見当たらない','型にはまらない自由な生き方']],
  tip:'運命線がない人も多く、悪い意味ではありません。'},
 {id:'sun',n:'太陽線',y:'たいようせん',d:'M166 332 C164 302 162 276 160 252',lx:174,ly:350,a:'middle',
  where:'薬指の付け根に向かう縦の線',mean:'人気・成功・満足感',
  r:[['1本くっきり','好きなことで認められやすい'],['何本もある','いろいろな分野に才能がある'],['手のひらの上の方だけにある','年を重ねてから花開く']],
  tip:'「幸運線」とも呼ばれます。はっきり出ている人は多くありません。'},
 {id:'marr',n:'結婚線',y:'けっこんせん',d:'M90 262 L124 257',lx:80,ly:264,a:'end',
  where:'小指の付け根と感情線のあいだ、手の側面にある短い横線',mean:'恋愛観・結婚観・パートナーとの縁',
  r:[['長い線が1本','一途で、ひとりを大切にする'],['先が上向き','満ち足りた関係を築ける'],['先が下向き','気持ちのすれ違いに注意'],['何本もある','出会いや縁が多い']],
  tip:'本数＝結婚の回数ではありません。恋愛への向き合い方を見ます。'},
 {id:'money',n:'財運線',y:'ざいうんせん',d:'M126 345 C123 320 119 300 116 278',lx:118,ly:376,a:'middle',
  where:'小指の付け根に向かう縦の短い線',mean:'お金の感覚・商才',
  r:[['濃くまっすぐ','お金を稼ぎ、上手に使える'],['何本もある','収入源がいくつもある'],['うすい・ない','お金にあまり執着しない']],
  tip:'流派によって「金運線」とも呼ばれます。'}
];
const MOUNTS=[
 {id:'jup',n:'木星丘',y:'もくせいきゅう',x:272,yy:266,rx:22,ry:16,where:'人差し指の付け根',mean:'向上心・リーダーシップ',r:[['ふっくら','人をまとめる力、野心'],['平ら','控えめで協調的']]},
 {id:'sat',n:'土星丘',y:'どせいきゅう',x:214,yy:256,rx:20,ry:14,where:'中指の付け根',mean:'慎重さ・忍耐・探究心',r:[['ふっくら','じっくり考え、こつこつ続ける'],['平ら','明るく楽観的']]},
 {id:'apo',n:'太陽丘',y:'たいようきゅう',x:160,yy:262,rx:20,ry:14,where:'薬指の付け根',mean:'芸術性・人気・明るさ',r:[['ふっくら','華やかで人を引きつける'],['平ら','地道で目立つのを好まない']]},
 {id:'mer',n:'水星丘',y:'すいせいきゅう',x:110,yy:270,rx:18,ry:13,where:'小指の付け根',mean:'コミュニケーション・商才',r:[['ふっくら','話し上手で商売の才覚がある'],['平ら','口数少なく聞き上手']]},
 {id:'ma1',n:'第一火星丘',y:'だいいちかせいきゅう',x:296,yy:312,rx:22,ry:16,where:'親指の付け根の上、生命線の起点の内側',mean:'行動力・闘争心',r:[['ふっくら','負けず嫌いで積極的'],['平ら','争いを好まない穏やかさ']]},
 {id:'ma2',n:'第二火星丘',y:'だいにかせいきゅう',x:104,yy:332,rx:18,ry:16,where:'小指側、感情線と頭脳線のあいだ',mean:'忍耐力・自制心',r:[['ふっくら','逆境に強く、くじけない'],['平ら','気持ちの切り替えが早い']]},
 {id:'pla',n:'火星平原',y:'かせいへいげん',x:200,yy:350,rx:30,ry:22,where:'手のひらの中央のくぼみ',mean:'心のバランス・現実への対応力',r:[['ほどよくくぼむ','気持ちが安定している'],['深くくぼむ','気を使いすぎて疲れやすい']]},
 {id:'lun',n:'月丘',y:'げっきゅう',x:122,yy:428,rx:28,ry:36,where:'小指側の手首寄り、ふくらんだ部分',mean:'想像力・感受性・人気',r:[['ふっくら','空想好きで感性が豊か'],['平ら','現実的で地に足がついている']]},
 {id:'ven',n:'金星丘',y:'きんせいきゅう',x:282,yy:412,rx:28,ry:40,where:'親指の付け根、生命線に囲まれた部分',mean:'愛情・体力・生きる楽しみ',r:[['ふっくら','愛情深く、元気で人生を楽しむ'],['平ら','淡白で物静か']]}
];
const $=s=>document.querySelector(s);
const F=[[86,150,40,110,-10,106,255],[134,92,46,165,-4,157,255],[188,70,50,185,0,213,255],[246,96,46,160,6,269,255],[318,210,46,130,32,341,340]];
function hand(p){
 const fin=F.map(([x,y,w,h,r,cx,cy])=>`<g transform="rotate(${r} ${cx} ${cy})"><rect class="sk" x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}"/><path class="cr" d="M${x+10} ${y+h*.3}h${w-20}M${x+10} ${y+h*.58}h${w-20}"/></g>`).join('');
 const mts=MOUNTS.map(m=>`<ellipse class="mt" id="${p}m-${m.id}" data-k="m:${m.id}" cx="${m.x}" cy="${m.yy}" rx="${m.rx}" ry="${m.ry}"/>`).join('');
 const mlb=MOUNTS.map(m=>`<text class="lb" id="${p}ml-${m.id}" x="${m.x}" y="${m.yy+4}" text-anchor="middle">${m.n}</text>`).join('');
 const lns=LINES.map(l=>`<path class="ln" id="${p}l-${l.id}" d="${l.d}"/>`).join('');
 const hits=LINES.map(l=>`<path class="hit" tabindex="0" role="button" aria-label="${l.n}" data-k="l:${l.id}" d="${l.d}"/>`).join('');
 const llb=LINES.map(l=>`<text class="lb" id="${p}ll-${l.id}" x="${l.lx}" y="${l.ly}" text-anchor="${l.a}">${l.n}</text>`).join('');
 return `<svg viewBox="0 0 400 540" role="img" aria-label="左手の手のひらの図"><g class="handg"><rect class="sk" x="138" y="460" width="128" height="80"/>${fin}<path class="sk" d="M86 248 C78 330 92 420 132 478 Q200 502 268 480 C296 450 316 400 332 345 C338 318 318 290 298 250 Z"/></g><path class="wrist" d="M150 500 Q202 510 256 500"/><g class="mts">${mts}</g><g>${lns}</g><g class="hits">${hits}</g><g class="mlb">${mlb}</g><g class="llb">${llb}</g></svg>`;
}
let seen=new Set();try{seen=new Set(JSON.parse(localStorage.getItem('tesou-seen')||'[]'))}catch(e){}
const save=()=>{try{localStorage.setItem('tesou-seen',JSON.stringify([...seen]))}catch(e){}};
let mode='line',cur={line:'life',mount:'ven'};
const fig=$('#fig');fig.innerHTML=hand('a-');
function item(k){const[t,id]=k.split(':');return t==='l'?LINES.find(x=>x.id===id):MOUNTS.find(x=>x.id===id)}
function prog(){$('#prog').textContent=`覚えた項目 ${seen.size} / ${LINES.length+MOUNTS.length}`}
function show(){
 const isL=mode==='line',id=cur[mode],k=(isL?'l:':'m:')+id,it=item(k);
 seen.add(k);save();prog();
 fig.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));
 if(isL){$('#a-l-'+id).classList.add('on');$('#a-ll-'+id).classList.add('on')}else{$('#a-m-'+id).classList.add('on');$('#a-ml-'+id).classList.add('on')}
 const det=$('#det');det.innerHTML=`<h2></h2><p class="where"></p><p class="mean">表すもの：<b></b></p><dl></dl>${it.tip?'<p class="tip"></p>':''}`;
 det.querySelector('h2').innerHTML=`${it.n}<small>${it.y}</small>`;
 det.querySelector('.where').textContent='場所：'+it.where;det.querySelector('.mean b').textContent=it.mean;
 det.querySelector('dl').innerHTML=it.r.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 if(it.tip)det.querySelector('.tip').textContent=it.tip;
 const list=isL?LINES:MOUNTS;
 $('#chips').innerHTML=list.map(x=>`<button data-k="${isL?'l':'m'}:${x.id}" class="${x.id===id?'on':''} ${seen.has((isL?'l:':'m:')+x.id)?'seen':''}">${x.n}</button>`).join('');
}
function pick(k){const[t,id]=k.split(':');cur[t==='l'?'line':'mount']=id;show()}
fig.addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)pick(k)});
fig.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.k){e.preventDefault();pick(e.target.dataset.k)}});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.k)});
function setMode(m){
 mode=m;document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));
 const q=m==='quiz';$('#learn').style.display=q?'none':'';$('#quiz').style.display=q?'block':'none';
 if(q){startQuiz();return}
 fig.className='fig mode-'+m;
 $('#hint').textContent=m==='line'?'図は左手(手のひら側)です。線をタップしてください。':'点線の丸が「丘」です。ふくらみの具合で読みます。';
 show();
}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
// quiz
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let Q=[],qi=0,score=0;
function startQuiz(){
 const pool=[];
 LINES.forEach(l=>{pool.push({kind:'l',hl:l.id,q:'朱色に光っている線の名前は？',ans:l.n,from:LINES.map(x=>x.n)});pool.push({kind:'l',q:`「${l.mean}」を表す線は？`,ans:l.n,from:LINES.map(x=>x.n)})});
 MOUNTS.forEach(m=>{pool.push({kind:'m',hl:m.id,q:'朱色に光っている丘の名前は？',ans:m.n,from:MOUNTS.map(x=>x.n)});pool.push({kind:'m',q:`${m.n}が表すものは？`,ans:m.mean,from:MOUNTS.map(x=>x.mean)})});
 Q=shuf(pool).slice(0,8).map(x=>({...x,opts:shuf([x.ans,...shuf(x.from.filter(o=>o!==x.ans)).slice(0,3)])}));qi=0;score=0;ask();
}
function ask(){
 const box=$('#qbox');
 if(qi>=Q.length){box.innerHTML=`<div style="text-align:center;padding:40px 0"><p class="qcount">結果</p><p class="score">${score} / ${Q.length}</p><p>${score===Q.length?'満点！手相見の素質ありです。':score>=5?'よく覚えています。もう一度で満点を目指しましょう。':'線と丘のタブで復習してから、もう一度挑戦してみましょう。'}</p><button class="go" id="again">もう一度</button></div>`;$('#again').onclick=startQuiz;return}
 const x=Q[qi];
 box.innerHTML=`<div class="qgrid"><div class="fig mode-${x.kind==='l'?'line':'mount'}" id="qfig"></div><div><p class="qcount">第${qi+1}問 / ${Q.length}　正解 ${score}</p><h2 class="qq"></h2><div class="opts">${x.opts.map((o,i)=>`<button data-i="${i}"></button>`).join('')}</div><p class="fb" id="fb" aria-live="polite"></p><button class="go" id="next" hidden>次へ</button></div></div>`;
 box.querySelector('.qq').textContent=x.q;
 box.querySelectorAll('.opts button').forEach((b,i)=>b.textContent=x.opts[i]);
 const qf=$('#qfig');qf.innerHTML=hand('q-');qf.querySelectorAll('.llb,.mlb,.hits').forEach(g=>g.style.display='none');
 if(x.hl)qf.querySelector(x.kind==='l'?'#q-l-'+x.hl:'#q-m-'+x.hl).classList.add('on');
 box.querySelector('.opts').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||box.querySelector('.ok'))return;
  const right=x.opts[b.dataset.i]===x.ans;if(right)score++;
  box.querySelectorAll('.opts button').forEach((c,i)=>{if(x.opts[i]===x.ans)c.classList.add('ok')});if(!right)b.classList.add('ng');
  $('#fb').textContent=right?'正解です。':`残念。正解は「${x.ans}」です。`;
  const n=$('#next');n.hidden=false;n.textContent=qi===Q.length-1?'結果を見る':'次へ';n.focus();n.onclick=()=>{qi++;ask()};
 });
}
setMode('line');
}
