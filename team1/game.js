(function () {
'use strict';
/* ===== 데이터 ===== */
var SLOTN = { base: '검집 바탕', band: '검집 띠', tip: '끝장식' };
var SLOTS = ['base', 'band', 'tip'];
var MATS = [
 { id: 'mosi', n: '한산모시 바탕천', c: '대한민국', region: '충남 서천 한산', place: '한산', slot: 'base', tags: ['밝은 바탕', '섬유의 결'],
   story: '한산에서는 모시풀에서 얻은 섬유로 가는 실을 만들고 베틀로 모시를 짠다.',
   apply: '검집에 밝은 모시 바탕을 씌운다. 확대하면 가는 실이 교차하는 결이 보인다.' },
 { id: 'lantern', n: '등불 비단', c: '베트남', region: '호이안', place: '호이안', slot: 'base', tags: ['노란빛', '곡선'],
   story: '호이안의 등불 공예에서는 대나무 살과 그 위를 감싸는 천이 등불의 형태를 이룬다.',
   apply: '이번 축제 공방이 보낸 노란 비단을 검집에 씌운다. 둥근 등불의 살을 닮은 가느다란 곡선이 비친다. (노란색은 린의 가족이 선택한 등불 색이에요.)' },
 { id: 'kente', n: '켄테 직조 띠', c: '가나', region: '가나', place: '가나', slot: 'band', tags: ['반복무늬', '색면 대비'],
   story: '켄테는 좁게 짠 여러 직조 띠를 이어 만드는 직물이다.',
   apply: '검집 중앙에 서로 다른 색면이 교차하는 넓은 직조 띠를 두른다. 띠의 연결선이 드러난다.' },
 { id: 'batik', n: '바틱 염색천', c: '인도네시아', region: '인도네시아', place: '인도네시아', slot: 'band', tags: ['반복무늬', '곡선'],
   story: '바틱은 천에 밀랍으로 점과 선을 그려 염료가 스며들 부분을 조절하는 염색 공예다.',
   apply: '축제용으로 새로 그린 밝은 점과 굽은 선이 반복되는 남색 천을 검집에 두른다.' },
 { id: 'washi', n: '와시 종이 장식표', c: '일본', region: '일본', place: '일본', slot: 'tip', tags: ['섬유의 결', '흔들리는 장식'],
   story: '와시는 일본에서 전해지는 전통 수제 종이다.',
   apply: '섬유 결이 비치는 밝은 종이표를 손잡이 끝에 매단다. 손님에게 납품하면 종이표가 가볍게 흔들린다.' },
 { id: 'taquile', n: '타킬레 직물 장식끈', c: '페루', region: '페루 티티카카호 타킬레섬', place: '타킬레섬', slot: 'tip', tags: ['색면 대비', '흔들리는 장식'],
   story: '타킬레섬에서는 직물 공예가 주민들의 일상과 옷차림에 이어지고 있다.',
   apply: '축제 공방이 디자인한 여러 색의 짧은 직물 끈을 손잡이 끝에 달아 늘어뜨린다.' },
 { id: 'mx', n: '탈라베라 도자 장식', c: '멕시코', region: '푸에블라', place: '푸에블라', slot: 'tip', tags: ['유약 광택', '곡선'],
   story: '푸에블라와 인근 틀락스칼라에는 유약과 채색을 활용하는 탈라베라 도자 공예가 이어져 왔다.',
   apply: '축제용으로 창작한 푸른 잎 모양의 작은 도자 장식을 손잡이 끝에 단다. 유약 위로 빛이 지나간다.' },
 { id: 'es', n: '채색 도자 장식판', c: '스페인', region: '탈라베라 데 라 레이나', place: '탈라베라 데 라 레이나', slot: 'band', tags: ['유약 광택', '반복무늬'],
   story: '이 지역의 도자 공예는 멕시코의 탈라베라 공예와 함께 문화유산으로 소개되며, 공방마다 색과 형태에 개성이 있다.',
   apply: '축제 공방이 새로 디자인한 작은 타원형 도자판들을 검집 띠에 나란히 붙인다.' }
];
var MAT = {};
MATS.forEach(function (m, i) { MAT[m.id] = m; m.no = '①②③④⑤⑥⑦⑧'.charAt(i); m.label = m.place + '의 ' + m.n; });
var TAGNOTE = {
 '반복무늬': { kente: '직조 띠의 색면이 이어져 반복돼요', batik: '밀랍으로 남긴 선과 점이 반복돼요', es: '도자판의 배열이 반복돼요' },
 '곡선': { lantern: '등불 살을 닮은 가느다란 곡선이에요', batik: '염료가 스민 굽은 선이에요', mx: '푸른 잎의 둥근 곡선이에요' },
 '노란빛': { lantern: '노란 비단이 검집 바탕을 물들여요' },
 '밝은 바탕': { mosi: '밝은 모시 바탕이 검집을 덮어요' },
 '섬유의 결': { mosi: '가는 실이 교차하는 결이에요', washi: '종이 속 섬유가 비치는 결이에요' },
 '색면 대비': { kente: '서로 다른 색면이 교차해요', taquile: '여러 색의 짧은 끈이 나란히 대비돼요' },
 '흔들리는 장식': { washi: '종이표가 가볍게 흔들려요', taquile: '직물 끈이 늘어져 흔들려요' },
 '유약 광택': { mx: '유약 위로 빛이 지나가요', es: '유약을 입힌 도자판이 반짝여요' }
};
var ALLTAGS = ['반복무늬', '곡선', '노란빛', '밝은 바탕', '섬유의 결', '색면 대비', '흔들리는 장식', '유약 광택'];
var RATES = [[80, 10, 10, 0, 0], [70, 10, 15, 5, 0], [65, 10, 15, 10, 0], [55, 5, 25, 15, 0], [40, 5, 30, 25, 0]];
var ADV_RATE = [40, 5, 30, 20, 5];
var COST = [4, 6, 8, 10, 14];
var SELL = [10, 25, 55, 100, 130, 180];
var BUY = 6, REPLACE_COST = 4;
var ERRANDS = [
 { q: '밀랍으로 점과 선을 그려 물들이는 천을 찾아 주세요.', ans: 'batik', clue: '밀랍과 염료를 떠올려 봐요.' },
 { q: '모시풀 섬유로 가는 실을 만들어 짠 밝은 천을 찾아 주세요.', ans: 'mosi', clue: '풀에서 얻은 섬유와 베틀을 떠올려 봐요.' },
 { q: '좁게 짠 여러 띠를 이어 만든 직물을 찾아 주세요.', ans: 'kente', clue: '좁은 띠를 이어 붙이는 직물이에요.' },
 { q: '일본에서 전해지는 전통 수제 종이를 찾아 주세요.', ans: 'washi', clue: '천이 아니라 종이예요.' }
];
var FREE_CUST = [['소라', '한국 서울'], ['마테오', '스페인 마드리드'], ['아이샤', '인도네시아 자카르타'], ['디에고', '멕시코 오악사카'], ['쿠피', '가나 쿠마시'], ['유키', '일본 교토'], ['카밀라', '페루 푸노'], ['민', '베트남 하노이']];
var FACES = [['#e8b98f', '#222', '#f2c230'], ['#8d5a3b', '#111', '#c8252e'], ['#f1cfa8', '#6b3b1a', '#2b5fb8'], ['#c68863', '#2a1a10', '#1f8f4e'], ['#f4d6b8', '#a05a2c', '#8c2e91']];

/* ===== 상태 ===== */
var rnd = function () { return Math.random(); };
var S, IDC = 0;
function newState(keepRm) {
 return { phase: 'title', name: '별불 대장간', gold: 40, mats: { mosi: 3, lantern: 3, kente: 3, batik: 3, washi: 3, taquile: 3, mx: 3, es: 3 },
  seen: {}, open: {}, sel: null, tag: null, mode: 'story', storyIdx: 0, order: null, sw: null, asked: false, choices: null, freeN: 0,
  tutorial: true, codex: [], designs: {}, r3: false, r6: false, mult: 1, works: [], result: null, fx: null, lock: false, modal: null,
  errandN: 0, spot: null, tour: false, rm: keepRm ? !!keepRm : false };
}
function newSword() { return { lvl: 0, base: null, band: null, tip: null }; }
function info(sw) {
 var I = { mats: [], tags: {}, ctr: {}, tagCtr: {}, nctr: 0 };
 SLOTS.forEach(function (s) {
  var id = sw[s]; if (!id) return; var m = MAT[id]; I.mats.push(m); I.ctr[m.c] = 1;
  m.tags.forEach(function (t) { I.tags[t] = (I.tags[t] || 0) + 1; (I.tagCtr[t] = I.tagCtr[t] || {})[m.c] = 1; });
 });
 I.nctr = Object.keys(I.ctr).length; return I;
}
function has(I, t) { return !!I.tags[t]; }
function ctrCount(I, t) { return I.tagCtr[t] ? Object.keys(I.tagCtr[t]).length : 0; }

/* ===== 주문 ===== */
var STORY = [
 { kind: 'story', cust: '린', home: '베트남 호이안', face: 0, title: '린의 등불', min: 1, reqs: [],
   line: '가족과 고른 등불이에요. 전시대를 지날 때마다 그날의 노란빛이 보이면 좋겠어요.',
   q: '이 사진에서 꼭 남기고 싶은 부분은요?', a: '둥근 모양도 좋지만, 제게 제일 중요한 건 이 색이에요.',
   bonus: 15, bonusChecks: [{ label: '‘노란빛’ 남기기 (+15골드)', f: function (I) { return has(I, '노란빛'); } }],
   words: function (I, ev) { return ev.bonusOk ? '전시대를 지날 때마다 그날의 노란빛이 보이겠어요! 고마워요.' : '고마워요. 노란빛이 있었다면 더 좋았을 거예요.'; } },
 { kind: 'story', cust: '아마니', home: '케냐 나이로비', face: 1, title: '맨 뒷줄에서도 보이게', min: 2, reqs: [],
   line: '색 하나는 친구마다 달라도 괜찮아요. 뒤쪽에 앉은 친구도 같은 모양이 이어지는 걸 알아보면 좋겠어요.',
   q: '어느 공방 재료로 만들어야 할까요?', a: '공방은 대장장이님이 골라 주세요. 천으로 짜도, 그림으로 이어도 우리 생각을 담을 수 있어요.',
   bonus: 20, bonusChecks: [{ label: '‘반복무늬’ 남기기 (+20골드)', f: function (I) { return has(I, '반복무늬'); } }],
   words: function (I, ev, sw) {
    if (sw.band === 'kente') return '띠마다 바뀌는 색이 뒤에서도 보이겠어요!';
    if (sw.band === 'batik') return '굽은 선이 반복돼서 우리 스케치에 리듬이 생겼어요!';
    if (sw.band === 'es') return '도자판이 나란히 이어지니 뒤에서도 같은 모양이 보이겠어요!';
    return '고마워요. 같은 모양이 이어지는 무늬가 있었다면 더 좋았을 거예요.';
   } },
 { kind: 'story', cust: '린과 아마니', home: '호이안 · 나이로비', face: 2, title: '둘이 함께 여는 축제', min: 3,
   line: '우리 작품 사이에 놓을 개막식 검을 부탁해요. 한 사람의 노란 등불빛과 다른 사람의 반복무늬가 한눈에 보였으면 해요.',
   q: '두 이야기를 어디에 담으면 좋을까요?', a: '넓은 바탕에는 등불빛을 남기고, 그 위에 다른 공방의 무늬를 둘러 보면 어때요?',
   reqs: [{ label: '노란빛', f: function (I) { return has(I, '노란빛'); }, hint: '노란빛이 필요해요' },
          { label: '반복무늬', f: function (I) { return has(I, '반복무늬'); }, hint: '반복무늬가 필요해요' },
          { label: '서로 다른 국가의 재료 2종 이상', f: function (I) { return I.nctr >= 2; }, hint: '다른 나라의 재료가 하나 더 필요해요' }],
   bonus: 20, bonusChecks: [],
   words: function () { return '한 사람의 등불빛과 다른 사람의 무늬가 한눈에 보여요. 축제를 열 수 있겠어요!'; } }
];
function pick(a) { return a[Math.floor(rnd() * a.length)]; }
function slotChoices(slot) { return [null].concat(MATS.filter(function (m) { return m.slot === slot; }).map(function (m) { return m.id; })); }
function feasible(testFn) {
 var b = slotChoices('base'), d = slotChoices('band'), t = slotChoices('tip');
 for (var i = 0; i < b.length; i++) for (var j = 0; j < d.length; j++) for (var k = 0; k < t.length; k++) {
  if (testFn(info({ lvl: 0, base: b[i], band: d[j], tip: t[k] }))) return true;
 }
 return false;
}
var FCOUNT = 0;
function freeCust() { var c = pick(FREE_CUST); return { cust: c[0], home: c[1], face: Math.floor(rnd() * FACES.length) }; }
function mkNormal(n) {
 var min = (n % 2 === 0) ? 2 : 3, o;
 if (n % 3 === 0) {
  o = { title: '천과 종이가 만나는 자리', line: '밝은 바탕에 흔들리는 장식을 달아 주세요. 천과 종이가 만나는 느낌이면 좋겠어요.', reqs: [],
   bonusChecks: [{ label: '‘밝은 바탕’ (+20골드)', f: function (I) { return has(I, '밝은 바탕'); } }, { label: '‘흔들리는 장식’ (+20골드, 둘 다)', f: function (I) { return has(I, '흔들리는 장식'); } }], bonus: 20 };
 } else {
  var t = pick(ALLTAGS);
  o = { title: '‘' + t + '’ 한 가지', line: '‘' + t + '’이(가) 잘 보이는 검을 부탁해요. 축제 전시대에 어울리면 좋겠어요.', reqs: [],
   bonusChecks: [{ label: '‘' + t + '’ 남기기 (+20골드)', f: function (I) { return has(I, t); } }], bonus: 20 };
 }
 o.kind = 'normal'; o.min = min; var c = freeCust(); o.cust = c.cust; o.home = c.home; o.face = c.face;
 o.words = function (I, ev) { return ev.bonusOk ? '딱 원하던 느낌이에요. 고마워요!' : '잘 받을게요. 다음엔 특별한 특징도 담아 주세요.'; };
 return o;
}
function mkAdv(n) {
 var o, k = n % 3;
 if (k === 0) {
  o = { title: '빛을 받는 두 공방', line: '멕시코 도자 끝장식과 스페인 도자 장식판을 한 작품에 담아 주세요. 서로 다른 위치에서 두 공방의 유약 광택이 보이면 좋겠어요.',
   reqs: [{ label: '멕시코 푸에블라 도자 장식 (끝장식)', f: function (I, sw) { return sw.tip === 'mx'; }, hint: '멕시코 도자 장식을 끝장식에 달아요' },
          { label: '스페인 채색 도자 장식판 (검집 띠)', f: function (I, sw) { return sw.band === 'es'; }, hint: '스페인 도자 장식판을 검집 띠에 붙여요' },
          { label: '서로 다른 두 위치에서 유약 광택', f: function (I) { return (I.tags['유약 광택'] || 0) >= 2; }, hint: '유약 광택이 두 곳에서 보여야 해요' }] };
 } else if (k === 1) {
  o = { title: '같은 곡선, 다른 손길', line: '서로 다른 국가의 재료 두 곳에서 각각 ‘곡선’이 보였으면 해요. 호이안 등불 비단, 바틱, 멕시코 도자 장식 중에서 골라 주세요.',
   reqs: [{ label: '서로 다른 두 국가의 재료에서 곡선', f: function (I) { return ctrCount(I, '곡선') >= 2; }, hint: '곡선이 보이는 다른 나라 재료가 하나 더 필요해요' }] };
 } else {
  var tags, tries = 0;
  do { var a = pick(ALLTAGS), b = pick(ALLTAGS); tags = [a, b]; tries++; }
  while ((a === b || !feasible(function (I) { return I.nctr >= 2 && has(I, a) && has(I, b); })) && tries < 80);
  if (tags[0] === tags[1]) tags = ['반복무늬', '곡선'];
  o = { title: '‘' + tags[0] + '’과 ‘' + tags[1] + '’의 만남', line: '‘' + tags[0] + '’과(와) ‘' + tags[1] + '’을(를) 모두 담아, 서로 다른 두 나라의 이야기가 보이는 검을 부탁해요.',
   reqs: [{ label: '‘' + tags[0] + '’', f: function (I) { return has(I, tags[0]); }, hint: tags[0] + '이(가) 필요해요' }, { label: '‘' + tags[1] + '’', f: function (I) { return has(I, tags[1]); }, hint: tags[1] + '이(가) 필요해요' }] };
 }
 o.reqs.push({ label: '서로 다른 국가의 재료 2종 이상', f: function (I) { return I.nctr >= 2; }, hint: '다른 나라의 재료가 하나 더 필요해요' });
 o.kind = 'adv'; o.min = (n % 4 === 3) ? 5 : 4; o.bonus = 60; o.bonusChecks = [];
 var c = freeCust(); o.cust = c.cust; o.home = c.home; o.face = c.face;
 o.words = function () { return '정말 멋진 작품이에요! 축제의 자랑이 되겠어요.'; };
 return o;
}
function genChoices() { var n = FCOUNT++; return { normal: mkNormal(n), adv: mkAdv(n) }; }

function evalOrder(o, sw) {
 var I = info(sw), items = [];
 items.push({ label: '목표 단계 +' + o.min + ' 이상 (지금 +' + sw.lvl + ')', ok: sw.lvl >= o.min, hint: '+' + o.min + '까지 더 강화해요' });
 o.reqs.forEach(function (r) { items.push({ label: r.label, ok: !!r.f(I, sw), hint: r.hint }); });
 var bi = o.bonusChecks.map(function (b) { return { label: b.label, ok: !!b.f(I, sw) }; });
 var can = items.every(function (x) { return x.ok; });
 var bonusOk = can && bi.every(function (x) { return x.ok; });
 return { items: items, bonusItems: bi, can: can, bonusOk: bonusOk, I: I };
}
function price(o, sw, ev) { return Math.floor(SELL[sw.lvl] * S.mult) + (ev.bonusOk ? o.bonus : 0); }
function rateRow(o, sw) {
 if (sw.lvl >= 5) return null;
 if (isTutorial()) return [100, 0, 0, 0, 0];
 if (o.kind === 'adv' && sw.lvl === 4) return ADV_RATE;
 return RATES[sw.lvl];
}
function isTutorial() { return S.tutorial && S.mode === 'story' && S.storyIdx === 0 && S.sw && S.sw.lvl === 0; }
function enhCost(sw) { if (sw.lvl >= 5) return REPLACE_COST; return isTutorial() ? 0 : COST[sw.lvl]; }
function swordKey(sw) { return (sw.base || '-') + '|' + (sw.band || '-') + '|' + (sw.tip || '-'); }
function totalMats() { var n = 0; for (var k in S.mats) n += S.mats[k]; return n; }

/* ===== 그림 ===== */
function drawBase(id) {
 var r, x, y;
 if (!id) return '<rect x="96" y="62" width="320" height="44" fill="#5b5f68"/><rect x="96" y="62" width="320" height="9" fill="#757a85"/>';
 if (id === 'mosi') {
  r = '<rect x="96" y="62" width="320" height="44" fill="#f1e9d2"/>';
  for (x = 99; x < 416; x += 5) r += '<line x1="' + x + '" y1="62" x2="' + x + '" y2="106" stroke="#d3c7a4" stroke-width="1.3"/>';
  for (y = 64; y < 106; y += 5) r += '<line x1="96" y1="' + y + '" x2="416" y2="' + y + '" stroke="#e2d6b6" stroke-width="1.3" stroke-dasharray="3 2"/>';
  return r;
 }
 r = '<rect x="96" y="62" width="320" height="44" fill="#f5c53a"/><ellipse cx="256" cy="84" rx="150" ry="14" fill="#ffe88a" opacity=".45"/>';
 for (x = 110; x < 410; x += 24) r += '<path d="M' + x + ' 62 Q' + (x + 15) + ' 84 ' + x + ' 106" fill="none" stroke="#c57d08" stroke-width="1.6"/><path d="M' + (x + 12) + ' 62 Q' + (x - 3) + ' 84 ' + (x + 12) + ' 106" fill="none" stroke="#e29a1a" stroke-width="1"/>';
 return r;
}
function drawBand(id) {
 var r = '', i, j, x, y;
 if (!id) return '';
 if (id === 'kente') {
  var pal = ['#d9a520', '#b3261e', '#1f7a3a', '#15110d', '#f1e3b0'];
  for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) r += '<rect x="' + (190 + i * 16) + '" y="' + (62 + j * 11) + '" width="16" height="11" fill="' + pal[(i * 2 + j * 3) % 5] + '"/>';
  for (i = 0; i <= 5; i++) r += '<line x1="' + (190 + i * 16) + '" y1="62" x2="' + (190 + i * 16) + '" y2="106" stroke="#2a1b0a" stroke-width="1.6"/>';
  for (j = 1; j < 4; j++) r += '<line x1="190" y1="' + (62 + j * 11) + '" x2="270" y2="' + (62 + j * 11) + '" stroke="#2a1b0a" stroke-width="1"/>';
  return r;
 }
 if (id === 'batik') {
  r = '<rect x="190" y="62" width="80" height="44" fill="#1e2f6b"/>';
  for (y = 70; y <= 100; y += 15) r += '<path d="M190 ' + y + ' q10 -9 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#9cc0ff" stroke-width="2"/>';
  for (y = 77; y <= 100; y += 15) for (x = 198; x < 270; x += 14) r += '<circle cx="' + x + '" cy="' + y + '" r="2.2" fill="#f4e7a1"/>';
  r += '<line x1="190" y1="62" x2="190" y2="106" stroke="#0e1840" stroke-width="2"/><line x1="270" y1="62" x2="270" y2="106" stroke="#0e1840" stroke-width="2"/>';
  return r;
 }
 r = '<rect x="190" y="62" width="80" height="44" fill="#e9e4d2"/>';
 for (i = 0; i < 3; i++) {
  var cx = 203 + i * 27;
  r += '<ellipse cx="' + cx + '" cy="84" rx="11" ry="18" fill="#fbfbf6" stroke="#2457b5" stroke-width="2"/><ellipse cx="' + cx + '" cy="84" rx="6" ry="11" fill="none" stroke="#e9b21a" stroke-width="1.6"/><circle cx="' + cx + '" cy="84" r="3" fill="#2457b5"/><ellipse class="shine" cx="' + (cx - 4) + '" cy="76" rx="2.5" ry="6" fill="#fff"/>';
 }
 return r;
}
function drawTip(id) {
 var r = '', i;
 if (!id) return '';
 if (id === 'washi') {
  r = '<g class="swing"><line x1="32" y1="94" x2="32" y2="114" stroke="#c9b98f" stroke-width="2"/><rect x="19" y="114" width="26" height="38" rx="2" fill="#f7f1e1" stroke="#cfc2a0"/>';
  for (i = 0; i < 6; i++) r += '<path d="M' + (21 + i * 4) + ' 118 q3 8 0 16 t0 14" fill="none" stroke="#e2d7ba" stroke-width="1"/>';
  return r + '</g>';
 }
 if (id === 'taquile') {
  var pc = ['#c8252e', '#1f8f4e', '#2b5fb8', '#f2b81a', '#8c2e91'];
  r = '<g class="swing"><rect x="22" y="92" width="20" height="6" rx="2" fill="#6b4a2a"/>';
  for (i = 0; i < 5; i++) r += '<rect x="' + (22 + i * 4) + '" y="98" width="3.4" height="' + (32 + (i % 3) * 8) + '" fill="' + pc[i] + '"/><circle cx="' + (23.7 + i * 4) + '" cy="' + (132 + (i % 3) * 8) + '" r="2.4" fill="' + pc[(i + 2) % 5] + '"/>';
  return r + '</g>';
 }
 return '<g class="swing"><line x1="32" y1="94" x2="32" y2="108" stroke="#9aa6b2" stroke-width="2"/><path d="M32 106 C14 118 14 142 32 160 C50 142 50 118 32 106Z" fill="#2f78c4" stroke="#eaf3ff" stroke-width="2"/><path d="M32 112 L32 154" stroke="#a9d1ff" stroke-width="1.6"/><ellipse class="shine" cx="25" cy="125" rx="3.5" ry="10" fill="#fff"/></g>';
}
function swordSVG(sw, o) {
 o = o || {}; var pv = o.pv, id = 'cp' + (IDC++), b = sw.base, d = sw.band, t = sw.tip;
 if (pv) { if (pv.slot === 'base') b = pv.id; else if (pv.slot === 'band') d = pv.id; else t = pv.id; }
 var hl = pv ? pv.slot : o.hl, path = 'M96 62H372Q404 62 408 84Q404 106 372 106H96Z';
 var s = '<svg class="sword" viewBox="0 0 420 180" role="img" aria-label="' + esc(swordLabel(b, d, t)) + '"><defs><clipPath id="' + id + '"><path d="' + path + '"/></clipPath></defs>';
 s += '<rect x="40" y="68" width="56" height="32" rx="6" fill="#4a3524"/>';
 for (var i = 0; i < 6; i++) s += '<line x1="' + (48 + i * 8) + '" y1="68" x2="' + (44 + i * 8) + '" y2="100" stroke="#6b4e34" stroke-width="2"/>';
 s += '<rect x="92" y="52" width="9" height="64" rx="3" fill="#c9a24a"/><circle cx="32" cy="84" r="10" fill="#8a8f98" stroke="#c9ccd2"/>';
 s += '<g clip-path="url(#' + id + ')">' + drawBase(b) + drawBand(d) + '</g><path d="' + path + '" fill="none" stroke="#1a1410" stroke-width="3"/>';
 s += '<line x1="100" y1="66" x2="400" y2="66" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>';
 s += drawTip(t);
 if (d) s += '<rect x="188" y="60" width="84" height="48" fill="none" stroke="#1a1410" stroke-width="1.5" opacity=".6"/>';
 if (hl) {
  var box = hl === 'base' ? '<path class="pv" d="' + path + '" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-dasharray="7 5"/>' :
   hl === 'band' ? '<rect class="pv" x="186" y="58" width="88" height="52" rx="4" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-dasharray="7 5"/>' :
   '<rect class="pv" x="4" y="94" width="58" height="72" rx="8" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-dasharray="7 5"/>';
  s += box;
 }
 return s + '</svg>';
}
function swordLabel(b, d, t) { var a = []; if (b) a.push(MAT[b].label); if (d) a.push(MAT[d].label); if (t) a.push(MAT[t].label); return '검: ' + (a.length ? a.join(', ') : '장식 없음'); }
function icon(id) {
 var m = MAT[id], vb = m.slot === 'base' ? '120 62 90 44' : m.slot === 'band' ? '186 62 88 44' : '0 94 64 72';
 var body = m.slot === 'base' ? drawBase(id) : m.slot === 'band' ? drawBand(id) : drawTip(id);
 return '<svg viewBox="' + vb + '" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + body + '</svg>';
}
function faceSVG(i) {
 var f = FACES[i % FACES.length];
 return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="' + f[2] + '" opacity=".3"/><path d="M14 80 Q40 52 66 80Z" fill="' + f[2] + '"/><circle cx="40" cy="36" r="17" fill="' + f[0] + '"/><path d="M22 34 Q24 16 40 16 Q56 16 58 34 Q48 24 22 34Z" fill="' + f[1] + '"/><circle cx="34" cy="38" r="2" fill="#222"/><circle cx="46" cy="38" r="2" fill="#222"/><path d="M33 46 Q40 52 47 46" fill="none" stroke="#7a3b2a" stroke-width="2" stroke-linecap="round"/></svg>';
}
function sceneSVG() {
 var s = '<svg class="scene" viewBox="0 0 600 300" role="img" aria-label="축제 개막 전날 저녁의 대장간. 모루와 망치, 재료 꾸러미, 빈 전시대 세 칸"><rect width="600" height="300" fill="#3a2518"/><rect y="230" width="600" height="70" fill="#22160e"/>';
 s += '<rect x="20" y="30" width="250" height="14" fill="#5a3b24"/><rect x="20" y="95" width="250" height="14" fill="#5a3b24"/>';
 var cols = ['#f1e9d2', '#f5c53a', '#d9a520', '#1e2f6b', '#f7f1e1', '#c8252e', '#2f78c4', '#e9e4d2'];
 for (var i = 0; i < 8; i++) { var x = 30 + (i % 4) * 60, y = i < 4 ? 8 : 73; s += '<rect x="' + x + '" y="' + y + '" width="46" height="22" rx="5" fill="' + cols[i] + '" stroke="#1a1410"/><line x1="' + (x + 23) + '" y1="' + y + '" x2="' + (x + 23) + '" y2="' + (y + 22) + '" stroke="#1a1410" opacity=".5"/>'; }
 s += '<rect x="320" y="30" width="250" height="90" rx="8" fill="#1b2a44" stroke="#8a5a32" stroke-width="6"/><circle cx="520" cy="55" r="10" fill="#ffd166"/>';
 for (i = 0; i < 3; i++) s += '<rect x="' + (340 + i * 75) + '" y="150" width="60" height="70" rx="6" fill="none" stroke="#c9a24a" stroke-width="3" stroke-dasharray="6 5"/>';
 s += '<path d="M200 235 h130 l-14 -26 h-102z" fill="#4b4f57" stroke="#1a1410" stroke-width="3"/><rect x="226" y="235" width="78" height="32" fill="#34373d"/><rect x="190" y="198" width="70" height="12" rx="3" fill="#6b4a2a" transform="rotate(-28 190 204)"/><rect x="177" y="188" width="34" height="18" rx="3" fill="#8a8f98" transform="rotate(-28 190 204)"/>';
 s += '<circle cx="265" cy="200" r="5" fill="#ff9a3c"/><circle cx="278" cy="192" r="3" fill="#ffd166"/></svg>';
 return s;
}
function loc(m) { return m.region === m.c ? m.c : m.c + ' ' + m.region; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ===== 동작 ===== */
function reduced() { return S.rm || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function toast(t) {
 var el = document.getElementById('toast'); el.textContent = t; el.className = 'on';
 clearTimeout(toast.t); toast.t = setTimeout(function () { el.className = ''; }, 3600);
}
function currentEval() { return S.order && S.sw ? evalOrder(S.order, S.sw) : null; }
function selectedMat() { return S.sel ? MAT[S.sel] : null; }
function replaced(sw, m) { var n = { lvl: sw.lvl, base: sw.base, band: sw.band, tip: sw.tip }; n[m.slot] = m.id; return n; }
function breaks(o, sw, m) {
 var now = evalOrder(o, sw), aft = evalOrder(o, replaced(sw, m)), lost = [];
 now.items.forEach(function (it, i) { if (it.ok && !aft.items[i].ok && i > 0) lost.push(it.label); });
 now.bonusItems.forEach(function (it, i) { if (it.ok && !aft.bonusItems[i].ok) lost.push(it.label.replace(/\s*\(.*\)/, '')); });
 return lost;
}
function pickRoll(row) {
 var r = rnd() * 100, acc = 0, names = ['success', 'crit', 'keep', 'drop', 'destroy'];
 for (var i = 0; i < 5; i++) { acc += row[i]; if (r < acc) return names[i]; }
 return 'keep';
}
function enhance() {
 if (S.lock || S.modal || !S.sw || !S.order) return;
 var m = selectedMat(); if (!m || (S.mats[m.id] || 0) < 1) return;
 var sw = S.sw, cost = enhCost(sw); if (S.gold < cost) return;
 S.lock = true; setTimeout(function () { S.lock = false; render(); }, reduced() ? 60 : 650);
 S.gold -= cost; S.mats[m.id]--;
 var from = sw.lvl, res, type;
 if (sw.lvl >= 5) { sw[m.slot] = m.id; type = 'replace'; res = { type: 'replace', cls: 'good', text: '장식 교체! ' + SLOTN[m.slot] + '이(가) ' + m.label + '(으)로 바뀌었어요. (+5 유지)' }; }
 else {
  var row = rateRow(S.order, sw), tut = isTutorial();
  if (tut) S.tutorial = false;
  type = pickRoll(row);
  if (type === 'success') { sw.lvl = Math.min(5, sw.lvl + 1); sw[m.slot] = m.id; }
  else if (type === 'crit') { sw.lvl = Math.min(5, sw.lvl + 2); sw[m.slot] = m.id; }
  else if (type === 'drop') { sw.lvl = Math.max(0, sw.lvl - 1); }
  else if (type === 'destroy') { S.sw = newSword(); }
  var arrow = '+' + from + ' → +' + (type === 'destroy' ? 0 : sw.lvl);
  var txt = { success: '성공! ' + arrow + ' · ' + SLOTN[m.slot] + '에 ' + m.label, crit: '크리티컬! ' + arrow + ' · ' + SLOTN[m.slot] + '에 ' + m.label,
   keep: '단계 유지 ' + arrow + ' · 재료만 소모됐고 붙은 장식은 그대로예요.', drop: '한 단계 하락 ' + arrow + ' · 붙은 장식은 그대로예요.',
   destroy: '파괴! 검과 장식이 사라졌어요. 새 +0 기본 검을 받았어요. ' + arrow };
  res = { type: type, cls: (type === 'success' || type === 'crit') ? (type === 'crit' ? 'crit' : 'good') : (type === 'keep' ? '' : 'bad'), text: txt[type] };
 }
 S.result = res; S.fx = type;
 render();
}
function startDeliver() {
 if (S.lock || S.modal || !S.sw) return; var ev = currentEval(); if (!ev || !ev.can) return;
 S.modal = { t: 'name' }; render();
}
function confirmDeliver(title) {
 if (!S.modal || S.modal.t !== 'name') return;
 var o = S.order, sw = S.sw, ev = evalOrder(o, sw), I = ev.I;
 if (!ev.can) { S.modal = null; render(); return; }
 var first = sw.base ? MAT[sw.base] : (sw.band ? MAT[sw.band] : (sw.tip ? MAT[sw.tip] : null));
 var nm = String(title || '').trim().slice(0, 16) || ((first ? first.n + ' ' : '') + '기념 검');
 var gain = price(o, sw, ev), words = o.words(I, ev, sw), key = swordKey(sw), isNew = !S.designs[key];
 S.gold += gain; S.designs[key] = 1;
 var rec = { name: nm, lvl: sw.lvl, cust: o.cust, base: sw.base, band: sw.band, tip: sw.tip, words: words, gain: gain };
 S.codex.push(rec);
 if (S.mode === 'story') S.works.push(rec);
 var cnt = Object.keys(S.designs).length, extra = [];
 if (cnt >= 3 && !S.r3) { S.r3 = true; extra.push('r3'); }
 if (cnt >= 6 && !S.r6) { S.r6 = true; S.mult = 1.05; extra.push('r6'); }
 S.modal = { t: 'done', rec: rec, isNew: isNew, cnt: cnt, extra: extra, bonus: ev.bonusOk ? o.bonus : 0 };
 S.sw = null; S.order = null; S.asked = false; S.result = null; S.sel = S.sel; render();
}
function afterDone() {
 var d = S.modal; if (!d || d.t !== 'done') return;
 if (d.extra.indexOf('r3') >= 0) { S.modal = { t: 'reward', picks: {}, n: 0, r6: d.extra.indexOf('r6') >= 0 }; render(); return; }
 S.modal = null; proceed();
}
function proceed() {
 if (S.mode === 'story') {
  S.storyIdx++;
  if (S.storyIdx >= 3) { S.phase = 'ending'; S.spot = null; S.tour = false; }
  else S.order = STORY[S.storyIdx];
 } else { S.choices = genChoices(); }
 render();
}
function acceptOrder(order) { S.order = order; S.sw = newSword(); S.asked = true; S.choices = null; S.result = null; render(); }

/* ===== 화면 ===== */
function render() {
 var app = document.getElementById('app'), act = document.activeElement, key = act && act.dataset && act.dataset.act ? act.dataset.act + '|' + (act.dataset.arg || '') : null;
 var scroll = window.scrollY;
 document.body.className = S.rm ? 'rm' : '';
 if (S.phase === 'title') app.innerHTML = viewTitle();
 else if (S.phase === 'name') app.innerHTML = viewName();
 else if (S.phase === 'ending') app.innerHTML = hud() + viewEnding();
 else app.innerHTML = hud() + viewPlay();
 document.getElementById('modalroot').innerHTML = viewModal();
 var fxEl = document.querySelector('.fx'); if (fxEl && fxEl.dataset.k) S.fx = null;
 if (key) { var cand = document.querySelectorAll('[data-act]'); for (var i = 0; i < cand.length; i++) { if (cand[i].dataset.act + '|' + (cand[i].dataset.arg || '') === key) { cand[i].focus({ preventScroll: true }); break; } } }
 var mf = document.querySelector('#modalroot [data-first]'); if (mf) mf.focus({ preventScroll: true });
 window.scrollTo(0, scroll);
}
function viewTitle() {
 return '<div class="title">' + sceneSVG() + '<h1>세계 문화 대장간<br><small>축제를 여는 한 자루</small></h1>' +
  '<p>세계 문화 축제에 참가한 대장장이가 되어, 손님의 사연에 어울리는 재료로 전시용 검을 강화해요.</p>' +
  '<p>스토리 주문 세 건을 납품하면 축제가 열리고, 그 뒤에는 자유 영업을 계속할 수 있어요. 첫 플레이는 약 8~12분!</p>' +
  '<button class="btn pri" data-act="open" style="min-width:200px">대장간 열기</button></div>';
}
function viewName() {
 return '<div class="title">' + sceneSVG() + '<h2>대장간 이름을 정해 주세요</h2><p class="mut">비워 두면 ‘별불 대장간’으로 시작해요. (본명은 쓰지 말고 가게 이름만 지어요)</p>' +
  '<div class="namebox"><label for="smith" class="mut">대장간 이름</label><input id="smith" maxlength="12" autocomplete="off" placeholder="별불 대장간"><button class="btn pri" data-act="start">영업 시작</button></div></div>';
}
function hud() {
 return '<header class="hud"><div class="brand">🔨 ' + esc(S.name) + '</div><div class="gold" aria-label="보유 골드">💰 ' + S.gold + '골드</div><div class="hudbtns">' +
  '<button class="btn sm" data-act="codex">📖 도감 ' + Object.keys(S.designs).length + '종</button>' +
  '<button class="btn sm" data-act="rm" aria-pressed="' + S.rm + '">동작 줄이기 ' + (S.rm ? '켬' : '끔') + '</button>' +
  '<button class="btn sm" data-act="restart">새 게임</button></div></header>';
}
function checklist(ev) {
 var h = '<ul class="checks">';
 ev.items.forEach(function (it) { h += '<li class="' + (it.ok ? 'ok' : 'no') + '"><span aria-hidden="true">' + (it.ok ? '✔' : '○') + '</span><span>' + esc(it.label) + (it.ok ? '<span class="sr" hidden> 충족</span>' : '<span class="hint">' + esc(it.hint || '') + '</span>') + '</span></li>'; });
 ev.bonusItems.forEach(function (it) { h += '<li class="' + (it.ok ? 'ok' : 'no') + '"><span aria-hidden="true">' + (it.ok ? '★' : '☆') + '</span><span class="bonus">' + esc(it.label) + '</span></li>'; });
 return h + '</ul>';
}
function orderCard(o, withAccept, acceptArg) {
 var base = SELL[o.min] + (o.bonus || 0);
 var h = '<div class="cust">' + faceSVG(o.face) + '<div><b>' + esc(o.cust) + '</b><div class="mut" style="font-size:13px">' + esc(o.home) + '</div></div></div>';
 h += '<div class="speech">“' + esc(o.line) + '”</div>';
 if (o.kind === 'story' && S.asked) h += '<div class="speech you">Q. ' + esc(o.q) + '<br>“' + esc(o.a) + '”</div>';
 h += '<div style="font-size:14px">목표 단계 <b>+' + o.min + ' 이상</b> · 예상 보상 <b style="color:var(--gold)">' + base + '골드~</b>' + (o.kind === 'adv' ? ' (보너스 60골드, 필수 조건)' : '') + '</div>';
 if (!S.sw) { // 미수락: 조건 미리보기
  var dummy = evalOrder(o, newSword());
  h += '<ul class="checks">' + dummy.items.slice(1).map(function (it) { return '<li class="no"><span aria-hidden="true">□</span><span>' + esc(it.label) + '</span></li>'; }).join('') + dummy.bonusItems.map(function (it) { return '<li class="no"><span aria-hidden="true">☆</span><span class="bonus">' + esc(it.label) + '</span></li>'; }).join('') + '</ul>';
 }
 return h;
}
function viewOrder() {
 var h = '<section class="panel orderbox" aria-label="손님 주문서"><h2>📜 주문서</h2>';
 if (S.mode === 'story') h += '<div class="mut" style="font-size:13px">스토리 주문 ' + (S.storyIdx + 1) + ' / 3</div>';
 else h += '<div class="mut" style="font-size:13px">자유 영업</div>';
 if (S.order) {
  h += '<b>' + esc(S.order.title) + '</b>' + orderCard(S.order);
  if (!S.sw) {
   if (S.order.kind === 'story' && !S.asked) h += '<button class="btn" data-act="ask">💬 ' + esc(S.order.q) + ' (무료 질문)</button> ';
   h += '<button class="btn pri" data-act="accept">주문 수락 (기본 검 +0 받기)</button>';
  } else { var ev = evalOrder(S.order, S.sw); h += checklist(ev); }
 } else if (S.choices) {
  h += '<p class="mut" style="margin:4px 0">일반 의뢰와 고급 의뢰 중 하나를 골라요.</p>';
  [['normal', '일반 의뢰'], ['adv', '고급 의뢰']].forEach(function (p) {
   var o = S.choices[p[0]];
   h += '<div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px"><b>' + p[1] + ' · ' + esc(o.title) + '</b>' + orderCard(o) + '<button class="btn pri" data-act="accept" data-arg="' + p[0] + '">이 의뢰 수락</button></div>';
  });
 }
 return h + '</section>';
}
function viewBench() {
 var h = '<section class="panel bench" aria-label="작업대"><h2>⚒ 작업대</h2><div class="stagebox">';
 var m = selectedMat(), pv = null;
 if (S.sw) {
  if (m && !S.lock) pv = { slot: m.slot, id: m.id };
  h += swordSVG(S.sw, { pv: pv });
  if (S.fx) h += fxHTML(S.fx);
 } else h += swordSVG(newSword(), {}) + '<p class="mut ctr" style="margin:6px 0">주문을 수락하면 기본 검을 받아요.</p>';
 h += '</div>';
 if (S.sw) {
  h += '<div class="chips"><span class="chip">단계 <b>+' + S.sw.lvl + '</b> / +5</span>';
  SLOTS.forEach(function (s) { h += '<span class="chip">' + SLOTN[s] + ': <b>' + (S.sw[s] ? esc(MAT[S.sw[s]].n) : '비어 있음') + '</b></span>'; });
  h += '</div>';
  if (m && !S.lock) h += '<div class="mut" style="font-size:13px;margin-top:6px">미리보기: ' + SLOTN[m.slot] + '만 ' + esc(m.label) + '(으)로 바뀌어요 (노란 점선).</div>';
 }
 h += '<div class="result ' + (S.result ? S.result.cls : '') + '" role="status" aria-live="polite">' + (S.result ? esc(S.result.text) : '재료를 고르고 강화해 보세요.') + '</div></section>';
 return h;
}
function fxHTML(t) {
 var h = '<div class="fx fx-' + (t === 'replace' ? 'success' : t) + '" data-k="1" aria-hidden="true">';
 if (t === 'success' || t === 'crit' || t === 'replace') h += '<span class="ham">🔨</span>';
 var n = (t === 'keep') ? 6 : 14;
 for (var i = 0; i < n; i++) { var a = (i / n) * 6.28, d = 60 + (i % 3) * 30; h += '<span class="sp ' + (i % 2 ? 'b' : '') + '" style="--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d) + 'px;animation-delay:' + (i % 4) * 0.04 + 's"></span>'; }
 return h + '</div>';
}
function viewShelf() {
 var h = '<section class="panel shelf" aria-label="문화 재료 선반"><h2>🧵 세계 문화 재료 선반 <small class="mut">(키보드 1~8)</small></h2>';
 h += '<div class="mut" style="font-size:13px;margin-bottom:6px">재료는 한 번에 하나씩, 개당 ' + BUY + '골드. 특징 태그를 누르면 같은 태그끼리 비교해요.</div>';
 if (S.tag) {
  h += '<div class="cmp"><b>‘' + esc(S.tag) + '’ 비교</b><ul style="margin:6px 0;padding-left:18px">';
  MATS.filter(function (m) { return m.tags.indexOf(S.tag) >= 0; }).forEach(function (m) { h += '<li><b>' + esc(m.label) + '</b> · ' + esc(TAGNOTE[S.tag] && TAGNOTE[S.tag][m.id] || '이 특징이 보여요') + '</li>'; });
  h += '</ul><button class="btn sm" data-act="tag" data-arg="">비교 닫기</button></div>';
 }
 h += '<div class="cards">';
 MATS.forEach(function (m) {
  var sel = S.sel === m.id, dim = S.tag && m.tags.indexOf(S.tag) < 0;
  h += '<div class="card' + (sel ? ' sel' : '') + (dim ? ' dim' : '') + '"><button class="pick" data-act="pick" data-arg="' + m.id + '" aria-pressed="' + sel + '"><span class="ic">' + icon(m.id) + '</span><span class="tx"><b>' + m.no + ' ' + esc(m.n) + '</b><small>' + esc(loc(m)) + '</small><small>적용 위치: ' + SLOTN[m.slot] + '</small></span></button>';
  h += '<div class="tags">' + m.tags.map(function (t) { return '<button class="tag' + (S.tag === t ? ' on' : '') + '" data-act="tag" data-arg="' + esc(t) + '">#' + esc(t) + '</button>'; }).join('') + '</div>';
  h += '<div class="cardrow"><span>보유 <b>' + (S.mats[m.id] || 0) + '</b>개</span><button class="btn sm" data-act="buy" data-arg="' + m.id + '"' + (S.gold < BUY ? ' disabled' : '') + '>+1 구매 ' + BUY + 'G</button><button class="btn sm" data-act="more" data-arg="' + m.id + '" aria-expanded="' + !!S.open[m.id] + '">' + (S.open[m.id] ? '접기' : '펼치기') + '</button>';
  if (m.id === 'mx' || m.id === 'es') h += '<button class="btn sm" data-act="compare">🔗 멕시코↔스페인</button>';
  h += '</div>';
  if (S.open[m.id]) h += '<div class="detail"><div><b>공방 이야기</b> ' + esc(m.story) + '</div><div><b>내 작품에 적용하면</b> ' + esc(m.apply) + '</div></div>';
  h += '</div>';
 });
 return h + '</div></section>';
}
function viewActions() {
 var h = '<section class="panel actions" aria-label="행동">';
 if (!S.sw) return h + '<span class="mut">주문을 수락하면 강화와 납품을 할 수 있어요.</span></section>';
 var sw = S.sw, ev = evalOrder(S.order, sw), m = selectedMat(), cost = enhCost(sw), row = rateRow(S.order, sw), tut = isTutorial();
 if (sw.lvl >= 5) h += '<div class="chip">최고 단계 +5 · 장식 교체로 재료 하나를 확정 적용해요 (' + REPLACE_COST + '골드)</div>';
 else {
  var names = ['일반 성공 +1', '크리티컬 +2', '단계 유지', '한 단계 하락', '파괴'], cl = ['s', 'c', 'k', 'd', 'd'];
  h += '<div class="mut" style="font-size:13px">' + (tut ? '첫 주문의 첫 강화는 무료 · 성공 100%' : '비용 ' + cost + '골드 · 현재 +' + sw.lvl) + '</div><div class="rates">';
  row.forEach(function (p, i) { if (p > 0 || i < 4 && !tut) h += '<span class="chip ' + cl[i] + '">' + names[i] + ' ' + p + '%</span>'; });
  h += '</div>';
 }
 if (!m) h += '<div class="mut" style="font-size:14px">재료를 골라 주세요.</div>';
 else {
  h += '<div style="font-size:14px">선택: <b>' + esc(m.label) + '</b> → ' + SLOTN[m.slot] + ' (보유 ' + (S.mats[m.id] || 0) + ')</div>';
  var lost = breaks(S.order, sw, m);
  if (lost.length) h += '<div class="warn" role="alert">⚠ 성공하면 이 재료가 ' + SLOTN[m.slot] + '을(를) 덮어서 ‘' + esc(lost.join('’, ‘')) + '’ 조건이 풀려요. (실패하면 장식은 그대로예요)</div>';
 }
 if (S.order.kind === 'adv' && sw.lvl === 4) h += '<div class="warn">⚠ +5 도전에는 파괴 5%가 있어요. 지금 안전하게 납품하면 ' + (ev.can ? price(S.order, sw, ev) + '골드' : '(조건을 먼저 채워요)') + ' 확정이에요.</div>';
 var canEnh = m && (S.mats[m.id] || 0) > 0 && S.gold >= cost && !S.lock;
 var label = sw.lvl >= 5 ? '장식 교체 · ' + REPLACE_COST + '골드' : (tut ? '무료 강화 +0 → +1' : cost + '골드로 +' + (sw.lvl + 1) + ' 도전');
 h += '<div class="btnrow">';
 if (ev.can) h += '<button class="btn gold" data-act="deliver"' + (S.lock ? ' disabled' : '') + '>' + price(S.order, sw, ev) + '골드에 납품</button>';
 h += '<button class="btn pri" data-act="enhance"' + (canEnh ? '' : ' disabled') + '>' + (m ? label : '재료를 골라요') + '</button></div>';
 if (m && (S.mats[m.id] || 0) < 1) h += '<div class="warn">이 재료가 없어요. 선반에서 구매해요.</div>';
 else if (m && S.gold < cost) h += '<div class="warn">골드가 부족해요 (필요 ' + cost + '골드).</div>';
 var stuck = (S.gold < enhCost(sw)) || (totalMats() === 0 && S.gold < BUY);
 if (stuck) h += '<div class="btnrow"><button class="btn" data-act="errand">🧭 무료 심부름 (+12골드)</button></div>';
 return h + '<div class="mut" style="font-size:12px;margin-top:6px">단축키: 1~8 재료 · E 강화 · D 납품</div></section>';
}
function viewPlay() {
 if (S.mode === 'free' && !S.order && !S.choices) S.choices = genChoices();
 return '<div class="play">' + viewOrder() + viewBench() + viewShelf() + viewActions() + '</div>';
}
function workTitle(w) { var p = []; SLOTS.forEach(function (s) { if (w[s]) p.push(MAT[w[s]].label); }); return '「' + p.join(' × ') + '」'; }
function viewEnding() {
 var h = '<div class="ending"><svg class="lights" viewBox="0 0 600 46" aria-hidden="true"><path d="M0 8 Q150 40 300 8 T600 8" fill="none" stroke="#5a4331" stroke-width="2"/>';
 for (var i = 0; i < 16; i++) { var x = 20 + i * 37; h += '<circle cx="' + x + '" cy="' + (14 + Math.round(10 * Math.sin(i * 0.8))) + '" r="6" fill="' + ['#ffd166', '#ff9a3c', '#7fe0a0', '#8fc2ff'][i % 4] + '" style="animation-delay:' + (i % 5) * 0.2 + 's"/>'; }
 h += '</svg><h1 class="ctr" style="margin:6px 0">🎆 축제가 열렸어요!</h1><p class="ctr mut">거리의 조명이 켜지고, 빈 전시대에 ' + esc(S.name) + '의 작품이 놓였어요. 검을 눌러 개막식 소개를 볼 수 있어요.</p><div class="stands">';
 S.works.forEach(function (w, i) {
  var act = S.spot && S.spot.i === i, hl = act && S.spot.step >= 0 ? S.spot.slots[S.spot.step] : null;
  h += '<div class="stand' + (act ? ' act' : '') + '"><b>' + (i === 2 ? '🎉 개막식 검 · ' : '') + esc(w.name) + '</b>' + swordSVG(w, { hl: hl }) + '<div class="mut" style="font-size:13px">' + esc(w.cust) + ' · +' + w.lvl + '</div><div style="font-size:14px">' + esc(workTitle(w)) + '</div><button class="btn sm" data-act="spot" data-arg="' + i + '">이 검 소개 보기</button></div>';
 });
 h += '</div>';
 if (S.spot) {
  var w = S.works[S.spot.i], lines = S.spot.slots.map(function (s) { return SLOTN[s] + ' · ' + MAT[w[s]].label; });
  h += '<div class="panel ctr"><b style="font-size:20px">' + esc(workTitle(w)) + '</b><div class="credit" aria-live="polite">' + (reduced() ? lines.map(esc).join('<br>') : (S.spot.step >= 0 ? esc(lines[S.spot.step]) : '')) + '</div></div>';
 }
 if (S.tour) h += '<p class="ctr mut">전시대를 둘러보는 중이에요. 마음에 드는 검의 ‘소개 보기’를 눌러 보세요.</p>';
 h += '<div class="btnrow" style="justify-content:center"><button class="btn" data-act="tour">전시대 둘러보기</button><button class="btn pri" data-act="freestart">자유 영업 시작</button></div></div>';
 return h;
}
function codexHTML() {
 if (!S.codex.length) return '<p class="mut">아직 납품한 작품이 없어요.</p>';
 var h = '<div class="codex">';
 S.codex.forEach(function (r) {
  var sw = { lvl: r.lvl, base: r.base, band: r.band, tip: r.tip };
  h += '<div class="it">' + swordSVG(sw, {}) + '<div><b>' + esc(r.name) + '</b> · +' + r.lvl + '<br>손님: ' + esc(r.cust) + '<br>' + SLOTS.filter(function (s) { return r[s]; }).map(function (s) { return SLOTN[s] + ' ' + esc(MAT[r[s]].n) + '(' + esc(loc(MAT[r[s]])) + ')'; }).join('<br>') + '<br>“' + esc(r.words) + '”</div></div>';
 });
 return h + '</div>';
}
function viewModal() {
 var m = S.modal, h = '';
 if (!m) return '';
 if (m.t === 'name') h = '<h2>작품 이름 붙이기</h2><p class="mut">납품할 작품의 이름을 지어요. 비우면 기본 이름이 붙어요.</p><input id="wname" maxlength="16" autocomplete="off" placeholder="예: 노란 등불의 검" data-first="1"><div class="btnrow"><button class="btn gold" data-act="deliverok">납품하기</button><button class="btn" data-act="close">취소</button></div>';
 else if (m.t === 'done') {
  var r = m.rec;
  h = '<h2>납품 완료! +' + r.gain + '골드</h2><div>' + swordSVG({ lvl: r.lvl, base: r.base, band: r.band, tip: r.tip }, {}) + '</div><p><b>' + esc(r.name) + '</b> (+' + r.lvl + ') · ' + esc(r.cust) + '</p><div class="speech">“' + esc(r.words) + '”</div>' +
   (m.bonus ? '<p class="bonus">보너스 +' + m.bonus + '골드 포함</p>' : '') + '<p class="mut">' + (m.isNew ? '새 디자인! 도감 ' + m.cnt + '종' : '같은 조합이라도 기록과 판매금은 정상 처리됐어요.') + '</p>' +
   (m.extra.indexOf('r3') >= 0 ? '<p class="bonus">🎁 디자인 3종 수집! 원하는 재료 3개를 받아요.</p>' : '') + (m.extra.indexOf('r6') >= 0 ? '<p class="bonus">⭐ 디자인 6종 수집! 다음 납품부터 기본 판매가 5% 상승.</p>' : '') +
   '<div class="btnrow"><button class="btn pri" data-act="doneok" data-first="1">계속하기</button></div>';
 } else if (m.t === 'reward') {
  h = '<h2>🎁 해금 보상: 재료 3개 고르기</h2><p class="mut">원하는 문화 재료를 합쳐서 3개까지 골라요 (' + m.n + '/3).</p><div class="opts">' + MATS.map(function (x) { return '<div class="opt"><span>' + x.no + ' ' + esc(x.n) + '</span><span><button class="btn sm" data-act="rsub" data-arg="' + x.id + '" aria-label="' + esc(x.n) + ' 빼기">−</button> <b>' + (m.picks[x.id] || 0) + '</b> <button class="btn sm" data-act="radd" data-arg="' + x.id + '" aria-label="' + esc(x.n) + ' 더하기">＋</button></span></div>'; }).join('') + '</div><div class="btnrow"><button class="btn pri" data-act="rok"' + (m.n === 3 ? '' : ' disabled') + ' data-first="1">받기</button></div>';
 } else if (m.t === 'errand') {
  var e = ERRANDS[m.i % ERRANDS.length];
  h = '<h2>🧭 무료 심부름</h2><p>“' + esc(e.q) + '”</p>' + (m.msg ? '<p class="warn" role="alert">' + esc(m.msg) + '</p>' : '') + '<div class="opts">' + m.cards.map(function (id) { return '<button class="btn" data-act="epick" data-arg="' + id + '" style="text-align:left">' + icon(id) + '<b>' + MAT[id].no + ' ' + esc(MAT[id].n) + '</b> <small>' + esc(MAT[id].c) + '</small></button>'; }).join('') + '</div><button class="btn" data-act="close">닫기</button>';
 } else if (m.t === 'codex') h = '<h2>📖 작품 도감</h2>' + codexHTML() + '<div class="btnrow"><button class="btn" data-act="close" data-first="1">닫기</button></div>';
 else if (m.t === 'compare') h = '<h2>🔗 멕시코 ↔ 스페인 탈라베라</h2><p><b>공통점</b> 두 지역 모두 유약과 채색을 활용한 도자 공예로 소개돼요. 같은 이름의 탈라베라라도 공방마다 색과 형태가 달라요.</p><ul><li><b>멕시코 푸에블라</b> · 푸른 잎 모양의 작은 도자 장식을 <b>끝장식</b>에 달아요 (유약 광택·곡선).</li><li><b>스페인 탈라베라 데 라 레이나</b> · 타원형 도자판들을 <b>검집 띠</b>에 나란히 붙여요 (유약 광택·반복무늬).</li></ul><p class="mut">이번 장식의 차이: 한쪽은 하나의 둥근 잎, 다른 쪽은 나란히 배열된 도자판이에요. 출신 국가에 따른 강화 확률 차이는 없어요.</p><div class="btnrow"><button class="btn" data-act="close" data-first="1">닫기</button></div>';
 else if (m.t === 'confirm') h = '<h2>새 게임을 시작할까요?</h2><p class="mut">지금 진행 중인 기록이 사라져요.</p><div class="btnrow"><button class="btn pri" data-act="restartok" data-first="1">새로 시작</button><button class="btn" data-act="close">계속 플레이</button></div>';
 return '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">' + h + '</div></div>';
}

/* ===== 입력 ===== */
function dispatch(a, arg) {
 var m = S.modal;
 switch (a) {
 case 'open': S.phase = 'name'; render(); var inp = document.getElementById('smith'); if (inp) inp.focus(); break;
 case 'start':
  var el = document.getElementById('smith'); var v = el ? el.value.trim().slice(0, 12) : '';
  S.name = v || '별불 대장간'; S.phase = 'play'; S.mode = 'story'; S.storyIdx = 0; S.order = STORY[0]; render(); break;
 case 'ask': S.asked = true; render(); break;
 case 'accept':
  if (S.mode === 'story') acceptOrder(S.order); else if (S.choices && S.choices[arg]) acceptOrder(S.choices[arg]); break;
 case 'pick': S.sel = arg; if (!S.seen[arg]) { S.seen[arg] = 1; toast(MAT[arg].label + ' — ' + MAT[arg].story); } render(); break;
 case 'buy': if (S.gold >= BUY) { S.gold -= BUY; S.mats[arg]++; } render(); break;
 case 'more': S.open[arg] = !S.open[arg]; render(); break;
 case 'tag': S.tag = (arg && S.tag !== arg) ? arg : null; render(); break;
 case 'compare': S.modal = { t: 'compare' }; render(); break;
 case 'enhance': enhance(); break;
 case 'deliver': startDeliver(); break;
 case 'deliverok': var w = document.getElementById('wname'); confirmDeliver(w ? w.value : ''); break;
 case 'doneok': afterDone(); break;
 case 'radd': if (m && m.t === 'reward' && m.n < 3) { m.picks[arg] = (m.picks[arg] || 0) + 1; m.n++; render(); } break;
 case 'rsub': if (m && m.t === 'reward' && (m.picks[arg] || 0) > 0) { m.picks[arg]--; m.n--; render(); } break;
 case 'rok': if (m && m.t === 'reward' && m.n === 3) { for (var k in m.picks) S.mats[k] += m.picks[k]; S.modal = null; toast('재료 3개를 받았어요!'); proceed(); } break;
 case 'errand':
  var e = ERRANDS[S.errandN % ERRANDS.length], cards = [e.ans], pool = MATS.map(function (x) { return x.id; }).filter(function (x) { return x !== e.ans; });
  while (cards.length < 3) { cards.splice(Math.floor(rnd() * (cards.length + 1)), 0, pool.splice(Math.floor(rnd() * pool.length), 1)[0]); }
  S.modal = { t: 'errand', i: S.errandN, cards: cards, msg: '', paid: false }; render(); break;
 case 'epick':
  if (m && m.t === 'errand' && !m.paid) {
   var er = ERRANDS[m.i % ERRANDS.length];
   if (arg === er.ans) { m.paid = true; S.gold += 12; S.errandN++; S.modal = null; toast('정답! 12골드를 받았어요.'); render(); }
   else { m.msg = '그건 ‘' + MAT[arg].n + '’이에요. ' + er.clue; render(); }
  } break;
 case 'codex': S.modal = { t: 'codex' }; render(); break;
 case 'close': S.modal = null; render(); break;
 case 'rm': S.rm = !S.rm; render(); break;
 case 'restart': S.modal = { t: 'confirm' }; render(); break;
 case 'restartok': S = newState(S.rm); S.phase = 'name'; render(); break;
 case 'spot': spotlight(+arg); break;
 case 'tour': S.tour = true; S.spot = null; render(); break;
 case 'freestart': S.mode = 'free'; S.phase = 'play'; S.order = null; S.sw = null; S.choices = null; S.result = null; render(); break;
 }
}
function spotlight(i) {
 var w = S.works[i]; var slots = SLOTS.filter(function (s) { return w[s]; });
 var token = ++spotlight.tk; S.spot = { i: i, slots: slots, step: reduced() ? -1 : 0 }; render();
 if (reduced()) return;
 slots.forEach(function (s, n) { if (n > 0) setTimeout(function () { if (spotlight.tk === token && S.spot) { S.spot.step = n; render(); } }, n * 1700); });
}
spotlight.tk = 0;

document.addEventListener('click', function (e) {
 var t = e.target.closest ? e.target.closest('[data-act]') : null; if (!t || t.disabled) return;
 dispatch(t.dataset.act, t.dataset.arg);
});
document.addEventListener('keydown', function (e) {
 var tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) { if (e.key === 'Enter') { if (S.modal && S.modal.t === 'name') dispatch('deliverok'); else if (S.phase === 'name') dispatch('start'); } return; }
 if (e.key === 'Escape' && S.modal && S.modal.t !== 'done' && S.modal.t !== 'reward') { dispatch('close'); return; }
 if (S.modal || S.phase !== 'play' || e.ctrlKey || e.metaKey || e.altKey) return;
 if (/^[1-8]$/.test(e.key)) { dispatch('pick', MATS[+e.key - 1].id); }
 else if (e.key === 'e' || e.key === 'E') { if (tg && tg.tagName === 'BUTTON') return; enhance(); }
 else if (e.key === 'd' || e.key === 'D') { if (tg && tg.tagName === 'BUTTON') return; startDeliver(); }
});

S = newState(); render();
window.Game = { get S() { return S; }, dispatch: dispatch, setRng: function (f) { rnd = f; }, MAT: MAT, info: info, evalOrder: evalOrder, swordSVG: swordSVG, STORY: STORY, newSword: newSword, render: render, price: price, enhCost: enhCost, genChoices: genChoices };
})();
