import { RoadmapStep, Testimonial, Review, SuccessClip, SocialLink } from './types';
import React from 'react';


export const COLORS = {
  gold: '#d4af37',
  goldLight: '#f3cf7a',
  black: '#050505',
  cardBg: '#111111',
};

export const SKOOL_URL = "https://www.skool.com/the-winnertraderscycle-4120/about?ref=e161d01db29645eaae9f6de2c841fd59";
export const YOUTUBE_URL = "https://www.youtube.com/watch?v=9I-qRU3WtbY";
export const YOUTUBE_ID = "9I-qRU3WtbY";
export const WHATSAPP_URL = "https://wa.me/qr/HWQFN3JQY2SPJ1";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'YouTube',
    url: 'https://youtube.com/@thewinnertraderscycle?si=q6NSj9HmNzlJo_7_',
    color: '#FF0000',
    icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@the.winner.trader0?_r=1&_t=ZN-91pBlV4RfJG',
    color: '#00F2EA',
    icon: <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.36-.54.4-.89.98-1.03 1.64-.13.47-.12.95-.12 1.44.02.5.11.99.3 1.45.33.7.95 1.24 1.66 1.57.49.25 1.05.37 1.6.39.77.04 1.56-.14 2.22-.55.65-.41 1.08-1.03 1.3-1.75.15-.44.18-.9.18-1.36-.01-4.43-.01-8.86-.01-13.29z"/>
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/the_winner_traders_cycle?igsh=MWhlcGRmeWFiNzFjdQ==',
    color: '#E1306C',
    icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/19qiPTz6ZT/',
    color: '#1877F2',
    icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  }
];

export const FORMULA = [
  { letter: 'K', label: 'Knowledge' },
  { letter: 'P', label: 'Process' },
  { letter: 'M', label: 'Mindset' },
  { letter: 'S', label: 'Strategy' },
  { letter: 'T', label: 'Time' },
];

export const CORE_MODULES = [
  { id: 1, title: 'Knowledge', subtitle: 'K — Knowledge', description: 'The Foundation of Mastery. True trading success begins with understanding. Build a solid base.' },
  { id: 2, title: 'Process', subtitle: 'P — System & Process', description: 'Structure Creates Freedom. Without a process, traders fall into emotional decisions.' },
  { id: 3, title: 'Mindset', subtitle: 'M — Mindset', description: 'Identity Transformation. Your performance is a mirror of your identity, not just strategy.' },
  { id: 4, title: 'Strategy', subtitle: 'S — Strategy', description: 'Knowledge in Motion. Execution is potential; knowledge in action is power.' },
  { id: 5, title: 'Time', subtitle: 'T — Time', description: 'The Multiplier. Time is the ultimate amplifier — it multiplies results and freedom.' },
];

export const SUCCESS_CLIPS: SuccessClip[] = [
  { videoThumb: 'https://img.youtube.com/vi/qrcWwLPNfJc/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/qrcWwLPNfJc?si=Qu66R2mvbpkeFZMl' },
  { videoThumb: 'https://img.youtube.com/vi/3BN3SAreiyA/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/3BN3SAreiyA?feature=shared'},
  { videoThumb: 'https://img.youtube.com/vi/--g6Crahp64/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/--g6Crahp64?si=XE4ZJ9WdM37YicRb' },
  { videoThumb: 'https://img.youtube.com/vi/s7I4YOyRZ0s/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/s7I4YOyRZ0s?si=rUs25au9MQgVxLPR' },
  { videoThumb: 'https://img.youtube.com/vi/li-sE--xYt0/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/li-sE--xYt0?si=Vd1imzQooeiTSCqA', },
  { videoThumb: 'https://img.youtube.com/vi/zNDxDACssOY/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/zNDxDACssOY?si=qotO1l_y7JVq3XNc', },
  { videoThumb: 'https://img.youtube.com/vi/K2s9HS9Tcj4/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/K2s9HS9Tcj4?si=_QyFPsQ--b-KrvDY',},
  { videoThumb: 'https://img.youtube.com/vi/9UczRW9qeQE/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/9UczRW9qeQE?si=wmDBTuIfxjrk4faZ',  },
  { videoThumb: 'https://img.youtube.com/vi/oZozVx180zU/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/oZozVx180zU?si=eTajw3UlyrMG03XH',  },
  { videoThumb: 'https://img.youtube.com/vi/P1AePa6Mb4Q/maxresdefault.jpg', videoUrl: 'https://youtube.com/shorts/P1AePa6Mb4Q?si=TE3tJw504vEtzRQr',  },
];

