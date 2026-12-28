export const MAIL = 'sobaniftikhar1098@gmail.com';

/* All portfolio content lives here. Edit text, links and images without touching components. */

/* The five products. Each has a drawing in lib/scenes.js under the same key. */
export const projects = [
  { k: 'leads', name: 'LEADS', log: 'AI-powered real estate intelligence platform.', live: null,
    sum: 'Finds property listings across four portals, ranks the best leads and drafts the outreach.', note: 'Built as one of two engineers, on a twelve-module pipeline.',
    steps: [{ t: 'Collect', d: 'Crawlers read four property portals in parallel, each on its own proxy.' }, { t: 'Store', d: 'Listings land in one database, ready to compare.' }, { t: 'Score', d: 'A trained model ranks every lead, so the best ones come first.' }, { t: 'Reach out', d: 'WhatsApp messages are drafted, and a person approves each one.' }],
    points: [{ t: 'Parallel scraping', d: 'Workers cover four platforms at once, each on its own proxy.' }, { t: 'Market intelligence', d: 'Tracks listing velocity, time on market and price trends.' }, { t: 'Lead scoring', d: 'A scikit-learn classifier ranks leads, and a Hugging Face model reads buyer intent.' }, { t: 'Human approval', d: 'Messages go out only after a person approves them.' }],
    tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'MongoDB', 'Celery', 'Redis', 'Scrapy', 'Playwright', 'scikit-learn', 'Hugging Face', 'WhatsApp Cloud API', 'Docker'] },
  { k: 'bol', name: 'BolDukan', log: 'Run your dukaan with a Roman Urdu voice note.', live: 'https://boldukan.netlify.app',
    sum: 'A WhatsApp assistant that replaces the paper register for small Pakistani shopkeepers.', note: 'National finalist, Alibaba Cloud AI Hackathon 2026.',
    steps: [{ t: 'Speak', d: 'The shopkeeper sends a voice note in Urdu or Roman Urdu.' }, { t: 'Transcribe', d: 'Whisper turns the audio into text.' }, { t: 'Understand', d: 'Rules read it first, and language models step in when they cannot.' }, { t: 'Record', d: 'The sale is saved and the stock count drops.' }],
    points: [{ t: 'Voice to action', d: 'Urdu and Roman Urdu voice notes become sales, stock updates and credit entries.' }, { t: 'Fuzzy item matching', d: 'Finds the same product across Urdu script, Roman Urdu and English.' }, { t: 'Approvals', d: 'High-value orders wait for a yes, and a rejection restores the stock.' }, { t: 'Safe delivery', d: 'HMAC-signed, idempotent webhooks and a CI/CD pipeline to a cloud VPS.' }],
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'React 19', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Socket.IO', 'WhatsApp Cloud API', 'Groq Whisper', 'Qwen / Gemini LLMs', 'Docker', 'GitHub Actions'] },
  { k: 'lms', name: 'Learnova LMS', log: 'Role-based learning management system.', live: null,
    sum: 'A learning platform where admins, instructors and students each get their own side.',
    steps: [{ t: 'Sign in', d: 'Admins, instructors and students each pass the same JWT filter.' }, { t: 'Handle', d: 'Spring Boot takes the request through controllers, services and repositories.' }, { t: 'Save', d: 'Courses, enrolments and results live in PostgreSQL.' }, { t: 'Grade', d: 'Timed quizzes are marked automatically.' }],
    points: [{ t: 'Secure access', d: 'JWT and OAuth sign-in with role-based permissions.' }, { t: 'Layered backend', d: 'DTOs and service patterns for grading, courses and analytics.' }, { t: 'Timed quizzes', d: 'Students enrol, take quizzes against the clock and are graded automatically.' }, { t: 'Containerised', d: 'Deployed with Docker, with secure config management.' }],
    tech: ['Spring Boot', 'Java', 'React.js', 'PostgreSQL', 'Docker', 'JWT', 'OAuth', 'Tailwind CSS'] },
  { k: 'sw', name: 'Swaari', log: 'Real-time ride-hailing, from booking to drop-off.', live: null,
    sum: 'Ride-hailing with separate rider and driver modules, covering the whole trip.',
    steps: [{ t: 'Book', d: 'A rider sets a pickup point and a destination.' }, { t: 'Offer', d: 'Nearby drivers answer live over Socket.IO.' }, { t: 'Match', d: 'The rider picks one, and both see the same trip.' }, { t: 'Ride', d: 'The trip is tracked all the way to drop-off.' }],
    points: [{ t: 'Live matching', d: 'Ride requests, status and arrival times over Socket.IO.' }, { t: 'Live map', d: 'Tracking, route plotting and distance-based fares.' }, { t: 'Nearest driver', d: 'Geolocation data decides who is offered the ride.' }, { t: 'Two roles', d: 'Riders and drivers each have their own access.' }],
    tech: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'Socket.IO', 'Google Maps API', 'JWT'] },
  { k: 'hm', name: 'HostelMate', log: 'Favor exchange platform for hostel residents.', live: 'https://hostel-mate-rho.vercel.app',
    sum: 'Hostel residents trade favours and earn karma for helping each other out.',
    steps: [{ t: 'Post', d: 'Someone needs a favour and puts karma on it.' }, { t: 'Accept', d: 'A neighbour in the hostel takes it on.' }, { t: 'Verify', d: 'The person who asked confirms it is done.' }, { t: 'Pay', d: 'The karma moves to whoever helped.' }],
    points: [{ t: 'Karma economy', d: 'Every favour has a price in points.' }, { t: 'Live tracking', d: 'Requests update in real time, with notifications.' }, { t: 'Linked data', d: 'Requests, offers and profiles are related in MongoDB.' }, { t: 'Secure sessions', d: 'JWT sign-in and profile management.' }],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'] },
];

