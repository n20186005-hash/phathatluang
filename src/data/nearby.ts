export type NearbyLang = 'en' | 'zh' | 'lo';
type Detail = { title: string; tagline: string; intro: string; about: string; history: string; architecture: string; highlights: string[]; route: string[]; etiquette: string; faq: { q: string; a: string }[] };
export type NearbyPlace = { slug: string; name: string; address: string; mapQuery: string; source: string; officialHours?: string; detail: Record<NearbyLang, Detail> };

export const nearbyPlaces: NearbyPlace[] = [
  {
    slug: 'patuxay-victory-monument', name: 'Patuxay (Victory Monument)',
    address: 'Lane Xang Avenue, Vientiane, Laos', mapQuery: 'Patuxay Victory Monument Vientiane Laos',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/', officialHours: '08:00–17:00',
    detail: {
      en: {
        title: 'Patuxay Victory Monument, Vientiane', tagline: 'Lao ornament on a monumental city axis',
        intro: 'Patuxay is a striking civic landmark along Lane Xang Avenue and a practical second stop after Pha That Luang.',
        about: 'Tourism Laos describes Patuxay as a national memorial built in 1957. Its triumphal-arch silhouette incorporates Lao cultural motifs rather than reproducing a European arch unchanged.',
        history: 'The monument belongs to the modern history of Vientiane. Its formal avenue setting makes it useful for understanding the capital’s urban design as well as its national symbolism.',
        architecture: 'Examine the roofline, carved ornamental surfaces and the Kinnaly (mythical bird-woman) motifs cited by Tourism Laos. The broad approach makes the overall massing easy to photograph.',
        highlights: ['View the arch from the central axis of Lane Xang Avenue without blocking traffic.', 'Walk around the monument to compare its four sides and decorative details.', 'If the observation level is admitting visitors, compare the city panorama with ground-level views.'],
        route: ['Start at Pha That Luang and travel to Patuxay by local transport.', 'Walk the monument plaza and identify the Kinnaly motifs.', 'Continue toward central Vientiane or Wat Si Muang.'],
        etiquette: 'Keep to pedestrian areas, avoid stepping into traffic for photos, and check ticket and observation-level conditions at the entrance.',
        faq: [{ q: 'Is Patuxay near Pha That Luang?', a: 'Both are major stops in central Vientiane, usually combined by tuk-tuk or car; plan travel time based on traffic.' }, { q: 'When is Patuxay open?', a: 'Tourism Laos lists 08:00–17:00. Verify current access and any separate observation fee on arrival.' }, { q: 'What is distinctive about the design?', a: 'A triumphal-arch form is combined with Lao ornamental motifs, including Kinnaly figures.' }],
      },
      zh: {
        title: '万象凯旋门（Patuxay）', tagline: '融合老挝纹样的城市纪念建筑',
        intro: '凯旋门位于万象澜沧大道，是从塔銮前往市中心时值得停留的纪念建筑。',
        about: '老挝旅游主管部门记载，凯旋门建于 1957 年。它借鉴凯旋门的总体形式，却以本土神话和工艺纹样塑造自身特色。',
        history: '凯旋门属于万象近现代城市记忆的一部分。建筑与宽阔大道形成轴线，适合观察首都的公共纪念空间。',
        architecture: '注意檐顶轮廓、雕刻装饰与神话鸟女 Kinnaly 纹样。沿大道观察可理解纪念碑整体比例与城市布局。',
        highlights: ['从行人区域观察澜沧大道与凯旋门的建筑轴线。', '环绕建筑比较不同侧面的装饰纹样。', '若观景层开放，可比较高处城市景观与地面视角。'],
        route: ['从塔銮乘当地交通前往凯旋门。', '在广场步行观察建筑，并寻找 Kinnaly 图案。', '继续前往万象市中心或西孟寺。'],
        etiquette: '拍照时不要走入车道；登高开放情况、门票与当日规定请在入口现场核实。',
        faq: [{ q: '凯旋门离塔銮远吗？', a: '两处都位于万象市区，可搭配半日游；具体车程随交通情况变化。' }, { q: '凯旋门开放时间？', a: '老挝旅游部门列出 08:00–17:00，观景层与票价请现场核实。' }, { q: '建筑有什么特色？', a: '欧洲式凯旋门轮廓与老挝本土雕刻、Kinnaly 神话图案相结合。' }],
      },
      lo: {
        title: 'ປະຕູໄຊ ວຽງຈັນ', tagline: 'ອະນຸສາວະລີທີ່ປະດັບດ້ວຍລວດລາຍລາວ',
        intro: 'ປະຕູໄຊຢູ່ຖະໜົນລ້ານຊ້າງ ເປັນຈຸດແວ່ທີ່ເໝາະຫຼັງຈາກທ່ຽວພຣະທາດຫຼວງ.',
        about: 'ຕາມຂໍ້ມູນການທ່ອງທ່ຽວລາວ ປະຕູໄຊສ້າງໃນປີ 1957 ແລະມີລວດລາຍສິລະປະລາວ.',
        history: 'ອະນຸສາວະລີແຫ່ງນີ້ເປັນສ່ວນໜຶ່ງຂອງປະຫວັດສາດສະໄໝໃໝ່ ແລະຜັງເມືອງວຽງຈັນ.',
        architecture: 'ສັງເກດລວດລາຍກິນນະລີ ຫຼັງຄາ ແລະຮູບຊົງທີ່ມອງເຫັນຈາກຖະໜົນລ້ານຊ້າງ.',
        highlights: ['ຊົມຮູບຊົງຈາກທາງຄົນຍ່າງ.', 'ຍ່າງຮອບອາຄານເພື່ອສັງເກດລວດລາຍ.', 'ຖ້າຊັ້ນຊົມວິວເປີດ ສາມາດເບິ່ງວິວເມືອງ.'],
        route: ['ເດີນທາງຈາກພຣະທາດຫຼວງໄປປະຕູໄຊ.', 'ຊົມສະໜາມແລະລວດລາຍ.', 'ໄປຕໍ່ວັດສີເມືອງ ຫຼືກາງເມືອງ.'],
        etiquette: 'ຢ່າລົງຖະໜົນເພື່ອຖ່າຍຮູບ; ກວດສອບເວລາ ແລະຄ່າເຂົ້າຢູ່ສະຖານທີ່.',
        faq: [{ q: 'ປະຕູໄຊໃກ້ພຣະທາດຫຼວງບໍ?', a: 'ທັງສອງເປັນຈຸດທ່ຽວໃນວຽງຈັນ ສາມາດຈັດໃນເຄິ່ງມື້.' }, { q: 'ເປີດເວລາໃດ?', a: 'ຂໍ້ມູນທ່ອງທ່ຽວລະບຸ 08:00–17:00; ກວດສອບຢູ່ໜ້າງານ.' }, { q: 'ຈຸດເດັ່ນແມ່ນຫຍັງ?', a: 'ຮູບແບບປະຕູໄຊປະສົມລວດລາຍສິລະປະລາວ.' }],
      },
    },
  },
  {
    slug: 'wat-si-muang', name: 'Wat Si Muang', address: 'Setthathirath Road, Ban Si Muang, Vientiane, Laos', mapQuery: 'Wat Si Muang Vientiane Laos',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/', officialHours: '07:00–20:00',
    detail: {
      en: { title: 'Wat Si Muang, Vientiane', tagline: 'A living shrine of the city-pillar tradition', intro: 'Wat Si Muang is a busy place of devotion, known for its connection with Vientiane’s city pillar and local protective-spirit beliefs.', about: 'The temple combines Theravada Buddhist worship with a longstanding tradition surrounding the city’s guardian spirit. It offers a very different experience from the monumental plaza at Pha That Luang.', history: 'Tourism Laos connects Wat Si Muang with a local legend of Nang Si and the city pillar. Treat this as religious tradition rather than documented biography.', architecture: 'Observe the shrine spaces, offerings and ceremonial arrangements. Visitors come to pray and make vows, so the temple remains an active social and spiritual space.', highlights: ['Watch the flow of worshippers quietly without entering prayer groups.', 'Notice offerings and the significance of the city pillar.', 'Compare a working temple with the formal commemorative setting of Pha That Luang.'], route: ['Visit Pha That Luang early.', 'Travel toward central Vientiane and stop at Wat Si Muang.', 'Continue to Hor Phra Keo and Wat Sisaket if time allows.'], etiquette: 'Cover shoulders and knees, remove shoes where required, and ask before photographing monks or worshippers.', faq: [{ q: 'Why is Wat Si Muang important?', a: 'It is linked to Vientiane’s city pillar and guardian-spirit tradition and remains a popular worship site.' }, { q: 'What are its opening hours?', a: 'Tourism Laos lists 07:00–20:00 daily; religious ceremonies may affect visitor access.' }, { q: 'Can visitors take photographs?', a: 'Follow posted rules and seek permission before photographing people or rituals.' }] },
      zh: { title: '万象西孟寺（Wat Si Muang）', tagline: '万象城市柱信仰与日常参拜', intro: '西孟寺与万象城市柱及守护神传统紧密相关，是认识当地活态佛教信仰的好去处。', about: '西孟寺不仅是观光地点，也是信众持续参拜的宗教空间。它将上座部佛教与本地守护神信仰结合，与塔銮宏大的纪念广场形成鲜明对照。', history: '老挝旅游主管部门介绍了城市柱与 Nang Si 的当地传说。此为宗教民间传统，不宜写成已经证实的人物生平。', architecture: '留意供品、祭台、寺院空间与仪式动线，理解信众许愿与回愿的文化背景。', highlights: ['保持距离观察日常参拜活动。', '认识城市柱与供品的象征意义。', '将西孟寺与塔銮的公共纪念空间作对比。'], route: ['上午游览塔銮。', '前往万象市区的西孟寺。', '视时间继续参观玉佛寺与西萨格寺。'], etiquette: '遮盖肩膝、按要求脱鞋，不打扰仪式；拍摄僧侣或信众前先征求同意。', faq: [{ q: '西孟寺为什么重要？', a: '西孟寺与万象城市柱和守护神传统有关，是当地重要的日常参拜寺庙。' }, { q: '开放时间如何？', a: '老挝旅游部门列出每日 07:00–20:00；宗教活动可能调整游客可进入区域。' }, { q: '可以拍照吗？', a: '以现场规定为准，拍摄信众和仪式前应先征求同意。' }] },
      lo: { title: 'ວັດສີເມືອງ ວຽງຈັນ', tagline: 'ວັດສຳຄັນຂອງຄວາມເຊື່ອເສົາຫຼັກເມືອງ', intro: 'ວັດສີເມືອງເປັນສະຖານທີ່ໄຫວ້ພຣະທີ່ສຳຄັນ ແລະຜູກພັນກັບເສົາຫຼັກເມືອງວຽງຈັນ.', about: 'ວັດແຫ່ງນີ້ມີການໄຫວ້ພຣະປະຈຳວັນ ແລະປະເພນີຄວາມເຊື່ອທ້ອງຖິ່ນ.', history: 'ຂໍ້ມູນທ່ອງທ່ຽວລາວກ່າວເຖິງຕຳນານນາງສີ ແລະເສົາຫຼັກເມືອງ; ນີ້ເປັນຕຳນານທາງວັດທະນະທຳ.', architecture: 'ສັງເກດບ່ອນບູຊາ ຂອງຖວາຍ ແລະການໄຫວ້ພຣະຂອງຊາວບ້ານ.', highlights: ['ຮັກສາຄວາມສະຫງົບຂະນະມີພິທີ.', 'ຮຽນຮູ້ຄວາມໝາຍຂອງເສົາຫຼັກເມືອງ.', 'ປຽບທຽບວັດທີ່ມີການໄຫວ້ພຣະກັບພຣະທາດຫຼວງ.'], route: ['ໄປພຣະທາດຫຼວງຕອນເຊົ້າ.', 'ເດີນທາງຕໍ່ມາວັດສີເມືອງ.', 'ໄປຫໍພຣະແກ້ວ ແລະວັດສີສະເກດຖ້າມີເວລາ.'], etiquette: 'ນຸ່ງຖືສຸພາບ ຖອດເກີບໃນບ່ອນທີ່ກຳນົດ ແລະຂໍອະນຸຍາດກ່ອນຖ່າຍຮູບຜູ້ມາໄຫວ້ພຣະ.', faq: [{ q: 'ວັດສີເມືອງສຳຄັນແນວໃດ?', a: 'ຜູກພັນກັບເສົາຫຼັກເມືອງ ແລະການໄຫວ້ພຣະຂອງຄົນທ້ອງຖິ່ນ.' }, { q: 'ເປີດຈັກໂມງ?', a: 'ການທ່ອງທ່ຽວລາວລະບຸ 07:00–20:00 ທຸກມື້; ກວດສອບຢູ່ວັດ.' }, { q: 'ຖ່າຍຮູບໄດ້ບໍ?', a: 'ໃຫ້ເຄົາລົບກົດລະບຽບ ແລະຂໍອະນຸຍາດກ່ອນຖ່າຍຮູບຄົນ.' }] },
    },
  },
  {
    slug: 'hor-phra-keo', name: 'Hor Phra Keo Museum', address: 'Setthathirath Road, Vientiane, Laos', mapQuery: 'Haw Phra Kaew Vientiane Laos',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/',
    detail: {
      en: { title: 'Hor Phra Keo Museum, Vientiane', tagline: 'Royal religious art and the Emerald Buddha story', intro: 'Hor Phra Keo stands near Wat Sisaket in central Vientiane and is an important stop for visitors interested in Lao religious art.', about: 'Originally a royal temple linked to the Emerald Buddha, Hor Phra Keo later became a museum. Its purpose differs from the living shrine experience at Wat Si Muang.', history: 'Tourism Laos dates the original royal temple to 1565 and notes its reconstruction in 1936, with conversion into a museum in the 1970s. The Emerald Buddha itself is not housed here today.', architecture: 'Observe the traditional temple form, terraced setting and displayed Buddhist sculpture where exhibition areas are open. Do not assume every gallery is accessible on every day.', highlights: ['Study the exterior before entering any exhibition area.', 'Compare Buddhist sculptural styles and architectural details.', 'Combine the visit with nearby Wat Sisaket for historical context.'], route: ['Start at Pha That Luang.', 'Continue through Patuxay or Wat Si Muang.', 'Finish at Hor Phra Keo and Wat Sisaket in the old city.'], etiquette: 'Follow museum photography rules and posted barriers; dress respectfully for the former temple setting.', faq: [{ q: 'Is the Emerald Buddha still at Hor Phra Keo?', a: 'No. The site is historically associated with the Emerald Buddha but does not currently house it.' }, { q: 'Is Hor Phra Keo a temple or museum?', a: 'It began as a royal temple and later became a museum of Buddhist art.' }, { q: 'What can I combine it with?', a: 'Wat Sisaket is nearby and makes a useful historical comparison.' }] },
      zh: { title: '万象玉佛寺博物馆（Hor Phra Keo）', tagline: '从王室寺院到佛教艺术收藏', intro: '玉佛寺博物馆位于万象旧城区，靠近西萨格寺，适合对老挝佛教艺术与王室历史感兴趣的游客。', about: '这里原是与玉佛历史有关的王室寺院，后来转为博物馆，与今天持续举行仪式的西孟寺性质不同。', history: '老挝旅游资料记载，最初的王室寺院建于 1565 年，1936 年重建，并在 20 世纪 70 年代转为博物馆。今天玉佛并不供奉于此。', architecture: '观察传统寺院屋顶、台基和佛像雕塑。展区可能因维护或安排调整，不能假设所有空间都开放。', highlights: ['先从外部理解寺院建筑比例和屋顶形式。', '在开放展厅中观察佛教雕塑与造像细节。', '与附近西萨格寺搭配，比较不同宗教建筑的历史。'], route: ['上午参观塔銮。', '经凯旋门或西孟寺前往旧城区。', '最后参观玉佛寺博物馆及西萨格寺。'], etiquette: '遵守博物馆拍照规定与围栏指示，进入寺院性质建筑时着装端庄。', faq: [{ q: '玉佛现在还在这里吗？', a: '不在。此处与玉佛历史有关，但目前并不收藏玉佛本尊。' }, { q: '这里是寺院还是博物馆？', a: '最初是王室寺院，后来改为佛教艺术博物馆。' }, { q: '附近还能参观哪里？', a: '西萨格寺就在附近，适合安排在同一段行程。' }] },
      lo: { title: 'ຫໍພຣະແກ້ວ ວຽງຈັນ', tagline: 'ອະດີດວັດຫຼວງ ແລະສິລະປະພຸດທະສາສະໜາ', intro: 'ຫໍພຣະແກ້ວຢູ່ໃກ້ວັດສີສະເກດ ເໝາະສຳລັບຜູ້ສົນໃຈປະຫວັດສາດແລະສິລະປະລາວ.', about: 'ຫໍພຣະແກ້ວເຄີຍເປັນວັດຫຼວງທີ່ຜູກພັນກັບພຣະແກ້ວມໍລະກົດ ແລະຕໍ່ມາເປັນຫໍພິພິທະພັນ.', history: 'ຂໍ້ມູນທ່ອງທ່ຽວລາວລະບຸວ່າສ້າງໃນປີ 1565 ບູລະນະໃນປີ 1936 ແລະປ່ຽນເປັນຫໍພິພິທະພັນໃນຊຸມປີ 1970.', architecture: 'ສັງເກດຮູບຊົງອາຄານວັດ ແລະພຸດທະປະຕິມາກຳໃນບ່ອນທີ່ເປີດໃຫ້ຊົມ.', highlights: ['ສຶກສາຮູບແບບພາຍນອກອາຄານ.', 'ຊົມພຸດທະສິລະປະຕາມການເປີດຫ້ອງສະແດງ.', 'ທ່ຽວຄູ່ກັບວັດສີສະເກດ.'], route: ['ເລີ່ມຈາກພຣະທາດຫຼວງ.', 'ຜ່ານປະຕູໄຊ ຫຼືວັດສີເມືອງ.', 'ໄປຫໍພຣະແກ້ວແລະວັດສີສະເກດ.'], etiquette: 'ປະຕິບັດຕາມກົດການຖ່າຍຮູບ ແລະນຸ່ງຖືສຸພາບ.', faq: [{ q: 'ພຣະແກ້ວຍັງຢູ່ທີ່ນີ້ບໍ?', a: 'ບໍ່. ສະຖານທີ່ມີຄວາມກ່ຽວພັນທາງປະຫວັດສາດກັບພຣະແກ້ວ.' }, { q: 'ເປັນວັດ ຫຼືຫໍພິພິທະພັນ?', a: 'ເດີມເປັນວັດຫຼວງ ຕໍ່ມາເປັນຫໍພິພິທະພັນ.' }, { q: 'ມີຫຍັງຢູ່ໃກ້?', a: 'ວັດສີສະເກດຢູ່ໃກ້ ແລະສາມາດທ່ຽວຄູ່ກັນ.' }] },
    },
  },
];
