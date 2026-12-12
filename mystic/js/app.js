(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [名前, 原語/英語, 年代(表示), 生年(並べ替え), 地域, 東西, 時代, キーワード, 思想, 心にとめたい考え, 関連アプリ[名前, URL], 象徴(絵の種類), 色]
  var M = [
    ['ヘルメス・トリスメギストス', 'Hermes Trismegistus', '伝説上の人物(ヘルメス文書は1〜3世紀ごろ)', 150, 'エジプト(ギリシャ語圏)', '西', '古代', ['ヘルメス主義', '照応', '錬金術'], 'エジプトの神トートとギリシャの神ヘルメスが重ねられた、伝説の賢者。その名を冠した「ヘルメス文書」は、ルネサンス期に大切にされ、錬金術や西洋神秘思想の源流になりました。', '「上にあるものは下にあるものに似る」― 宇宙(大きな世界)と人間(小さな世界)は響きあっている、という照応の考え。', null, 'tablet', '#7FA05B'],
    ['ピタゴラス', 'Pythagoras', '前570ごろ–前495ごろ', -570, 'ギリシャ', '西', '古代', ['数', '天球の音楽', '輪廻'], '「ピタゴラスの定理」で知られる数学者であり、宗教共同体を率いた神秘家。宇宙は数の調和でできており、惑星は美しい音楽を奏でながらめぐっていると考えました。魂は生まれ変わるとも説いています。', '数とリズムの調和を知ることが、魂を清めることにつながる、という考え。', ['数秘術', '../suuhi/'], 'lyre', '#F5D66D'],
    ['老子', 'Laozi', '前6世紀ごろ(伝承)', -560, '中国', '東', '古代', ['道', '無為自然', '柔らかさ'], '『老子(道徳経)』の作者とされる思想家。名づけることのできない「道(タオ)」がすべてを生みだすと説き、力まず、争わず、水のように柔らかく生きることを教えました。', '足るを知り、手放すことで、かえって満たされる、という逆説の知恵。', ['老子の言葉', '../roushi/'], 'water', '#CFE1F5'],
    ['グノーシス主義', 'Gnosticism', '1〜3世紀に広まる', 100, '地中海世界', '西', '古代', ['グノーシス(認識)', '光と闇', '内なる神性'], '人物ではなく、古代の地中海世界に広まった思想運動。この世界は不完全な造り主によって作られたもので、人間のなかには本来の光の世界から来た「火花」が眠っていると考えました。救いは、自分の本質を知る「グノーシス(認識)」によって訪れるとされます。1945年、エジプトで多くの文書(ナグ・ハマディ文書)が見つかりました。', '外の権威よりも、自分の内側にある光に気づくことが大切だ、という考え。', null, 'spark', '#9B6FC4'],
    ['龍樹(ナーガールジュナ)', 'Nāgārjuna', '150ごろ–250ごろ', 150, 'インド', '東', '古代', ['空', '縁起', '中道'], '大乗仏教の思想を体系づけ、「八宗の祖」とも呼ばれる僧。すべてのものは、ほかとのかかわり(縁起)のなかで成り立っていて、それ自体で変わらずに存在するものはない ―「空」を説きました。', 'ものごとへのとらわれは、「変わらない実体がある」と思いこむところから生まれる、という洞察。', ['仏尊・仏像図鑑', '../butsu/'], 'lotus', '#F5C2D6'],
    ['プロティノス', 'Plotinus', '205ごろ–270', 205, 'エジプト生まれ・ローマで活動', '西', '古代', ['一者', '流出', '新プラトン主義'], '新プラトン主義をひらいた哲学者。すべては根源の「一者」からあふれ出るように生まれ(流出)、知性、魂、そして物質の世界へと広がっていくと考えました。魂は内側へ向かうことで、ふたたび一者へと帰ることができるとしました。', '自分という彫像を彫りつづけ、余計なものを削ぎ落としていくことで、内なる美が輝きだす、という考え。', null, 'sun', '#F2A33A'],
    ['空海', 'Kūkai', '774–835', 774, '日本', '東', '中世', ['真言密教', '即身成仏', '曼荼羅'], '唐で密教を学び、日本に真言宗をひらいた僧。仏の世界を図にした曼荼羅や、真言(仏の言葉)、印(手の形)を通して、この身のままで仏になれる(即身成仏)と説きました。書の達人としても知られます。', 'すべてのものに仏の命が宿っており、自分の心の奥にも仏がいる、という考え。', ['書道・文字の美学', '../shodo/'], 'vajra', '#E5502E'],
    ['ビンゲンのヒルデガルト', 'Hildegard von Bingen', '1098–1179', 1098, 'ドイツ', '西', '中世', ['幻視', 'ヴィリディタス', '音楽'], '修道院長であり、幻視者、作曲家、薬草学者。神から受けた幻視を書物と絵にのこし、自然界に満ちる「緑の力(ヴィリディタス)」を、神の生命力のあらわれとたたえました。', '自然の緑に宿るいのちの力は、人の魂をもいきいきとさせる、という考え。', null, 'leaf', '#B9D19E'],
    ['ルーミー', 'Jalāl ad-Dīn Rūmī', '1207–1273', 1207, 'ペルシャ生まれ・アナトリアで活動', '東', '中世', ['スーフィズム', '神への愛', '旋回'], 'イスラーム神秘主義(スーフィズム)の詩人。神への燃えるような愛を、数多くの詩にうたいました。その教えを受けつぐ教団では、くるくると回りながら祈る旋回舞踊が知られています。', '傷や喪失さえも、心に光が入ってくる入口になりうる、という考え。', null, 'whirl', '#F8C4A8'],
    ['マイスター・エックハルト', 'Meister Eckhart', '1260ごろ–1328ごろ', 1260, 'ドイツ', '西', '中世', ['離脱', '魂の根底', '神の誕生'], 'ドミニコ会の神学者・説教者。あらゆるものへの執着を手放す「離脱」によって、魂のいちばん奥の根底で、神が生まれると説きました。', '自分の思いや欲を手放し、からっぽになったところにこそ、神が満ちてくる、という考え。', null, 'cup', '#DCCFF6'],
    ['パラケルスス', 'Paracelsus', '1493–1541', 1493, 'スイス生まれ・ヨーロッパ各地', '西', '近世', ['錬金術', '医学', '大宇宙と小宇宙'], 'ヨーロッパを旅した医師・錬金術師。古い権威に頼らず、自然を観察して学ぶことを重んじ、近代医学や化学の先がけとなりました。人間を宇宙の縮図(小宇宙)と考えました。', '自然という大きな書物から、自分の目で学びなさい、という姿勢。', null, 'flask', '#3FB5B0'],
    ['アビラのテレサ', 'Teresa de Ávila', '1515–1582', 1515, 'スペイン', '西', '近世', ['霊魂の城', '祈り', '観想'], 'カルメル会の修道女。魂を、いくつもの部屋がある水晶の城にたとえ(『霊魂の城』)、祈りを深めながら、中心にいる神のもとへ進んでいく道のりを描きました。', 'なにものにも心を乱されず、すべては移ろうが、神は変わらない ― という心の静けさ。', null, 'castle', '#F5C2D6'],
    ['ヤーコプ・ベーメ', 'Jakob Böhme', '1575–1624', 1575, 'ドイツ', '西', '近世', ['無底', '光と闇', '神智'], '靴職人として暮らしながら、錫の皿に反射する光を見て、世界の奥にある神の姿を直観したといわれる神秘家。最初の著作『アウローラ(曙光)』で、神のなかの光と闇、根拠のない「無底」から世界が生まれる姿を描き、のちのドイツ哲学にも影響を与えました。', '光は闇があってこそ輝き、対立するものの奥にひとつの源がある、という考え。', null, 'dish', '#F5D66D'],
    ['エマヌエル・スヴェーデンボリ', 'Emanuel Swedenborg', '1688–1772', 1688, 'スウェーデン', '西', '近世', ['霊界', '照応', '天界と地獄'], '鉱山学などで活躍した科学者でしたが、50代で霊的な体験をし、霊界の様子を『天界と地獄』などに書きのこしました。自然界のものごとは霊的な世界と「照応」しているとしました。日本では鈴木大拙が翻訳しています。', '天国も地獄も外から与えられるのではなく、その人が何を愛して生きたかによって、自ら選びとるものだ、という考え。', null, 'stair', '#7FA9D9'],
    ['ウィリアム・ブレイク', 'William Blake', '1757–1827', 1757, 'イギリス', '西', '近代', ['想像力', '幻視', '詩と版画'], '詩人であり画家・版画家。幼いころから幻視を見たといわれ、想像力こそが人間の神聖な力だと考えました。生前はほとんど認められませんでしたが、のちに大きな影響を与えました。', '一粒の砂にも世界を、一輪の花にも天国を見る ― 小さなもののなかに無限を見るまなざし。', null, 'eye', '#9B6FC4'],
    ['ヘレナ・P・ブラヴァツキー', 'Helena P. Blavatsky', '1831–1891', 1831, 'ロシア生まれ・世界各地', '西', '近代', ['神智学', '古代の叡智', '同胞愛'], '1875年に神智学協会を設立。東洋の宗教と西洋の神秘思想をひとつの体系にまとめ、のちのスピリチュアリティに大きな影響を与えました。', '真理にまさる宗教はない ― 宗教の違いをこえて、その奥の真理を求める姿勢。', ['神智学図鑑', '../theo/'], 'snake', '#7FA05B'],
    ['ルドルフ・シュタイナー', 'Rudolf Steiner', '1861–1925', 1861, 'オーストリア帝国生まれ・ドイツ、スイスで活動', '西', '近代', ['人智学', '自由', '教育'], '神智学から独立して人智学を打ちたて、教育・農業・医学・芸術にまで応用しました。シュタイナー教育の創始者としても知られます。', '人は、決まりや命令からではなく、行為そのものへの愛から動くとき自由になる、という考え。', ['人智学図鑑', '../steiner/'], 'dome', '#DCCFF6'],
    ['ゲオルギイ・グルジェフ', 'George Gurdjieff', '1866ごろ–1949', 1866, '現在のアルメニア生まれ(ギリシャ系とアルメニア系の両親)', '西', '近代', ['第四の道', '自己想起', 'エニアグラム'], '中央アジアなどを旅して得た教えをもとに、日常生活のなかで目覚めをめざす「第四の道」を説きました。ふだんの人間は「眠った機械」のようなものだとし、いまここにいる自分を思いだす「自己想起」を重んじました。', 'わたしたちは、ほとんどの時間を眠ったように過ごしている。まず、そのことに気づくことから目覚めがはじまる、という考え。', null, 'ennea', '#E87950'],
    ['鈴木大拙', 'D. T. Suzuki', '1870–1966', 1870, '日本', '東', '近代', ['禅', '霊性', '東西の架け橋'], '禅を英語で世界に紹介した仏教学者。「日本的霊性」を説き、スヴェーデンボリの翻訳や、神智学協会の京都支部の設立にもかかわるなど、東西の精神世界の架け橋となりました。', '分別する心をはなれ、ものそのものと一つになるところに、禅の世界がある、という考え。', ['禅語辞典', '../zen/'], 'enso', '#2A2321'],
    ['カール・グスタフ・ユング', 'Carl Gustav Jung', '1875–1961', 1875, 'スイス', '西', '近代', ['集合的無意識', '元型', '共時性'], '心理学者。人類に共通する心の深層「集合的無意識」と、神話や夢にくりかえしあらわれる「元型」を考えました。錬金術や東洋思想、易経も研究し、意味のある偶然の一致を「共時性(シンクロニシティ)」と名づけました。', '自分の影(認めたくない部分)と向きあい、心の全体性をめざしていくことが、人生の旅である、という考え。', ['夢日記', '../yume/'], 'mandala', '#3FB5B0'],
    ['ジッドゥ・クリシュナムルティ', 'Jiddu Krishnamurti', '1895–1986', 1895, 'インド', '東', '近代', ['気づき', '自由', '権威からの解放'], '神智学協会で「世界教師」として育てられましたが、1929年に教団を自ら解散。組織や指導者に頼らず、自分自身の心をありのままに見つめることを、生涯説きつづけました。', '真理は道なき大地であり、どんな組織も、そこへ連れていくことはできない、という考え。', null, 'path', '#F5D66D']
  ];
  var DRAW = {
    tablet: '<rect x="22" y="14" width="36" height="52" rx="6" fill="#7FA05B" stroke="#2A2321" stroke-width="3"/><path d="M30 28h20M30 38h20M30 48h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    lyre: '<path d="M24 62c-6-20-4-40 6-48M56 62c6-20 4-40-6-48M22 62h36M30 22h20" fill="none" stroke="#2A2321" stroke-width="4" stroke-linecap="round"/><path d="M35 22v40M40 22v40M45 22v40" stroke="#2A2321" stroke-width="2"/>',
    water: '<path d="M40 12C28 30 22 40 22 50a18 18 0 0 0 36 0c0-10-6-20-18-38Z" fill="#7FA9D9" stroke="#2A2321" stroke-width="3"/><path d="M32 50a8 8 0 0 0 8 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    spark: '<circle cx="40" cy="40" r="26" fill="#33305A" stroke="#2A2321" stroke-width="3"/><path d="M40 22l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="#F5D66D"/>',
    lotus: '<path d="M40 60C28 50 26 34 40 18c14 16 12 32 0 42Z" fill="#F5C2D6" stroke="#2A2321" stroke-width="3"/><path d="M40 60c-14 0-24-10-26-24 12 0 22 8 26 24Zm0 0c14 0 24-10 26-24-12 0-22 8-26 24Z" fill="#F5C2D6" stroke="#2A2321" stroke-width="3"/>',
    sun: '<circle cx="40" cy="40" r="14" fill="#F5D66D" stroke="#2A2321" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var r = a * Math.PI / 180; return '<path d="M' + (40 + 20 * Math.cos(r)).toFixed(1) + ' ' + (40 + 20 * Math.sin(r)).toFixed(1) + 'L' + (40 + 30 * Math.cos(r)).toFixed(1) + ' ' + (40 + 30 * Math.sin(r)).toFixed(1) + '" stroke="#2A2321" stroke-width="3.5" stroke-linecap="round"/>'; }).join(''),
    vajra: '<path d="M40 14v52" stroke="#2A2321" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="40" rx="7" ry="5" fill="#F5D66D" stroke="#2A2321" stroke-width="3"/><path d="M40 32c-10-4-12-12-6-18M40 32c10-4 12-12 6-18M40 48c-10 4-12 12-6 18M40 48c10 4 12 12 6 18" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round"/>',
    leaf: '<path d="M18 62C18 30 38 16 64 16c0 30-16 46-46 46Z" fill="#7FA05B" stroke="#2A2321" stroke-width="3"/><path d="M18 62L50 30" stroke="#C9DCB4" stroke-width="3" stroke-linecap="round"/>',
    whirl: '<circle cx="40" cy="22" r="8" fill="#2A2321"/><path d="M40 30v4M22 40l18-6 18 6M40 34c-14 10-22 22-22 30h44c0-8-8-20-22-30Z" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M26 58c8 4 20 4 28 0" fill="none" stroke="#E87950" stroke-width="3"/>',
    cup: '<path d="M22 24h36l-6 30a12 12 0 0 1-24 0Z" fill="#fff" stroke="#2A2321" stroke-width="3"/><path d="M40 66V56M30 68h20" stroke="#2A2321" stroke-width="3" stroke-linecap="round"/><path class="tw" d="M40 6l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F5D66D"/>',
    flask: '<path d="M34 14h12M36 14v18L20 60a5 5 0 0 0 4 6h32a5 5 0 0 0 4-6L44 32V14" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M26 50h28l4 10H22Z" fill="#3FB5B0"/>',
    castle: '<path d="M16 66V34h8v-8h8v8h16v-8h8v8h8v32Z" fill="#DDEBF5" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M34 66V52a6 6 0 0 1 12 0v14" fill="#F5C2D6" stroke="#2A2321" stroke-width="3"/>',
    dish: '<ellipse cx="40" cy="46" rx="28" ry="12" fill="#C8C8C8" stroke="#2A2321" stroke-width="3"/><ellipse cx="40" cy="44" rx="16" ry="6" fill="#EEF3F7"/><path d="M50 14l-6 22M58 20l-10 18" stroke="#F5D66D" stroke-width="3" stroke-linecap="round"/>',
    stair: '<path d="M14 66h12v-12h12v-12h12v-12h12v-12" fill="none" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/><circle cx="62" cy="14" r="6" fill="#F5D66D" stroke="#2A2321" stroke-width="2"/>',
    eye: '<path d="M10 40c10-14 20-20 30-20s20 6 30 20c-10 14-20 20-30 20s-20-6-30-20Z" fill="#fff" stroke="#2A2321" stroke-width="3"/><circle cx="40" cy="40" r="10" fill="#9B6FC4" stroke="#2A2321" stroke-width="3"/><circle cx="40" cy="40" r="3" fill="#2A2321"/>',
    snake: '<circle cx="40" cy="40" r="24" fill="none" stroke="#7FA05B" stroke-width="7"/><circle cx="40" cy="40" r="24" fill="none" stroke="#2A2321" stroke-width="2"/><path d="M40 28l10 18H30Z" fill="#F5D66D" stroke="#2A2321" stroke-width="2"/>',
    dome: '<path d="M14 64V48c0-6 4-10 10-10 2-12 8-20 16-20s14 8 16 20c6 0 10 4 10 10v16Z" fill="#DCCFF6" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M36 64v-10a4 4 0 0 1 8 0v10" fill="#9B6FC4" stroke="#2A2321" stroke-width="2"/>',
    ennea: '<circle cx="40" cy="40" r="26" fill="#fff" stroke="#2A2321" stroke-width="3"/>' + (function () { var p = []; for (var i = 0; i < 9; i++) { var a = (i * 40 - 90) * Math.PI / 180; p.push([40 + 26 * Math.cos(a), 40 + 26 * Math.sin(a)]); } function L(a, b) { return 'M' + p[a][0].toFixed(1) + ' ' + p[a][1].toFixed(1) + 'L' + p[b][0].toFixed(1) + ' ' + p[b][1].toFixed(1); } return '<path d="' + L(0, 3) + L(3, 6) + L(6, 0) + L(1, 4) + L(4, 2) + L(2, 8) + L(8, 5) + L(5, 7) + L(7, 1) + '" fill="none" stroke="#E87950" stroke-width="2.5"/>'; })(),
    enso: '<path d="M54 18A26 26 0 1 0 64 40" fill="none" stroke="#2A2321" stroke-width="8" stroke-linecap="round"/>',
    mandala: '<circle cx="40" cy="40" r="26" fill="#CFE1F5" stroke="#2A2321" stroke-width="3"/><rect x="26" y="26" width="28" height="28" fill="#fff" stroke="#2A2321" stroke-width="3" transform="rotate(45 40 40)"/><circle cx="40" cy="40" r="7" fill="#3FB5B0" stroke="#2A2321" stroke-width="3"/>',
    path: '<path d="M14 66c10-10 30-6 30-20s-14-14-10-24 20-8 28-8" fill="none" stroke="#2A2321" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="62" cy="14" r="6" fill="#F5D66D" stroke="#2A2321" stroke-width="3"/>'
  };
  function ill(p, s) { return '<svg viewBox="0 0 80 80" width="' + s + '" height="' + s + '" aria-hidden="true">' + DRAW[p[11]] + '</svg>'; }
  var f = 'all';
  function list() {
    var L = M.filter(function (p) { return f === 'all' || p[5] === f || p[6] === f; });
    $('#people').innerHTML = L.map(function (p) { var i = M.indexOf(p); return '<button class="pc" data-i="' + i + '" style="--c:' + p[12] + '"><span class="ill">' + ill(p, 64) + '</span><span class="tx"><b>' + p[0] + '</b><small>' + p[2] + '</small><span class="kw">' + p[7].map(function (k) { return '<i>' + k + '</i>'; }).join('') + '</span></span></button>'; }).join('');
  }
  $('#filt').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; f = b.dataset.f; document.querySelectorAll('#filt .chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); list(); });
  list();
  function open(i) {
    var p = M[i];
    $('#dlgBody').innerHTML = '<div class="dh" style="--c:' + p[12] + '"><span class="ill">' + ill(p, 84) + '</span><div><p class="en">' + p[1] + '</p><h2>' + p[0] + '</h2><p class="small">' + p[2] + '・' + p[4] + '</p></div></div><p class="kw">' + p[7].map(function (k) { return '<i>' + k + '</i>'; }).join('') + '</p><h3>思想</h3><p>' + p[8] + '</p><div class="qt"><b>心にとめたい考え</b><p>' + p[9] + '</p></div>' + (p[10] ? '<p><a class="pill" href="' + p[10][1] + '">' + p[10][0] + ' →</a></p>' : '');
    $('#dlg').showModal();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b && !e.target.closest('dialog')) open(+b.dataset.i); });
  $('#dlgX').addEventListener('click', function () { $('#dlg').close(); });
  $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // 年表(横軸:年)
  function chart() {
    var x0 = -650, x1 = 2000, W = 1000, o = '';
    function X(y) { return 40 + (y - x0) / (x1 - x0) * (W - 80); }
    o += '<line x1="40" y1="150" x2="' + (W - 40) + '" y2="150" stroke="' + K + '" stroke-width="3"/>';
    [-500, 0, 500, 1000, 1500, 2000].forEach(function (y) { o += '<line x1="' + X(y) + '" y1="144" x2="' + X(y) + '" y2="156" stroke="' + K + '" stroke-width="2"/><text x="' + X(y) + '" y="176" text-anchor="middle" font-size="13" font-weight="900">' + (y < 0 ? '前' + (-y) : y) + '年</text>'; });
    var used = [];
    M.slice().sort(function (a, b) { return a[3] - b[3]; }).forEach(function (p) {
      var i = M.indexOf(p), x = X(p[3]), up = p[5] === '西', lv = 0;
      while (used.some(function (u) { return u[0] === up && u[1] === lv && Math.abs(u[2] - x) < 74; })) lv++;
      used.push([up, lv, x]);
      var y = up ? 120 - lv * 24 : 182 + 14 + lv * 24;
      o += '<g class="pt" data-i="' + i + '" tabindex="0" role="button" aria-label="' + p[0] + '"><line x1="' + x + '" y1="150" x2="' + x + '" y2="' + y + '" stroke="' + K + '" stroke-width="1" opacity=".4"/><circle cx="' + x + '" cy="150" r="6" fill="' + p[12] + '" stroke="' + K + '" stroke-width="2"/><text x="' + x + '" y="' + (y + (up ? -2 : 12)) + '" text-anchor="middle" font-size="12" font-weight="900">' + p[0].replace(/(.{7}).+/, '$1…') + '</text></g>';
    });
    o += '<text x="40" y="20" font-size="13" font-weight="900" fill="#E5502E">西洋・地中海</text><text x="40" y="290" font-size="13" font-weight="900" fill="#3FB5B0">東洋・中東</text>';
    $('#chart').innerHTML = o;
  }
  chart();
  $('#chart').addEventListener('keydown', function (e) { var g = e.target.closest('[data-i]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+g.dataset.i); } });
})();
