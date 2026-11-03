export const personalInfo = {
  name: 'Aman Goel',
  initials: 'AG',
  title: 'Full-Stack Developer & AI Enthusiast',
  tagline: `I craft fast, accessible, and delightfully animated web experiences
 turning ideas into pixel-perfect products.`,
  location: 'Delhi, India',
  github: 'Github',
  githuburl: 'https://github.com/Amangoel22',
  linkedinUrl: 'https://www.linkedin.com/in/aman-goel2203/',
  linkedinLabel: 'LinkedIn',
  leetcodeUrl: 'https://leetcode.com/u/aman_goel/',
  portfolioImage: '/profile/profile.jpeg',
  email: 'aman.goelmg@gmail.com'
}

export const workExperience = [
  {
    id: 'we-1',
    period: 'August 2026 — Present',
    title: 'Software Development Trainee',
    organisation: 'TO THE NEW',
    // description:
    //   'Developed a full-stack web application powered by AI to enhance runway safety by detecting foreign objects and potential hazards on the runway, providing real-time alerts to air traffic controllers.',
  },  
  {
    id: 'we-2',
    period: 'June 2026 — July 2026',
    title: 'Software Development Intern',
    organisation: 'Airports Authority of India (AAI)',
    description:
      'Developed a full-stack web application powered by AI to enhance runway safety by detecting foreign objects and potential hazards on the runway, providing real-time alerts to air traffic controllers.',
  },
  {
    id: 'we-3',
    period: 'June 2025 — August 2025',
    title: 'Web Development Intern',
    organisation: 'DRDO, Ministry of Defence, Govt. of India',
    description:
      'Developed and deployed a full-stack Complaint Management Portal. Built a responsive dashboard, integrated dynamic complaint tracking and streamlined workflows.',
  }
]

export const positionsOfResponsibility = [
  {
    id: 'por-1',
    period: 'March 2026 - Present',
    title: 'Head - Student Grievance Committee',
    organisation: 'Guru Tegh Bahadur 4th Centenary Engineering College',
    description: [
      'Personally recommended by the Dean of college for appointment as Head of the Student Grievance Committee.'
    ],
  },
  {
    id: 'por-2',
    period: 'September 2024 - September 2026',
    title: 'Executive (Former Social Media Lead & Event Manager)',
    organisation: 'CodeGeeks - Coding Society',
    bullets: [
      'Hosted multiple tech events, workshops and seminars.',
      'Spearheaded 3 national level hackathons.',
      "Managed the society's social media presence.",
    ],
  },
  {
    id: 'por-3',
    period: 'March 2025 - Present',
    title: 'Core Placement Coordinator',
    organisation: 'GTB4CEC Training and Placement Cell',
    description: [
      'Gaining exposure to the corporate world and developing professionalism while assisting with placement drives and corporate interactions.'
    ],
  },
  {
    id: 'por-4',
    period: 'March 2025 - Present',
    title: 'Content Team Member',
    organisation: 'Wordsmith - Literary Club',
    bullets: [
      'Organised Vakyasangram 2025 and AnimeXcon.',
      'Actively contributed towards the monthly college newsletter.'
    ],
  },
]

export const education = [
  {
    id: 'ed-1',
    period: 'September 2023 — Present',
    title: 'Bachelor of Technology (B.Tech) - Computer Science and Engineering',
    institution: 'Guru Gobind Singh Indraprastha University (GGSIPU)',
    grade: 'CGPA: 8.75',
  },
  {
    id: 'ed-2',
    period: 'March 2008 — June 2022',
    title: 'Secondary School Education',
    institution: 'Goodley Public School',
    grade: 'Percentage: 90.8%',
  },
]

