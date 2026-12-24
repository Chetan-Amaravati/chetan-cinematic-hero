/**
 * Single source of truth for portfolio content.
 * Facts come strictly from the resume and linked GitHub repositories.
 * Empty `todo` (`TODO(Chetan)`) strings do not render in the UI.
 */

export const profile = {
  identity: {
    name: 'Chetan N Amaravati',
    shortName: 'Chetan Amaravati',
    firstName: 'Chetan',
    lastName: 'Amaravati',
    role: 'Java Full Stack Developer',
    heroLine:
      'Java full stack developer. I build REST APIs with Spring Boot and FastAPI, React front ends, and the databases behind them.',
    summary:
      'Java Full Stack Developer with a B.E. in AI & Data Science (2022–2026) and internship experience at TAP EdTech. Builds REST APIs with Spring Boot and FastAPI, React front ends, and MySQL and PostgreSQL databases. Deployed projects use JWT authentication, Razorpay (test mode), and the Gemini API.',
    email: 'chetanamaravati07@gmail.com',
    phone: '+91 7760099141',
    phoneHref: 'tel:+917760099141',
    linkedin: 'https://linkedin.com/in/chetan-amaravati',
    github: 'https://github.com/Chetan-Amaravati',
    resumePath: '/Chetan_Amaravati_Resume.pdf',
    resumeFileName: 'Chetan_Amaravati_Resume.pdf',
    videoSrc: '/videos/chetan-hero.mp4',
    posterSrc: '/videos/chetan-hero-poster.jpg',
    photo: '/images/chetan.jpeg',
    photoAlt: 'Chetan N Amaravati portrait in navy blazer and tie',
    location: 'Bengaluru / Ujire, India',
    todo: '', // TODO(Chetan): Optional availability or relocation note if desired.
  },

  stats: [
    {
      id: 'aurum-endpoints',
      value: 30,
      suffix: '+',
      label: 'REST endpoints in Aurum',
      detail: 'Spring Boot API · 8 JPA entities',
    },
    {
      id: 'careerpilot-endpoints',
      value: 35,
      suffix: '',
      label: 'REST endpoints in CareerPilot AI',
      detail: 'FastAPI · PostgreSQL · Gemini API',
    },
    {
      id: 'pytest-suite',
      value: 18,
      suffix: '',
      label: 'pytest tests in CareerPilot AI',
      detail: 'Backend API & parsing checks',
    },
    {
      id: 'vitest-suite',
      value: 34,
      suffix: '',
      label: 'unit tests in PeopleDesk HRMS',
      detail: 'Payroll, EPF, ESIC & leave rules',
    },
  ],

  journey: [
    {
      id: 'edu-sdmit',
      period: '2022 – 2026',
      kind: 'Education',
      title: 'SDM Institute of Technology, Ujire',
      subtitle: 'B.E. in Artificial Intelligence & Data Science · CGPA: 7.70',
      summary:
        'Built foundations in Data Structures and Algorithms, OOP, databases, and applied machine learning.',
      tags: ['Java', 'Python', 'C', 'SQL', 'DSA'],
    },
    {
      id: 'proj-resume-parser',
      period: 'Mar 2025 – Dec 2025',
      kind: 'Project',
      title: 'AI-Based Resume Parser (Team Project)',
      subtitle: 'Python · NLP · Streamlit · PyMuPDF',
      summary:
        'Built an offline parser extracting skills, education, projects, and experience from PDF, DOCX, and TXT with confidence scores.',
      tags: ['Python', 'NLP', 'PyMuPDF', 'Streamlit'],
    },
    {
      id: 'intern-tap',
      period: 'Jan 2026 – Present',
      kind: 'Internship',
      title: 'TAP EdTech Pvt Ltd (TAP Academy), Bengaluru',
      subtitle: 'Java Full Stack Developer Intern',
      summary:
        'Applied Core Java OOP and built full-stack MVC web apps with JSP, Servlets, JDBC, HTML, CSS, and MySQL.',
      tags: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL'],
    },
    {
      id: 'proj-fashionstore',
      period: 'Jan 2026 – May 2026',
      kind: 'Project',
      title: 'FashionStore E-Commerce',
      subtitle: 'Java 21 · MVC + DAO · MySQL',
      summary:
        'Implemented customer registration, login, Men/Women/Kids collections with size and color variants, cart, and checkout.',
      tags: ['Java 21', 'JSP', 'Servlets', 'MySQL', 'Maven'],
    },
    {
      id: 'proj-careerpilot',
      period: 'Jul 2026 – Oct 2026',
      kind: 'Project',
      title: 'CareerPilot AI',
      subtitle: 'FastAPI · PostgreSQL · React 19 · Gemini API',
      summary:
        'Delivered 35 REST endpoints for PDF resume versioning, job-description matching, AI mock interviews, and timed quizzes.',
      tags: ['FastAPI', 'PostgreSQL', 'TypeScript', 'Gemini API'],
    },
    {
      id: 'proj-aurum-peopledesk',
      period: 'Dec 2026',
      kind: 'Projects',
      title: 'Aurum Jewellery Store & PeopleDesk HRMS',
      subtitle: 'Spring Boot + Razorpay · React + Vite',
      summary:
        'Shipped Aurum (30+ endpoints, 8 JPA entities, stateless JWT, Razorpay test checkout) and PeopleDesk HRMS (10 screens, 34 unit tests).',
      tags: ['Spring Boot', 'JWT', 'MySQL', 'React 19', 'Vitest'],
    },
  ],

  howIBuild: [
    {
      step: '01',
      id: 'api',
      title: 'API',
      headline: 'Typed contracts, stateless JWT auth, and clean controller boundaries',
      summary:
        'I design REST endpoints with Spring Boot (Spring Security + Bean Validation) and FastAPI (Pydantic schemas + dependency-injected auth), separating HTTP handlers from business services.',
      artifacts: [
        'Stateless JWT authentication & BCrypt hashing',
        'Role-based access control for admin routes',
        'Explicit 400 / 401 / 403 / 404 / 502 error handling',
      ],
    },
    {
      step: '02',
      id: 'database',
      title: 'Database',
      headline: 'Relational schemas, migrations, and transactional integrity',
      summary:
        'I model domain state across MySQL (Spring Data JPA / JDBC DAOs) and PostgreSQL (SQLAlchemy + Alembic), wrapping multi-step updates in transactions so partial writes roll back cleanly.',
      artifacts: [
        'Order line-item snapshots & atomic stock checks',
        'Multi-version resume state in PostgreSQL',
        'Schema history via Alembic migrations',
      ],
    },
    {
      step: '03',
      id: 'frontend',
      title: 'Frontend',
      headline: 'Structured React interfaces synced with real API states',
      summary:
        'I build storefronts, dashboards, and interactive workflows in React 18/19, TypeScript/JavaScript, and Next.js with clear loading, validation, and empty/error feedback.',
      artifacts: [
        'Filtering, sorting, pagination & cart state',
        'Storefront & admin views with protected routes',
        'Responsive layouts built around accessible controls',
      ],
    },
    {
      step: '04',
      id: 'testing',
      title: 'Testing',
      headline: 'Focused automated tests around business rules and API edges',
      summary:
        'I verify critical workflows with unit and endpoint tests — mocking external gateways like Razorpay and Gemini while asserting stock, signature, and payroll calculations.',
      artifacts: [
        '18 pytest tests across CareerPilot AI routes',
        '34 Vitest unit tests for PeopleDesk payroll & leave rules',
        'JUnit + Mockito coverage on checkout & order state',
      ],
    },
    {
      step: '05',
      id: 'deployment',
      title: 'Deployment',
      headline: 'Containerized backends and cloud-hosted frontends',
      summary:
        'I containerize services with Docker, deploy React and Next.js UIs on Vercel, host APIs on Render, and connect managed MySQL (Aiven Cloud) and PostgreSQL instances.',
      artifacts: [
        'Dockerized Spring Boot & FastAPI services on Render',
        'Vercel frontend deployments with env isolation',
        'Aiven Cloud MySQL & managed PostgreSQL',
      ],
    },
  ],

  experience: [
    {
      id: 'tap-edtech',
      role: 'Java Full Stack Developer Intern',
      company: 'TAP EdTech Pvt Ltd',
      companyNote: 'TAP Academy',
      location: 'Bengaluru, India',
      period: 'Jan 2026 – Present',
      bullets: [
        'Applied Core Java OOP concepts: inheritance, polymorphism, encapsulation, and abstraction',
        'Developed full-stack MVC web applications using Java, JSP, Servlets, JDBC, HTML, CSS, and MySQL',
        'Designed user authentication, shopping cart, and checkout workflows across frontend and backend',
        'Strengthened database connectivity, debugging, and problem-solving through continuous development',
      ],
      todo: '', // TODO(Chetan): Add optional team/mentor highlight if you want one later.
    },
  ],

  projects: [
    {
      slug: 'aurum',
      featured: true,
      title: 'Aurum Jewellery Store',
      subtitle: 'Full-Stack E-Commerce',
      period: 'Dec 2026',
      summary:
        'Full-stack jewellery e-commerce storefront and admin panel backed by a Spring Boot REST API, MySQL, and Razorpay checkout.',
      facts: [
        '30+ REST endpoints and 8 JPA entities',
        'Stateless JWT auth, BCrypt, and role-based access',
        'Razorpay (test mode) with server-side signature check',
      ],
      stack: [
        'Java 21',
        'Spring Boot',
        'Spring Security',
        'JWT',
        'MySQL',
        'React 19',
        'Razorpay',
      ],
      demoUrl: 'https://aurum-jewellery-store.vercel.app/',
      coldStartNote: 'First load can take a minute',
      repoUrl: 'https://github.com/Chetan-Amaravati/aurum-jewellery-store',
      caseStudyPath: '/work/aurum',
      traceId: 'aurum-checkout',
      bullets: [
        'Built a Spring Boot REST API (30+ endpoints, 8 JPA entities) with a React storefront and admin views',
        'Secured the API with stateless JWT authentication, BCrypt password hashing, and role-based access control for admin routes',
        'Implemented product filtering, sorting, and pagination, a cart with stock and ownership checks, wishlist, and order management',
        'Integrated Razorpay (test mode) with server-side payment signature verification',
        'Deployed on Vercel (frontend), Render (Dockerized backend), and Aiven Cloud (MySQL)',
      ],
      skillsUsed: [
        'Java',
        'JavaScript',
        'SQL',
        'HTML',
        'CSS',
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Spring Boot',
        'Spring Security',
        'Spring Data JPA',
        'MySQL',
        'Git',
        'GitHub',
        'Maven',
        'Docker',
        'Vercel',
        'Render',
        'REST APIs',
        'OOP',
        'MVC',
        'Backend Development',
      ],
      todo: '', // TODO(Chetan): Optional storefront screenshot or demo login instructions.
    },
    {
      slug: 'careerpilot',
      featured: true,
      title: 'CareerPilot AI',
      subtitle: 'Career Preparation Platform',
      period: 'Jul 2026 – Oct 2026',
      summary:
        'AI career preparation platform using FastAPI, PostgreSQL, React, TypeScript, PyMuPDF, and Gemini for resume matching and interview prep.',
      facts: [
        '35 REST endpoints and 18 pytest tests',
        'Gemini API + PyMuPDF resume scoring & skill gaps',
        'Multi-version resumes & Alembic migrations',
      ],
      stack: [
        'Python',
        'FastAPI',
        'React 19',
        'TypeScript',
        'PostgreSQL',
        'SQLAlchemy',
        'Gemini API',
        'JWT',
      ],
      demoUrl: 'https://careerpilot-ai-wine-xi.vercel.app/',
      coldStartNote: 'First load can take a minute',
      repoUrl: 'https://github.com/Chetan-Amaravati/careerpilot-ai',
      caseStudyPath: '/work/careerpilot',
      traceId: 'careerpilot-match',
      bullets: [
        'Developed a full-stack app with 35 REST endpoints for resume analysis and technical interview preparation',
        'Integrated the Google Gemini API and PyMuPDF to parse PDF resumes, score job description compatibility, and identify skill gaps',
        'Built AI mock interviews with context-aware follow-up questions, timed quizzes, learning roadmaps, and cover letter generation',
        'Added multi-version resume management to upload, track, and switch between versions',
        'Implemented JWT authentication, an admin dashboard with role-based access, Alembic database migrations, and 18 pytest tests',
      ],
      skillsUsed: [
        'Python',
        'TypeScript',
        'SQL',
        'HTML',
        'CSS',
        'React.js',
        'Vite',
        'FastAPI',
        'SQLAlchemy',
        'PostgreSQL',
        'Google Gemini API',
        'PyMuPDF',
        'Git',
        'GitHub',
        'Vercel',
        'Render',
        'pytest',
        'REST APIs',
        'OOP',
        'Backend Development',
      ],
      todo: '', // TODO(Chetan): Optional note on Gemini prompt design or demo account details.
    },
    {
      slug: 'fashionstore',
      featured: false,
      title: 'FashionStore',
      subtitle: 'E-Commerce Web Application',
      period: 'Jan 2026 – May 2026',
      summary:
        'Full-stack MVC e-commerce app with JSP, Servlets, JDBC, and MySQL covering Men, Women, and Kids collections.',
      stack: ['Java 21', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Maven'],
      demoUrl: 'https://fashionstore-live.vercel.app/',
      coldStartNote: '',
      repoUrl: 'https://github.com/Chetan-Amaravati/FashionStore',
      caseStudyPath: '',
      traceId: '',
      bullets: [
        'Built a full-stack e-commerce app with registration, login, product catalog, cart, and checkout',
        'Developed a responsive UI for Men, Women, and Kids fashion collections with size and color variants',
        'Used MVC architecture with a DAO layer for user, product, cart, and order data in MySQL',
      ],
      skillsUsed: [
        'Java',
        'JavaScript',
        'SQL',
        'HTML',
        'CSS',
        'JSP',
        'Servlets',
        'JDBC',
        'MySQL',
        'Git',
        'GitHub',
        'Maven',
        'Docker',
        'Vercel',
        'Render',
        'OOP',
        'MVC',
        'Backend Development',
      ],
      todo: '',
    },
    {
      slug: 'peopledesk',
      featured: false,
      title: 'PeopleDesk HRMS',
      subtitle: 'HR Operations Web App',
      period: 'Dec 2026',
      summary:
        '10-screen client-side HR operations application with leave balance validation, statutory payroll proration, and Excel exports.',
      stack: ['React 18', 'Vite', 'Tailwind CSS', 'Recharts', 'ExcelJS', 'Vitest'],
      demoUrl: 'https://peopledesk-hrms-zeta.vercel.app',
      coldStartNote: '',
      repoUrl: 'https://github.com/Chetan-Amaravati/peopledesk-hrms',
      caseStudyPath: '',
      traceId: '',
      bullets: [
        'Built a 10-screen client-side HR app for employees, attendance, leave, payroll, onboarding, and reports',
        'Built leave management with balance validation and an approve or reject workflow',
        'Implemented attendance-linked salary proration with EPF, ESIC, and professional tax, with 34 unit tests',
        'Added Excel report export, masked personal data fields, and an audit log of record changes',
      ],
      skillsUsed: [
        'JavaScript',
        'HTML',
        'CSS',
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Git',
        'GitHub',
        'Vercel',
        'Vitest',
      ],
      todo: '',
    },
    {
      slug: 'resume-parser',
      featured: false,
      title: 'AI-Based Resume Parser',
      subtitle: 'Team Project',
      period: 'Mar 2025 – Dec 2025',
      summary:
        'Offline NLP parser extracting structured resume sections from PDF, DOCX, and TXT with confidence scores and skill gap analysis.',
      stack: ['Python', 'NLP', 'Streamlit', 'PyMuPDF', 'python-docx'],
      demoUrl: '',
      coldStartNote: '',
      repoUrl: 'https://github.com/Chetan-Amaravati/Resume-Parser',
      caseStudyPath: '',
      traceId: '',
      bullets: [
        'Built a parser that extracts skills, education, projects, and experience from PDF, DOCX, and TXT files',
        'Built a Streamlit interface with file upload, resume scoring against a job description, and skill gap analysis',
        'Added section confidence scores and offline extractive summaries that work without external APIs',
      ],
      skillsUsed: ['Python', 'NLP', 'PyMuPDF', 'Streamlit', 'Git', 'GitHub'],
      todo: '', // TODO(Chetan): Add team member count or hosted demo URL if deployed later.
    },
  ],

  skillGroups: [
    {
      category: 'Programming',
      items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      category: 'Frontend',
      items: ['HTML', 'CSS', 'React.js', 'Vite', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      items: [
        'Spring Boot',
        'Spring Security',
        'Spring Data JPA',
        'JSP',
        'Servlets',
        'JDBC',
        'FastAPI',
        'SQLAlchemy',
      ],
    },
    {
      category: 'Database',
      items: ['MySQL', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'AI & Data',
      items: ['Google Gemini API', 'NLP', 'PyMuPDF', 'Streamlit'],
    },
    {
      category: 'Tools & Deployment',
      items: [
        'Git',
        'GitHub',
        'Maven',
        'Docker',
        'Vercel',
        'Render',
        'pytest',
        'Vitest',
      ],
    },
    {
      category: 'Core',
      items: [
        'REST APIs',
        'Data Structures and Algorithms',
        'OOP',
        'MVC',
        'Backend Development',
        'Problem Solving',
      ],
    },
  ],

  achievements: [
    {
      title: 'Promising Innovator Award, IdeaStorm',
      date: 'Sep 2025',
    },
    {
      title:
        'HACKABHiGNA Hackathon participant, Adichunchanagiri Institute of Technology',
      date: 'Oct 2025',
    },
    {
      title: 'Data Analytics Job Simulation, Deloitte',
      date: 'Jun 2025',
    },
    {
      title: 'Artificial Intelligence Program, EduVetha',
      date: 'Dec 2023',
    },
  ],

  education: [
    {
      institution: 'SDM Institute of Technology',
      location: 'Ujire, Karnataka',
      degree: 'B.E. in Artificial Intelligence & Data Science',
      period: '2022 – 2026',
      grade: 'CGPA: 7.70',
    },
  ],

  caseStudies: {
    aurum: {
      slug: 'aurum',
      title: 'Aurum Jewellery Store',
      subtitle: 'Full-Stack E-Commerce Case Study',
      period: 'Dec 2026',
      overview:
        'Aurum Jewellery Store is a full-stack commerce application built with a Spring Boot REST API (30+ endpoints, 8 JPA entities), MySQL, and a React 19 storefront with admin views. It supports category filtering, sorting, pagination, cart stock checks, wishlists, and Razorpay test-mode checkout.',
      architecture: {
        nodes: [
          {
            label: 'React 19 Storefront',
            detail: 'Vercel · Vite + React Router + Axios Bearer client',
          },
          {
            label: 'Spring Security Filter',
            detail: 'JwtAuthenticationFilter + RestAuthHandlers (401/403 JSON)',
          },
          {
            label: 'REST Controllers & Services',
            detail: 'OrderController, OrderService (@Transactional), GlobalExceptionHandler',
          },
          {
            label: 'MySQL + Razorpay',
            detail: 'Aiven Cloud MySQL (JPA) + RazorpayGatewayService (test mode)',
          },
        ],
      },
      decisions: [
        {
          title: 'Stateless JWT + BCrypt + Role-Based Admin Routes',
          detail:
            'SecurityConfig sets SessionCreationPolicy.STATELESS and inserts JwtAuthenticationFilter before UsernamePasswordAuthenticationFilter. Admin routes under /api/admin/** require ROLE_ADMIN, while RestAuthHandlers returns consistent JSON for 401 and 403 failures.',
        },
        {
          title: 'Server-Side Price Snapshots & Paise Conversion',
          detail:
            'OrderService.checkout reads the authenticated user’s cart, rejects inactive items or short stock, snapshots productName and unitPrice onto OrderItem so later price changes cannot alter past orders, and converts totalAmount to paise on the server before calling RazorpayGatewayService.createOrder.',
        },
        {
          title: 'Transactional Signature Check & Atomic Stock Decrement',
          detail:
            'OrderService.verifyPayment checks order ownership (403 on mismatch), returns early if PaymentStatus is already PAID (preventing double stock deduction on repeat callbacks), verifies the HMAC signature via RazorpayGatewayService, and updates stock with ProductRepository.decrementStockIfAvailable so short stock throws BadRequestException and rolls back the transaction.',
        },
      ],
      testing:
        'Unit-tested with JUnit 5 and Mockito in OrderServiceTest and CartServiceTest covering server-side paise calculation, order item snapshots, signature rejection without clearing the cart, stock decrement on verification, and order status transition rules.',
      traceId: 'aurum-checkout',
      todo: '', // TODO(Chetan): Add optional Razorpay webhook notes or performance benchmarks if measured.
    },
    careerpilot: {
      slug: 'careerpilot',
      title: 'CareerPilot AI',
      subtitle: 'Career Preparation Platform Case Study',
      period: 'Jul 2026 – Oct 2026',
      overview:
        'CareerPilot AI is a full-stack career preparation platform with 35 REST endpoints connecting a React 19 TypeScript front end to a FastAPI backend, PostgreSQL via SQLAlchemy, PyMuPDF PDF extraction, and the Google Gemini API for resume critiques, job-description matching, mock interviews, and study roadmaps.',
      architecture: {
        nodes: [
          {
            label: 'React 19 + TypeScript UI',
            detail: 'Vercel · Resume vault, ATS matcher, quizzes, mock interviews, admin panel',
          },
          {
            label: 'FastAPI + JWT Security',
            detail: 'OAuth2PasswordBearer (get_current_user) + require_admin guard',
          },
          {
            label: 'PDF & AI Services',
            detail: 'PyMuPDF text extraction + Gemini structured JSON schemas (Pydantic)',
          },
          {
            label: 'PostgreSQL + Alembic',
            detail: 'SQLAlchemy 2.0 versioned resumes, job descriptions, analysis results',
          },
        ],
      },
      decisions: [
        {
          title: 'In-Memory PDF Extraction Before AI Calls',
          detail:
            'POST /api/resumes/upload checks the .pdf extension first (400 Bad Request), then extract_text_from_pdf_bytes opens the byte stream with PyMuPDF (fitz) and rejects empty or image-only PDFs with 422 before calling Gemini.',
        },
        {
          title: 'Structured Gemini Outputs & Atomic Version Switching',
          detail:
            'gemini_service enforces Pydantic response schemas (ParsedResume, ResumeReviewDetails, SkillGapAnalysis) when calling Gemini. Prior Resume rows for the user are marked inactive only within the same DB transaction, and failures return 502 Bad Gateway after cleaning up the uploaded file.',
        },
        {
          title: 'Per-User Ownership Isolation on Match Requests',
          detail:
            'POST /api/analysis/match filters Resume records by both request.resume_id and current_user.id, returning 404 Not Found when a resume belongs to another account so users cannot analyze or inspect someone else’s resume.',
        },
      ],
      testing:
        'Verified with 18 pytest tests in the backend test suite using mocked Gemini/PDF calls and database fixtures covering resume upload, skill-gap matching, quiz generation without leaking answers, assessment grading, and authentication.',
      traceId: 'careerpilot-match',
      todo: '', // TODO(Chetan): Add optional latency or prompt iteration notes if desired.
    },
  },
}

/**
 * Returns projects whose verified `skillsUsed` array contains `skill`.
 * Returns an empty array for unmapped skills without fabricating links.
 */
export function getProjectsForSkill(skill) {
  return profile.projects.filter((project) =>
    project.skillsUsed.includes(skill)
  )
}
