export const mapSlug = 'travel-map';

export const routes = [
  { id: 'heritage', prefix: 'A', color: '#8c4825', dash: '7 4', panel: 'city', points: [
    { x: 239, y: 85, slug: 'visiting-guide' },
    { x: 180, y: 111, slug: 'attractions/patuxay-victory-monument' },
    { x: 141, y: 177, slug: 'attractions/wat-sisaket' },
    { x: 160, y: 203, slug: 'attractions/hor-phra-keo' },
  ] },
  { id: 'nature', prefix: 'B', color: '#2c663c', dash: '3 4', panel: 'region', lead: [53, 203], points: [
    { x: 246, y: 172 },
    { x: 232, y: 129 },
    { x: 215, y: 93 },
  ] },
  { id: 'river', prefix: 'C', color: '#246887', dash: '10 5 2 5', panel: 'city', points: [
    { x: 45, y: 148, slug: 'attractions/wat-chan' },
    { x: 113, y: 207, slug: 'attractions/chao-anouvong-park' },
    { x: 74, y: 190 },
  ] },
  { id: 'family', prefix: 'D', color: '#774279', dash: '2 5', panel: 'city', points: [
    { x: 157, y: 48, slug: 'attractions/lao-textile-museum' },
    { x: 177, y: 150, slug: 'attractions/talat-sao-morning-market' },
    { x: 221, y: 209 },
  ] },
  { id: 'countryside', prefix: 'E', color: '#725715', dash: '12 5', panel: 'region', lead: [53, 203], points: [
    { x: 50, y: 92 },
    { x: 108, y: 49 },
    { x: 111, y: 119 },
  ] },
] satisfies {
  id: string;
  prefix: string;
  color: string;
  dash: string;
  panel: string;
  lead?: [number, number];
  points: { x: number; y: number; slug?: string }[];
}[];

type RouteCopy = {
  name: string;
  duration: string;
  advice: string;
  stops: [string, string][];
};
type Copy = {
  title: string;
  heading: string;
  description: string;
  intro: string;
  home: string;
  nav: string;
  map: string;
  city: string;
  region: string;
  capital: string;
  north: string;
  mekong: string;
  note: string;
  details: string;
  tipsTitle: string;
  tips: [string, string][];
  faqTitle: string;
  faq: [string, string][];
  sourcesTitle: string;
  sources: string[];
  routes: RouteCopy[];
};

export const mapSources = [
  'https://www.tourismlaos.org/central-provinces/vientiane-capital/',
  'https://www.tourismlaos.org/2022/03/07/9-things-to-do-in-vientiane-capital/',
  'https://copelaos.org/visit-us/',
  'https://www.tourismlaos.org/central-provinces/bolikhamsai-province/',
  'https://laoparks.la/wp-content/uploads/2025/09/Phou-Khao-Khouay-Prospectus-English-2025.09.03-final.pdf#page=9',
  'https://www.tourismlaos.org/central-provinces/vientiane-province/',
  'https://www.gov.uk/foreign-travel-advice/laos/getting-help',
  'https://www.smartraveller.gov.au/destinations/asia/laos',
  'https://laoevisa.gov.la/info',
  'https://worldweather.wmo.int/en/city.html?cityId=235',
];

