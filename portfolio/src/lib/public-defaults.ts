// Content shown when the CMS is unconfigured or unreachable. Everything here comes from
// the owner's existing portfolio and resume: no invented clients, metrics, or links.
// Once MongoDB is connected, the admin-managed content replaces these values.

export const defaultProfile = {
  name: 'Christopher Rayan Kuchawo',
  title: 'Full Stack Web Developer',
  email: 'christopherayankuchawo@gmail.com',
  phone: '+265990018322',
  location: 'Lilongwe, Malawi',
  bio: 'I build fast, accessible web applications with React, Next.js and Node.js, and bring a background in networking and cybersecurity to every project.',
  professionalSummary:
    'Software engineer trained across the full development lifecycle, from system design to deployment. My BSc in ICT at Mzuzu University covers software engineering, algorithms, distributed systems, AI, network security and database design. At the university’s ICT Directorate I built web applications on the MERN stack and kept the campus network running.',
  profileImageUrl: '/uploads/1774367687741-eesddq3rajr.png',
  heroImageUrl: '/uploads/1774367687741-eesddq3rajr.png',
  cvUrl: '/uploads/1774367716930-cmlgcjdwl9d.pdf',
  socialLinks: {} as Record<string, string | undefined>,
  experience: [
    {
      role: 'Junior Software Engineer (Intern)',
      company: 'TechNix Africa',
      period: '2026',
      highlights: [
        'Lead engineer on Msambizi, an AI teaching and learning platform for universities and colleges: designed and built it from the ground up, including its architecture, interface and most of its features.',
        'Presented Msambizi at Mzuzu University’s Open Innovation Day (overall winner) and the Motion National Finals (Best Innovator).',
        'Exhibited at the TNM Malawi AI Summit 2026 in Lilongwe.',
      ],
    },
    {
      role: 'Web Developer & Network Administrator',
      company: 'Mzuzu University ICT Directorate',
      period: '5 months',
      highlights: [
        'Built and deployed responsive web applications on the MERN stack.',
        'Monitored and maintained campus network systems for high availability.',
        'Resolved complex network configuration and hardware issues.',
        'Protected sensitive data using Burp Suite and Linux security tooling.',
      ],
    },
  ],
  education: [
    { degree: 'BSc in Information and Communication Technology', institution: 'Mzuzu University', status: 'Expected 2026' },
    { degree: 'Malawi School Certificate of Education (MSCE)', institution: 'Nthunzi Private Secondary School', status: '2019' },
  ],
  certifications: [
    { name: 'Cybersecurity Essentials', org: 'Cisco Networking Academy', year: '2025' },
    { name: 'Cyber Threat Management', org: 'Cisco Networking Academy', year: '2025' },
  ],
  languages: [
    { name: 'Chichewa', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Tumbuka', level: 'Advanced' },
  ],
};

export const defaultSkills = [
  { name: 'React', category: 'Frontend Development' },
  { name: 'Next.js', category: 'Frontend Development' },
  { name: 'Node.js', category: 'Backend Development' },
  { name: 'Express', category: 'Backend Development' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'Network administration', category: 'Networking & Security' },
  { name: 'Burp Suite', category: 'Networking & Security' },
  { name: 'Linux', category: 'System Administration' },
  { name: 'Adobe Photoshop', category: 'Design & Multimedia' },
];

export const defaultServices = [
  { _id: 'svc-web', title: 'Web applications', shortDesc: 'Full stack products built with React, Next.js and Node.js — responsive, accessible and fast.', icon: 'Code' },
  { _id: 'svc-network', title: 'Networks & infrastructure', shortDesc: 'Setting up, monitoring and troubleshooting networks so systems stay available.', icon: 'Server' },
  { _id: 'svc-security', title: 'Security reviews', shortDesc: 'Practical hardening and testing of web applications against common threats.', icon: 'Shield' },
];

import { msambiziProject } from '@/content/recognition';
import { cabesProject } from '@/content/projects';

export const localProjects = [
  msambiziProject,
  cabesProject,
  {
    _id: 'local-fashion-connect', title: 'Fashion Connect', slug: 'fashion-connect',
    subtitle: 'Fashion on the web', category: 'Web Development', duration: '',
    description: 'A fashion website built with React, Node.js, and MongoDB.',
    longDescription: 'Fashion Connect brings fashion content into a web interface. The original project artwork is shown here.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    imageUrl: '/uploads/1767103343706-kq75i3txti.png', featured: true, order: 2,
  },
  {
    _id: 'local-ebenezer-poster', title: 'Ebenezer Poster', slug: 'ebenezer-poster',
    subtitle: 'Visual communication', category: 'Graphic Design', duration: '',
    description: 'Promotional poster design created in Adobe Photoshop.',
    longDescription: 'A poster design exploring typography, visual hierarchy, and composition. View the original artwork below.',
    technologies: ['Adobe Photoshop'],
    imageUrl: '/uploads/1767102939446-b6cgds98d3f.jpg', featured: false, order: 3,
  },
];
