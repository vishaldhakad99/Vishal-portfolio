/* ============================================================
   VISHAL DHAKAD — PORTFOLIO DATA (Resume + LinkedIn + GitHub)
   Simple, verified, zero clutter.
============================================================ */

const PORTFOLIO_DATA = {
  profile: {
    firstName: "Vishal",
    lastName: "Dhakad",
    email: "dhakadv894@gmail.com",
    phone: "+91 88392 90150",
    phoneHref: "tel:+918839290150",
    location: "Bhopal, India",
    github: "https://github.com/vishaldhakad99",
    linkedin: "https://www.linkedin.com/in/vishal-dhakad-b3293a301",
    leetcode: "https://leetcode.com/u/vishaldhakad999/",
  },

  proofStrip: [
    { num: "4", sym: "", label: "Flagship full-stack builds" },
    { num: "50", sym: "+", label: "Automated tests passing" },
    { num: "366", sym: "", label: "GitHub contributions · 32 repos" },
    { num: "1.6K", sym: "+", label: "LinkedIn followers" },
  ],

  projects: [
    {
      id: "kacharabazar",
      index: "01",
      featured: true,
      title: "KachraBazar",
      category: "GIS · Real-Time · Civic Tech",
      summary:
        "Smart municipal waste & live fleet GIS platform for an 8-ward pilot with MongoDB 2dsphere proximity alerts, atomic Eco-Points ledger, and 11/11 passing Supertest integration tests.",
      role: "Full Stack Developer — Geospatial & Socket Architecture",
      metrics: "8-ward pilot · 500m alerts · 12 schemas · 11/11 tests",
      stack: "React 18 · Node.js · Express · MongoDB 2dsphere · Socket.IO · Leaflet GIS · Zustand · Jest · Supertest",
      highlights: [
        "Built real-time vehicle telemetry streaming with Socket.IO and 500m citizen proximity alerts using MongoDB 2dsphere $nearSphere queries.",
        "Engineered an atomic Eco-Points rewards ledger with a compound unique index (user, refId, type) preventing double-crediting.",
        "Paired with a kinematic GPS simulator and httpOnly JWT RBAC across 12 Mongoose schemas.",
        "Verified API integrity, RBAC boundaries, and reward coupon issuance with 11/11 Supertest tests and GitHub Actions CI.",
      ],
      live: "https://kacharabazar.vercel.app/",
      github: "https://github.com/vishaldhakad99/kacharabazar",
      visual: "gis",
    },
    {
      id: "humanneed",
      index: "02",
      featured: false,
      title: "HumanNeed",
      category: "Multi-Vendor Commerce · AI",
      summary:
        "Multi-vendor marketplace enforcing strict Customer, Seller, and Admin RBAC across 15+ Mongoose schemas with Razorpay HMAC-SHA256 verification, Gemini AI assistant, and 20/20 Jest/Supertest suites.",
      role: "Full Stack Developer — Auth, Payments & Testing",
      metrics: "15+ schemas · HMAC-SHA256 · Gemini AI · 20/20 tests",
      stack: "React 18 · Redux Toolkit · Node.js · Express · MongoDB · Razorpay · Gemini AI · Zod · Jest · Supertest",
      highlights: [
        "Enforced strict Customer, Seller, and Admin RBAC isolation across 15+ schemas with server-side pricing calculation.",
        "Implemented atomic MongoDB $inc inventory locking to eliminate race-condition overselling.",
        "Integrated Razorpay checkout with timing-safe HMAC-SHA256 signature & webhook verification, plus Gemini AI voice search.",
        "Achieved 20/20 passing automated tests across 5 Jest/Supertest suites covering auth, pricing, crypto, and isolation.",
      ],
      live: "https://humanneed.vercel.app/",
      github: "https://github.com/vishaldhakad99/HumanNeed",
      visual: "commerce",
    },
    {
      id: "bakwas",
      index: "03",
      featured: false,
      title: "Bakwas",
      category: "WebRTC · Messaging · Docker",
      summary:
        "Real-time messaging and P2P audio/video calling PWA using WebRTC (STUN/TURN) and Socket.IO across 13 MongoDB models, dual-token JWT rotation, Docker Compose, and 19/19 passing Vitest tests.",
      role: "Full Stack Developer — Real-Time & Security",
      metrics: "13 models · WebRTC P2P · Docker · 19/19 Vitest",
      stack: "React 18 · Zustand · Node.js 22 · Express · MongoDB · Socket.IO · WebRTC · Docker · Vitest",
      highlights: [
        "Built P2P audio/video calling (RTCPeerConnection, STUN/TURN NAT traversal) and live typing/delivery/read receipts across 13 models.",
        "Implemented dual-token JWT refresh rotation with automatic reuse-theft revocation and multi-device session control.",
        "Added bcrypt-hashed SMS OTP adapters (Twilio/MSG91), Zod validation, and tiered rate limiting.",
        "Containerized with Docker Compose and verified security headers, cryptography, and MIME filtering via 19/19 Vitest tests.",
      ],
      live: null,
      github: "https://github.com/vishaldhakad99/Bakwas",
      visual: "webrtc",
    },
    {
      id: "civicconnect",
      index: "04",
      featured: false,
      title: "CivicConnect",
      category: "Team Lead · HackInMotion · 4★",
      summary:
        "Led a 3-developer team building a smart city issue reporting platform with GPS geolocation, Photon geocoding, auto department routing, and OWASP-hardened Express v5 backend.",
      role: "Team Lead & Full Stack Developer (3-dev team)",
      metrics: "3-dev team · React 19 · Express v5 · OWASP hardened",
      stack: "React 19 · Tailwind CSS v4 · Node.js · Express v5 · MongoDB · Leaflet GIS · Cloudinary · Helmet",
      highlights: [
        "Led a 3-developer team to ship citizen reporting with live GPS, Photon geocoding autocomplete, photo uploads, and auto department routing.",
        "Hardened backend against OWASP vulnerabilities with custom recursive NoSQL query sanitization and Helmet headers.",
        "Implemented tiered rate limiters and SHA-256 hashed password-reset tokens across citizen and admin portals.",
      ],
      live: null,
      github: "https://github.com/vishaldhakad99/HackInMotion-RICR-HIM-1063",
      visual: "civic",
    },
  ],

  moreProjects: [
    {
      name: "BatchiT — E2EE Private Social Messaging",
      meta: "ECDH P-256 · AES-GCM · WebRTC",
      url: "https://github.com/vishaldhakad99/BatchiT",
    },
    {
      name: "RozgaarX — Bilingual Local Worker Marketplace",
      meta: "EN/HI · Web Speech API · CI",
      url: "https://github.com/vishaldhakad99/RozgaarX",
    },
    {
      name: "Shree Ji Fast Food — TypeScript Restaurant Monorepo",
      meta: "TypeScript · PWA · 20/20 Vitest",
      url: "https://github.com/vishaldhakad99/SHREE-JI-FAST-FOOD",
    },
  ],

  skillGroups: [
    {
      title: "Frontend & Frameworks",
      summary: "React.js (18/19) · Vite · Tailwind CSS · Redux Toolkit · Zustand · React Router · Leaflet GIS · HTML5 · CSS3",
      note: "Responsive, component-driven interfaces focused on clarity, fast load times, and crisp motion.",
    },
    {
      title: "Backend, Real-Time & Security",
      summary: "Node.js · Express.js · RESTful APIs · Socket.IO · WebRTC · Web Crypto API (ECDH, AES-GCM) · JWT + RBAC · Helmet · Zod",
      note: "Modular controllers, real-time sockets, peer-to-peer calling, and OWASP-aware hardening.",
    },
    {
      title: "Databases, Languages & Testing",
      summary: "MongoDB · SQLite · MySQL · JavaScript · Python · Java · Jest · Supertest · Vitest · Docker · GitHub Actions · Postman",
      note: "GeoJSON 2dsphere indexes, atomic ledger writes, automated integration testing, and CI pipelines.",
    },
    {
      title: "Certifications & Credentials",
      summary: "MERN Full Stack (Sheryians Coding School, Apr 2026) · HackerRank React · IBM Web Dev · Cisco Ethical Hacker · Saviynt AI Security · Internshala AI/ML",
      note: "Hands-on credentials spanning full-stack engineering, cybersecurity, and AI foundations.",
      certs: [
        { label: "HackerRank — Frontend Developer (React)", url: "https://www.hackerrank.com/certificates/ec7c4d450740" },
        { label: "IBM — Web Development Fundamentals", url: "https://www.credly.com/badges/a68b1225-9efe-4cd3-af6e-0b063a57b093/linked_in_profile" },
        { label: "Cisco — Ethical Hacker", url: "https://www.credly.com/badges/dc89277b-84d0-4ec8-94f2-315e6e10ef47/linked_in_profile" },
        { label: "Saviynt — Identity Security for AI Age", url: "https://certification.saviynt.com/cadcf427-9476-41f4-a636-32c7fc510680" },
      ],
    },
  ],

  timeline: [
    {
      when: "Dec 2025 – Feb 2026",
      title: "Campus Ambassador (Intern) — Techkriti, IIT Kanpur",
      place: "Remote · Internship",
      desc: "Coordinated technical outreach and student engagement campaigns across college communities and organizing teams; managed multi-task reporting under tight deadlines.",
    },
    {
      when: "Dec 2025 – Jan 2026",
      title: "Top Campus Ambassador — eDC, IIT Delhi (BECon'26)",
      place: "Letter of Recommendation · Golden Pass",
      desc: "Recognized among top ambassadors for campus entrepreneurship outreach, earning an official LOR and BECon'26 Golden Pass.",
    },
    {
      when: "Aug 2023 – May 2027",
      title: "B.Tech in Computer Science & Engineering",
      place: "SIRTE, Bhopal (Sagar Group of Institutions)",
      desc: "Focusing on full-stack architecture, real-time systems, cybersecurity fundamentals, and Java DSA.",
    },
    {
      when: "Highlights",
      title: "Awards & Participation",
      place: "Hackathons & National Quizzes",
      desc: "Team Lead at HackInMotion (RICR) · eDC Moonshot 6.0 (IIT Delhi, Feb 2026) · TATA Crucible Campus Quiz 2025 · AWS ImpactX Challenge.",
    },
  ],

  aboutModes: {
    build: {
      title: "End-to-end systems",
      text: "From Mongoose schemas and atomic transactions to clean React interfaces — engineered for real usage, not just demos.",
    },
    scale: {
      title: "Security & testing first",
      text: "Dual-token JWT rotation, HMAC payment verification, OWASP sanitization, and automated Jest / Vitest suites in CI.",
    },
    ship: {
      title: "Clear, fast execution",
      text: "Deploying resilient MERN, WebRTC, and GIS applications to Vercel, Render, and Docker with readable codebases.",
    },
  },
};

window.PORTFOLIO_DATA = PORTFOLIO_DATA;
