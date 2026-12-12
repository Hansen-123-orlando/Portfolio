export const profile = {
  name: 'Hansen Orlando',
  first: 'HANSEN',
  last: 'ORLANDO',
  role: 'Software Developer',
  location: 'Bekasi, Indonesia',
  email: 'hansenorlandogx@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hansen-orlando',
  github: 'https://github.com/Hansen-123-orlando',
  resume: './HansenOrlando_Resume.pdf',
  photo: './hansen-orlando.png',
  tagline:
    'I build enterprise systems with Flutter, ASP.NET Web API and SQL Server — and smart contracts on Ethereum.',
  statement:
    'I build software end-to-end, from ERP modules that run daily business operations to smart contracts on-chain, with clean code and careful testing that make every release production-ready.',
  summary:
    'Computer Science student at BINUS University with 10+ months of industry experience developing new modules for an enterprise Distribution Management System, including rebuilding and enhancing modules from its legacy WPF/WinForms version. Outside work, I build full-stack and blockchain projects with React, Node.js and Solidity.',
};

export const stats = [
  { value: 20, suffix: '+', label: 'Modules built and enhanced in an enterprise DMS' },
  { value: 10, suffix: '+', label: 'Months of industry experience' },
  { value: 5, suffix: '', label: 'Full-stack and blockchain projects' },
  { value: 3.47, suffix: '', decimals: 2, label: 'GPA at BINUS University' },
];

export const experience = [
  {
    block: 2,
    title: 'Application Developer (Internship)',
    org: 'PT Tera Multi Wahana',
    place: 'Jakarta, Indonesia',
    date: 'Feb 2026 — Present',
    note: 'ERP company building Distribution Management System (DMS) software. Part of BINUS University’s Enrichment Program.',
    points: [
      'Developed new modules and features end-to-end for Sales, Accounts Receivable, Inventory, Purchase, General Ledger and client-specific areas, from Flutter Web UI to ASP.NET Web API (C#), data-access layer and SQL Server.',
      'Enhanced and modified existing modules to meet new business requirements, building on 20+ modules migrated from the legacy WPF/WinForms application.',
      'Built new backend endpoints and data-access methods, such as document status sync across inventory transfer workflows.',
      'Created and rewrote RDLC and runtime reports with SQL Server queries and dynamic SQL.',
      'Resolved bugs across Flutter, ASP.NET Web API and SQL under strict coding standards; validated fixes through UAT.',
    ],
    tags: ['Flutter Web', 'ASP.NET Web API', 'C#', 'SQL Server', 'RDLC'],
    confidential:
      'The code belongs to the company and can’t be shared publicly. I’m happy to walk you through my work in an interview.',
  },
  {
    block: 1,
    title: 'Bachelor of Computer Science',
    org: 'Universitas Bina Nusantara',
    place: 'Jakarta Barat, Indonesia',
    date: 'Sep 2023 — Expected 2027',
    note: 'GPA 3.47 / 4.00',
    points: [
      'Relevant coursework: SQL, Object-Oriented Programming (JavaScript), Python, C, Solidity, Dart.',
      'Experienced in UI/UX design (Figma) and system design documentation (UML use case and class diagrams).',
    ],
    tags: ['Solidity', 'JavaScript', 'Python', 'Figma', 'UML'],
  },
];

export const projects = [
  {
    id: 'medtrust',
    title: 'MedTrust',
    role: 'Full-Stack Developer',
    date: 'Jan 2026',
    desc: 'Medical record platform storing each record as a SHA-256 hashed, proof-of-work mined block backed by MongoDB.',
    points: [
      'Main contributor (56/77 commits): patient, doctor and hospital dashboards, role-based auth, record search and history.',
      'Custom blockchain on an Express/MongoDB backend, blocks mined in a Web Worker, deployed on Vercel.',
    ],
    tags: ['React', 'Express', 'MongoDB', 'Web Worker', 'Vercel'],
    github: 'https://github.com/Hansen-123-orlando/medtrust',
  },
  {
    id: 'evoting',
    title: 'E-Voting Blockchain',
    role: 'Full-Stack Developer',
    date: 'Sep — Dec 2025',
    desc: 'BINUS election platform recording each vote on an Ethereum smart contract.',
    points: [
      'Integrated the voting contract into React with ethers.js and MetaMask, auto-switching to Sepolia.',
      'Built sign-in/sign-up, election results and voting history on a Node.js/Express API.',
    ],
    tags: ['React', 'ethers.js', 'MetaMask', 'Node.js', 'Sepolia'],
    github: 'https://github.com/Hansen-123-orlando/evoting',
  },
  {
    id: 'aeterna',
    title: 'Aeterna Vault',
    role: 'Full-Stack Developer',
    date: 'Sep — Dec 2025',
    desc: 'Digital inheritance vault that releases assets to an heir when the owner stops checking in — a dead man’s switch on-chain.',
    points: [
      'Wrote ERC-4626 vault and factory contracts in Solidity (OpenZeppelin) with inactivity threshold, heir claim and grace period.',
      'Built the React dashboard with ethers.js for vault creation, check-ins, claims and history.',
    ],
    tags: ['Solidity', 'ERC-4626', 'OpenZeppelin', 'React', 'ethers.js'],
    github: 'https://github.com/Hansen-123-orlando/AeternaVaultNew',
  },
  {
    id: 'vectura',
    title: 'Vectura',
    role: 'Developer · Solo Project',
    date: 'Jan 2026',
    desc: 'Decentralized ride-sharing app where the passenger’s payment is held in smart contract escrow until the ride is confirmed.',
    points: [
      'Wrote the Solidity escrow contract: driver registration, booking, payment, payout and refunds.',
      'Built the web3.js and MetaMask interface for passengers and drivers.',
    ],
    tags: ['Solidity', 'web3.js', 'MetaMask', 'JavaScript'],
    github: 'https://github.com/Hansen-123-orlando/Vectura',
  },
  {
    id: 'ourbill',
    title: 'Our Bill',
    role: 'Front-End Developer',
    date: 'Feb — Jun 2025',
    desc: 'Split-bill web application for managing group expenses, built with Laravel.',
    points: [
      'Built the front-end pages — groups, total amount, profile and auth — in Laravel Blade, HTML and CSS.',
      'Delivered within agile sprints as part of a team.',
    ],
    tags: ['Laravel', 'Blade', 'HTML', 'CSS'],
    github: 'https://github.com/Hansen-123-orlando/OurBill',
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['C#', 'Dart', 'JavaScript', 'SQL', 'Solidity', 'PHP', 'Python', 'C', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['Flutter', 'ASP.NET Web API', 'React', 'Node.js', 'Express', 'Laravel', 'ethers.js', 'web3.js'],
  },
  {
    group: 'Databases & Tools',
    items: ['SQL Server', 'MongoDB', 'RDLC Reports', 'Git', 'SVN', 'Vercel', 'MetaMask', 'Figma'],
  },
  {
    group: 'Spoken',
    items: ['Bahasa Indonesia — Native', 'English — Professional'],
  },
];

export const marquee = [
  'Flutter', 'C#', 'ASP.NET Web API', 'SQL Server', 'React', 'Solidity',
  'Node.js', 'MongoDB', 'ethers.js', 'Laravel', 'RDLC', 'Dart',
];