/* University work and smaller builds. Drawings are in lib/thumbs.js. */
export const builds = [
  { k: 'evote', name: 'E-voting pipeline', d: 'Docker’s sample app, delivered to Kubernetes with tests and autoscaling.', tech: 'Jenkins, Kubernetes', live: null, source: 'https://github.com/soban-iftikhar/Acedemic-Projects/tree/main/evoting-app-devops' },
  { k: 'guard', name: 'Linux System Guardian', d: 'Process control, message passing and a multithreaded file analyser.', tech: 'C++, C, Bash', live: null, source: 'https://github.com/soban-iftikhar/Acedemic-Projects/tree/main/Operating%20System/LinuxSystemGuardian' },
  { k: 'ctf', name: 'Mini CTF', d: 'Capture-the-flag challenges in web security and cryptography.', tech: 'Flask and MERN', live: null, source: 'https://github.com/soban-iftikhar/Acedemic-Projects/tree/main/Information%20Security/Mini%20CTF' },
  { k: 'house', name: 'House price prediction', d: 'Six models compared on Islamabad homes, the best one served in an app.', tech: 'Python, scikit-learn', live: null, source: 'https://github.com/soban-iftikhar/Acedemic-Projects/tree/main/Machine%20Learning/house_price_prediction' },
  { k: 'league', name: 'Fantasy League System', d: 'Built on a stack, a queue and a search tree, all written from scratch.', tech: 'C++, data structures', live: null, source: null },
  { k: 'brew', name: 'Brew Cafe', d: 'A cafe site with a filterable menu and a cart that checks out over WhatsApp.', tech: 'React, Tailwind CSS', live: 'https://brew-isb.vercel.app/', source: 'https://github.com/soban-iftikhar/BREW' },
  { k: 'wordle', name: 'Wordle Clone', d: 'Complete game logic, tile feedback and an on-screen keyboard.', tech: 'React', live: 'https://wordle-eight-zeta.vercel.app/', source: 'https://github.com/soban-iftikhar/Frontend-projects' },
  { k: 'ttt', name: 'Tic-Tac-Toe AI', d: 'Three levels, up to a Minimax opponent that cannot be beaten.', tech: 'React, Minimax', live: 'https://tic-tac-toe-beta-silk.vercel.app/', source: 'https://github.com/soban-iftikhar/Frontend-projects' },
];

