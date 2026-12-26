/* 2026-12-26 물값·봉투값·화장실·팁·교통을 다시 찾아 고친 것 */
{
const c = id => C.find(x => x.id === id), S = (t, u) => [t, u], arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const src = (o, k, ...s) => { const a = arr(o[k]).slice(); for (const x of s) if (!a.some(y => y[1] === x[1])) a.push(x); o[k] = a; };
const R = (id, k, a, b) => { const f = c(id).b[k]; if (!f[0].includes(a)) throw Error('data42 ' + id + k + a); f[0] = f[0].replace(a, b); };
const I = (id, g, re) => { const i = COST[id][g].findIndex(x => re.test(x[0])); if (i < 0) throw Error('data42 ' + id + re); COST[id][g][i] = COST[id][g][i].slice(); return COST[id][g][i]; };
const kg = '2026년 1월 1일부터 식당이 봉사료를 따로 받지 못해요.';
R('kg', 'tip', '식당이 봉사료를 따로 받지 못하게 하는 규정이 2025년 10월에 나왔어요.', kg); I('kg', 'add', /봉사료/)[0] = kg + ' 계산서에 붙어 있으면 물어봐요.';
/* 출처에 없던 말은 빼요 */
c('be').b.water[0] = '수돗물을 마셔도 돼요.';
COST.be.pay = COST.be.pay.filter(x => !/식당 물은/.test(x[0]));
I('au', 'free', /수돗물/)[0] = '술을 파는 곳에서 수돗물을 공짜로 줘야 하는 주가 많아요. 주마다 조금 달라요.';
I('my', 'pay', /비닐봉투/)[0] = '비닐봉투 값을 받는 지역이 있어요. 장바구니를 챙겨요.';
{ const t = '공중화장실은 도시에서 1~2볼리비아노쯤이고, 우유니 소금사막처럼 외진 곳은 5볼리비아노까지 받아요.'; I('bo', 'pay', /화장실/)[0] = t; R('bo', 'toilet', '공중화장실은 1~2볼리비아노를 받아요.', t); }
{ const F = S('포더스 이집트', 'https://www.fodors.com/world/africa-and-middle-east/egypt/experiences/news/10-things-to-know-before-you-go-to-egypt'); const a = I('eg', 'pay', /화장실/); a[0] = '화장실을 지키는 사람에게 5파운드 이상 줘요.'; a[1] = [F]; R('eg', 'toilet', '5~10파운드쯤 줘요', '5파운드 이상 줘요'); }
{ const b = I('br', 'add', /봉사료/); b[1] = arr(b[1]).filter(x => !/frommers/.test(x[1])); COST.br.ns = [S('웨스턴유니언 나라별 팁', 'https://westernunion.com/blog/en/global-tipping-guide/')]; }
R('br', 'money', '분홍 물이 든 지폐는 못 쓰는 돈이에요.', '분홍 물이 든 지폐는 훔친 돈일 수 있으니 받지 않아요. 받았으면 은행이나 경찰에 가져가요.');
R('ke', 'toilet', '한 번에 10실링쯤이고 20실링을 받는 곳도 있어요.', '2022년 자료로는 한 번에 10실링쯤이었어요. 지금은 다를 수 있어요.');
R('ma', 'ride', '저녁 8시부터 아침 6시까지는', '저녁 8시나 9시부터 아침까지는');
/* 새로 알게 된 것 */
R('jp', 'ride', '남은 돈은 돌려받지 못하니 조금씩 넣어요.', '180일 동안 쓸 수 있고 남은 돈은 돌려받지 못하니 조금씩 넣어요.'); src(c('jp').b.ride, 1, S('웰컴 스이카 모바일 안내', 'https://www.jrpass.com/blog/welcome-suica-mobile-comes-to-android'));
R('uz', 'ride', '히바는', '표는 60일 전부터 팔고 빨리 없어지니 일찍 사요. 히바는');
R('la', 'ride', '표는 미리 사요.', '표는 7일 전부터 팔아요. 미리 사요.');
R('hr', 'ride', '겨울에는 겨울 타이어가 있어야 해요.', '11월 15일부터 4월 15일까지는 겨울 타이어가 있어야 해요.');
c('tm').b.ride[0] += ' 택시는 흰색과 초록색의 허가받은 차만 타고, 달러를 달라고 하면 불법이에요.'; src(c('tm').b.ride, 1, S('영국 정부 여행안내 (투르크메니스탄)', 'https://www.gov.uk/foreign-travel-advice/turkmenistan/safety-and-security'));
const W = S('위키백과 (병 보증금)', 'https://en.wikipedia.org/wiki/Container-deposit_legislation');
for (const [id, t] of [['at', '일회용 페트병과 캔은 보증금 25센트가'], ['nl', '페트병과 캔은 15~25센트가'], ['hu', '병과 캔은 보증금 50포린트가'], ['hr', '병과 캔은 보증금 10센트가'], ['is', '병과 캔은 보증금 18크로나쯤이'], ['pl', '병과 캔은 보증금이']]) COST[id].pay.push([t + ' 더 붙어요. 돌려주면 받아요.', W]);
}
/* 전자담배, 유심, 예절을 다시 찾아 고친 것 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const G = (n, u) => ['영국 정부 여행 안내', 'https://www.gov.uk/foreign-travel-advice/' + u + '/safety-and-security'];
const V = (id, t, ...s) => { const d = DONT[id] = DONT[id].slice(); d[1] = t; if (s.length) { const a = arr(d[2]).slice(); s.forEach(x => { if (!a.some(y => y[1] === x[1])) a.push(x); }); d[2] = a; } };
const R = (id, k, a, b) => { const f = c(id).b[k]; if (!f[0].includes(a)) throw Error('data42b ' + id + k + a); f[0] = f[0].replace(a, b); };
V('ie', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 한 번 쓰고 버리는 제품은 2027년 1월 24일부터 팔지 못해요.');
V('jp', '니코틴 액상은 팔지 않아요. 내가 쓸 한 달 치(액상 120ml)까지는 가져갈 수 있어요. 길에서는 피우지 않아요.', ['나라별 반입 안내 (2026)', 'https://www.canibringto.com/blog/global-vape-laws-country-comparison-2026']);
V('au', '여행자는 내가 쓸 것으로 기기 2개, 카트리지 20개, 액상 200ml까지만 직접 들고 갈 수 있어요. 외교부는 처벌하는 나라로 안내하니 떠나기 전에 다시 확인해요. 가져가면 입국할 때 신고해요.');
V('no', '니코틴이 든 전자담배와 액상, 가열 담배(아이코스)는 가지고 들어갈 수 없어요. 담배를 끊는 데 쓴다는 의사 증명이 있을 때만 예외예요.');
V('kg', '가지고 들어가는 것도, 사고파는 것도 불법이에요. 세관이 가져가고 벌금을 내거나 붙잡힐 수 있어요.');
V('th', '가지고만 있어도 불법이에요. 가열 담배도 같고, 여행자도 봐주지 않아요. 벌금이 보통 5,000~30,000밧이에요.');
V('mx', '2026년 1월부터 가지고 들어가는 것이 모두 금지예요. 세관이 가져가고 벌금을 낼 수 있어요. 밖에서 피우면 3,000페소까지 벌금이에요.', G('mx', 'mexico'));
V('la', '가지고 들어가는 것, 가지고 있는 것, 피우는 것이 모두 금지예요. 가열 담배와 물담배도 같아요. 벌금이나 징역을 받을 수 있어요.', G('la', 'laos'));
V('sg', '내가 쓸 것이라도 가지고 들어가면 안 돼요. 가져가고 벌금을 내요. 공항에서 숨기면 밀수로 조사받을 수 있어요.', G('sg', 'singapore'));
V('vn', DONT.vn[1], G('vn', 'vietnam'));
V('il', '가져갈 수 있지만 니코틴이 20mg보다 진한 액상은 안 돼요. 공공장소에서는 금연이에요.');
V('mm', '2026년 2월 18일에 모두 막는 명령이 나왔어요. 가지고 들어가는 것, 가지고 있는 것, 피우는 것이 모두 불법이에요.');
V('ke', '자료마다 말이 달라요. 금지라고 적은 곳도 있고, 규제하는 법을 국회에서 다루는 중이라는 보도도 있어요. 두고 가는 편이 안전해요.', ['이시고원 (나라별 전자담배 안내)', 'https://ecigone.co.uk/pages/uk-vaping-abroad-hub']); DONT.ke[0] = 'S';
V('tw', '가지고 들어가는 것도, 피우는 것도 처벌받아요. 외국에서 산 가열 담배(아이코스 등)도 안 되고 벌금이 5만 대만달러부터예요. 대만 공항 면세점에서 산 허가 제품만 200개비까지 돼요.');
V('ch', '자기가 쓸 것은 가져갈 수 있어요. 한 번 쓰고 버리는 제품은 제네바, 발레, 베른, 쥐라에서 금지하는 법이 나왔어요. 실내와 대중교통에서는 피우지 않아요.');
R('hr', 'manner', '스플리트는 약 150유로, 흐바르는 500유로가 넘기도 해요', '스플리트는 300유로까지, 흐바르는 500~600유로까지 내요');
R('hu', 'manner', '수영하는 풀에서는 수영 모자를 써야 해요.', '수영하는 풀에서는 수영 모자를 써야 하는 곳이 있어요.');
R('pl', 'manner', '쌓여 있는 머리카락은 찍지 않아요', '머리카락이 있는 방과 11동 지하는 찍으면 안 돼요');
R('tw', 'manner', '개찰구 안에서는 물도 마시지 않아요.', '노란 선 안에서는 물도 마시지 않아요. 벌금이 1,500~7,500대만달러예요.');
R('gr', 'manner', '벌금이 있어요', '벌금을 900유로까지 내요');
R('ma', 'manner', '모스크는 무슬림이 아니면 거의 못 들어가요.', '모스크는 무슬림이 아니면 거의 못 들어가요. 카사블랑카 하산 2세 모스크는 안내 투어로 들어갈 수 있어요.'); c('ma').b.manner[1] = arr(c('ma').b.manner[1]).concat([['론리플래닛 하산 2세 모스크', 'https://www.lonelyplanet.com/morocco/casablanca/attractions/hassan-ii-mosque/a/poi-sig/1379578/355491']]);
R('in', 'net', '여권과 비자를 보여 줘요.', '여권과 비자를 보여 주고, 묵는 곳 주소도 물어봐요.');
}