export const mapCopy = {
  en: {
    title: 'Vientiane Travel Map from Pha That Luang | 5 Routes',
    heading: 'Vientiane travel map: five routes from Pha That Luang',
    description: 'Choose one of five Vientiane routes for temples, forest, the Mekong, family outings or villages. Plan transport, admission and time at each stop.',
    intro: 'Use the city map to pair the golden stupa with old-town temples, a short Mekong walk or a family half-day. The regional map shows two separate day trips for forest trails and countryside villages. Pick one route for the time you have, with room for lunch, traffic and a return before dark.',
    home: 'Pha That Luang home', nav: 'Five routes', map: 'Route maps', city: 'Central Vientiane', region: 'From Vientiane into the region', capital: 'Vientiane', north: 'N', mekong: 'Mekong', note: 'Schematic maps. Match the letter and number to each stop below. Use the place entrances and local road advice for navigation.',
    details: 'Read the visitor guide', tipsTitle: 'Practical tips', faqTitle: 'Frequently asked questions', sourcesTitle: 'Visitor information and sources',
    sources: ['Tourism Laos: Vientiane Capital and city sights', 'Tourism Laos: the Mekong night market', 'COPE: free admission and directions', 'Tourism Laos: Phabath and Tad Xai', 'Lao Parks: Ban Hat Khai and forest access', 'Tourism Laos: Vientiane Province and Nam Ngum', 'UK travel advice: emergency numbers', 'Australian travel advice: paths and local safety', 'Lao government eVisa', 'WMO Vientiane weather'],
    routes: [
      { name: 'Heritage', duration: '4–5 hours · Pha That Luang to the old town', advice: 'Start early and put both old-town museums on the morning side of their midday break if possible. Agree a tuk-tuk fare before leaving the stupa. Independent visits work well with tickets bought at each open entrance.', stops: [
        ['Pha That Luang', 'Allow 45–60 min in the morning. Start at the main enclosure. Buy the enclosure ticket at the gate and check opening and holiday notices in the visitor guide.'],
        ['Patuxay', '10–20 min by tuk-tuk or taxi. Allow 30–45 min mid-morning. Start in the plaza and pay at the monument if the viewpoint is open and you want to climb.'],
        ['Wat Sisaket', '20–30 min on foot along Lane Xang Avenue, or a short taxi ride. Allow 30–45 min before midday. Buy admission at the entrance and follow signs for photography.'],
        ['Hor Phra Keo Museum', '3–5 min on foot across Setthathirath Road. Allow 25–40 min late morning or after the midday break. Check museum admission and last entry at the gate.'],
      ] },
      { name: 'Forest and waterfall', duration: '8–10 hours · round trip from Vientiane to Bolikhamxay', advice: 'Arrange a return driver and check with the Ban Hat Khai community before departure about the dirt road, guide, fees and daylight return. Allow about 2½–3½ hours back to Vientiane from Tad Xai. Skip the falls if the guide reports swift water or an impassable road.', stops: [
        ['Wat Phabath', 'Allow 1½–2¼ hours by car along Route 13 South from Vientiane and 20–30 min at the temple early in the day. Check access for visitors and follow any posted entry or donation notices.'],
        ['Ban Hat Khai', 'Allow 35–60 min by car after the temple, then 30–45 min to meet the village guide, clarify costs and eat an early lunch. Confirm the meeting ahead.'],
        ['Tad Xai waterfall', 'Allow 25–50 min for the rough last section by vehicle and the short walk from parking, then 45–75 min at the falls. Visit near midday with daylight to spare. Confirm local fees with the guide and stay on marked paths and away from wet ledges.'],
      ] },
      { name: 'Mekong riverfront', duration: '2–3 hours · Wat Chan to the riverside market', advice: 'All three stops are on the Lao side of the Mekong. Keep to the upper riverside promenade when water rises and carry small kip notes for snacks or shopping. Walk independently and leave time for the stalls to set up around sunset.', stops: [
        ['Wat Chan', 'Start 60–90 min before sunset and allow 15–25 min. Ask whether the temple hall is open and follow donation or entry signs.'],
        ['Chao Anouvong Park', 'Allow 10–20 min on foot towards the statue and 25–40 min by the river in late afternoon. The outdoor park is a walk-in stop. Stay on the paved upper path after rain.'],
        ['Vientiane Riverside Night Market', 'Walk 5–15 min back towards the stalls, then allow 30–60 min around dusk. Browse without booking and agree the price before buying. Stalls vary by evening.'],
      ] },
      { name: 'With children', duration: '4–5 hours · Lao Textile Museum to COPE', advice: 'Use a taxi between the sites and put the indoor stops around midday heat. Contact the textile museum ahead for a demonstration. At COPE, adults can preview the exhibits and decide whether to skip the films with younger children.', stops: [
        ['Lao Textile Museum', 'Start in Ban Nongtha Tai in the morning and allow 45–60 min for the looms and fabrics. Ask the museum about the current fee and book ahead if you want a hands-on activity.'],
        ['Talat Sao Morning Market', 'Allow 15–30 min by taxi, then 30–45 min late morning to look at textiles or get a snack. Walk in and buy food separately. Keep children close at the street crossings.'],
        ['COPE Visitor Centre', 'Allow 8–20 min by taxi and 30–60 min after lunch. Entry is free and donations are optional. Use the signposted visitor entrance on the rehabilitation centre grounds.'],
      ] },
      { name: 'Villages and reservoir', duration: '8–9 hours · northern loop from Vientiane', advice: 'Book one driver for the loop and agree to return via Route 10. Allow 1–1½ hours back from Ban Bo. A shore lunch works if boats are cancelled. If you choose a boat, confirm the pier, fare, weather and fitted life jackets before departure.', stops: [
        ['Vang Xang rock carvings', 'Allow 1¼–1¾ hours by car from Vientiane via Route 13 North. Spend 30–45 min in the morning, checking site access and any fee locally. Keep clear of the sandstone carvings.'],
        ['Nam Ngum reservoir near Thalat', 'Allow 45–75 min by car, then 1½–2 hours for lunch and the waterside around midday. Agree on the exact shore restaurant or pier with the driver. Reserve any boat separately with the operator.'],
        ['Ban Bo salt village', 'Allow 35–60 min by car from the reservoir and 30–45 min in early afternoon. Arrange in advance before entering a working yard. Salt making and any visit fee depend on the host and work schedule.'],
      ] },
    ],
    tips: [
      ['Weather and daylight', 'November to February usually offers cooler mornings. In the hotter months start early. After heavy rain use the city museum route and ask the driver about forest roads before setting out.'],
      ['Bookings and transport', 'Confirm forest and village arrangements at least the day before as a planning buffer. Save the meeting point offline and agree waiting time, the return fare and any stop charges. Keep small kip notes for markets and tickets.'],
      ['Documents and connection', 'Check the rules for your passport at the official Lao visa site. Keep passport, itinerary and insurance copies offline, bring a charging adapter if needed and download maps before going out of town.'],
      ['Temples and emergency help', 'Cover shoulders and knees and remove shoes where asked. Ask before photographing worshippers. Stay on marked paths and leave unfamiliar metal objects untouched. Dial 1191 for police or 1195 for an ambulance.'],
    ],
    faq: [
      ['Which route works if I have one morning?', 'Choose heritage. Start at the stupa and take a vehicle to Patuxay. Visit Wat Sisaket before lunch and fit in Hor Phra Keo only if admission is still open.'],
      ['Can I go without hiring a driver?', 'Yes in central Vientiane. Walk the riverfront and combine walking with taxis in the city. Reserve a return vehicle for the forest and reservoir, where pickups at the last stop are harder to arrange.'],
      ['Which stops are easiest with young children?', 'Choose the textile museum and a short market visit, then decide whether to see the COPE exhibits. The riverfront park is a useful outdoor option when the paved upper path is dry.'],
      ['Is the reservoir boat necessary?', 'No. A shore lunch and a short walk still leave time for Ban Bo. Add a boat only after confirming the return time and fitted life jackets for everyone.'],
    ],
  },
  zh: {
    title: '万象旅游地图｜从塔銮出发的五条路线',
    heading: '万象旅游地图：从塔銮出发的五条路线',
    description: '用地图规划万象自由行，选择人文、生态、湄公河岸、亲子或乡野路线，查各站停留时间、交通、门票及预约要点。',
    intro: '用市区图把塔銮与老城寺院、湄公河散步或亲子半日游串起来。想看森林瀑布或盐村与水库，再选周边图上的一条独立一日线。按手头的时间挑一条，给用餐、路况和天黑前回城留出余量。',
    home: '塔銮首页', nav: '五条路线', map: '行程地图', city: '万象市区', region: '万象周边', capital: '万象', north: '北', mekong: '湄公河', note: '地图为示意图。字母与编号对应下方站点。实际出行请按景点入口与当地道路指引导航。',
    details: '查看景点导览', tipsTitle: '旅行小贴士', faqTitle: '常见问题', sourcesTitle: '景区及出行资料',
    sources: ['老挝旅游局：万象市区景点', '老挝旅游局：湄公河夜市', 'COPE：免费入场与到达方式', '老挝旅游局：佛足寺与塔赛瀑布', '老挝国家公园：哈凯村和森林交通', '老挝旅游局：万象省与南俄水库', '英国旅行资讯：紧急电话', '澳大利亚旅行资讯：步道与安全', '老挝政府电子签证', '世界气象组织万象天气'],
    routes: [
      { name: '人文线', duration: '4–5 小时 · 塔銮至老城', advice: '早点出发，尽量在午间休息前看完老城两处馆区。离开塔銮前和嘟嘟车司机谈好车费。自行参观可在各处开放入口分别买票。', stops: [
        ['万象塔銮', '上午从主围廊开始，留 45–60 分钟。主围廊在入口购票，出发前用参观指南核对开放与节日安排。'],
        ['凯旋门', '搭嘟嘟车或出租车约 10–20 分钟，上午留 30–45 分钟。先逛广场；观景台开放且想登高时，在纪念碑入口购票。'],
        ['西萨格寺', '沿澜沧大道步行 20–30 分钟，也可短程打车。中午前留 30–45 分钟，在入口购票，并留意拍摄规定。'],
        ['玉佛寺博物馆', '步行穿过塞塔提拉路约 3–5 分钟。上午稍晚或午休后留 25–40 分钟，在入口确认门票和最晚入场时间。'],
      ] },
      { name: '生态线', duration: '8–10 小时 · 万象往返波里坎赛省', advice: '提前安排往返司机，并向哈凯村确认土路、向导、费用及天黑前的回程。塔赛瀑布回万象约 2.5–3.5 小时；水流过急或道路不通时取消瀑布行程。', stops: [
        ['佛足寺（Wat Phabath）', '早上由万象沿 13 号公路南段坐车约 1.5–2.25 小时，寺内留 20–30 分钟。先问能否入内，并按现场入场或捐献规则参观。'],
        ['哈凯村（Ban Hat Khai）', '从寺庙开车约 35–60 分钟。留 30–45 分钟与约好的村里向导会合、确认费用并吃午饭。'],
        ['塔赛瀑布（Tad Xai）', '走最后一段土路并从停车处短走，合计约 25–50 分钟。中午前后在瀑布留 45–75 分钟。向向导核对费用，走标示步道，远离湿滑崖缘。'],
      ] },
      { name: '湄公河观景线', duration: '2–3 小时 · 瓦占寺至河岸夜市', advice: '三站均在湄公河老挝一侧。水位高时走上层滨河步道，备小面额基普买小吃。可以全程自助步行，日落前后给摊档留出摆摊时间。', stops: [
        ['瓦占寺（Wat Chan）', '日落前 60–90 分钟抵达，留 15–25 分钟。先问殿内是否开放，再按现场入场或捐献提示参观。'],
        ['昭阿努冯公园', '步行向雕像方向约 10–20 分钟，傍晚在河边留 25–40 分钟。露天公园可直接进入，雨后走铺装的上层步道。'],
        ['万象河岸夜市', '沿河步行折回摊档约 5–15 分钟，天擦黑时留 30–60 分钟。逛市集无需预约，购买前谈好价格，摊档每天可能不同。'],
      ] },
      { name: '亲子线', duration: '4–5 小时 · 老挝纺织博物馆至 COPE', advice: '景点间打车，把室内展览安排在中午前后。想看织染演示先联系博物馆。COPE 有未爆弹药历史展，成人可先看内容，再决定是否带小朋友看影片。', stops: [
        ['老挝纺织博物馆', '上午去班农塔泰村，留 45–60 分钟看织机和布料。向馆方问当天门票，想做手工体验请先预约。'],
        ['塔拉骚早市', '打车约 15–30 分钟，上午稍晚留 30–45 分钟看织品或买点心。市场可直接进入，餐饮另付，过街时牵好小孩。'],
        ['COPE 访客中心', '打车约 8–20 分钟，午饭后留 30–60 分钟。免费参观，捐款自愿；按康复中心院内指示找访客入口。'],
      ] },
      { name: '乡野线', duration: '8–9 小时 · 万象北郊环线', advice: '包一辆车走完整圈，确认按 10 号公路回万象，从班博回城约 1–1.5 小时。船停开就改成岸边午餐。要乘船，先确认码头、价格、天气和合身的救生衣。', stops: [
        ['万桑石刻（Vang Xang）', '从万象走 13 号公路北段约 1.25–1.75 小时。上午留 30–45 分钟，现场确认开放和费用，勿触摸砂岩石刻。'],
        ['塔拉特附近的南俄水库', '开车约 45–75 分钟，中午留 1.5–2 小时在湖边吃饭看水景。请司机确认餐厅或码头定位；乘船另向船家预约。'],
        ['班博盐村（Ban Bo）', '从水库开车约 35–60 分钟，午后留 30–45 分钟。进入作业场前先约好，是否能看制盐和参观费用由接待方按当天生产安排决定。'],
      ] },
    ],
    tips: [
      ['天气和日照', '11 月至次年 2 月通常早晨较凉爽。炎热季节早点出门；大雨后改走市区场馆路线，出城前先问司机山区路况。'],
      ['预约与交通', '森林和村庄行程建议至少提前一天确认，以便调整。离线保存会合点，先谈等待时间、往返车费和停靠收费；小面额基普方便买票和逛市场。'],
      ['证件和网络', '在老挝政府签证网站按护照核对入境规则。离线备份护照、行程与保险，按需带转换插头，出城前下载地图。'],
      ['寺院礼仪与求助', '遮住肩膝，依提示脱鞋，拍参拜者前先问。郊野走有标示的路，别碰不明金属物。报警拨 1191，救护拨 1195。'],
    ],
    faq: [
      ['只有一个上午，选哪条？', '选人文线。先去塔銮，坐车到凯旋门，再赶午间休息前参观西萨格寺。有余时且仍开放，再进玉佛寺博物馆。'],
      ['不包车能玩哪些？', '市区可以步行和临时打车，河岸线可以步行。森林和水库最好订往返车辆，末站临时叫车较难。'],
      ['带小朋友，哪些站走起来轻松？', '选纺织博物馆和短一点的早市行程，再按年龄决定是否看 COPE 展览。天气好、上层步道干燥时也可去河岸公园。'],
      ['去南俄水库必须乘船吗？', '不必。岸边午餐和短走也能留足时间去班博。想加船程，先确认回航时间及每个人都有合身救生衣。'],
    ],
  },
  lo: {
    title: 'ແຜນທີ່ທ່ຽວວຽງຈັນຈາກພຣະທາດຫຼວງ | 5 ເສັ້ນທາງ',
    heading: 'ແຜນທີ່ທ່ຽວວຽງຈັນ: ຫ້າເສັ້ນທາງຈາກພຣະທາດຫຼວງ',
    description: 'ເລືອກ 5 ເສັ້ນທາງທ່ຽວວຽງຈັນ: ວັດ, ປ່າ, ແຄມຂອງ, ຄອບຄົວ ແລະ ຊົນນະບົດ. ເບິ່ງເວລາ, ການເດີນທາງ, ປີ້ ແລະ ການຈອງ.',
    intro: 'ໃຊ້ແຜນທີ່ໃນເມືອງເພື່ອຈັດທ່ຽວພຣະທາດຫຼວງຄູ່ກັບວັດເກົ່າ, ຍ່າງແຄມຂອງ ຫຼື ທ່ຽວກັບລູກເຄິ່ງມື້. ແຜນທີ່ນອກເມືອງມີສອງທາງສຳລັບທ່ຽວມື້ດຽວ: ປ່າກັບນ້ຳຕົກ ຫຼື ບ້ານເກືອກັບອ່າງນ້ຳ. ເລືອກຕາມເວລາທີ່ມີ ແລະ ເຜື່ອເວລາກິນເຂົ້າ, ລົດຕິດ ແລະ ກັບກ່ອນມືດ.',
    home: 'ໜ້າຫຼັກພຣະທາດຫຼວງ', nav: 'ຫ້າເສັ້ນທາງ', map: 'ແຜນທີ່ເສັ້ນທາງ', city: 'ໃຈກາງວຽງຈັນ', region: 'ຈາກວຽງຈັນໄປນອກເມືອງ', capital: 'ວຽງຈັນ', north: 'ເໜືອ', mekong: 'ແມ່ນ້ຳຂອງ', note: 'ແຜນທີ່ສະແດງທິດທາງໂດຍປະມານ. ທຽບຕົວອັກສອນແລະເລກກັບຈຸດຢູ່ລຸ່ມນີ້. ເດີນທາງຕາມທາງເຂົ້າຈິງ ແລະ ຂໍ້ແນະນຳຂອງຄົນທ້ອງຖິ່ນ.',
    details: 'ອ່ານຄູ່ມືສະຖານທີ່', tipsTitle: 'ຄຳແນະນຳການເດີນທາງ', faqTitle: 'ຄຳຖາມທີ່ພົບເລື້ອຍ', sourcesTitle: 'ແຫຼ່ງຂໍ້ມູນການທ່ຽວ',
    sources: ['ການທ່ອງທ່ຽວລາວ: ສະຖານທີ່ໃນນະຄອນຫຼວງ', 'ການທ່ອງທ່ຽວລາວ: ຕະຫຼາດກາງຄືນແຄມຂອງ', 'COPE: ເຂົ້າຟຣີ ແລະ ທາງເຂົ້າ', 'ການທ່ອງທ່ຽວລາວ: ພຣະບາດ ແລະ ຕາດຊາຍ', 'ອຸທິຍານລາວ: ບ້ານຫາດໄຄ ແລະ ທາງເຂົ້າປ່າ', 'ການທ່ອງທ່ຽວລາວ: ແຂວງວຽງຈັນ ແລະ ນ້ຳງື່ມ', 'ຂໍ້ມູນອັງກິດ: ເບີສຸກເສີນ', 'ຂໍ້ມູນອົດສະຕຣາລີ: ທາງຍ່າງ ແລະ ຄວາມປອດໄພ', 'ວີຊາອອນລາຍຂອງລັດຖະບານລາວ', 'ອາກາດວຽງຈັນຈາກ WMO'],
    routes: [
      { name: 'ມໍລະດົກ', duration: '4–5 ຊົ່ວໂມງ · ພຣະທາດຫຼວງເຖິງເຂດເມືອງເກົ່າ', advice: 'ອອກແຕ່ເຊົ້າ ແລະ ພະຍາຍາມເຂົ້າຊົມສອງແຫ່ງໃນເມືອງເກົ່າກ່ອນພັກທ່ຽງ. ຕົກລົງຄ່າລົດຕຸກໆກ່ອນອອກຈາກພຣະທາດ. ທ່ຽວເອງໄດ້ແລະຊື້ປີ້ແຕ່ລະແຫ່ງທີ່ປະຕູເມື່ອເປີດ.', stops: [
        ['ພຣະທາດຫຼວງ', 'ເລີ່ມຊົມເຂດອ້ອມພຣະທາດຕອນເຊົ້າ 45–60 ນາທີ. ຊື້ປີ້ຢູ່ທາງເຂົ້າ ແລະ ເບິ່ງເວລາເປີດກັບວັນບຸນໃນຄູ່ມື.'],
        ['ປະຕູໄຊ', 'ນັ່ງຕຸກໆ ຫຼື ແທັກຊີ 10–20 ນາທີ. ໃຊ້ເວລາ 30–45 ນາທີໃນຕອນສວາຍ. ຍ່າງຊົມເດີ່ນກ່ອນ ແລະ ຊື້ປີ້ຖ້າຢາກຂຶ້ນແລະຈຸດຊົມວິວເປີດ.'],
        ['ວັດສີສະເກດ', 'ຍ່າງຕາມຖະໜົນລ້ານຊ້າງ 20–30 ນາທີ ຫຼື ນັ່ງແທັກຊີໄລຍະສັ້ນ. ເຜື່ອ 30–45 ນາທີກ່ອນທ່ຽງ. ຊື້ປີ້ທີ່ປະຕູ ແລະ ເຮັດຕາມປ້າຍການຖ່າຍຮູບ.'],
        ['ຫໍພຣະແກ້ວ', 'ຂ້າມຖະໜົນເສດຖາທິຣາດ 3–5 ນາທີ. ເຜື່ອ 25–40 ນາທີກ່ອນທ່ຽງ ຫຼື ຫຼັງພັກທ່ຽງ. ຖາມຄ່າປີ້ ແລະ ເວລາຮັບແຂກຮອບສຸດທ້າຍຢູ່ປະຕູ.'],
      ] },
      { name: 'ປ່າແລະນ້ຳຕົກ', duration: '8–10 ຊົ່ວໂມງ · ໄປກັບຈາກວຽງຈັນເຖິງບໍລິຄຳໄຊ', advice: 'ຈອງລົດໄປກັບ ແລະ ຖາມຊຸມຊົນບ້ານຫາດໄຄກ່ອນອອກກ່ຽວກັບທາງດິນ, ຜູ້ນຳທາງ, ຄ່າໃຊ້ຈ່າຍ ແລະ ເວລາກັບກ່ອນມືດ. ຈາກຕາດຊາຍກັບວຽງຈັນປະມານ 2½–3½ ຊົ່ວໂມງ. ງົດທ່ຽວນ້ຳຕົກຖ້ານ້ຳແຮງ ຫຼື ທາງໄປບໍ່ໄດ້.', stops: [
        ['ວັດພຣະບາດ', 'ອອກຈາກວຽງຈັນແຕ່ເຊົ້າຕາມທາງ 13 ໃຕ້ 1½–2¼ ຊົ່ວໂມງ. ແວ່ວັດ 20–30 ນາທີ. ຖາມກ່ອນເຂົ້າ ແລະ ເບິ່ງປ້າຍຄ່າເຂົ້າ ຫຼື ການບໍລິຈາກ.'],
        ['ບ້ານຫາດໄຄ', 'ນັ່ງລົດຈາກວັດ 35–60 ນາທີ. ເຜື່ອ 30–45 ນາທີເພື່ອພົບຜູ້ນຳທາງທີ່ນັດໄວ້, ຖາມຄ່າໃຊ້ຈ່າຍ ແລະ ກິນເຂົ້າທ່ຽງ.'],
        ['ນ້ຳຕົກຕາດຊາຍ', 'ນັ່ງລົດຊ່ວງທາງດິນແລະຍ່າງຈາກບ່ອນຈອດລົດລວມ 25–50 ນາທີ. ຊົມຕາດ 45–75 ນາທີຊ່ວງທ່ຽງ. ຖາມຄ່າເຂົ້າຈາກຜູ້ນຳທາງ, ຍ່າງຕາມປ້າຍ ແລະ ຫຼີກຂອບຜາທີ່ປຽກ.'],
      ] },
      { name: 'ຊົມແຄມຂອງ', duration: '2–3 ຊົ່ວໂມງ · ວັດຈັນເຖິງຕະຫຼາດແຄມຂອງ', advice: 'ທັງສາມຈຸດຢູ່ຝັ່ງລາວ. ຖ້ານ້ຳຂຶ້ນໃຫ້ໃຊ້ທາງຍ່າງຊັ້ນເທິງ. ເອົາເງິນກີບໃບນ້ອຍໄປຊື້ຂອງກິນ. ຍ່າງທ່ຽວເອງໄດ້ ແລະ ເຜື່ອໃຫ້ຮ້ານຕັ້ງແຜງຊ່ວງຕາເວັນຕົກ.', stops: [
        ['ວັດຈັນ', 'ໄປຮອດກ່ອນຕາເວັນຕົກ 60–90 ນາທີ ແລະ ແວ່ 15–25 ນາທີ. ຖາມວ່າສິມເປີດບໍ ແລະ ເບິ່ງປ້າຍຄ່າເຂົ້າ ຫຼື ການບໍລິຈາກ.'],
        ['ສວນເຈົ້າອະນຸວົງ', 'ຍ່າງໄປທາງຮູບປັ້ນ 10–20 ນາທີ ແລະ ພັກແຄມຂອງ 25–40 ນາທີຕອນບ່າຍແກ່. ເຂົ້າສວນໄດ້ເລີຍ; ຫຼັງຝົນໃຫ້ຍ່າງເທິງທາງປູພື້ນຊັ້ນເທິງ.'],
        ['ຕະຫຼາດກາງຄືນແຄມຂອງ', 'ຍ່າງກັບໄປທາງແຜງ 5–15 ນາທີ. ເຜື່ອ 30–60 ນາທີຊ່ວງຕາເວັນຕົກ. ເບິ່ງຂອງໄດ້ເລີຍ, ຖາມລາຄາກ່ອນຊື້; ແຜງອາດຕ່າງກັນແຕ່ລະຄືນ.'],
      ] },
      { name: 'ທ່ຽວກັບລູກ', duration: '4–5 ຊົ່ວໂມງ · ພິພິທະພັນຜ້າລາວເຖິງ COPE', advice: 'ໃຊ້ແທັກຊີລະຫວ່າງຈຸດ ແລະ ຈັດຊົມໃນອາຄານຊ່ວງແດດທ່ຽງ. ຖ້າຢາກເບິ່ງການສາທິດໃຫ້ຕິດຕໍ່ພິພິທະພັນຜ້າກ່ອນ. ຜູ້ໃຫຍ່ຄວນເບິ່ງເນື້ອຫາການຈັດສະແດງຂອງ COPE ກ່ອນຕັດສິນໃຈພາເດັກນ້ອຍເບິ່ງຮູບເງົາ.', stops: [
        ['ພິພິທະພັນຜ້າລາວ', 'ເລີ່ມທີ່ບ້ານໜອງທາໃຕ້ຕອນເຊົ້າ. ເບິ່ງກີ່ ແລະ ຜ້າ 45–60 ນາທີ. ຖາມຄ່າປີ້ ແລະ ຈອງກ່ອນຖ້າຢາກລອງເຮັດເອງ.'],
        ['ຕະຫຼາດເຊົ້າ', 'ນັ່ງແທັກຊີ 15–30 ນາທີ. ຍ່າງເບິ່ງຜ້າ ຫຼື ຊື້ຂອງກິນ 30–45 ນາທີກ່ອນທ່ຽງ. ເຂົ້າໄດ້ເລີຍ, ອາຫານຈ່າຍຕ່າງຫາກ. ຈູງມືເດັກຕອນຂ້າມຖະໜົນ.'],
        ['ສູນຢ້ຽມຊົມ COPE', 'ນັ່ງແທັກຊີ 8–20 ນາທີ. ຊົມ 30–60 ນາທີຫຼັງອາຫານທ່ຽງ. ເຂົ້າຟຣີ ແລະ ບໍລິຈາກຕາມສະໝັກໃຈ; ໃຊ້ທາງເຂົ້າທີ່ຕິດປ້າຍຢູ່ໃນສູນຟື້ນຟູ.'],
      ] },
      { name: 'ບ້ານນອກແລະອ່າງນ້ຳ', duration: '8–9 ຊົ່ວໂມງ · ວົງຮອບເໜືອວຽງຈັນ', advice: 'ຈອງລົດຄັນດຽວຕະຫຼອດທາງ ແລະ ຕົກລົງກັບທາງ 10. ຈາກບ້ານບໍ່ກັບເມືອງປະມານ 1–1½ ຊົ່ວໂມງ. ຖ້າເຮືອຢຸດໃຫ້ກິນເຂົ້າແຄມອ່າງ. ຖ້າຂຶ້ນເຮືອ ກວດທ່າເຮືອ, ລາຄາ, ອາກາດ ແລະ ເສື້ອຊູຊີບທີ່ພໍດີໂຕ.', stops: [
        ['ພະແກະສະຫຼັກວັງຊ້າງ', 'ນັ່ງລົດຈາກວຽງຈັນຕາມທາງ 13 ເໜືອ 1¼–1¾ ຊົ່ວໂມງ. ແວ່ 30–45 ນາທີຕອນເຊົ້າ ແລະ ຖາມການເຂົ້າກັບຄ່າປີ້ຢູ່ໜ້າງານ. ຢ່າແຕະຮູບແກະສະຫຼັກຫີນຊາຍ.'],
        ['ອ່າງນ້ຳງື່ມໃກ້ທ່າລາດ', 'ນັ່ງລົດ 45–75 ນາທີ ແລະ ເຜື່ອ 1½–2 ຊົ່ວໂມງກິນເຂົ້າທ່ຽງແຄມນ້ຳ. ຢືນຢັນຮ້ານ ຫຼື ທ່າເຮືອກັບຄົນຂັບ. ຖ້າຈະລົງເຮືອໃຫ້ຈອງກັບຄົນເຮືອໂດຍກົງ.'],
        ['ບ້ານບໍ່ເກືອ', 'ນັ່ງລົດຈາກອ່າງ 35–60 ນາທີ ແລະ ແວ່ 30–45 ນາທີຕອນບ່າຍ. ນັດກ່ອນເຂົ້າບ່ອນເຮັດວຽກ. ການຊົມຕົ້ມເກືອ ແລະ ຄ່າເຂົ້າຂຶ້ນກັບເຈົ້າບ້ານແລະວຽກມື້ນັ້ນ.'],
      ] },
    ],
    tips: [
      ['ອາກາດແລະແສງຕາເວັນ', 'ພະຈິກຫາກຸມພາຕອນເຊົ້າມັກເຢັນ. ລະດູຮ້ອນໃຫ້ອອກໄວ. ຫຼັງຝົນໜັກໄປຊົມພິພິທະພັນໃນເມືອງ ແລະ ຖາມຄົນຂັບກ່ຽວກັບທາງເຂົ້າປ່າ.'],
      ['ການຈອງແລະລົດ', 'ຄວນນັດທ່ຽວປ່າແລະບ້ານລ່ວງໜ້າຢ່າງໜ້ອຍໜຶ່ງມື້ເພື່ອປັບແຜນໄດ້. ບັນທຶກຈຸດນັດໄວ້ແບບອອຟລາຍ ແລະ ຕົກລົງເວລາຖ້າ, ຄ່າໄປກັບ ແລະ ຄ່າແວ່. ພົກເງິນກີບໃບນ້ອຍໄວ້ຊື້ປີ້ແລະຂອງໃນຕະຫຼາດ.'],
      ['ເອກະສານແລະອິນເຕີເນັດ', 'ກວດກົດເຂົ້າເມືອງຕາມໜັງສືຜ່ານແດນໃນເວັບວີຊາທາງການ. ເກັບສຳເນົາໜັງສືຜ່ານແດນ, ແຜນທ່ຽວ ແລະ ປະກັນແບບອອຟລາຍ. ເອົາຫົວປັບປລັກຖ້າຈຳເປັນ ແລະ ດາວໂຫຼດແຜນທີ່ກ່ອນອອກນອກເມືອງ.'],
      ['ມາລະຍາດໃນວັດແລະເຫດສຸກເສີນ', 'ປົກບ່າແລະຫົວເຂົ່າ ແລະ ຖອດເກີບຕາມປ້າຍ. ຂໍອະນຸຍາດກ່ອນຖ່າຍຮູບຄົນໄຫວ້ພຣະ. ຍ່າງຕາມທາງທີ່ມີປ້າຍ ແລະ ຢ່າແຕະວັດຖຸໂລຫະທີ່ບໍ່ຮູ້ຈັກ. ຕຳຫຼວດ 1191, ລົດສຸກເສີນ 1195.'],
    ],
    faq: [
      ['ມີເວລາພຽງຕອນເຊົ້າ ຄວນເລືອກທາງໃດ?', 'ເລືອກທາງມໍລະດົກ. ເລີ່ມທີ່ພຣະທາດຫຼວງ, ນັ່ງລົດໄປປະຕູໄຊ ແລະ ເຂົ້າວັດສີສະເກດກ່ອນທ່ຽງ. ຖ້າຍັງມີເວລາແລະຫໍພຣະແກ້ວຍັງເປີດຈຶ່ງແວ່.'],
      ['ບໍ່ເໝົາລົດ ທ່ຽວໄດ້ບໍ?', 'ທ່ຽວໃນເມືອງໄດ້ໂດຍຍ່າງຫຼືເອີ້ນແທັກຊີ. ທາງແຄມຂອງໄປດ້ວຍຕີນໄດ້. ຈອງລົດໄປກັບສຳລັບປ່າແລະອ່າງນ້ຳ ເພາະຫາລົດກັບຢູ່ຈຸດສຸດທ້າຍຍາກກວ່າ.'],
      ['ພາເດັກນ້ອຍໄປ ຈຸດໃດສະດວກ?', 'ເລືອກພິພິທະພັນຜ້າແລະຕະຫຼາດໄລຍະສັ້ນ ແລ້ວຕັດສິນໃຈຕາມອາຍຸວ່າຈະເບິ່ງ COPE ຫຼືບໍ່. ສວນແຄມຂອງກໍເໝາະຖ້າທາງປູພື້ນຊັ້ນເທິງແຫ້ງ.'],
      ['ໄປອ່າງນ້ຳງື່ມຕ້ອງລົງເຮືອບໍ?', 'ບໍ່ຕ້ອງ. ກິນເຂົ້າແຄມອ່າງແລະຍ່າງສັ້ນໆກໍມີເວລາເຫຼືອໄປບ້ານບໍ່. ຖ້າຈະລົງເຮືອ ຢືນຢັນເວລາກັບ ແລະ ກວດວ່າທຸກຄົນມີເສື້ອຊູຊີບພໍດີໂຕ.'],
    ],
  },
} satisfies Record<string, Copy>;
