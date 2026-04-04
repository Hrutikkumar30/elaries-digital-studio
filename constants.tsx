import React from 'react';
import { Skill, Experience, Project, Certification } from './types';

export const SKILLS: Skill[] = [
  { name: 'React', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'JavaScript', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Next.js', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind CSS', category: 'styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg' },
  { name: 'Node.js', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'CSS3', category: 'styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Figma', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Photoshop', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg' },
  { name: 'VS Code', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  { name: 'Git', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'C++', category: 'languages', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Java', category: 'languages', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'Python', category: 'languages', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'SQL', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: '3',
    title: 'Cinema Hub & Discovery',
    description: 'Advanced movie application with OMDb API integration and personalized watched lists.',
    long_description: 'A comprehensive movie database application that allows users to search, rate, and track their viewing history. Focuses on clean UI and efficient external API communication.',
    challenges: 'Synchronizing local state with persistent browser storage while fetching data from external APIs.',
    solution: 'Implemented custom React hooks for state persistence and debounced searching to minimize API calls.',
    features: ['OMDb API Search', 'User Rating System', 'Personal Watched Lists', 'Dynamic Statistics Dashboard'],
    image_url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop',
    tech_stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'API Integration'],
    live_url: '#',
    github_url: '#'
  },
  {
    id: '1',
    title: 'Organic Baby Care Ecommerce',
    description: 'A responsive e-commerce platform for Ayurvedic baby-care products with integrated payments.',
    long_description: 'Built a responsive Ayurvedic baby-care e-commerce site focused on high performance and top search visibility. Integrated specialized payment gateways and shipping logic for a seamless end-to-end shopping experience.',
    challenges: 'Optimizing high-quality product images for fast loads and ensuring reliable cross-device functionality.',
    solution: 'Used Context API for state management and Firebase for real-time data handling. Implemented SEO best practices to ensure discoverability.',
    features: ['PhonePe Payment Integration', 'Shiprocket Shipping API', 'Real-time Cart Management', 'SEO Optimization'],
    image_url: 'https://images.unsplash.com/photo-1515488403636-f04032788399?q=80&w=800&auto=format&fit=crop',
    tech_stack: ['React.js', 'Tailwind CSS', 'Firebase', 'Context API'],
    live_url: '#',
    github_url: '#'
  },
  {
    id: '2',
    title: 'Smart Healthcare Services App',
    description: 'AI-powered platform for at-home healthcare services including booking and digital pharmacy.',
    long_description: 'An at-home healthcare platform allowing users to register, book appointments for vaccinations, dental, and physio services. Designed with professionals in mind, providing them with digital tools for treatment tracking.',
    challenges: 'Building an intuitive booking system that manages professional availability in real-time.',
    solution: 'Leveraged Material UI for a clean professional interface and optimized backend endpoints for fast data retrieval.',
    features: ['Service Registration', 'Appointment Booking', 'Digital Pharmacy Integration', 'Professional Treatment Tools'],
    image_url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop',
    tech_stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Material UI'],
    live_url: '#',
    github_url: '#'
  }
];

export const FREELANCE_SAMPLES: Project[] = [
  {
    id: 'f1',
    title: "ScubaBoss Adventure",
    client: "ScubaBoss Adventure",
    impact: "40% increase in mobile bookings",
    description: "A premium booking and discovery platform for scuba diving adventures across the Indian coastline.",
    long_description: "ScubaBoss Adventure is the premier destination for divers in India. I was tasked with building a high-performance, visually immersive frontend that handles complex booking logic while maintaining a luxury feel.",
    challenges: "Handling high-resolution media (underwater videos and photos) without sacrificing page speed.",
    solution: "Used React for the frontend, implemented aggressive image optimization with WebP, and built a custom state machine for the booking process.",
    image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
    tech_stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
    features: ["Interactive Dive Maps", "Dynamic Booking Engine", "Equipment Rental", "Availability Calendars"],
    live_url: "https://scubaboss.in",
    github_url: "#"
  }
];

export const MOCK_CERTIFICATIONS: Certification[] = [
  {
    id: 'c1',
    title: 'Campus to Technical Careers Training Program',
    issuer: 'TNS India Foundation (Salesforce)',
    date: '2024',
    verify_url: '#',
    icon_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg'
  },
  {
    id: 'c2',
    title: 'Data Base Management System',
    issuer: 'NPTEL (MoE Gov. India)',
    date: '2023',
    verify_url: '#',
    icon_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'
  },
  {
    id: 'c3',
    title: 'CSS, JAVASCRIPT, PYTHON',
    issuer: 'Udemy',
    date: '2023',
    verify_url: '#',
    icon_url: 'https://www.vectorlogo.zone/logos/udemy/udemy-icon.svg'
  }
];

export const MOCK_EXPERIENCE: Experience[] = [
  {
    id: '1',
    role: 'Frontend Developer',
    company: 'Rayabhari Technologies Pvt. Ltd',
    period: 'Feb 2025 - Present',
    description: 'Advanced development specializing in React, Next.js, and Tailwind CSS. Focused on SEO-friendly, responsive e-commerce and enterprise solutions.',
    category: 'React',
    icon_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    tech_stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js'],
    achievements: [
      'Building scalable e-commerce sites with a strong focus on UI/UX.',
      'Deepening expertise in Next.js and TypeScript for optimized solutions.',
      'Developing reusable components for a consistent cross-platform design.'
    ],
    learnings: [
      'Advanced React patterns and server-side rendering with Next.js.',
      'Enterprise-grade state management.',
      'Performance profiling for high-traffic sites.'
    ],
    projects_worked: ['E-commerce Platform', 'Enterprise Monitoring Tool']
  },
  {
    id: '2',
    role: 'Java Full Stack Intern',
    company: 'Prinston Smart Engineers',
    period: 'Oct 2023 - Dec 2023',
    description: 'Developed full-stack web applications using Java and related technologies.',
    category: 'Java',
    icon_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    tech_stack: ['Java', 'SQL', 'HTML/CSS', 'JavaScript'],
    achievements: [
      'Contributed to backend architecture and database schema design.',
      'Integrated frontend components with Java-based APIs.',
      'Improved data handling efficiency in core modules.'
    ],
    learnings: [
      'Relational database management (DBMS/SQL).',
      'End-to-end application flow from server to browser.',
      'Agile development practices.'
    ],
    projects_worked: ['Internal Management Portal']
  }
];

export const MOCK_TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO at CloudPeak',
    content: 'An absolute pleasure to work with. The attention to detail in the UI is world-class.',
    avatar_url: 'https://picsum.photos/seed/sarah/100/100'
  }
];