export const projects = [
  {
    id: 'p-1',
    title: 'Portfolio Website v2',
    description:
      'An upscale of the previously built portfolio website with upgraded styling, react framework and more with backend integration to store visitors responses.',
    icon: 'fa-solid fa-user',
    image: '/projects/portfoliov2.png',
    liveUrl: 'https://react-portfolio-d0au.onrender.com/',
  },
  {
    id: 'p-2',
    title: 'DeepTrace',
    description:
      'An AI powered web application aimed just not at detecting deepfake videos but also providing in depth analysis of the video to determine its authenticity, supporting multiple features.',
    icon: 'fa-solid fa-user-secret',
    image: '/projects/deeptrace.png',
    // liveUrl: '#',
  },
  {
    id: 'p-3',
    title: 'Complaint Management (CMS)',
    description:
      'A full stack complaint management system developed to help an organization log, manage and resolve complaints quickly and efficiently.',
    icon: 'fa-solid fa-screwdriver-wrench',
    image: '/projects/cms.png',
  },
  {
    id: 'p-4',
    title: 'AeroSafe AI',
    description:
      'An AI-powered solution for enhancing runway safety by detecting foreign objects and potential hazards on the runway, providing real-time alerts to air traffic controllers.',
    icon: 'fa-solid fa-plane-circle-check',
    image: '/projects/aerosafe.png',
    // liveUrl: '',
  },
    {
    id: 'p-5',
    title: 'Deadline Zero',
    description:
      'A smart execution platform designed to help users consistently finish important work before deadlines. It features intelligent scheduling, immersive mission mode, focus tracking, productivity analytics, and personalized recommendations to build better work habits.',
    icon: 'fa-solid fa-list-check',
    image: '/projects/deadlinezero.png',
    liveUrl: 'https://frontend-6p1e.onrender.com'
  },
  {
    id: 'p-5',
    title: 'Convene',
    description:
      'An all-in-one event operations platform that brings participants, team responsibilities, resources, and issue management under one roof, making event execution seamless and organized.',
    icon: 'fa-solid fa-list-check',
    image: '/projects/convene.png',
    liveUrl: 'https://convene-oxmg.onrender.com/'
  },

]

export const minorProjects = [
  {
    id: 'mp-1',
    title: 'Air Pollution Tracker',
    icon: 'fa-solid fa-smog',
    description: 'IoT based air pollution monitor, powered by Arduino and NodeMCU ESP8266, which collects real-time air quality data and displays it on a web dashboard (Blynk) for easy monitoring, analysis and real time updates.',
    image: '/projects/iot.png',
  },
  {
    id: 'mp-2',
    title: 'shop.com',
    description:
      'An e-commerce website built with the PERN stack, featuring user authentication, product browsing, shopping cart functionality, and a secure checkout process with Razorpay integration.',
    icon: 'fa-solid fa-cart-shopping',
    image: '/projects/shop.png',
    liveUrl: 'https://shop-com-frontend.onrender.com/',
  },
  {
    id: 'mp-3',
    title: 'Memory Card Game',
    description: 'A fun and interactive Memory Card Game built to challenge focus and recall. Flip cards, find matching pairs, and beat your best score.',
    icon: 'fa-solid fa-brain',
    image: '/projects/memory_card.png',
    liveUrl: 'https://pair-card-game.vercel.app/',
    codeUrl: 'https://github.com/Amangoel22/Memory-Card-Game',
  },
  {
    id: 'mp-4',
    title: 'Simon Game',
    description: 'A web-based implementation of the classic Simon Game. Gameplay involves replicating increasingly complex sequences of colors and sounds.',
    icon: 'fa-solid fa-cubes',
    image: '/projects/simon.png',
    codeUrl: 'https://github.com/Amangoel22/Simon-Game',
    liveUrl: 'https://simon-game-iota-seven.vercel.app/',
  },
  {
    id: 'mp-5',
    title: 'Crypto Price Tracker',
    description: 'A live API powered crypto price tracker which provides a detailed analysis of each crypto currency.',
    icon: 'fa-solid fa-arrow-trend-up',
    image: '/projects/crypto.png',
    codeUrl: 'https://github.com/Amangoel22/Live-Crypto-Price-Tracker',
    liveUrl: 'https://crypto-price-tracker-live.vercel.app/',
  },
    {
    id: 'mp-6',
    title: 'shop.com',
    description:
      'An e-commerce website built with the PERN stack, featuring user authentication, product browsing, shopping cart functionality, and a secure checkout process with Razorpay integration.',
    icon: 'fa-solid fa-cart-shopping',
    image: '/projects/shop.png',
    liveUrl: 'https://shop-com-frontend.onrender.com/',
  },
]