export const REVIEWS: Review[] = [
  { image: '/R1.png',  name: 'Alamin Husain',  position: 'Member', rating: 5 },
  { image: '/R2.png',  name: 'Abel Micheal',  position: 'Member', rating: 5 },
  { image: '/R3.png',  name: 'Hitesh Babu',  position: 'Member', rating: 5 },
  { image: '/R4.png',  name: 'Abel Micheal',  position: 'Member', rating: 5 },
  { image: '/R5.png',  name: 'Mustapha Muhammad Nasiru',  position: 'Member', rating: 5 },
  { image: '/R6.png',  name: 'Ahmad Muhammad Kabir',  position: 'Member', rating: 5 },
  { image: '/R7.png',  name: 'Hafiza Azizi',  position: 'Member', rating: 5 },
  { image: '/R8.png',  name: 'Ahmad Muhammad kabir',  position: 'Member', rating: 5 },
  { image: '/R9.png',  name: 'Kelvin Sauly',  position: 'Member', rating: 5 },
  { image: '/R10.png', name: 'Tanguy Niteka', position: 'Member', rating: 5 },
  { image: '/R11.png', name: 'Abel Micheal', position: 'Member', rating: 5 },
  { image: '/R12.png', name: 'Ahmad Muhammad Kabir', position: 'Member', rating: 5 },
];


export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    phase: 1,
    title: 'LEARNING',
    description: 'Foundation Phase – Build Knowledge & Understanding',
    details: [
      'Study the Winner Traders courses.',
      'Learn the Dynamic Market Concepts.',
      'Create your personalized Dynamic Trading Plan.',
      'Backtest & Forward-test the Winner Dynamic Strategies.'
    ],
    label: 'MONTHS 1-3:'
  },
  {
    phase: 2,
    title: 'PRACTICE',
    description: 'Application Phase – Build Your Edge',
    details: [
      'Apply your knowledge on live charts.',
      'Refine and test your trading strategy.',
      'Gather data and track performance metrics.',
      'Begin developing your unique trading edge.'
    ],
    label: 'MONTHS 4-6:'
  },
  {
    phase: 3,
    title: 'TRADING',
    description: 'Execution Phase – Go Live with Discipline',
    details: [
      'Start trading live accounts with risk control.',
      'Join free funded account trials to gain exposure.',
      'Journal every trade — track progress, mindset & performance.'
    ],
    label: 'MONTHS 7-10:'
  },
  {
    phase: 4,
    title: 'REFINEMENT',
    description: 'Optimization Phase – Review & Scale',
    details: [
      'Review your data and trading performance.',
      'Identify patterns, strengths, and growth areas.',
      'Acquire funded accounts & trade larger capital responsibly.'
    ],
    label: 'MONTHS 11-12:'
  },
  {
    phase: 5,
    title: 'MASTERY',
    description: 'Elevation Phase – Continuous Growth & Scaling',
    details: [
      'Commit to constant self-improvement.',
      'Optimize your trading plan and refine entries/exits.',
      'Scale your accounts while maintaining discipline & consistency.',
      'Lead by example — become a Winner Trader for life.'
    ],
    label: 'MONTHS 12+:'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  
];
