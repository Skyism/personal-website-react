export const projects = [
  {
    id: 'no-limit-poker',
    title: 'Sequoia No Limit 2026: Most Rivers Seen Prize',
    slug: 'no-limit-poker',
    category: 'HACKATHON',
    tags: ['Python', 'Game Theory', 'Simulation'],
    featured: true,
    shortDescription: 'Won the Most Rivers Seen side prize with our bot at Sequoia\'s No Limit 2026 poker competition, in a field of 146 bots',
    fullDescription: `No Limit 2026 was Sequoia's poker bot competition. The game was a hold'em variant with three hole cards, two boards, and one discard before the river. Each bot had 1 ms to make a decision.

One of the side prizes went to the team whose bot was still in the most hands when the river was dealt. We built for that prize instead of tournament points. Our bot limped in, called small raises, and rarely folded the turn, while keeping enough chips to stay at the table.

I built the card strength tables, the discard logic, the opponent memory, and the practice bots we tested against. My teammate wrote the first version of the bot and analyzed our results after each round.`,
    technologies: ['Python', 'NumPy', 'eval7', 'Monte Carlo Simulation', 'Game Theory'],
    links: {
      live: null,
      github: null,
      paper: null,
    },
    highlights: [
      'Won the Most Rivers Seen side prize',
      'Saw about 2.75 million rivers over six scored rounds, an estimated 650,000 more than the next team',
      'Went from 19.1 rivers per table in the first scored round to 25.6 in the last',
      'Built practice bots with different playing styles to compare new versions of our bot',
    ],
    period: 'November 2026',
    impact: {
      award: 'Most Rivers Seen',
      riversSeen: '2.75M',
      fieldSize: '146 bots',
    },
  },
  {
    id: 'gossip-averaging',
    title: 'Self-Healing Gossip Averaging',
    slug: 'gossip-averaging',
    category: 'ACADEMIC',
    tags: ['Go', 'Distributed Systems'],
    featured: true,
    shortDescription: 'Go library that averages data across machines with no coordinator, and keeps working through lost messages, crashes, and network splits',
    fullDescription: `Final project for 15-440 Distributed Systems, built with one teammate. A group of machines computes the average of their data over unreliable UDP, with no machine in charge. Each one only talks to its neighbors, and the group still settles on the right answer when messages are lost, machines crash, or the network splits.

I wrote the UDP runtime, the wire format, the deterministic simulator, the ring all-reduce baseline, the benchmark tools, and a live view that runs in the browser. My teammate wrote the protocol core, the failure detector, and the conservation checker.

We measured it against ring all-reduce. The ring is 3x to 4x faster when nothing goes wrong. Gossip pulls ahead from 20% message loss, or when one machine runs 2x to 5x slower than the rest at 36 and 64 nodes. All runs were on one host.`,
    technologies: ['Go', 'UDP', 'Distributed Systems', 'Fault Tolerance', 'Simulation Testing'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/self-healing-gossip-averaging',
      paper: null,
    },
    highlights: [
      'Every gossip trial finished at up to 90% message loss, while our ring all-reduce baseline stopped finishing at 40%',
      'The simulator replays any failing run bit for bit from its seed',
      'A randomized test of loss, crashes, restarts, joins, and partitions passes 5,000 seeds',
      'Trained an MNIST model across 16 workers through a crash, a partition, and 90% loss, staying within 0.001 of synchronous SGD in held-out loss',
    ],
    period: 'November 2026 - December 2026',
    impact: {
      messageLossSurvived: '90%',
      randomizedTestSeeds: '5,000',
      nodesTested: 'Up to 64',
    },
  },
  {
    id: 'imitation-game',
    title: 'The Imitation Game: Human-Like Chess Model',
    slug: 'imitation-game',
    category: 'ACADEMIC',
    tags: ['Python', 'PyTorch', 'Generative AI'],
    featured: true,
    shortDescription: 'Chess model that plays like a human at the rating you choose, without searching ahead, using GRPO fine-tuning and tuned decoding',
    fullDescription: `Final project for 10-423 Generative AI, built in a team of three. Models such as Allie and Maia-2 predict human chess moves well, but they do not play at the rating you ask for. We tested whether they can, without searching ahead at every move.

I designed and wrote the GRPO reward and training loop, which fine-tunes the model so that its mistakes match the mistakes human players make at each rating. I also built the demo, where you can play a bot or watch recorded games.

Fine-tuning cut the rating error of the original model from 153 to 106 Elo. A decoding schedule built by a teammate did better, at 54 Elo, and needs no training. Neither one adds any time per move.`,
    technologies: ['Python', 'PyTorch', 'GRPO', 'LoRA', 'Stockfish'],
    links: {
      live: null,
      github: 'https://github.com/ChessDouDou/imitation-game',
      paper: null,
    },
    highlights: [
      'Designed a reward that compares the model\'s mistakes with those of human players at the same rating',
      'Trained LoRA adapters on an 87M and a 355M parameter model, with three seeds each',
      'Tested on 20,000 positions from real Lichess games',
      'Checked the results with 2,400 games between bots for each model, with no chess engine involved',
    ],
    period: 'November 2026 - December 2026',
    impact: {
      originalRatingError: '153 Elo',
      afterFineTuning: '106 Elo',
      withTunedDecoding: '54 Elo',
    },
  },
  {
    id: 'csync',
    title: 'CSync: College Application Platform',
    slug: 'csync',
    category: 'PROFESSIONAL',
    tags: ['React', 'Node.js', 'MongoDB', 'DevOps', 'Full Stack'],
    featured: true,
    shortDescription: 'Full-stack college application tracking platform with React, Node.js, and MongoDB serving 500+ daily active users',
    fullDescription: `The system features a sophisticated progress tracking mechanism that automatically calculates completion percentages across all applications, while providing a calendar view to visualize upcoming deadlines.

The technical architecture demonstrates modern web development technologies with a React frontend using Tailwind CSS for responsive design and a Node.js/Express backend with MongoDB for data persistence. The application incorporates advanced features including Auth0 authentication, comprehensive caching and rate limiting for performance optimization, and a custom tutorial system for new user onboarding.

The backend implements sophisticated and custom middleware for request deduplication and response caching, while the frontend utilizes React Router for navigation and complex state management for handling the multi-faceted college application data structure.

I learned many skills during the development of this project, including RESTful API design, database schema design with complex relationships, security implementation with JWT authentication, and performance optimization through caching strategies.`,
    technologies: [
      'React.js',
      'Node.js & Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Auth0',
      'JWT',
      'React Router',
      'Docker',
      'GitHub Actions',
      'Cron CI/CD',
    ],
    skills: [
      'Full-Stack Web Development',
      'React.js',
      'Node.js & Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Auth0 Authentication',
      'RESTful API Design',
      'Database Schema Design',
      'JWT Authentication',
      'Caching Strategies',
      'Rate Limiting',
      'React Router',
      'State Management',
      'Performance Optimization',
      'Security Implementation',
      'Responsive Design',
      'Custom Middleware Development',
      'Request Deduplication',
      'Response Caching',
      'Git',
    ],
    links: {
      live: 'https://csync.today',
      github: null,
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Built responsive React UI with JavaScript and architected 25+ scalable RESTful API endpoints with Node.js and Postman',
      'Designed backend to handle 1,000+ API calls per minute with API rate limiting using Express.js and caching',
      'Deployed scalable MongoDB server architecture achieving <100ms API response times and 99.9% uptime',
      'Decreased deployment time by 90% with 95% test coverage by establishing robust Github Actions and Cron CI/CD pipeline',
    ],
    period: 'May 2025 - August 2025',
    impact: {
      dailyActiveUsers: '500+',
      responseTime: '<100ms',
      uptime: '99.9%',
    },
  },
  {
    id: 'hackcmu',
    title: 'HackCMU Winner - Gamified Journaling App',
    slug: 'hackcmu',
    category: 'HACKATHON',
    tags: ['3JS', 'JavaScript', 'Supabase', '3D Modeling'],
    featured: true,
    shortDescription: '1st place out of 200+ submissions - Gamified journaling app using 3JS, Node, and Supabase',
    fullDescription: `Collaborated with a team of 4 developers to create an innovative gamified journaling application that transforms daily reflection into an engaging 3D experience. The project leveraged Three.js for immersive 3D visualizations, Node.js for backend services, and Supabase for real-time data synchronization.

The application features interactive 3D environments that respond to user journal entries, creating a unique visual representation of emotional states and progress over time. We implemented real-time collaboration features, allowing users to share their journaling journey with others in an engaging, game-like format.

Winning 1st place out of 200+ submissions at HackCMU demonstrated our team's ability to rapidly prototype, collaborate effectively under pressure, and deliver a polished product within the 20-hour hackathon timeframe. The project showcased strong teamwork, creative problem-solving, and technical execution.`,
    technologies: [
      '3JS (Three.js)',
      'JavaScript',
      'Node.js',
      'Supabase',
      '3D Modeling',
      'Real-time Data',
    ],
    skills: [
      '3D Graphics Programming',
      'Three.js',
      'JavaScript',
      'Node.js',
      'Supabase',
      'Real-time Collaboration',
      'Rapid Prototyping',
      'Team Leadership',
      'Creative Problem Solving',
      'UI/UX Design',
    ],
    links: {
      live: null,
      github: 'https://github.com/Skyism/Driftwords',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Won 1st place out of 200+ submissions at HackCMU',
      'Completed full-stack application within 20-hour timeframe',
      'Implemented 3D visualizations with Three.js',
      'Built real-time collaboration features with Supabase',
    ],
    period: 'September 2025',
    impact: {
      award: '1st Place',
      competition: 'HackCMU',
      submissions: '200+',
      teamSize: 4,
    },
  },
  {
    id: 'gmail-agent',
    title: 'AI-Powered Gmail Agent',
    slug: 'gmail-agent',
    category: 'PERSONAL',
    tags: ['Python', 'AI', 'Google Cloud', 'Automation'],
    featured: true,
    shortDescription: 'Object-oriented Python AI agent for automated email management with 95% accuracy',
    fullDescription: `Built an intelligent email management system using Python, Google Cloud Platform, and the Gemini API to automate email organization and reduce time spent on email management by 2 hours per week.

The agent uses advanced natural language processing to automatically categorize, label, and prioritize emails with 95% accuracy. It processes over 200 daily emails, intelligently routing them to appropriate folders, flagging urgent messages, and even drafting suggested responses for common email types.

The system is built with object-oriented Python principles, ensuring maintainability and extensibility. It integrates seamlessly with Gmail through the Google Cloud API, running as a background service that continuously monitors the inbox and applies intelligent automation rules.

This project demonstrated my ability to integrate AI/ML capabilities into practical applications, work with cloud APIs, and create tools that solve real productivity challenges.`,
    technologies: [
      'Python',
      'Google Cloud Platform',
      'Gemini API',
      'Gmail API',
      'Natural Language Processing',
      'OOP',
    ],
    skills: [
      'Python Programming',
      'Object-Oriented Design',
      'Google Cloud Platform',
      'API Integration',
      'Generative AI',
      'Natural Language Processing',
      'Data Analytics',
      'Automation',
      'Email Processing',
    ],
    links: {
      live: null,
      github: 'https://github.com/Skyism/gmailagent',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Processes 200+ daily emails with 95% accuracy',
      'Reduces email management time by 2 hours per week',
      'Integrates Google Cloud and Gemini API',
      'Object-oriented Python architecture',
    ],
    period: 'July 2025',
    impact: {
      accuracy: '95%',
      emailsProcessed: '200+ daily',
      timeSaved: '2 hours/week',
    },
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    slug: 'url-shortener',
    category: 'PERSONAL',
    tags: ['Web Development', 'Backend', 'Database'],
    featured: false,
    shortDescription: 'Custom URL shortening service with analytics and custom aliases',
    fullDescription: `Developed a full-featured URL shortening service similar to bit.ly, with custom short URLs, click analytics, and expiration dates. The service provides users with the ability to create memorable custom aliases for their links and track engagement through detailed analytics.`,
    technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    skills: ['Backend Development', 'Database Design', 'API Development', 'Analytics'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/YeetURL',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Custom URL aliases',
      'Click tracking and analytics',
      'Expiration date management',
      'RESTful API design',
    ],
    period: '2024',
    impact: null,
  },
  {
    id: 'poker-ai',
    title: 'CMU PokerAI Competition',
    slug: 'poker-ai',
    category: 'ACADEMIC',
    tags: ['AI', 'Game Theory', 'Python'],
    featured: false,
    shortDescription: 'AI agent for poker competition using game theory and probabilistic decision making',
    fullDescription: `Developed an AI agent for CMU's PokerAI competition, implementing game theory strategies and probabilistic decision-making algorithms. The agent analyzes opponent behavior, calculates pot odds, and makes strategic betting decisions in real-time.`,
    technologies: ['Python', 'Game Theory', 'Probability', 'AI'],
    skills: ['Artificial Intelligence', 'Game Theory', 'Probability', 'Strategic Thinking', 'Algorithm Design'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/pokerAI',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Implemented game theory strategies',
      'Real-time decision making',
      'Opponent behavior analysis',
      'Probabilistic reasoning',
    ],
    period: '2024',
    impact: null,
  },
  {
    id: 'word-game-solver',
    title: 'Word Game Solver',
    slug: 'word-game-solver',
    category: 'PERSONAL',
    tags: ['Python', 'Algorithms', 'Data Structures'],
    featured: false,
    shortDescription: 'Algorithmic solver for word-based puzzle games using advanced data structures',
    fullDescription: `Created an efficient algorithm to solve word-based puzzle games using tries, dynamic programming, and backtracking. The solver can find optimal solutions for games like Wordle, Scrabble, and word search puzzles.`,
    technologies: ['Python', 'Algorithms', 'Data Structures', 'Dynamic Programming'],
    skills: ['Algorithm Design', 'Data Structures', 'Optimization', 'Python'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/wordHuntSolver',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Trie data structure implementation',
      'Dynamic programming optimization',
      'Backtracking algorithm',
      'Multiple game support',
    ],
    period: '2024',
    impact: null,
  },
  {
    id: 'when2meet',
    title: 'When2Meet Autofiller',
    slug: 'when2meet',
    category: 'PERSONAL',
    tags: ['JavaScript', 'Automation', 'Web Scraping'],
    featured: false,
    shortDescription: 'Browser automation tool to automatically fill When2Meet availability',
    fullDescription: `Developed a browser automation tool that integrates with Google Calendar to automatically populate When2Meet grids based on existing calendar availability. Saves significant time when coordinating meetings with large groups.`,
    technologies: ['JavaScript', 'Browser Automation', 'Google Calendar API'],
    skills: ['Browser Automation', 'API Integration', 'JavaScript', 'Productivity Tools'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/when2meet_filler',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Google Calendar integration',
      'Automatic availability detection',
      'Browser automation',
      'Time-saving productivity tool',
    ],
    period: '2024',
    impact: null,
  },
  {
    id: 'cmu-racing',
    title: 'Carnegie Mellon Racing - Firmware Development',
    slug: 'cmu-racing',
    category: 'ACADEMIC',
    tags: ['Embedded Systems', 'C', 'Firmware'],
    featured: false,
    shortDescription: 'Embedded systems firmware development for CMU\'s Formula SAE racing team',
    fullDescription: `Contributed to firmware development for Carnegie Mellon's Formula SAE racing team, working on embedded systems that control critical vehicle functions. Developed low-level C code for microcontrollers, implemented sensor interfaces, and optimized real-time performance.`,
    technologies: ['C', 'Embedded Systems', 'Microcontrollers', 'Real-time Systems'],
    skills: ['Embedded Programming', 'C Programming', 'Real-time Systems', 'Hardware Integration', 'Debugging'],
    links: {
      live: null,
      github: null,
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Real-time embedded systems',
      'Low-level C programming',
      'Sensor interface development',
      'Performance optimization',
    ],
    period: '2024',
    impact: null,
  },
  {
    id: 'bean18',
    title: 'Bean18 Project',
    slug: 'bean18',
    category: 'ACADEMIC',
    tags: ['Systems Programming', 'C'],
    featured: false,
    shortDescription: 'Systems programming project implementing core operating system concepts',
    fullDescription: `Academic project implementing fundamental operating system concepts including memory management, process scheduling, and system calls. Developed in C with a focus on understanding low-level system operations.`,
    technologies: ['C', 'Systems Programming', 'Operating Systems'],
    skills: ['Systems Programming', 'C Programming', 'Operating Systems', 'Memory Management'],
    links: {
      live: null,
      github: 'https://github.com/Skyism/bean18',
      paper: null,
    },
    images: {
      thumbnail: '/assets/icons/papericon.png',
    },
    highlights: [
      'Memory management implementation',
      'Process scheduling',
      'System call interface',
      'Low-level programming',
    ],
    period: '2024',
    impact: null,
  },
];

export const projectCategories = {
  PROFESSIONAL: 'Professional',
  ACADEMIC: 'Academic',
  HACKATHON: 'Hackathon',
  PERSONAL: 'Personal',
};