import {
  faReact,
  faJs,
  faNodeJs,
  faHtml5,
  faCss3Alt,
  faBootstrap,
  faPython,
  faJava,
  faGitAlt,
  faGithub,
  faTailwindCss,
  faTypescript,
  faRedux,
  
} from '@fortawesome/free-brands-svg-icons'

import {
  faPeopleGroup,
  faLightbulb,
  faClock,
  faComments,
  faChessKing,
  faCompass,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons'

import {
  SiVercel,
  SiRender,
  SiNetlify,
  SiPhpmyadmin,
  SiXampp,
  SiC,
  SiCplusplus,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPhp,
  SiCanva,
  SiClaude,
  SiChatbot,
  SiGooglegemini,
  SiRailway,
  SiSupabase,
  SiJsonwebtokens,
  SiPrisma,
  SiOpenai,
  SiRedux,
} from 'react-icons/si'
import { TbBrandReactNative } from "react-icons/tb";

import { TbApi } from 'react-icons/tb'

export const skills = {
  'Development': {
    Frontend: [
      { name: 'HTML', icon: faHtml5 },
      { name: 'CSS', icon: faCss3Alt },
      { name: 'JavaScript', icon: faJs },
      { name: 'Bootstrap', icon: faBootstrap },
      { name: 'React.js', icon: faReact },
      { name: 'Tailwind CSS', icon: faTailwindCss },
      { name: 'React Native', icon: TbBrandReactNative},
      { name: 'Redux', icon: SiRedux },
    ],

    Backend: [
      { name: 'Node.js', icon: faNodeJs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Rest API', icon: TbApi },
      { name: 'Prisma', icon: SiPrisma },
      { name: 'JWT Authentication', icon: SiJsonwebtokens },
    ],
  },

  Languages: [
    { name: 'C', icon: SiC },
    { name: 'C++', icon: SiCplusplus },
    { name: 'Java', icon: faJava },
    { name: 'Php', icon: SiPhp },
    { name: 'Python', icon: faPython },
    { name: 'JavaScript', icon: faJs },
    {name: 'TypeScript', icon: faTypescript},
  ],

  'Soft Skills': [
    { name: 'Communication', icon: faComments },
    { name: 'Problem Solving', icon: faLightbulb },
    { name: 'Team Collaboration', icon: faPeopleGroup },
    { name: 'Leadership', icon: faChessKing },
    { name: 'Adaptability', icon: faCompass },
    { name: 'Time Management', icon: faClock },
  ],

  Other: [
    { name: 'Git', icon: faGitAlt },
    { name: 'Github', icon: faGithub },
    { name: 'Vercel', icon: SiVercel },
    { name: 'Render', icon: SiRender },
    { name: 'Netlify', icon: SiNetlify },
    { name: 'Railway', icon: SiRailway },
    { name: 'Supabase', icon: SiSupabase },
    { name: 'PhpMyAdmin', icon: SiPhpmyadmin },
    { name: 'WAMP / XAMPP', icon: SiXampp },
    { name: 'Canva', icon: SiCanva },
    { name: 'Claude', icon: SiClaude },
    { name: 'ChatGPT', icon: SiOpenai },
    { name: 'Gemini', icon: SiGooglegemini },
  ],
}

export const certificates = [
  {
    id: 'c-1',
    title: 'Intern at CFEES, DRDO',
    issuer: 'CFEES, DRDO',
    date: 'Aug 2025',
    description:
      'Completed 8 weeks of internship at CFEES, DRDO where I developed and deployed a full-stack Complaint Management Portal. Built a responsive dashboard, integrated dynamic complaint tracking and streamlined workflows.',
    image: '/certificates/drdo.jpeg',
  },
  {
    id: 'c-2',
    title: 'Python Bootcamp',
    issuer: 'Udemy',
    date: 'July 2024',
    description:
      'Completed python bootcamp from udemy, diving deep into the language.',
    image: '/certificates/python.jpeg',
  },
  {
    id: 'c-3',
    title: 'Web Development Bootcamp',
    issuer: 'Udemy',
    date: 'May 2026',
    description:
      'Understood web development concepts in PERN stack.',
    image: '/certificates/web.jpg',
  },
  {
    id: 'c-4',
    title: 'Java (Basic) Certification',
    issuer: 'HackerRank',
    date: 'June 2026',
    description:
      'Passed the Java (Basic) certification on HackerRank, demonstrating proficiency in Java programming fundamentals.',
    image: '/certificates/java_hack.png',
  },
  {
    id: 'c-5',
    title: 'Make Agentic AI Work for You',
    issuer: 'IBM',
    date: 'June 2026',
    description:
      'Completed the "Make Agentic AI Work for You" course from IBM, gaining insights into leveraging agentic AI for various applications, understanding RAG and multi-agent systems.',
    image: '/certificates/ai_completion.png',
  },
  {
    id: 'c-6',
    title: 'SQL (Basic) Certification',
    issuer: 'HackerRank',
    date: 'July 2026',
    description:
      'Completed the "SQL (Basic) Certification" on HackerRank, demonstrating proficiency in SQL fundamentals.',
    image: '/certificates/sql_hack.png',
  },
  {
    id: 'c-7',
    title: 'Intern at Airports Authority of India (AAI)',
    issuer: 'Airports Authority of India (AAI)',
    date: 'July 2026',
    description:
      'Completed 2 months of internship at Airports Authority of India (AAI), where I developed a full-stack web application powered by AI to enhance runway safety by detecting foreign objects and potential hazards on the runway, providing real-time alerts to air traffic controllers.',
    image: '/certificates/aai.jpeg',
  },
  {
    id: 'c-8',
    title: 'EJS Certification',
    issuer: 'Udemy',
    date: 'August 2026',
    description:
      'Completed the "EJS Certification" on Udemy, demonstrating proficiency in EJS templating.',
    image: '/certificates/ejs.jpg',
  },
  {
    id: 'c-9',
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: 'August 2026',
    description:
      'Completed the "Claude 101" course deepning my knowledge of Claude workflow and features.',
    image: '/certificates/claude101.png',
  },
  {
    id: 'c-10',
    title: 'Bharatiya Antariksh Hackathon 2026',
    issuer: 'ISRO & Hack2Skill',
    date: 'August 2026',
    description:
      'Participated in the Bharatiya Antariksh Hackathon 2026 organised by ISRO and Hack2Skill.',
    image: '/certificates/isro.png',
  },
  {
    id: 'c-11',
    title: 'React Native - The Practical Guide',
    issuer: 'Udemy',
    date: 'August 2026',
    description:
      'Completed the "React Native" course, understanding RN, Expo and related libraries for app development.',
    image: '/certificates/rn_course.jpg',
  },
]

export const achievements = [
  'Top 16% at Leetcode Contests (As of June 2026)',
  'Solved 250+ problems on Leetcode and other platforms (As of June 2026)',
  'Smart India Hackathon - Internal Hackathon Winner',
  'House Prefect - Captain',
  '7 Days DSA Challenge - CodeGeeks',
  'Literary Competition Winner - Story Telling',
  'Consistent Academic Performer and Merit Holder',
  'NSO Rank Holder',
]

export const tracks = [
  {
    title: "Como Vamos",
    artist: "Casa Rosa",
    src: "/music/Como Vamos.mp3"
  },
  {
    title: "Fields of fariness",
    artist: "Patrick Jordan",
    src: "/music/Fields of fariness.mp3"
  },
  {
    title: "Icelandic Arpeggios",
    artist: "Div Kid",
    src: "/music/Icelandic Arpeggios.mp3"
  }
]
