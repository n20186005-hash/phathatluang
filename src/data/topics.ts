// 英文长尾专题页内容（按 SEO 报告 P1/P2 建立 4 个独立深度页面）
// 这些页面只提供英文内容；三语首页会内链到它们。

export interface TopicSection {
  heading: string;
  body: string[];
  list?: string[];
  note?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: string[];
}

export const topics: Topic[] = [
  {
    slug: 'visiting-guide',
    metaTitle: 'Pha That Luang Visiting Guide 2026: What to Expect Inside',
    metaDescription:
      'A practical visiting guide for Pha That Luang in Vientiane: how long to stay, the best walking route through the complex, dress code, facilities, etiquette and a sample two-hour itinerary.',
    h1: 'Pha That Luang Visiting Guide',
    intro:
      'Pha That Luang is the most important national monument in Laos — a 45-metre gold-covered stupa on the north-eastern edge of Vientiane. This guide covers how to move through the site, what to wear, what to bring, and how to make the most of a visit without rushing.',
    sections: [
      {
        heading: 'How long should you plan to stay?',
        body: [
          'For the essentials — the outer plaza, the main stupa enclosure and a few photos — most visitors spend 60–90 minutes.',
          'If you also want to explore the two flanking temples, see the reclining Buddha and take your time, budget 2–3 hours.',
          'During the That Luang Festival or a public holiday, give yourself extra time for crowds and traffic around the site.',
        ],
        note: 'Times are editorial estimates. The outer plaza is accessible for longer than the ticketed inner cloister, whose hours are covered on the Entrance Fee & Hours page.',
      },
      {
        heading: 'A suggested walking route',
        body: [
          'The complex is large but easy to follow. A logical order keeps you moving clockwise, which is also the respectful direction around Buddhist monuments.',
        ],
        list: [
          'Enter from the Thanon That Luang side and cross the open outer plaza toward the King Setthathirath statue.',
          'Stop at the ticket booth (foreign visitors) before entering the fenced inner enclosure around the main stupa.',
          'Walk the first terrace and the four Haw Vihan porches that face the cardinal directions.',
          'Circumambulate the second terrace, which is ringed by 30 small stupas representing the 30 perfections (paramita).',
          'View the 45-metre gold spire from the plaza — this is where the best, unobstructed photographs are taken.',
          'Finish at Wat That Luang Tai and Wat That Luang Nuea on either side, for the reclining Buddha and the temple murals.',
        ],
        note: 'The inner cloister is the ticketed area. The outer plaza, both flanking temples and the reclining Buddha are reached without re-entering the enclosure.',
      },
      {
        heading: 'Best time of day',
        body: [
          'Early morning (roughly 08:00–10:00) is cooler and calmer, and you will often see local devotees making offerings.',
          'Late afternoon (about 16:00–17:30) gives the warm golden light that makes the stupa glow — the classic photo window.',
          'Midday is the hottest and harshest for photography, so plan shade breaks or indoor temple visits then.',
        ],
        note: 'The inner enclosure generally follows a Tuesday–Sunday schedule; verify on-site or on the Google Maps listing before a long trip.',
      },
      {
        heading: 'What to bring',
        body: ['A short checklist keeps the visit smooth:'],
        list: [
          'LAK cash for the ticket and any sinh rental — small notes are easiest at the booth.',
          'Water and sun protection (hat, sunglasses, sunscreen); shade is limited on the plaza.',
          'Modest clothing, or plan to rent a sinh skirt at the entrance.',
          'Shoes you can slip off easily, since temple halls require bare feet.',
        ],
      },
      {
        heading: 'On-site facilities',
        body: [
          'Public toilets are near the main entrance; drink stalls and small vendors gather around the outer plaza.',
          'There is shaded seating at the edges of the plaza, and limited parking for cars and tour buses.',
        ],
      },
      {
        heading: 'Etiquette at a glance',
        body: ['Pha That Luang is an active religious site. A few habits go a long way:'],
        list: [
          'Keep voices low near shrines and the main stupa.',
          'Walk clockwise when circling the monument.',
          'Do not climb on the stupa base or the cloister walls.',
          'Remove shoes before entering temple halls.',
          'Ask before photographing monks or local worshippers.',
        ],
      },
      {
        heading: 'Accessibility',
        body: [
          'The outer plaza is flat and largely step-free, suitable for wheelchairs and strollers.',
          'The inner cloister terraces involve steps, so visitors with limited mobility can still enjoy the plaza, the flanking temples and the reclining Buddha without climbing.',
        ],
      },
      {
        heading: 'Combine it with nearby sights',
        body: [
          'Pha That Luang pairs well with other Vientiane stops. Patuxay (the Victory Monument) is about a 10-minute tuk-tuk ride away, and Wat Si Muang is on the way back toward the centre.',
          'A comfortable half-day plan: morning at Pha That Luang, lunch nearby, then Patuxay and an evening at the night market.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you enter Pha That Luang for free?',
        a: 'The outer plaza and the two side temples are free to enter. The inner cloister around the main stupa charges a separate ticket for foreign visitors — see the Entrance Fee & Hours page for current pricing.',
      },
      {
        q: 'How much time do you need at Pha That Luang?',
        a: 'Plan 1–1.5 hours for the essentials and 2–3 hours if you include both flanking temples, the reclining Buddha and photos.',
      },
      {
        q: 'What should I wear to Pha That Luang?',
        a: 'Cover your shoulders and knees. If your outfit does not, you can rent a sinh skirt at the entrance.',
      },
      {
        q: 'Is Pha That Luang open on Monday?',
        a: 'The inner cloister generally follows a Tuesday–Sunday schedule, and the outer plaza may be accessible even when the enclosure is closed. Always verify on-site or on the Google Maps listing before going.',
      },
      {
        q: 'Can you take photos at Pha That Luang?',
        a: 'Yes — the plaza and grounds are perfect for photos. Be respectful inside temple halls and ask before photographing people or monks.',
      },
      {
        q: 'How do you get there from central Vientiane?',
        a: 'It is about 4 km north-east of the centre. A tuk-tuk or ride-hail trip is the usual way; agree the fare before you set off.',
      },
    ],
    related: ['entrance-fee-opening-hours', 'that-luang-festival', 'history-architecture'],
  },
  {
    slug: 'entrance-fee-opening-hours',
    metaTitle: 'Pha That Luang Entrance Fee & Opening Hours (2026)',
    metaDescription:
      'Pha That Luang admission and opening hours: the Lao tourism authority lists 30,000 LAK, Tuesday–Sunday 08:00–12:00 and 13:00–16:00. Verify locally before visiting.',
    h1: 'Pha That Luang Entrance Fee & Opening Hours',
    intro:
      'Practical money-and-time details for visiting Pha That Luang: what the ticket covers, what is free, the daily opening hours, and how festival dates can change the rules. Figures below were checked in October 2026 and may change — confirm at the booth or on the Google Maps listing.',
    sections: [
      {
        heading: 'At a glance',
        body: ['A quick summary of what costs what:'],
        list: [
          'Outer plaza, King Setthathirath statue and both flanking temples: free.',
          'Inner cloister (the main stupa enclosure): about 30,000 LAK for foreign visitors.',
          'Lao nationals are typically charged a lower rate, and children are often free or reduced.',
          'Sinh (skirt) rental at the entrance: roughly 10,000–20,000 LAK.',
        ],
        note: 'Prices are indicative. Carry small LAK notes and confirm the amount at the booth — rates can be adjusted by the site.',
      },
      {
        heading: 'What the ticket covers',
        body: [
          'The inner-cloister ticket gives access to the terraces around the main stupa and the ring of 30 paramita stupas.',
          'Free and always open to everyone: the outer plaza, the surrounding gardens, the King Setthathirath statue, and the two side temples with their reclining Buddha and murals.',
        ],
      },
      {
        heading: 'Opening hours',
        body: [
          'The Lao tourism authority lists the main stupa visiting hours as 08:00–12:00 and 13:00–16:00, Tuesday to Sunday (closed Monday).',
          'The surrounding plaza has different access conditions from the ticketed inner enclosure. Ask locally about festival closures and changes.',
        ],
        note: 'Source: Tourism Laos, Vientiane Capital (consulted 16 November 2026): https://www.tourismlaos.org/central-provinces/vientiane-capital/. Confirm the posted schedule on the day.',
      },
      {
        heading: 'Special dates & festival entry',
        body: [
          'Entry rules can differ on festival days. Laos’ official news agency KPL reported free entry to Pha That Luang during the April 14–16, 2026 festival period.',
          'Boun That Luang — the main annual festival, usually in November — draws huge crowds, and arrangements around the site (road closures, entry) can change for those days.',
        ],
        note: 'Always check the official announcements or the Google Maps listing close to any major date before assuming the standard ticket applies.',
      },
      {
        heading: 'Payment tips',
        body: [
          'Bring Lao kip in cash; cards are not reliably accepted at the booth.',
          'Small denominations make the transaction easier and tips for sinh rental smoother.',
          'Keep your ticket stub until you leave the enclosure.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is the entrance fee to Pha That Luang?',
        a: 'Around 30,000 LAK for foreign visitors to enter the inner cloister. The outer plaza and the two side temples are free.',
      },
      {
        q: 'What are the opening hours of Pha That Luang?',
        a: 'Tourism Laos lists 08:00–12:00 and 13:00–16:00, Tuesday to Sunday, with Monday closed. Confirm any changes at the entrance.',
      },
      {
        q: 'Is Pha That Luang free during the That Luang Festival?',
        a: 'KPL reported free entry for the April 14–16, 2026 festival period. Boun That Luang itself is normally in November and its arrangements differ year to year — check official sources before you go.',
      },
      {
        q: 'Can I pay by card at Pha That Luang?',
        a: 'Cash in Lao kip is the safe default. Bring small notes and do not assume cards are accepted.',
      },
      {
        q: 'Are children free at Pha That Luang?',
        a: 'Lao children are typically free or charged a reduced rate; foreign children may still be charged. Confirm at the booth.',
      },
      {
        q: 'Do I have to rent a sinh?',
        a: 'Only if your clothing does not cover your shoulders and knees. Sinh skirts are available to rent at the entrance.',
      },
    ],
    related: ['visiting-guide', 'that-luang-festival', 'history-architecture'],
  },
  {
    slug: 'that-luang-festival',
    metaTitle: 'That Luang Festival (Boun That Luang): Dates, Rituals & Visitor Tips',
    metaDescription:
      'Everything about the That Luang Festival in Vientiane: when it is held (full moon of the 12th lunar month), the dawn Tak Bat alms-giving, the Wien Tien candlelight procession, and practical tips for visitors.',
    h1: 'That Luang Festival (Boun That Luang)',
    intro:
      'Boun That Luang is the largest Buddhist festival in Laos and the high point of the year around Pha That Luang. This page explains when it happens, the key rituals, and how to visit without stress.',
    sections: [
      {
        heading: 'When is it?',
        body: [
          'The festival centres on the full moon of the 12th lunar month, which usually falls in November.',
          'It lasts several days — commonly around three to seven — with the main ceremonies near the full moon.',
          'Because the date follows the lunar calendar, check local announcements each year rather than a fixed Gregorian date.',
        ],
      },
      {
        heading: 'What happens during the festival',
        body: ['Two rituals define the celebration:'],
        list: [
          'Tak Bat (dawn alms-giving): laypeople offer food to rows of monks who circulate around the stupa at first light.',
          'Wien Tien (candlelit procession): in the evening, devotees walk clockwise around the stupa three times carrying candles, incense and flowers.',
          'Around the grounds, trade fairs, cultural performances, games and food stalls turn the area into a city-wide event.',
        ],
      },
      {
        heading: 'Why it matters',
        body: [
          'Boun That Luang marks the end of the Buddhist Lent (Ok Phansa) period and is the most important merit-making occasion in the Lao calendar.',
          'It is also a strong expression of national identity centred on the country’s most sacred stupa.',
        ],
      },
      {
        heading: 'A note on 2026 dates',
        body: [
          'Laos’ official news agency KPL reported free entry to Pha That Luang during the April 14–16, 2026 festival period — a separate occasion from the main November Boun That Luang.',
          'On any special date, entry and access arrangements can differ from the normal daily routine, so check official announcements close to the time.',
        ],
      },
      {
        heading: 'Visitor tips',
        body: [
          'Arrive early for the dawn alms-giving and expect large crowds for the evening procession.',
          'Roads around the site are often restricted or closed; plan transport in advance and wear comfortable shoes.',
          'Dress modestly, bring water, and keep belongings secure in dense crowds.',
          'Be discreet with photography during ceremonies — observe and enjoy rather than disrupt worshippers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When is Boun That Luang in 2026?',
        a: 'It is usually held around the full moon of the 12th lunar month, often in November. Because it follows the lunar calendar, confirm the exact dates through local announcements each year.',
      },
      {
        q: 'What is Wien Tien?',
        a: 'Wien Tien is the evening candlelit procession in which devotees circle the stupa three times with candles, incense and flowers.',
      },
      {
        q: 'Is entry free during the festival?',
        a: 'KPL announced free entry for the April 14–16, 2026 festival period. For Boun That Luang itself, arrangements vary by year — check official sources before you go.',
      },
      {
        q: 'Can tourists join the festival?',
        a: 'Yes, respectfully. Visitors may watch the ceremonies and join the outward procession, but should not obstruct worshippers or monks.',
      },
      {
        q: 'How crowded does it get?',
        a: 'Very — hundreds of thousands of people attend. Plan transport early and expect packed grounds.',
      },
      {
        q: 'What should I wear to the festival?',
        a: 'Modest clothing that covers your shoulders and knees; bring or rent a sinh if needed.',
      },
    ],
    related: ['entrance-fee-opening-hours', 'visiting-guide', 'history-architecture'],
  },
  {
    slug: 'history-architecture',
    metaTitle: 'Pha That Luang History & Architecture: The Golden Stupa Explained',
    metaDescription:
      'The history of Pha That Luang from the Ashoka legend to King Setthathirath’s 1566 rebuild, the 1828 destruction and French restoration — plus how to read its three-level Buddhist-cosmology architecture.',
    h1: 'Pha That Luang: History & Architecture',
    intro:
      'Pha That Luang is more than a stupa — it is a layered record of Lao history and Buddhist symbolism. This page traces its origins and rebuilds, then explains how to read the three tiers of its architecture.',
    sections: [
      {
        heading: 'A short timeline',
        body: [
          '3rd century BC (legend): a stupa is said to have been built to house a relic brought by Buddhist missionaries sent by the Indian emperor Ashoka.',
          '1566: King Setthathirath moved the capital to Vientiane and rebuilt Pha That Luang in something close to its current form.',
          '1828: the monument was destroyed during the Siamese invasion and left in ruins.',
          '1930s: it was restored by the French École française d’Extrême-Orient together with Lao authorities to the form visitors see today.',
        ],
        note: 'The dates mix legend and documented history. The 1566 rebuilding and the 1930s restoration are well attested; the earlier Ashoka-era origin is traditional rather than firmly documented.',
      },
      {
        heading: 'What the stupa enshrines',
        body: [
          'Tradition holds that Pha That Luang contains a breastbone relic of the Buddha, which underpins its status as the most sacred site in Laos.',
        ],
      },
      {
        heading: 'The three levels, explained',
        body: ['The monument is built as three diminishing tiers, each echoing a realm of Buddhist cosmology:'],
        list: [
          'Base (Kama-loka): a large square platform about 69 metres across, with four Haw Vihan porches facing the cardinal directions.',
          'Second level (Rupa-loka): about 47 metres, ringed by 30 small stupas that represent the 30 paramita, or perfections, of Buddhist practice.',
          'Spire (Arupa-loka): a towering finial about 45 metres tall, topped by a lotus-bud shape and covered in gold.',
        ],
        note: 'These measurements are approximate, editorial figures. The key point is the three-tier symbolism of the realms of desire, form and formlessness.',
      },
      {
        heading: 'A national symbol',
        body: [
          'Pha That Luang appears on Laos’ national emblem, on banknotes and on official seals.',
          'Beyond religion, it is the clearest single symbol of Lao sovereignty and identity.',
        ],
      },
      {
        heading: 'Visiting today',
        body: [
          'Treat the site as a living religious monument: keep a respectful distance from active shrines, follow the etiquette notes on the Visiting Guide page, and avoid climbing the structure.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who built Pha That Luang?',
        a: 'King Setthathirath rebuilt it in 1566 in its present form. Earlier structures trace back to a legend of an Ashoka-era stupa built to house a Buddhist relic.',
      },
      {
        q: 'Why was Pha That Luang destroyed?',
        a: 'It was ruined during the 1828 Siamese invasion and left in rubble until the 1930s restoration led by the French EFEO with Lao authorities.',
      },
      {
        q: 'How tall is the golden stupa?',
        a: 'The spire is about 45 metres tall. The whole monument is larger overall, sitting on a square base roughly 69 metres across.',
      },
      {
        q: 'What do the 30 small stupas mean?',
        a: 'They represent the 30 paramita (perfections) in Buddhist teaching, arranged on the second tier of the monument.',
      },
      {
        q: 'Is Pha That Luang on the Lao national emblem?',
        a: 'Yes. It is the national symbol of Laos and appears on the emblem, banknotes and official seals.',
      },
      {
        q: 'What relic does Pha That Luang hold?',
        a: 'Tradition says it enshrines a breastbone relic of the Buddha.',
      },
    ],
    related: ['visiting-guide', 'entrance-fee-opening-hours', 'that-luang-festival'],
  },
];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}
