// 全局站点配置（Pha That Luang Vientiane / 塔銮寺）
// 站点域名单一来源：Canonical / sitemap / JSON-LD / OG 全部引用 self.DOMAIN，避免硬编码错误地址
const DOMAIN = import.meta.env.CURRENT_SITE_DOMAIN ? `https://${import.meta.env.CURRENT_SITE_DOMAIN}` : 'https://phathatluang.com';

export const siteConfig = {
  // 景点名称（多语言）
  name: {
    lo: 'ພຣະ​ທາດຫຼວງວຽງຈັນ',
    en: 'Pha That Luang Vientiane',
    zh: '塔銮寺',
  },

  // 站点域名（用于 Canonical / sitemap / JSON-LD）
  domain: DOMAIN,

  // 简短描述（备用；页面实际描述来自 i18n meta）
  description: {
    lo: 'ພຣະທາດຫຼວງວຽງຈັນ, ປູຊະນີຍະສະຖານທາງພຸດທະສາສະໜາທີ່ສຳຄັນທີ່ສຸດໃນລາວ, ສັນຍະລັກແຫ່ງຊາດທີ່ຕັ້ງຢູ່ນະຄອນຫຼວງວຽງຈັນ.',
    en: 'Pha That Luang Vientiane — the most important national monument in Laos and a symbol of Buddhist religion and Lao sovereignty.',
    zh: '塔銮寺（Pha That Luang）—— 老挝最重要的国家纪念碑，佛教与老挝主权的象征，位于首都万象。',
  },

  // 联系电话（Google 商家资料）
  phone: '',
  phoneDisplay: '',

  // 评分与评论数（Google 商家资料，2026-10 核实：4.5 / 7,715）
  rating: 4.5,
  reviewCount: '7,715',
  ratingChecked: 'October 2026',

  // 实时天气/日落 API 坐标（Pha That Luang, Vientiane, Laos）
  coords: {
    lat: Number(import.meta.env.PUBLIC_LAT) || 17.97661648294376,
    lng: Number(import.meta.env.PUBLIC_LNG) || 102.6338864123139,
  },

  // Google Maps 跳转链接
  mapsUrl: import.meta.env.PUBLIC_MAPS_URL || 'https://maps.app.goo.gl/3kKDxg2tQnXUhLG4A',

  // Google Maps 嵌入
  googleMapsEmbed:
    import.meta.env.PUBLIC_MAPS_EMBED ||
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.045575575109!2d102.6338864123139!3d17.97661648294376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x312467c5990ad2d1%3A0x47442b3d67b20290!2z5aGU6Yqu5a-6!5e0!3m2!1szh-CN!2sus!4v1784771997913!5m2!1szh-CN!2sus',

  // 地址与 Plus Code
  address: import.meta.env.PUBLIC_ADDRESS || 'That Luang, Xaysettha 10009, Laos',
  plusCode: import.meta.env.PUBLIC_PLUS_CODE || 'XJGP+JH Vientiane, Laos',

  // 画廊图片前缀（配合 public/gallery/pha-that-luang-vientiane-1..N.jpg 使用）
  galleryPrefix: 'pha-that-luang-vientiane-',

  // JSON-LD sameAs
  sameAs: [
    'https://maps.app.goo.gl/3kKDxg2tQnXUhLG4A',
    DOMAIN,
  ],

  // 页脚引用来源
  sources: [
    {
      name: {
        lo: 'ການທ່ອງທ່ຽວລາວ (ໜ່ວຍງານສົ່ງເສີມການທ່ອງທ່ຽວແຫ່ງຊາດ)',
        en: 'Tourism Laos (National Tourism Administration)',
        zh: '老挝国家旅游局',
      },
      url: 'https://www.tourismlaos.org',
    },
    {
      name: {
        lo: 'ຂ່າວສານປະຊາທິປະໄຕ (KPL)',
        en: 'Khaosan Pathet Lao (KPL) — Lao News Agency',
        zh: '老挝通讯社 KPL',
      },
      url: 'https://kpl.gov.la',
    },
    {
      name: {
        lo: 'ນະຄອນຫຼວງວຽງຈັນ',
        en: 'Vientiane Capital Administration',
        zh: '万象市政府',
      },
      url: 'https://vientianecapital.gov.la',
    },
    {
      name: {
        lo: 'Google Maps (ພຣະ​ທາດຫຼວງວຽງຈັນ)',
        en: 'Google Maps listing',
        zh: 'Google 地图商家页',
      },
      url: 'https://maps.app.goo.gl/3kKDxg2tQnXUhLG4A',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
