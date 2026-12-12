(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  /* 月ごとの設え [月, 和名, 炉/風炉, 行事, 茶花, 主菓子, 掛物のことば, ひとこと, 色] */
  var MON = [
    [1, '睦月', '炉', '初釜(新年はじめての茶会)', '結び柳・椿', '花びら餅', '松樹千年翠', '一年のはじめ。柳の枝を輪に結んで、めぐる縁を願います。', '#F5C2D6'],
    [2, '如月', '炉', '節分・大炉(裏千家)', '梅・椿', '梅のきんとん', '春入千林処々鶯', '寒さのなかに春の気配。梅のほのかな香りを楽しみます。', '#F7C6D3'],
    [3, '弥生', '炉', '上巳の節句(ひな祭り)', '桃・菜の花', 'ひちぎり', '桃花笑春風', '炉の季節もそろそろ終わり。釣釜で春の暖かさを表します。', '#F8C4A8'],
    [4, '卯月', '炉', '花見の茶会・透木釜', '桜・山吹', '桜餅', '花開万国春', '炉の最後の月。桜の季節を、軽やかに楽しみます。', '#F7C6D3'],
    [5, '皐月', '風炉', '初風炉', '杜若・鉄線', '柏餅・粽', '薫風自南来', '炉をふさぎ、風炉にかわります。お客から火を遠ざけ、涼しげに。', '#C9DCB4'],
    [6, '水無月', '風炉', '夏越の祓', '紫陽花・半夏生', '水無月', '雲収山岳青', '梅雨のころ。半年のけがれをはらう、三角の「水無月」をいただきます。', '#CFE1F5'],
    [7, '文月', '風炉', '朝茶・七夕', '槿・桔梗', '水ようかん・葛まんじゅう', '瀧', '暑さをさけて、朝のすずしいうちに。水指に葉の蓋をする「葉蓋」の趣向も。', '#DDEBF5'],
    [8, '葉月', '風炉', '平水指・洗い茶巾', '撫子・芙蓉', '葛焼き', '清流無間断', '暑さのさかり。見た目にも涼しい道具で、お客をもてなします。', '#CFE1F5'],
    [9, '長月', '風炉', '重陽の節句・月見', '菊・萩・すすき', '月見団子・着せ綿', '月白風清', '菊の節句と名月。秋の草花が茶室をいろどります。', '#F4EBD5'],
    [10, '神無月', '風炉', '名残の茶・中置', '残花(名残の花)', '栗きんとん', '閑坐聴松風', '風炉の最後の月。使いこんだ道具で、過ぎゆく季節を惜しみます。', '#F8C4A8'],
    [11, '霜月', '炉', '炉開き・口切(茶人の正月)', '椿・照葉', '亥の子餅', '紅葉', '炉を開き、初夏に詰めた新茶の壺の口を切る、茶人のお正月。', '#E87950'],
    [12, '師走', '炉', '除夜釜・夜咄', '侘助・寒菊', '柚子まんじゅう', '無事', '一年の終わり。無事に過ごせたことに感謝して。', '#DCCFF6']
  ];
  var m0 = new Date().getMonth(), mi = m0;
  function mon() {
    $('#mons').innerHTML = MON.map(function (m, i) { return '<button class="mo' + (i === mi ? ' on' : '') + '" data-i="' + i + '" style="--bg:' + m[8] + '"><b>' + m[0] + '</b><small>' + m[1] + '</small></button>'; }).join('');
    var m = MON[mi];
    $('#minfo').style.setProperty('--bg', m[8]);
    $('#minfo').innerHTML = '<div><h3>' + m[0] + '月<small>' + m[1] + '・' + m[2] + 'の季節</small></h3><p class="ev">' + m[3] + '</p><p>' + m[7] + '</p></div><dl><dt>茶花</dt><dd>' + m[4] + '</dd><dt>主菓子</dt><dd>' + m[5] + '</dd><dt>掛物</dt><dd>' + m[6] + '(掛物のことばの一例)</dd><dt>釜</dt><dd>' + (m[2] === '炉' ? '畳に切った炉に釜をかけ、お客を温かくもてなします。' : '畳の上に置いた風炉に釜をかけ、火をお客から遠ざけます。') + '</dd></dl>';
  }
  $('#mons').onclick = function (e) { var b = e.target.closest('.mo'); if (b) { mi = +b.dataset.i; mon(); } };
  mon();
  var M = MON[m0]; $('#now').innerHTML = '<b>今月の茶の湯</b><span>' + M[0] + '月・' + M[1] + '</span><p>' + M[2] + 'の季節。' + M[3] + '。茶花は' + M[4] + '。</p>';
  /* お茶のいただき方 */
  var ST = [
    ['お菓子をいただく', '先にお菓子をいただきます。懐紙(かいし)にとり、菓子切(かしきり)で切って口に運びます。お茶の前に食べきるのが基本です。', '', 0, 1],
    ['次客にあいさつ', '茶碗が運ばれてきたら、次のお客に「お先に」と軽く礼をします。', 'お先に', 0, 0],
    ['亭主に感謝', '茶碗を自分の正面(畳のふちの内側)に置き、亭主に感謝の礼をします。', 'お点前頂戴いたします', 0, 0],
    ['茶碗を持つ', '右手で茶碗をとり、左の手のひらにのせ、右手を添えて、軽くおしいただきます。', '', 0, 0],
    ['正面をさける', '茶碗の正面(いちばん美しい絵柄の面)に口をつけないよう、右手で手前に2回、時計回りにまわします。', '', 2, 0],
    ['お茶をいただく', '数口でいただき、最後は「ズッ」と軽く音を立てて吸いきります。', '', 2, 0],
    ['飲み口をぬぐう', '口をつけたところを、右手の親指と人さし指でそっとぬぐい、その指を懐紙でふきます。', '', 2, 0],
    ['正面をもどす', '茶碗を、反時計回りに2回まわして、正面を自分のほうにもどします。', '', 0, 0],
    ['茶碗を拝見', '茶碗を置いて、ひじをひざにつけ、低い姿勢で茶碗の形や色を味わいます。終わったら正面を返して戻します。', '', 4, 0]
  ];
  var si = 0;
  function cup() {
    var s = ST[si], moved = s[3] === 2;
    var c = '<rect x="20" y="240" width="280" height="12" rx="6" fill="#C9DCB4"/>';
    if (s[4]) c += '<rect x="96" y="150" width="128" height="70" rx="6" fill="#fff" stroke="' + K + '" stroke-width="3"/><circle cx="160" cy="178" r="22" fill="#F5C2D6" stroke="' + K + '" stroke-width="3"/><path d="M150 174q10-10 20 0" fill="none" stroke="#E58DAA" stroke-width="3"/><path d="M196 160l24 46" stroke="#8A6A50" stroke-width="5" stroke-linecap="round"/>';
    else c += '<g class="bowl"><path d="M82 120h156c0 60-30 100-78 100S82 180 82 120Z" fill="#33305A" stroke="' + K + '" stroke-width="5"/><ellipse cx="160" cy="120" rx="78" ry="18" fill="#78966B" stroke="' + K + '" stroke-width="5"/><ellipse cx="160" cy="120" rx="58" ry="11" fill="#9BC27A"/>' +
      '<g class="mark" style="transform:' + (moved ? 'translateX(-52px) scaleX(.45)' : 'none') + ';transform-origin:160px 180px;transition:transform .7s"><path d="M140 168q20-22 40 0q-20 14-40 0Z" fill="#F5D66D" stroke="' + K + '" stroke-width="3"/><text x="160" y="200" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">正面</text></g><path d="M130 220h60v10h-60Z" fill="#2A2321"/></g>' +
      (moved ? '<path d="M262 120a100 100 0 0 1-30 80" fill="none" stroke="#E5502E" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#E5502E"/></marker></defs>' : '');
    $('#cup').innerHTML = c;
    $('#sno').textContent = 'Step ' + (si + 1) + ' / ' + ST.length; $('#sti').textContent = s[0]; $('#stx').textContent = s[1]; $('#say').textContent = s[2] ? '「' + s[2] + '」' : '';
    $('#sp').disabled = si === 0; $('#sn').textContent = si === ST.length - 1 ? 'はじめから' : '次へ →';
  }
  $('#sn').onclick = function () { si = si === ST.length - 1 ? 0 : si + 1; cup(); };
  $('#sp').onclick = function () { if (si > 0) { si--; cup(); } };
  cup();
  /* 茶道具 */
  var TL = [
    ['茶碗', 'ちゃわん', 'お茶をいただく器。楽焼・志野・織部・唐津など、焼きものの種類もさまざま。「一楽二萩三唐津」ともいわれます。', '<path d="M18 40h64c0 26-14 40-32 40S18 66 18 40Z" fill="#33305A" stroke="#2A2321" stroke-width="4"/><ellipse cx="50" cy="40" rx="32" ry="8" fill="#78966B" stroke="#2A2321" stroke-width="4"/>'],
    ['茶筅', 'ちゃせん', '竹を細かく割って作った、お茶をたてる道具。', '<path d="M36 50l-8 34h44l-8-34Z" fill="#F4EBD5" stroke="#2A2321" stroke-width="4"/><path d="M40 84l-6-34M50 84V48M60 84l6-34" stroke="#C08A5A" stroke-width="2.5"/><rect x="38" y="20" width="24" height="30" rx="4" fill="#E9C99A" stroke="#2A2321" stroke-width="4"/>'],
    ['茶杓', 'ちゃしゃく', '抹茶をすくう竹のさじ。茶人が自分で削り、銘(名前)をつけることもあります。', '<path d="M14 66L74 30q12-4 10 8-2 6-12 6L20 74Z" fill="#E9C99A" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/>'],
    ['棗', 'なつめ', '薄茶を入れる木の器。ナツメの実の形に似ていることから。漆塗りや蒔絵のものも。', '<path d="M26 44c0-16 48-16 48 0v20c0 14-48 14-48 0Z" fill="#2A2321"/><path d="M26 44c0-16 48-16 48 0" fill="none" stroke="#EBC46A" stroke-width="4"/><path d="M40 60q10-8 20 0" fill="none" stroke="#EBC46A" stroke-width="3"/>'],
    ['茶入', 'ちゃいれ', '濃茶を入れる陶器の小さな壺。象牙の蓋と、仕覆(しふく)という布の袋がつきます。', '<path d="M38 26h24v8c10 6 14 18 12 30-2 14-46 14-48 0-2-12 2-24 12-30Z" fill="#8A5A3C" stroke="#2A2321" stroke-width="4"/><rect x="38" y="20" width="24" height="8" rx="3" fill="#FFFDF6" stroke="#2A2321" stroke-width="3"/>'],
    ['釜', 'かま', 'お湯をわかす鉄の器。炉や風炉にかけます。「釜をかける」は茶会を開くこと。', '<path d="M20 44c0-12 60-12 60 0v14c0 20-60 20-60 0Z" fill="#5B5690" stroke="#2A2321" stroke-width="4"/><path d="M14 46h10M76 46h10" stroke="#2A2321" stroke-width="6" stroke-linecap="round"/><rect x="40" y="26" width="20" height="10" rx="4" fill="#2A2321"/>'],
    ['水指', 'みずさし', '釜に足したり、茶碗をすすいだりする水を入れておく器。', '<path d="M28 30h44v46a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6Z" fill="#CFE1F5" stroke="#2A2321" stroke-width="4"/><path d="M24 28h52" stroke="#2A2321" stroke-width="6" stroke-linecap="round"/>'],
    ['柄杓', 'ひしゃく', '釜からお湯をくむ竹の道具。夏と冬で、合(くむ部分)の大きさが違います。', '<path d="M24 78L70 34" stroke="#C08A5A" stroke-width="6" stroke-linecap="round"/><rect x="62" y="18" width="22" height="20" rx="3" fill="#E9C99A" stroke="#2A2321" stroke-width="4"/>'],
    ['建水', 'けんすい', '茶碗をすすいだお湯や水を捨てる器。こぼしともいいます。', '<path d="M22 40h56l-6 36H28Z" fill="#C9C2BA" stroke="#2A2321" stroke-width="4"/>'],
    ['掛物', 'かけもの', '床の間にかける掛け軸。禅語などが書かれ、茶会のテーマを表す、いちばん大切な道具。', '<rect x="30" y="10" width="40" height="80" fill="#F4EBD5" stroke="#2A2321" stroke-width="4"/><path d="M26 10h48M26 90h48" stroke="#2A2321" stroke-width="6" stroke-linecap="round"/><path d="M50 24v50" stroke="#2A2321" stroke-width="5" stroke-linecap="round"/>'],
    ['花入', 'はないれ', '茶花をいける器。竹や焼きもの、籠など。花は一輪か二輪をさりげなく。', '<path d="M42 30h16v50H42Z" fill="#9BC27A" stroke="#2A2321" stroke-width="4"/><path d="M50 30c0-10-6-16-12-18M50 30c4-10 10-12 14-12" fill="none" stroke="#78966B" stroke-width="3"/><circle cx="38" cy="12" r="6" fill="#E5502E" stroke="#2A2321" stroke-width="2.5"/>'],
    ['懐紙・菓子切', 'かいし', 'お菓子をとりわけたり、口をぬぐったりする紙と、お菓子を切る楊枝。お客が持参します。', '<rect x="22" y="30" width="56" height="44" rx="3" fill="#FFFDF6" stroke="#2A2321" stroke-width="4"/><path d="M34 22l38 58" stroke="#8A6A50" stroke-width="4" stroke-linecap="round"/>']
  ];
  $('#tools').innerHTML = TL.map(function (t) { return '<div class="tl2"><svg viewBox="0 0 100 100" aria-hidden="true">' + t[3] + '</svg><h3>' + t[0] + '<small>' + t[1] + '</small></h3><p>' + t[2] + '</p></div>'; }).join('');
  /* 侘び寂び */
  $('#ws').innerHTML = '<div class="w2" style="--bg:#C9DCB4"><h3>侘び<small>わび</small></h3><p>もとは「わびしい」、思うようにならない心細さを表すことば。茶の湯では、ぜいたくを離れ、足りないこと・質素なことの中に心の豊かさを見いだす美意識になりました。高価な唐物ではなく、身近な素朴な道具を大切にする心です。</p></div>' +
    '<div class="w2" style="--bg:#DCCFF6"><h3>寂び<small>さび</small></h3><p>「さびる」から来たことばで、時がたって古びたもの、色あせたものの中ににじみ出る、静かで深い美しさ。苔むした石や、使いこまれた道具のおもむきです。移ろいゆくものを、あるがままに受けいれる心でもあります。</p></div>';
  $('#seven').innerHTML = [['茶は服のよきように点て', '飲む人にとって、ちょうどよい加減にお茶をたてる。'], ['炭は湯の沸くように置き', 'お湯がよく沸くように、要領よく炭をおく。'], ['夏は涼しく冬暖かに', '季節に合わせて、心地よく過ごせるよう工夫する。'], ['花は野にあるように', '花は、野に咲いていたときのように自然にいける。'], ['刻限は早めに', '約束の時間より早めに、心にゆとりをもって準備する。'], ['降らずとも傘の用意', '雨が降っていなくても、もしもの備えを忘れない。'], ['相客に心せよ', 'いっしょに招かれたお客どうし、たがいに気づかう。']]
    .map(function (s) { return '<li><b>' + s[0] + '</b><span>' + s[1] + '</span></li>'; }).join('');
  $('#people').innerHTML = [['村田珠光', 'むらたじゅこう・室町', '禅の心を茶にとりいれ、質素な「侘び茶」のはじまりをつくった人。'], ['武野紹鷗', 'たけのじょうおう・室町〜戦国', '珠光の侘び茶を深め、千利休の師となった堺の茶人。'], ['千利休', 'せんのりきゅう・安土桃山', '侘び茶を大成した茶聖。二畳の茶室「待庵」や、黒楽茶碗を生みだしました。'], ['三千家', 'さんせんけ', '利休のひ孫たちからはじまった表千家・裏千家・武者小路千家。いまも茶道の大きな流れです。']]
    .map(function (p) { return '<div class="pp"><h3>' + p[0] + '<small>' + p[1] + '</small></h3><p>' + p[2] + '</p></div>'; }).join('');
  /* 絵 */
  $('#art').innerHTML = '<path d="M60 300h280" stroke="#C9DCB4" stroke-width="16" stroke-linecap="round"/><path d="M110 170h180c0 80-40 124-90 124s-90-44-90-124Z" fill="#33305A" stroke="' + K + '" stroke-width="6"/><ellipse cx="200" cy="170" rx="90" ry="22" fill="#78966B" stroke="' + K + '" stroke-width="6"/><ellipse cx="200" cy="170" rx="68" ry="14" fill="#9BC27A"/>' +
    '<g class="fl"><path d="M196 140c-14-20 14-28 0-48s14-28 0-48" fill="none" stroke="#C9C2BA" stroke-width="6" stroke-linecap="round"/></g>' +
    '<path d="M300 80q30 10 30 44" fill="none" stroke="#78966B" stroke-width="5" stroke-linecap="round"/><circle cx="304" cy="76" r="14" fill="#E5502E" stroke="' + K + '" stroke-width="4"/><circle cx="304" cy="76" r="5" fill="#F5D66D"/>';
})();