export const certificates = [
    { key: 'alibaba', title: 'AI Hackathon: National Finalist', issuer: 'Alibaba Cloud × COGNIX', date: 'Oct 2026', img: '/certificates/c5.webp', cid: 'FNL-24OCT26-P00739-1', verify: null,
      desc: 'Qualified for the National Final and presented BolDukan (then VerbaTask) in the Open Innovation track at the Pakistan-China Friendship Center, Islamabad.' },
    { key: 'alibaba', title: 'AI Hackathon: Regional Evaluation', issuer: 'Alibaba Cloud × COGNIX', date: 'Oct 2026', img: '/certificates/c4.webp', cid: 'ISB-11OCT26-P00739-1', verify: 'https://aihackathon.cognix-pk.com/certificate/Q8EC-J07A-QKEG',
      desc: 'Presented BolDukan (then VerbaTask) in Open Innovation at the Islamabad Regional Technical Evaluation, FAST NUCES Islamabad.' },
    { key: 'google', title: 'Foundations of Project Management', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c6.webp', cid: 'GNLP071TZ7K9', verify: 'https://coursera.org/verify/GNLP071TZ7K9',
      desc: 'Core project management principles, Waterfall and Agile methodologies, organizational culture and project team roles.' },
    { key: 'google', title: 'Project Initiation', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c7.webp', cid: 'PYGL8VNJ3EAM', verify: 'https://coursera.org/verify/PYGL8VNJ3EAM',
      desc: 'Defining goals, deliverables and scope; project charters, stakeholder analysis and RACI matrices.' },
    { key: 'google', title: 'Project Planning', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c8.webp', cid: 'K6049XWGHREV', verify: 'https://coursera.org/verify/K6049XWGHREV',
      desc: 'Work breakdown structures, milestones, budgeting, procurement and risk mitigation.' },
    { key: 'google', title: 'Project Execution', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c9.webp', cid: 'BL4V1JZ4AH8Z', verify: 'https://coursera.org/verify/BL4V1JZ4AH8Z',
      desc: 'Tracking quality and dependencies, communicating project status, closing projects and managing team dynamics.' },
    { key: 'google', title: 'Agile Project Management', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c10.webp', cid: 'XL1B0C050CNU', verify: 'https://coursera.org/verify/XL1B0C050CNU',
      desc: 'Agile and Scrum in depth: sprint planning, standups, backlog refinement, user stories and retrospectives.' },
    { key: 'google', title: 'Capstone: Project Management in the Real World', issuer: 'Google · Coursera', date: 'Oct 2026', img: '/certificates/c11.webp', cid: '7PO95S15NNWO', verify: 'https://coursera.org/verify/7PO95S15NNWO',
      desc: 'End-to-end project management applied to a real-world scenario, with full documentation and stakeholder reports.' },
    { key: 'google', title: 'Accelerate Your Job Search with AI', issuer: 'Google · Coursera', date: 'Nov 2026', img: '/certificates/c12.webp', cid: 'BSYFJHREBK1P', verify: 'https://coursera.org/verify/BSYFJHREBK1P',
      desc: 'Using generative AI to sharpen resumes and cover letters and prepare for technical and behavioral interviews.' },
    { key: 'cisco', title: 'JavaScript Essentials 1', issuer: 'Cisco Networking Academy', date: 'Feb 2025', img: '/certificates/c1.webp', cid: null, verify: null,
      desc: 'JavaScript foundations: syntax, variables, data types, control flow and functions.' },
    { key: 'cisco', title: 'JavaScript Essentials 2', issuer: 'Cisco Networking Academy', date: 'Mar 2025', img: '/certificates/c2.webp', cid: null, verify: null,
      desc: 'Advanced JavaScript: OOP, prototypes, classes, async operations and client-side scripting.' },
    { key: 'kaggle', title: 'Intro to SQL', issuer: 'Kaggle Learn', date: 'May 2025', img: '/certificates/c3.webp', cid: null, verify: null,
      desc: 'Hands-on SQL and BigQuery: SELECT, filtering, aggregations, GROUP BY and data transformations.' }
  ];

