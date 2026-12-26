/* 전체 다시 보기 2차 (2026-12-26): 나라별 글을 다 읽고 틀린 것·지난 규정·서로 다른 말 고치기 */
{
const S = (n, u) => [n, u], G = id => C.find(x => x.id === id);
const B = (id, k, t, s, e) => { const b = G(id).b; const o = b[k]; b[k] = [t || o[0], s || o[1]]; const x = e === undefined ? o[2] : e; if (x) b[k][2] = x; };
/* 새로 생긴 입국신고 */
B('vn', 'entry', '비자 없이 45일까지 머물 수 있어요. 여권은 6개월 넘게 남아야 해요. 더 오래 있으려면 떠나기 전에 90일짜리 전자비자를 받아요. 2026년 4월부터 온라인 입국신고가 생겼어요. 호치민(떤선녓) 공항에서 먼저 시작했고, 하노이와 다낭도 한다고 안내한 곳이 있어요. 무료이고 도착 72시간 전부터 써요.', [G('vn').b.entry[1], S('주베트남 싱가포르 대사관', 'https://hanoi.mfa.gov.sg/mission-updates/pre-arrival-declaration-for-foreign-travellers-entering-vietnam/'), S('EY 이민 소식 (2026-04)', 'https://globaltaxnews.ey.com/news/2026-0880-vietnam-announces-pre-entry-declaration-requirement-at-tan-son-nhat-international-airport')].flatMap(x => Array.isArray(x[0]) ? x : [x]));
G('vn').form = ['베트남 입국신고', 'https://prearrival.immigration.gov.vn/'];
B('cn', 'entry', '관광, 출장, 친지 방문은 비자 없이 30일까지 머물 수 있어요. 2028년 12월 31일까지 이어져요. 일하거나 공부하려면 비자가 필요해요. 입국카드는 떠나기 전에 온라인으로 무료로 써요. 못 썼으면 공항에서 QR 코드나 종이로 써도 돼요. 돈을 받는 가짜 사이트가 있어요.', [G('cn').b.entry[1], S('중국 국가이민관리국', 'https://en.nia.gov.cn/n147418/n147463/c191530/content.html'), S('상하이시', 'https://english.shanghai.gov.cn/en-CustomsImmigration/20251112/c90227e252884a949f2091c37a0818ac.html')].flatMap(x => Array.isArray(x[0]) ? x : [x]));
G('cn').form = ['중국 입국카드', 'https://s.nia.gov.cn/ArrivalCardFillingPC/'];
B('lk', 'entry', '전자여행허가(ETA)를 떠나기 전에 꼭 받아요. 2026년 5월 25일부터 한국 사람은 무료예요. 신청은 그대로 해야 해요. 30일까지 머물 수 있고, 더 있으려면 돈을 내고 늘려요.', [S('스리랑카 ETA 공식', 'https://eta.gov.lk/'), S('비자스뉴스', 'https://visasnews.com/?p=37886')]);
/* 바뀐 규정 */
const cz = G('cz'), dpp = S('프라하 교통공사', 'https://www.dpp.cz/en/fares/penalties-transport-inspectors/surcharge-amount');
cz.must[0] = '표는 타기 전에 기계에 찍어요. 프라하는 표가 없으면 벌금 2,000코루나, 그 자리에서 내면 1,200코루나예요';
B('cz', 'law', cz.b.law[0].replace('대마는 불법이에요.', '대마를 파는 것은 불법이에요. 2026년부터 21세가 넘으면 조금 가지고 있는 것은 봐주지만, 한국 사람은 외국에서 해도 한국 법으로 처벌받아요.'), [cz.b.law[1], S('체코 대마 규정 (2026-01)', 'https://www.expats.cz/czech-news/article/inside-czechia-s-2026-cannabis-laws-how-much-can-you-legally-grow-and-possess')].flatMap(x => Array.isArray(x[0]) ? x : [x]));
B('cz', 'ride', 0, [cz.b.ride[1], dpp].flatMap(x => Array.isArray(x[0]) ? x : [x]));
/* 틀린 것 */
B('no', 'manner', '집에서는 신발을 벗어요. 사우나에는 수영복을 입고 들어가는 곳이 대부분이에요. 예약한 곳의 안내를 먼저 봐요.', [S('노르웨이 관광청 사우나', 'https://www.visitnorway.com/things-to-do/saunas/oslo/')]);
B('hk', 'water', '홍콩 정부는 수돗물을 그대로 마셔도 된다고 안내해요. 낡은 건물은 물탱크와 수도관 때문에 끓여 마시는 사람이 많아요. 걱정되면 끓이거나 병에 든 물을 마셔요.', [S('홍콩 정부 수돗물', 'https://www.gov.hk/en/residents/environment/water/water/drinkingwater.htm')], '');
B('fr', 'toilet', '파리에는 공짜 무인 화장실이 400개 넘게 있어요. 대부분 아침 6시부터 밤 10시까지 열어요. 고장 난 곳도 있으니 미술관과 카페에서도 미리 다녀와요. 기차역 화장실은 돈을 받는 곳이 있어요.', [S('파리 관광청 화장실', 'https://parisjetaime.com/eng/article/free-and-adapted-automatic-public-toilets-in-paris-a239'), S('파리시', 'https://www.paris.fr/en/pages/paris-modernizes-its-435-public-toilets-27250')]);
B('uk', 'toilet', '런던 킹스크로스, 에든버러처럼 큰 기차역 20곳의 화장실은 공짜예요. 다른 회사가 맡은 역과 버스 터미널은 돈을 받는 곳이 있어요. 큰 박물관 화장실도 쓸 수 있어요.', [S('네트워크 레일', 'https://www.networkrail.co.uk/stories/free-toilets-at-britains-biggest-railway-stations/')]);
{ const p = COST.uk.pay, i = p.findIndex(x => Array.isArray(x) && x[0].startsWith('기차역과 버스')); p[i][0] = '작은 기차역과 버스 터미널 화장실은 돈을 받는 곳이 있어요. 큰 역은 대부분 공짜예요.'; }
{ const p = G('pt').place.find(x => x[0] === '벨렝 탑'); p[2] = '강가에 선 하얀 옛 탑. 하루에 들어가는 사람 수가 정해져 있어 시간을 예약해요.'; }
/* 화면마다 말이 달랐던 것 */
B('id', 'ban', '마약은 사형까지 가능해요. 대마 성분(CBD)이 든 제품과 전자담배 액상은 불법이에요. 대마가 없는 전자담배도 막는 방안을 정부가 검토하고 있으니 떠나기 전에 확인해요. 고기와 식물은 신고해야 할 수 있어요.');
/* 지나친 말 */
B('us', 'tip', G('us').b.tip[0].replace('식당에서는 15~22%,', '식당에서는 거의 모두 15~22%를 주고,').replace(' 안 주면 큰 실례예요.', ''));
/* 어느 돈을 쓰는지가 먼저 */
const DCC = ' 카드 기계나 현금지급기가 원화로 낼지 물으면 꼭 그 나라 돈을 골라요. 원화를 고르면 더 비싸요.';
const M = (id, cur, e) => B(id, 'money', cur + DCC, 0, e);
M('us', '달러(USD)를 써요.', '카드가 거의 다 돼요. 가게에 붙은 값에는 세금이 빠져 있어서 계산할 때 더 나와요.');
M('uk', '파운드(GBP)를 써요. 유로가 아니에요.', '작은 가게까지 카드가 되는 곳이 많아요.');
M('ca', '캐나다달러(CAD)를 써요.', '카드가 거의 다 돼요. 붙은 값에는 세금이 빠져 있어요.');
B('ca', 'tip', '식당에서는 15~22%를 줘요. 거의 모두 주니 예산에 넣어요.');
M('nz', '뉴질랜드달러(NZD)를 써요.', '카드를 대고 내는 곳이 많고 수수료가 붙기도 해요.');
M('mx', '페소(MXN)를 써요.', '큰 곳은 카드가 되고 시장과 버스에서는 현금이 필요해요. 현금지급기는 은행 안에 있는 것을 써요.');
M('hu', '포린트(HUF)를 써요. 유로가 아니에요.', '카드가 되는 곳이 많아요.');
M('pl', '즈워티(PLN)를 써요. 유로가 아니에요.', '카드가 되는 곳이 많아요. 환전은 “칸토르(Kantor)”에서 해요.');
/* 팁: 이스라엘은 안 들어 있는 곳이 더 많음 */
B('il', 'tip', '식당에서는 10~15%를 줘요. 봉사료가 이미 들어 있는 곳도 있으니 계산서를 먼저 봐요.', [S('댄 호텔 이스라엘 팁 안내', 'https://www.danhotels.com/Blog/tipping-in-israel-who-when-and-how-much-to-tip/'), S('이스라엘21c', 'https://www.israel21c.org/?p=132964')]); TIP.il[0] = 1;
COST.il.add = ['계산서에 “봉사료 별도(service not included)”라고 적혀 있으면 팁을 따로 내요.'];
{ const a = COST.hk.add, i = a.findIndex(x => Array.isArray(x) && x[0].startsWith('식당 봉사료')); a[i] = ['봉사료 10%를 더 받는 식당이 많아요. 계산서를 봐요.', a[i][1]]; COST.hk.free = COST.hk.free.map(x => x === '지하철역과 쇼핑몰 화장실은 공짜예요.' ? '쇼핑몰 화장실은 공짜예요. 지하철역에는 화장실이 없는 곳도 있어요.' : x); }
B('my', 'ban', '마약은 조금도 봐주지 않아요. 태형이나 사형까지 가능해요. 전자담배는 판매를 막은 주가 있고 나라 전체에서 막는 법도 준비 중이에요. 담배 규정은 떠나기 전에 세관 안내를 확인해요.', [G('my').b.ban[1], DONT.my[2]].flatMap(x => Array.isArray(x[0]) ? x : [x]));
/* 짐 싸기: 나라 목록이 옛날 것이라 빠진 나라가 많았음. 나라 글에서 바로 가져오게 */
{ const ids = f => C.filter(f).map(x => x.id).join(' ');
  NOPACK.find(x => x[0] === '전자담배')[2] = ids(x => DONT[x.id] && (DONT[x.id][0] === 'X' || DONT[x.id][0] === '?'));
  const f = n => PACK.flatMap(x => x[1]).find(x => x[0] === n), a = f('콘센트 어댑터');
  a[1] = '나라마다 구멍 모양이 달라요. 나라 화면의 콘센트를 봐요'; a[2] = ids(x => /어댑터/.test(x.b.plug[0]));
  f('모기 기피제')[2] = ids(x => /모기|뎅기|말라리아/.test(x.b.health[0] + (x.b.health[2] || '')) || 'ph th sg my id bn vn'.split(' ').includes(x.id));
}
}
