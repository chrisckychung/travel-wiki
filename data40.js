/* 2026-12-26 전체 재검수에서 고친 것 */
{
const c = id => C.find(x => x.id === id), S = (t, u) => [t, u];
const D = (id, lv, t, src) => { DONT[id][0] = lv; DONT[id][1] = t; DONT[id][2] = src; };
/* 전자담배: 2026년에 법이 바뀐 나라 */
D('tj', 'S', '2026년 10월에 들여오고 파는 것을 막는 법이 생겼어요. 외국인은 자기가 쓸 것은 된다는 현지 보도가 있지만, 두고 가는 편이 안전해요.', [S('아시아플러스 (2026-12-25)', 'https://asiaplus.news/2026/12/25/ot-vejpov-do-staryh-avtomobilej-kakie-ogranicheniya-vveli-v-tadzhikistane/'), S('뉴스바이 (2026-10-21)', 'https://news.by/news/v_mire/v-tadzhikistane-vveli-polniy-zapret-na-proizvodstvo-import-i-prodazhu-veypov')]);
D('bd', 'S', '2026년 4월에 막는 법이 없어졌어요. 하지만 공항 세관 안내에는 막는다는 내용이 남아 있어요. 두고 가는 편이 안전해요.', [S('프로톰알로 (방글라데시 신문)', 'https://en.prothomalo.com/bangladesh/foeopf6uqu'), S('스모킹에어포츠 (방글라데시)', 'https://smokingairports.com/countries/bangladesh')]);
D('mn', 'S', '2027년 1월 1일부터 과일 향 같은 향이 든 전자담배는 들여오거나 팔지 못해요. 담배 향은 괜찮아요. 실내에서는 피우지 않아요.', [S('세계보건기구 (몽골 담배법)', 'https://extranet.who.int/fctcapps/fctcapps/fctc/kh/TIInterference/news/mongolia-strengthens-tobacco-control-through-legislative'), S('몽골 위클리 (2026-10-30)', 'https://mongolia.robertritz.com/weekly/mongolia-weekly-chinese-repairs-cut-oyu-tolgoi-exports-parliament-bans-flavored-vapes/')]);
D('cl', 'O', '2025년 5월부터 담배처럼 관리하고 18세부터 살 수 있어요. 담배를 못 피우는 곳에서는 전자담배도 안 돼요.', [S('범미보건기구 (칠레)', 'https://www.paho.org/es/noticias/20-5-2025-opsoms-chile-destaca-ley-que-regula-vapeadores-considera-hito-sanitario'), S('더클리닉 (2026-03)', 'https://www.theclinic.cl/2026/03/04/salud-lidera-fiscalizaciones-por-uso-de-vapers-en-espacios-publicos-revisa-aqui-los-lugares-restringidos-y-cuanto-se-arriesga-de-multa/')]);
D('pe', 'O', '18세부터 살 수 있어요. 실내, 일터, 대중교통에서는 전자담배도 피우면 안 돼요.', [S('엘페루아노 (페루 관보)', 'https://www.elperuano.pe/noticia/257512-tabaco-y-vapeo-regulados-en-peru-conoce-la-nueva-ley-n-32159-y-sus-restricciones-clave')]);
D('bo', 'O', '담배처럼 관리해요. 담배를 못 피우는 곳에서는 전자담배도 안 돼요.', [S('토바코컨트롤로스 (볼리비아)', 'https://www.tobaccocontrollaws.org/legislation/bolivia/e-cigarettes/regulatory-framework'), S('세계 담배 피해 줄이기 자료 (볼리비아)', 'https://gsthr.org/countries/profile/bol/e_cigarettes/')]);
D('tr', 'S', '팔거나 들여오는 것은 막혀 있지만, 어른이 쓰던 기기 한 대와 액상 30ml까지는 가져갈 수 있어요. 넘으면 공항에서 맡아 둬요.', [S('튀르키예 관세 규정 (토바코컨트롤로스)', 'https://www.tobaccocontrollaws.org/laws/circular-no-7-turkey'), S('스모킹에어포츠 (튀르키예)', 'https://smokingairports.com/countries/turkey')]);
D('np', 'S', '들여오는 것을 막다가 2025년에 법원이 풀라고 했어요. 공항에서 어떻게 하는지는 분명하지 않으니 떠나기 전에 다시 확인해요. 사람이 많은 곳에서는 피우지 않아요.', [S('네팔리타임스', 'https://nepalitimes.com/vape-ban-overturned'), S('스모킹에어포츠 (네팔)', 'https://smokingairports.com/countries/nepal')]);
D('za', 'S', '여행자가 가져와도 된다는 안내도, 안 된다는 안내도 없어요. 새 담배법을 만드는 중이니 떠나기 전에 다시 확인해요.', [S('스모킹에어포츠 (남아공)', 'https://smokingairports.com/countries/south-africa'), S('비즈니스테크 (2026-08)', 'https://businesstech.co.za/news/government/870154/strict-new-smoking-laws-for-south-africa-step-closer/')]);
D('ae', 'S', '어른은 살 수 있지만, 여행자가 얼마나 가져갈 수 있는지는 공식 안내가 없어요. 대마 성분이 든 액상은 처벌받아요. 실내에서는 피우지 않아요.', [S('스모킹에어포츠 (아랍에미리트)', 'https://smokingairports.com/countries/united-arab-emirates')]);
D('ma', 'O', '여행자가 쓰는 것을 막는 법은 없다는 자료가 있어요. 금연 구역에서는 피우지 않아요.', [S('세계 담배 피해 줄이기 자료 (모로코)', 'https://gsthr.org/countries/profile/mar/e_cigarettes/')]);
D('ke', 'O', '아직 전자담배만 따로 막는 법은 없어요. 규제하는 법을 국회에서 다루고 있으니 떠나기 전에 다시 확인해요. 금연 구역에서는 피우지 않아요.', [S('올아프리카 (2026-12-01)', 'https://allafrica.com/stories/202612010082.html')]);
D('zm', 'O', '아직 전자담배만 따로 막는 법은 확인되지 않았어요. 새 담배법이 국회를 지났으니 떠나기 전에 다시 확인해요. 금연 구역에서는 피우지 않아요.', [S('세계 담배 피해 줄이기 자료 (잠비아)', 'https://gsthr.org/countries/profile/zmb/2/'), S('토크아프리카 (잠비아 담배법)', 'https://www.talkafrica.co.ke/?p=36643')]);
D('na', 'O', '전자담배를 따로 막는 법은 없다는 자료가 있어요. 규제하는 법을 준비하고 있어요. 금연 구역에서는 피우지 않아요.', [S('세계 담배 피해 줄이기 자료 (나미비아)', 'https://gsthr.org/countries/profile/nam/e_cigarettes/'), S('토바코리포터 (2026-04)', 'https://tobaccoreporter.com/2026/04/16/namibia-moves-to-tighten-regs-on-vapes-alternative-products/')]);
D('bw', 'O', '여행자가 자기가 쓸 것은 가져갈 수 있다는 자료가 있어요. 금연 구역에서는 피우지 않아요.', [S('세계 담배 피해 줄이기 자료 (보츠와나)', 'https://gsthr.org/countries/profile/bwa/e_cigarettes/')]);
DONT.at[1] = '자기가 쓸 것은 가져갈 수 있어요. 한 번 쓰고 버리는 제품은 2026년에 금지하는 법이 나왔어요. 실내와 대중교통에서는 피우지 않아요.';
DONT.at[2] = [DONT.at[2], S('오스트리아 정부 (담배법 개정)', 'https://www.oesterreich.gv.at/de/Gesetzliche-Neuerungen/Bundesgesetzblatt/tnrsg-aenderung')];
DONT.ch[1] = '자기가 쓸 것은 가져갈 수 있어요. 한 번 쓰고 버리는 제품은 제네바와 발레 등에서 팔지 못해요. 실내와 대중교통에서는 피우지 않아요.';
DONT.ch[2] = [...(Array.isArray(DONT.ch[2][0]) ? DONT.ch[2] : [DONT.ch[2]]), S('스위스인포', 'https://www.swissinfo.ch/eng/swiss-politics/sale-of-disposable-e-cigarettes-banned-in-the-canton-of-geneva/89921312'), S('스위스 연방 보건청', 'https://www.bag.admin.ch/de/verkaufsverbot-fuer-elektronische-einwegzigaretten')];
DONT.uk[3].push(['2027년 1월 1일부터 2009년 1월 1일이나 그 뒤에 태어난 사람에게는 담배를 팔지 않아요.', S('위키백과: 영국 담배·전자담배법 2026', 'https://en.wikipedia.org/wiki/Tobacco_and_Vapes_Act_2026')]);
c('tr').b.ban[0] = c('tr').b.ban[0].replace('전자담배 규정은 떠나기 전에 확인해요.', '전자담배는 쓰던 기기 한 대까지예요.');
c('tr').b.ban[1] = [...(Array.isArray(c('tr').b.ban[1][0]) ? c('tr').b.ban[1] : [c('tr').b.ban[1]]), S('튀르키예 관세 규정 (토바코컨트롤로스)', 'https://www.tobaccocontrollaws.org/laws/circular-no-7-turkey')];
/* 글 다듬기 */
c('tr').b.holiday[0] = '2027년 라마단은 2월 8일쯤 시작해 3월 8일쯤 끝나요. 낮에는 사람들 앞에서 먹거나 담배를 피우지 않아요. 끝나면 며칠 쉬는 명절이 이어져요.';
c('es').b.holiday[0] = c('es').b.holiday[0].replace('4월 13~18일로 알려졌어요', '4월 13~18일이에요');
c('es').b.holiday[1].push(S('안달루시아 안내 (세비야 축제)', 'https://www.andalucia.com/node/6394'));
c('ph').note = '다바오에는 대사관 직원이 일하는 공관이 없고 명예영사관만 있어요. 급하면 911과 마닐라 대사관 긴급전화를 써요.';
/* 카트만두는 특별여행주의보라 추천하지 않아요 */
c('np').place = c('np').place.filter(p => p[0] !== '보다나트');
/* 짐 싸기: 빠져 있던 나라 */
const add = (g, n, ids) => { const it = PACK.flatMap(x => x[1]).find(x => x[0] === n), has = it[2].split(' '); it[2] = [...has, ...ids.split(' ').filter(i => !has.includes(i))].join(' '); };
add(0, '무릎을 가리는 옷', 'la kh mm eg ma jo ae qa in np lk bd mv tm gr ge il tz');
add(0, '깨끗한 달러 지폐', 'tm mm zw kh np');
add(0, '모기 기피제', 'la');
const no = n => NOPACK.find(x => x[0] === n);
no('전자담배')[2] = Object.keys(DONT).filter(i => DONT[i][0] === 'X').join(' ');
no('드론')[1] = '허가 없이 가지고 들어가면 빼앗기거나 처벌받을 수 있어요';
no('드론')[2] = 'eg ma jo uz tj mm et';
no('술과 돼지고기')[1] = '공항에서 짐을 검사해 못 들어가게 해요';
no('술과 돼지고기')[2] = 'mv qa';
/* 추천·코스에서 나라 화면으로 바로 가기 */
for (const m of REC) for (const r of m) if (!r[5]) r[5] = { '쿠스코': 'pe', '리우데자네이루': 'br' }[r[1]] || '';
for (const l of LOVE) if (!l.c) l.c = { l11: 'mv', l16: 'is' }[l.id] || '';
for (const f of FAM) if (!f.c) f.c = 'us'; /* 괌·사이판은 미국 화면에 공관이 있어요 */
FAC.gmp.post.find(x => /면세점/.test(x[0]))[1] = '출국심사를 마치고 들어간 뒤에 있어요';
c('bd').b.ban[2] = '술은 신고해야 하고, 돼지고기는 가져가지 않아요. 전자담배도 두고 가는 편이 안전해요.';
}
