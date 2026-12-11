// Projects, in the order they appear. The first three with `featured: true` are shown
// on the home page. Card and header images look best as 1440×900 desktop screenshots;
// put images in public/uploads/projects/.
import type { Project } from './types';

export const projects: Project[] = [
  {
    title: 'Msambizi',
    slug: 'msambizi',
    subtitle: 'An AI-powered teaching and learning platform that extends the reach of educators — Ask · Learn · Excel.',
    category: 'AI & EdTech',
    duration: '2026',
    role: 'Lead Engineer & Developer',
    description: 'AI teaching and learning platform for universities and colleges. Overall winner at MZUNI Open Innovation Day and Best Innovator at the Motion National Finals.',
    longDescription: '',
    overview:
      'Msambizi, meaning “Teacher”, is a learning platform for universities and colleges developed by TechNix Africa. It gives students AI support after class while keeping that support within the course materials their educators approve. The idea came from Enock Samuel Mbewe, PhD. As lead engineer, I designed and built the platform from the ground up — its architecture, interface and most of its features — with product and design decisions researched and made together as a team. I also presented Msambizi at Mzuzu University’s Open Innovation Day and the Motion National Finals, where it won both times.',
    problem:
      'Across many African institutions, high student-to-lecturer ratios make one-on-one support difficult. When one lecturer is responsible for hundreds of students, individual learning difficulties are hard to spot early, and gaps often only become clear during assessments or examinations.',
    solution: {
      description:
        'Msambizi brings educator-guided learning to every student. It combines curriculum-grounded tutoring with responsible AI guardrails, academic integrity tools, progress tracking and learning analytics, so lecturers can identify learning gaps and respond sooner — without replacing the essential role of a teacher.',
      coreLogic: '',
    },
    features: [
      { title: '24/7 AI tutoring', description: 'Students get help any time, grounded in the course materials their educators approve.' },
      { title: 'Familiar voice and video', description: 'Learning support delivered through a familiar voice and video experience.' },
      { title: 'Self-assessment and instant feedback', description: 'Students check their understanding and get feedback straight away.' },
      { title: 'AI guardrails and academic integrity', description: 'Responsible limits keep AI support educational rather than doing the work for students.' },
      { title: 'Auto-proctoring', description: 'Supervision for lecturer-assigned assessments.' },
      { title: 'Teaching resources for educators', description: 'AI-assisted creation of slides, explainer videos and mind maps, plus learning analytics to spot gaps early.' },
    ],
    technologies: ['Artificial intelligence', 'Learning analytics', 'Web platform'],
    imageUrl: '/uploads/projects/msambizi-home.jpg',
    liveUrl: 'https://msambizi.africa',
    githubUrl: '',
    featured: true,
    screenshots: {
      'How it works: from class to independent study': '/uploads/projects/msambizi-how-it-works.jpg',
      'The academic approach': '/uploads/projects/msambizi-approach.jpg',
      'Free presentation offer for institutions': '/uploads/projects/msambizi-presentation.jpg',
      'Questions institutions should ask': '/uploads/projects/msambizi-institutions.jpg',
      'Sign in to the Msambizi workspace': '/uploads/projects/msambizi-sign-in.jpg',
      'Request a presentation': '/uploads/projects/msambizi-contact.jpg',
    },
  },
  {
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
    screenshots: {
      'Home page': '/uploads/projects/cabes-home.jpg',
      'Certified seed catalogue': '/uploads/projects/cabes-products.jpg',
      'Home page on mobile': '/uploads/projects/cabes-mobile.jpg',
    },
  },
  {
    title: 'Fashion Connect', slug: 'fashion-connect',
    subtitle: 'Fashion on the web', category: 'Web Development', duration: '',
    description: 'A fashion website built with React, Node.js, and MongoDB.',
    longDescription: 'Fashion Connect brings fashion content into a web interface. The original project artwork is shown here.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    imageUrl: '/uploads/1767103343706-kq75i3txti.png', featured: true,
  },
  {
    title: 'Ebenezer Poster', slug: 'ebenezer-poster',
    subtitle: 'Visual communication', category: 'Graphic Design', duration: '',
    description: 'Promotional poster design created in Adobe Photoshop.',
    longDescription: 'A poster design exploring typography, visual hierarchy, and composition. View the original artwork below.',
    technologies: ['Adobe Photoshop'],
    imageUrl: '/uploads/1767102939446-b6cgds98d3f.jpg', featured: false,
  },
];
