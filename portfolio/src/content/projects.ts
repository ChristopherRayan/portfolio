// Client projects shown alongside Msambizi. Used by `npm run seed:recognition`
// and as the fallback when the CMS is unavailable.

export const cabesProject = {
  _id: 'local-cabes',
  title: 'CABES Company',
  slug: 'cabes',
  subtitle: 'Website and online seed shop for a certified seed producer in Lilongwe.',
  category: 'Web Development',
  duration: '2026',
  role: 'Designer & Developer',
  description:
    'Company website and online seed shop for CABES, a certified grain-legume seed producer serving smallholder farmers across Malawi.',
  longDescription: '',
  overview:
    'CABES Company is a registered agribusiness in Area 49, Lilongwe, producing certified soybean, groundnut and common bean seed for smallholder farmers. I designed and built its website: a company profile, product catalogue, leadership and achievements pages, and an online shop where farmers and partners can order seed.',
  problem:
    'Farmers, NGOs and development partners had no single place to learn about CABES, check that its seed is certified, and place an order. Orders depended on personal contacts, and the company’s track record with partners such as FAO and ICRISAT was not visible to new customers.',
  solution: {
    description:
      'A fast, mobile-friendly site that presents CABES’s credentials up front — certification class, Malawi Seed Act (2022) compliance and registration number — and turns interest into orders through a simple shop: choose a seed and pack size, submit details, get confirmation within 24 hours and pay by mobile money.',
    coreLogic: '',
  },
  features: [
    { title: 'Online seed shop', description: 'Products filtered by crop, with pack sizes, quantities and an order form.' },
    { title: 'Mobile money payments', description: 'Customers choose Airtel Money or TNM Mpamba and receive payment instructions.' },
    { title: 'Product catalogue', description: 'Each certified seed with its benefits, certification class and agronomic traits.' },
    { title: 'Company credibility', description: 'Leadership, partnerships and milestones presented for farmers, NGOs and institutions.' },
    { title: 'Admin dashboard', description: 'Staff manage products and incoming seed orders from a private dashboard.' },
    { title: 'Page-view analytics', description: 'Built-in visit tracking so the company can see which pages bring customers in.' },
  ],
  technologies: ['React', 'Serverless API', 'Vercel'],
  imageUrl: '/uploads/projects/cabes-home.jpg',
  liveUrl: 'https://cabes-six.vercel.app',
  githubUrl: '',
  featured: true,
  order: 1,
  screenshots: {
    'Home page': '/uploads/projects/cabes-home.jpg',
    'Certified seed catalogue': '/uploads/projects/cabes-products.jpg',
    'Home page on mobile': '/uploads/projects/cabes-mobile.jpg',
  },
};
