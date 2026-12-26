/* 팁·술·콘센트·입국신고서 확인 (2026-12-26) */
{
const S = (n, u) => [n, u], P = (id, k, t, s, e) => { C.find(c => c.id === id).b[k] = [t, s, e]; }, W = S('위키백과 (나라별 음주 나이)', 'https://en.wikipedia.org/wiki/Legal_drinking_age'), G = (n, p) => S('영국 정부 여행 안내 ' + n, 'https://gov.uk/foreign-travel-advice/' + p + '/safety-and-security'), LA = S('론리플래닛 아시아 팁', 'https://www.lonelyplanet.com/articles/tipping-customs-asia'), WW = (n, p) => S('Wendy Wu Tours ' + n, 'https://help.wendywutours.com.au/knowledge/tipping-' + p), P22 = S('22places', 'https://www.22places.com/world-tipping-guide/'), TC = S('TourCompass', 'https://www.tourcompass.co.uk/blog/tipping-in-asia.htm'), DW = S('영국 정부 (가짜 술 조심)', 'https://travelaware.campaign.gov.uk/spiking-and-methanol-poisoning');
P('id', 'tip', '큰 식당과 호텔은 계산서에 봉사료 5~10%가 들어 있어서 더 주지 않아도 돼요. 봉사료가 없는 마사지 가게에서는 만족하면 2만~5만 루피아, 하루 빌린 차의 기사에게는 5만~10만 루피아쯤 줘요.', S('Bali Holiday Secrets', 'https://www.baliholidaysecrets.com/tipping-in-bali/'));
P('kg', 'tip', '꼭 주지 않아도 돼요. 식당이 봉사료를 따로 받지 못하게 하는 규정이 2025년 10월에 나왔어요. 계산서에 봉사료가 있으면 물어봐요.', [S('The Times of Central Asia (2025-10)', 'https://timesca.com/?p=37726'), LA], '만족하면 5~10%를 주는 사람도 있어요.');
P('tj', 'tip', '식당에서는 꼭 주지 않아도 돼요. 여행사를 끼고 가면 안내원과 기사에게 팁을 주는 것이 보통이에요.', [LA, WW('중앙아시아', 'central-asia')]);
P('tm', 'tip', '식당에서는 꼭 주지 않아도 돼요. 여행사를 끼고 가면 안내원과 기사에게 팁을 주는 것이 보통이에요. 줄 때는 조금만, 조용히 건네요.', [LA, WW('중앙아시아', 'central-asia'), S('World Travel Guide', 'https://www.worldtravelguide.net/guides/asia/turkmenistan/history-language-culture')]);
P('mo', 'tip', '식당 계산서에는 보통 봉사료 10%가 들어 있어서 더 주지 않아도 돼요. 봉사료가 없는 작은 식당에서도 팁을 바라지 않아요.', S('Tripmasters', 'https://www.tripmasters.com/this%20page/12547/cms.aspx'));
P('mn', 'tip', '식당에서는 꼭 주지 않아도 돼요. 며칠을 함께한 안내원과 기사에게는 하루에 각각 10~20달러쯤 권하는 여행사가 있어요.', [S('리더스다이제스트', 'https://www.rd.com/list/tipping-etiquette-around-the-world'), WW('몽골', 'mongolia')]);
P('la', 'tip', '팁 문화가 크지 않지만 주면 고마워해요. 좋은 식당은 봉사료가 계산서에 들어 있는 곳이 많아요. 마사지는 만족하면 1만~2만 킵, 안내원과 기사에게는 값의 10%쯤 줘요.', [S('Tripmasters', 'https://www.tripmasters.com/tipping_in_laos/cms?cms=14155&wF=0&wH=0'), TC]);
P('pl', 'tip', '꼭 줘야 하는 건 아니에요. 만족하면 10%쯤 줘요. 돈을 내며 “고맙습니다”라고 하면 거스름돈을 가지라는 뜻이 되니, 거스름돈을 받은 뒤에 인사해요.', [S('In Your Pocket', 'https://www.inyourpocket.com/poland/warsaw/articles/tipping-tribulations'), S('Careers in Poland', 'https://www.careersinpoland.com/article/customs/a-few-tips-on-tipping-in-poland'), S('SmarterTravel', 'https://smartertravel.com/?p=260802')]);
P('fi', 'tip', '음식값에 봉사료가 들어 있어서 팁을 바라지 않아요.', S('TourRadar', 'https://tourradar.com/days-to-come/?p=11814'));
P('np', 'tip', '큰 식당은 봉사료 10%가 들어 있으니 더 주지 않아도 돼요. 산을 함께 걸은 안내원과 짐꾼에게는 마지막 날 줘요. 안내원은 하루 5~10달러쯤이에요.', [S('Full Time Explorer', 'https://fulltimeexplorer.com/tipping-nepal-guide/'), S('Nepal Trekking Experts', 'https://nepaltrekkingexperts.com/blog/a-complete-guide-for-tipping-in-nepal')]);
P('lk', 'tip', '식당 계산서에 봉사료 5~10%가 들어 있는 곳이 많아요. 없으면 10%쯤 줘요. 안내원과 기사에게는 하루 5달러쯤이에요.', [S('Tripmasters', 'https://www.tripmasters.com/tipping_in_sri_lanka/cms?cms=14093&wF=0&wH=0'), TC]);
P('bd', 'tip', '꼭 줘야 하는 건 아니에요. 식당에서 만족하면 5~10%를 줘요. 길거리 음식과 작은 가게에서는 안 줘도 돼요.', [P22, S('A Social Nomad', 'https://asocialnomad.com/bangladesh/tipping-in-bangladesh/')]);
P('mm', 'tip', '팁 문화가 크지 않아서 식당에서는 안 줘도 돼요.', LA);
P('et', 'tip', '식당에서 5~10%쯤 줘요.', P22);
for (const [i, t, s, e] of [
 ['tw', '18세부터 살 수 있어요.', W, '편의점에서 쉽게 살 수 있어요.'], ['hk', '18세부터 살 수 있어요.', W, '술잔을 두고 자리를 비우지 않아요.'], ['mo', '18세부터 살 수 있어요.', W],
 ['mn', '21세부터 살 수 있어요. 울란바토르에서 매달 1일에 술을 안 팔던 규정은 2022년에 없어졌어요. 선거 날처럼 술을 안 파는 날은 아직 있어요.', [W, S('gogo 몽골', 'https://mongolia.gogo.mn/r/43w3m'), S('TripBase', 'https://www.tripbase.com/drug-laws/mongolia/')]],
 ['de', '맥주와 와인은 16세, 독한 술은 18세부터 살 수 있어요.', W], ['at', '맥주와 와인은 16세, 독한 술은 18세부터 살 수 있어요.', W],
 ['hu', '18세부터 살 수 있어요.', W], ['pt', '18세부터 살 수 있어요.', W], ['nl', '18세부터 살 수 있어요.', W], ['gr', '18세부터예요.', W], ['hr', '18세부터 살 수 있어요.', W], ['mx', '18세부터예요.', W],
 ['pl', '18세부터예요. 길, 공원, 바닷가, 버스와 지하철에서 마시면 벌금이에요. 보통 100즈워티예요. 바르샤바와 크라쿠프처럼 밤에 가게에서 술을 안 파는 도시가 많아요.', [S('Poland.gg', 'https://poland.gg/regulations/drinking-age-poland'), S('Euro Weekly (2026-12)', 'https://euroweeklynews.com/2026/12/12/poland-bans-late-night-alcohol-sales-from-10pm-as-spain-faces-calls-for-similar-restrictions/')]],
 ['dk', '6%까지는 16세, 그보다 센 술은 18세부터 살 수 있어요. 2025년 4월에 바뀐 규정이에요.', S('북유럽복지센터', 'https://nordicwelfare.org/popnad/en/artiklar/hygge-and-beer-danish-alcohol-culture-puts-responsibility-on-the-individual/')],
 ['no', '22%보다 약한 술은 18세, 22%부터는 20세부터 살 수 있어요. 센 술은 정해진 가게(Vinmonopolet)에서만 팔아요. 밖에서 마시는 것은 금지예요.', [W, S('유럽연합 자료', 'https://knowledge4policy.ec.europa.eu/health-promotion-knowledge-gateway/implemented-policies-addressing-harm-alcohol-consumption_en')]],
 ['fi', '22%보다 약한 술은 18세, 그보다 센 술은 20세부터 살 수 있어요. 센 술은 정해진 가게(Alko)에서 팔아요. 30세보다 어려 보이면 신분증을 보자고 해요.', [W, S('유럽연합 자료', 'https://knowledge4policy.ec.europa.eu/health-promotion-knowledge-gateway/implemented-policies-addressing-harm-alcohol-consumption_en')]],
 ['ca', '앨버타, 매니토바, 퀘벡은 18세, 나머지는 거의 19세부터예요.', W, '술 파는 가게가 따로 있는 곳이 많아요.'], ['nz', '18세부터 살 수 있어요.', W, '25세보다 어려 보이면 여권을 보자고 해요.'],
 ['ae', '21세부터예요. 허가받은 호텔, 식당, 클럽에서만 마셔요. 밖에서 마시거나 취해 있으면 처벌받아요. 샤르자에서는 술을 가지고만 있어도 불법이에요.', G('아랍에미리트', 'united-arab-emirates')],
 ['qa', '21세부터예요. 허가받은 호텔, 식당, 바에서만 팔아요. 들어갈 때 신분증 원본을 보여 줘요. 술을 가지고 다니지 않아요.', G('카타르', 'qatar')],
 ['in', '지역마다 18~25세로 달라요. 비하르, 구자라트, 나갈랜드 등은 술이 아예 불법이에요. 구자라트는 외국인이 허가증을 받으면 정해진 가게에서 살 수 있어요.', [W, S('위키백과 (인도 금주)', 'https://en.wikipedia.org/wiki/Alcohol_laws_of_India')]],
 ['np', '18세부터 살 수 있어요.', W, '높은 산에서는 술을 마시지 않아요. 고산병이 심해질 수 있어요.'],
 ['lk', '21세부터예요. 보름날(포야)에는 술을 팔지 않아요. 밖에서 마시는 것도 금지예요.', S('TripBase', 'https://www.tripbase.com/drug-laws/sri-lanka/alcohol/')],
 ['bd', '21세부터예요. 외국인은 허가받은 바에서만 마셔요.', S('위키백과 (방글라데시 술)', 'https://en.wikipedia.org/wiki/Alcohol_in_Bangladesh')],
 ['tm', '21세부터 살 수 있어요.', W, '밖에서 술을 마시거나 취해 있지 않아요.'],
 ['kh', '공짜 술, 상표 없는 병, 너무 싼 술은 마시지 않아요. 가짜 술의 메탄올로 죽는 사고가 있어요. 허가받은 가게에서 뚜껑이 닫힌 병이나 캔을 골라요.', [DW, S('ITIJ', 'https://www.itij.com/latest/long-read/methanol-poisoning-risk-reality')]],
 ['mm', '18세부터 살 수 있어요.', W, '밤에는 밖에서 마시지 않아요.'], ['il', '18세부터예요.', W, '밤 11시 뒤에는 가게에서 술을 팔지 않아요.'], ['et', '21세부터 살 수 있어요. 2019년에 18세에서 올랐어요.', W]
]) P(i, 'drink', t, s, e);
P('mo', 'plug', '220V예요. 홍콩과 같은 네모난 세 구멍(G형)이 많아 어댑터를 챙겨요.', S('CIA 월드 팩트북', 'https://cia.gov/the-world-factbook/about/archives/2023/countries/macau/travel-facts'));
P('tw', 'entry', '종이 입국신고서는 없어졌어요. 도착 전 3일 안에 온라인 입국신고서(TWAC)를 무료로 써요. 못 썼으면 공항에 있는 QR 코드로 써요.', S('대만 이민청', 'https://www.immigration.gov.tw/5475/5478/141457/142068/398041/cp_news'));
}
