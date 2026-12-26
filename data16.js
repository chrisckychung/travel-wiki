/* 인터넷·앱과 예절 1차 확인 (2026-12-26) */
{
const S = (n, u) => [n, u], P = (id, k, t, s, e) => { C.find(c => c.id === id).b[k] = [t, s, e]; }, ES = '유심이나 이심을 미리 준비해요. 여러 나라를 돌면 유럽에서 함께 쓰는 것으로 골라요. 길 찾기는 구글 지도로 해요.';
const FN = S('TravelAwaits', 'https://www.travelawaits.com/2996074/best-ridesharing-apps-international-travel/'), AI = S('Airalo', 'https://www.airalo.com/blog/european-travel-apps'), AF = S('Airalo (프랑스어)', 'https://www.airalo.com/fr/blog/meilleures-applications-de-reservation-taxi-en-voyage'), BE = S('Bento', 'https://www.bento.travel/apps/bolt'), TR = S('Trafalgar', 'https://www.trafalgar.com/real-word/european-culture-tips/'), GT = S('Gamin Traveler', 'https://www.gamintraveler.com/?p=273977');
P('uk', 'net', '택시 앱은 프리나우(FREENOW)와 우버를 써요.', [FN, AI], ES);
P('de', 'net', '택시 앱은 프리나우(FREENOW)를 많이 써요. Taxi.eu도 돼요.', [FN, AF], ES);
P('es', 'net', '택시 앱은 프리나우(FREENOW)와 캐비파이(Cabify)를 많이 써요.', [FN, AI], ES);
P('it', 'net', '택시 앱은 프리나우(FREENOW)를 써요.', FN, ES);
P('fr', 'net', '택시 앱은 프리나우(FREENOW)와 우버를 써요.', [FN, AI], ES);
P('pl', 'net', '택시 앱은 프리나우(FREENOW)를 써요.', FN, ES);
P('at', 'net', '택시 앱은 프리나우(FREENOW)와 Taxi.eu를 써요.', [FN, AF], ES);
P('gr', 'net', '택시 앱은 프리나우(FREENOW)를 써요. 볼트(Bolt)는 되는 곳과 안 되는 곳이 있어요.', [FN, BE], ES + ' 섬에서는 앱이 안 되는 곳이 많아요.');
P('ch', 'net', '택시 앱은 Taxi.eu를 써요.', AF, ES);
P('dk', 'net', '택시 앱은 Taxi.eu를 써요.', AF, ES);
P('cz', 'net', '차는 우버와 볼트(Bolt)로 불러요. 한국 번호와 한국 카드로도 가입할 수 있어요.', S('체코 (Expat Focus)', 'https://www.expatfocus.com/czech-republic/guide/czech-republic-taxis-and-ride-hailing-services'), ES);
P('pt', 'net', '차는 우버와 볼트(Bolt)로 불러요. 한국 번호와 한국 카드로도 쓸 수 있어요.', S('포르투갈 (Expat Focus)', 'https://www.expatfocus.com/?p=25631'), ES);
P('hu', 'net', '차는 볼트(Bolt)로 불러요. 앱에 나온 값은 어림이고, 실제로는 차 안의 미터기 값대로 내요.', BE, ES);
P('hr', 'net', '차는 볼트(Bolt)와 우버로 불러요. 두 앱의 값을 견줘 봐요.', BE, ES);
P('ae', 'net', '카카오톡, 왓츠앱, 페이스타임 같은 앱으로 거는 전화가 막혀요. 글자 메시지는 돼요. 막힌 앱을 쓰려고 우회 앱(VPN)을 쓰면 법에 걸릴 수 있어요.', [S('Windscribe 나라별 인터넷 제한', 'https://windscribe.com/censormap/united-arab-emirates'), S('Gizmodo', 'https://gizmodo.com/best-vpn/unblock-facetime-uae')], '카카오톡 전화도 막힐 수 있으니 떠나기 전에 가족에게 알려요. 유심이나 이심을 미리 준비해요.');
P('qa', 'net', '왓츠앱, 페이스타임 같은 앱으로 거는 전화가 막히거나 끊겨요. 글자 메시지는 돼요.', S('Gizmodo', 'https://gizmodo.com/best-vpn/unblock-facetime-qatar'), '카카오톡 전화도 막힐 수 있어요. 유심이나 이심을 미리 준비해요.');
P('tm', 'net', '유튜브, 인스타그램, 페이스북, 왓츠앱, 텔레그램이 거의 안 돼요. 허가받지 않은 우회 앱(VPN)을 쓰면 벌금을 내거나 경찰 조사를 받을 수 있어요.', S('Windscribe 나라별 인터넷 제한', 'https://windscribe.com/censormap/turkmenistan'), '카카오톡도 안 될 수 있으니 떠나기 전에 가족에게 알려 두세요.');
P('np', 'net', '카트만두 공항에서 엔셀(Ncell) 여행자 유심이나 이심을 사요. 여권 원본이 필요해요. 여권 사진도 한 장 챙기면 빨라요.', [S('Ncell', 'https://www.ncell.com.np/en/individual/tourist-sim'), S('Nepal Traveller (2026)', 'https://nepaltraveller.com/sidetrack/3398')], '산에서는 와이파이에 돈을 따로 내요. 차는 파타오(Pathao) 앱으로 불러요.');
P('lk', 'net', '콜롬보 공항에서 세관을 나오면 다이얼로그(Dialog)나 모비텔(SLT-Mobitel)의 여행자 유심을 살 수 있어요. 여권이 필요해요.', S('Pickyourtrail', 'https://pickyourtrail.com/blog/sri-lanka-sim-card-for-tourists'), '차는 픽미(PickMe) 앱으로 불러요.');
P('fr', 'manner', '가게에 들어가면 “봉주르” 하고 먼저 인사해요. 성당에서는 어깨를 가리고 모자를 벗고 조용히 해요. 도시에서 수영복 차림으로 다니지 않아요.', S('프랑스 문화 안내 (Hello Travel)', 'https://www.travelwithhello.com/blog/france-cultural-guide'));
P('it', 'manner', '성당에서는 어깨와 무릎을 가려요. 바티칸은 특히 엄격해요. 얇은 스카프를 챙기면 편해요.', [S('Travellizy', 'https://journal.travellizy.com/en/post/european_culture'), GT], '카푸치노는 아침에 마시는 음료로 여겨요.');
P('es', 'manner', '저녁은 밤 9시쯤 먹어요. 오후 1시부터 4시까지 문을 닫는 가게가 많아요.', [S('Travellizy', 'https://journal.travellizy.com/en/post/european_culture'), S('Gamin Traveler', 'https://www.gamintraveler.com/?p=275426')], '성당에서는 어깨와 무릎을 가려요.');
P('de', 'manner', '빨간불에는 차가 없어도 건너지 않아요. 약속 시간을 잘 지켜요. 일요일에는 가게가 거의 닫고, 시끄러운 일을 하지 않아요.', [TR, S('AOL', 'https://www.aol.com/lifestyle/13-countries-where-tourist-offensive-100048882.html'), GT], '건배할 때 눈을 봐요.');
P('ch', 'manner', '약속 시간을 잘 지켜요.', GT, '밤 10시부터는 조용히 해요. 쓰레기를 나눠 버려요.');
P('at', 'manner', '일요일에는 가게와 슈퍼가 거의 닫아요. 필요한 것은 토요일에 사 둬요.', GT, '음악회에서는 휴대폰을 끄고, 곡이 다 끝난 뒤 박수를 쳐요.');
P('pt', 'manner', '가게나 식당에 들어가면 “봉 디아”(아침), “보아 타르드”(오후) 하고 먼저 인사해요.', S('Trafalgar', 'https://www.trafalgar.com/real-word/?p=886491'), '식당에서 먼저 나온 빵과 올리브는 공짜가 아니에요. 안 먹으면 돌려보내도 돼요.');
P('kh', 'manner', '앙코르 유적에서는 어깨와 무릎을 가려요. 유적을 만지거나 올라가지 않아요. 스님을 찍기 전에 먼저 물어보고, 여성은 스님에게 손대거나 가까이 앉지 않아요. 남의 머리를 만지지 않아요.', [S('앙코르 관리 기관', 'https://www.angkorenterprise.gov.kh/en/visitor-code-of-conduct'), S('Culture Trip', 'https://theculturetrip.com/asia/cambodia/siem-reap/articles/11-rules-you-must-follow-when-visiting-angkor-wat'), S('Frommers', 'https://www.frommers.com/destinations/cambodia/in-depth/etiquette/')]);
P('mm', 'manner', '남의 머리를 만지지 않고, 발바닥을 사람이나 불상 쪽으로 두지 않아요. 여성은 스님에게 손대지 않아요. 공항, 역, 은행, 군 시설은 찍지 않아요.', S('Wendy Wu Tours', 'https://help.wendywutours.com.au/knowledge/travel-with-consideration-southeast-japan'), '사원에서는 신발과 양말을 벗어요.');
P('np', 'manner', '물건은 오른손이나 두 손으로 주고받아요. 발로 사람이나 물건을 건드리지 않아요. 사원과 집에서는 신발을 벗고 팔다리를 가려요. 가죽 물건은 사원에 못 가지고 들어가는 곳이 많아요.', [S('네팔관광청', 'https://trade.ntb.gov.np/travel-essentials/cultural-etiquette'), S('Rough Guides', 'https://roughguides.com/nepal/customs-etiquette'), S('IGLTA', 'https://www.iglta.org/blog/post/cultural-dos-and-donts-while-in-nepal/')], '탑과 사원은 시계 방향으로 돌아요.');
P('in', 'manner', '먹고 건넬 때는 오른손을 써요. 사원과 모스크에서는 신발을 벗어요. 바라나시의 화장터는 찍지 않아요. 노출이 적은 옷을 입어요.', [S('Rough Guides', 'https://www.roughguides.com/destinations/asia/india/culture-etiquette'), S('Rough Guides', 'https://roughguides.com/india/culture-etiquette')]);
P('lk', 'manner', '불상을 등지고 사진을 찍지 않아요. 부처 그림이 있는 옷을 입지 않고, 부처 문신은 가려요. 보이면 입국을 거절당한 사람도 있어요. 먹고 건넬 때는 오른손을 써요.', S('Natural Habitat', 'https://www.nathab.com/know-before-you-go/asia-the-pacific/sri-lanka/cultural-dos-and-donts?lid=dybm38grgelo'), '절에서는 신발과 모자를 벗고 어깨와 무릎을 가려요.');
}
