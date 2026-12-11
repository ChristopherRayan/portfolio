// Awards, events and milestones, newest first is not required: the site sorts by date.
// To add one: copy an entry, give it a unique slug, and put its photos in
// public/uploads/achievements/. Sources link to public coverage.
import type { Achievement } from './types';

const img = (name: string) => `/uploads/achievements/${name}.jpg`;

export const recognition: Achievement[] = [
  {
    slug: 'best-innovator-motion-national-finals-2026',
    kind: 'award',
    title: 'Best Innovator at the Motion National Finals',
    award: 'Best Innovator — first place, innovation category',
    event: 'Motion National Debate Championship 2026',
    organiser: 'Mibawa Studios, supported by the Malawi Gaming and Lotteries Authority (MAGLA)',
    date: '2026-12-04',
    location: 'Golden Peacock Hotel, Blantyre',
    prize: 'K700,000',
    project: 'msambizi',
    featured: true,
    summary:
      'Named Best Innovator at the national finals for Msambizi, an AI-powered teaching and learning platform, competing against innovators from 13 universities and colleges.',
    body: [
      'The Motion National Debate Championship, an initiative of Mibawa Studios supported by the Malawi Gaming and Lotteries Authority, brought together 13 universities and higher learning institutions. Alongside the debate finals, an innovation showcase recognised student-led solutions with economic and social potential.',
      'Representing Mzuzu University and TechNix Africa, I presented Msambizi — an AI-powered teaching and learning platform that makes personalised education accessible to every student, anytime and anywhere. It took first place in the innovation category, and I was named Best Innovator.',
      'This came a month after Msambizi was named overall winner at Mzuzu University’s Open Innovation Day. Being recognised at the national level is encouraging for what the platform can do for teaching and learning in Malawi.',
    ].join('\n\n'),
    images: [
      { url: img('best-innovator-3'), caption: 'Best Innovator award presentation at the Motion National Finals' },
      { url: img('best-innovator-1'), caption: 'MZUNI versus MUBAS in the national debate final' },
      { url: img('best-innovator-2'), caption: 'Mzuzu University’s Motion team in Blantyre' },
    ],
    sources: [
      { label: 'Mzuzu University on LinkedIn', url: 'https://www.linkedin.com/posts/mzuzu-university_kuchawo-wins-the-best-innovator-award-at-activity-7535314526783565824-SbcL' },
      { label: 'Malawi Broadcasting Corporation', url: 'https://mbc.mw/mubas-wins-2026-national-motion-debate-championship/' },
      { label: 'Find More Africa', url: 'https://findmoreafrica.com/mubas-magla-national-debate/' },
    ],
  },
  {
    slug: 'tnm-ai-summit-2026',
    kind: 'event',
    title: 'Exhibitor at the TNM Malawi AI Summit 2026',
    award: 'Exhibitor',
    event: 'TNM Malawi AI Summit 2026',
    organiser: 'TNM',
    date: '2026-12-08',
    location: 'BICC, Lilongwe',
    project: '',
    featured: true,
    summary:
      'Took part as an exhibitor at Malawi’s first AI summit, hosted by TNM, where industry and government discussed building national AI capacity, data protection, and the infrastructure it needs.',
    body: [
      'I took part in the summit as an exhibitor, alongside the companies, institutions and innovators shaping how Malawi adopts AI.',
      'TNM hosted its inaugural AI Summit in Lilongwe, described as the country’s first AI summit. Discussions covered how Malawi can build AI capacity on smaller, cost-effective data centres, how AI is already used in services such as mobile lending, and the constraints the sector faces — from foreign exchange and power shortages to digital infrastructure.',
      'The Minister of ICT also stressed the importance of protecting personal data and privacy as AI adoption grows, and TNM committed to a secretariat and task forces to carry the summit’s action points forward.',
    ].join('\n\n'),
    images: [
      { url: img('tnm-ai-summit-1'), caption: 'At the TNM Malawi AI Summit 2026' },
      { url: img('tnm-ai-summit-2'), caption: 'Exhibitor at the summit in Lilongwe' },
      { url: img('tnm-ai-summit-3'), caption: 'On the summit media wall' },
    ],
    sources: [
      { label: 'Nyasa Times', url: 'https://www.nyasatimes.com/tnm-says-malawi-can-build-ai-from-small-data-centres-not-giant-projects/' },
      { label: 'Malawi24', url: 'https://malawi24.com/2026/12/09/forex-power-shortages-threaten-malawis-ai-ambitions/' },
    ],
  },
  {
    slug: 'overall-winner-mzuni-open-innovation-day-2026',
    kind: 'award',
    title: 'Overall Winner, Mzuzu University Open Innovation Day',
    award: 'Overall Winner',
    event: 'Mzuzu University Open Innovation Day 2026',
    organiser: 'Mzuzu University',
    date: '2026-11-10',
    location: 'CODEL Complex, Mzuzu University',
    project: 'msambizi',
    featured: true,
    summary:
      'Msambizi was named overall winner among innovations in agriculture, health, entrepreneurship and education, at an event presided over by the Minister of ICT.',
    body: [
      'Mzuzu University’s Open Innovation Day, held under the theme “Engaging Minds and Empowering Futures through Creativity and Innovation for Wealth Creation”, showcased innovations across four sub-themes: sustainable agriculture and food systems; entrepreneurship and creative industries; green innovation and health; and innovation in education and skills development.',
      'The Guest of Honour was the Minister of Information and Communication Technology, Dr Shadric Namalomba. Representing TechNix Africa, I presented Msambizi, our AI-powered teaching and learning platform, which was named the overall winner of the day.',
      'What began as a simple idea — that every student deserves timely, personalised support regardless of class size — stood out among many impressive innovations. Msambizi was conceived by Enock Samuel Mbewe, PhD. I designed and built it from the ground up as lead engineer, with product and design decisions researched and made together as the TechNix Africa team.',
    ].join('\n\n'),
    images: [
      { url: img('technix-milestone-2'), caption: 'Receiving the Overall Winner award for Msambizi' },
      { url: img('technix-milestone-1'), caption: 'Presenting Msambizi to guests at the exhibition' },
      { url: img('open-innovation-day-5'), caption: 'Award presentation at the Open Innovation Day' },
      { url: img('open-innovation-day-1'), caption: 'Remarks during the Open Innovation Day programme' },
      { url: img('open-innovation-day-2'), caption: 'Address from the podium at the CODEL Complex' },
      { url: img('open-innovation-day-3'), caption: 'Guests touring the innovation exhibition' },
      { url: img('open-innovation-day-4'), caption: 'An innovation demonstrated to guests' },
    ],
    sources: [
      { label: 'Mzuzu University on LinkedIn', url: 'https://www.linkedin.com/posts/mzuzu-university_mzuni-hosts-open-innovation-day-mzuzu-university-activity-7526215659333226496-qGTE' },
      { label: 'TechNix Africa on LinkedIn', url: 'https://www.linkedin.com/posts/technix-africa_msambizi-technixafrica-edtechafrica-activity-7527638873359949824-uWdJ' },
    ],
  },
];