/* Six tools a group, so the grid stays even. `icon` is a file in public/logos. */
export const stack = [
  { label: 'Backend', items: [['Java', 'java', 'Learnova, OOP and DSA'], ['Spring Boot', 'spring-boot', 'Learnova'], ['Python', 'python', 'LEADS, house prices'], ['FastAPI', 'fastapi', 'LEADS'], ['Node.js', 'node', 'BolDukan, Swaari, HostelMate'], ['Express', 'express', 'BolDukan, Swaari, HostelMate']] },
  { label: 'Frontend', items: [['React', 'react', 'Every web app here'], ['Next.js', 'next-js', 'LEADS'], ['TypeScript', 'typescript', 'Typed components and clients'], ['JavaScript', 'javascript', 'Every web project'], ['Tailwind CSS', 'tailwind', 'BolDukan, Learnova, Brew'], ['HTML and CSS', 'html', 'Layout, motion, accessibility']] },
  { label: 'Data and ML', items: [['PostgreSQL', 'postgresql', 'LEADS, Learnova'], ['MySQL', 'mysql', 'Relational modelling'], ['MongoDB', 'mongodb', 'BolDukan, Swaari, HostelMate'], ['Redis', 'redis', 'Queues in LEADS'], ['pandas', 'pandas', 'LEADS, coursework'], ['scikit-learn', 'scikit-learn', 'Lead scoring in LEADS']] },
  { label: 'Delivery', items: [['Docker', 'docker', 'BolDukan, LEADS, Learnova'], ['Kubernetes', 'kubernetes', 'E-voting pipeline, university'], ['Jenkins', 'jenkins', 'E-voting pipeline, university'], ['GitHub Actions', 'github-actions', 'BolDukan'], ['Git', 'git', 'Every project'], ['Postman', 'postman', 'API testing']] },
];
export const alsoUsed = ['C++', 'Django', 'Socket.IO', 'JWT and OAuth', 'Celery', 'Scrapy', 'Playwright', 'BeautifulSoup', 'Hugging Face', 'WhatsApp Cloud API', 'BigQuery', 'Vercel', 'Render'];

export const work = [
  { role: 'Software Engineer (Part-Time)', at: 'Decimal Solutions, Islamabad', from: 'Sep 2026', to: 'Present', points: ['Build and ship full-stack products across the MERN stack, Java Spring Boot and Next.js.', 'Contribute to products such as DABS and AI-driven real estate platforms, adding machine learning lead scoring, NLP-based buyer intent detection and automated scraping pipelines.'] },
  { role: 'Full-Stack Developer Intern', at: 'Decimal Solutions, Islamabad', from: 'Jul 2025', to: 'Sep 2025', points: ['Built and deployed full-stack web applications using the MERN stack, focusing on scalable system architecture and clean code.', 'Designed RESTful APIs and integrated them with responsive React frontends to ensure smooth data flow and system performance.', 'Ran real-time debugging and managed professional version control workflows under senior mentorship to deliver reliable software.', 'Worked on end-to-end development tasks, prioritizing long-term maintainability and performance optimization.'] },
];
export const education = [
  { role: 'BS Software Engineering', at: 'COMSATS University Islamabad', from: 'Sep 2023', to: 'Jun 2027', now: ['2023-09-01', '2027-06-30'] },
  { role: 'FSc Pre-Engineering', at: 'Iman College, Sohal, Faisalabad', from: '2021', to: '2023' },
  { role: 'Matriculation', at: 'Iman Public Higher Secondary School, Faisalabad', from: '2019', to: '2021' },
];
