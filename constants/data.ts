import type { PortfolioData } from "@/types";

export const portfolioData: PortfolioData = {
  site: {
    name: "Kartikey Singh",
    role: "Software Developer | Full Stack Developer | .NET | Next.js | SQL | AI Enthusiast",
    location: "Delhi / Pune",
    email: "kartikeysingh9090@gmail.com",
    shortBio:
      "Building scalable full-stack applications with modern technologies while solving real-world business problems through clean, secure, and efficient software.",
    metadataTitle: "Kartikey Singh | Software Developer | Full Stack Developer",
    metadataDescription:
      "Portfolio of Kartikey Singh, a Software Developer specializing in .NET, Next.js, Full Stack Development, SQL, AI applications, REST APIs, and enterprise software development.",
    ogTitle: "Kartikey Singh | Software Developer | Full Stack Developer",
    ogDescription:
      "Enterprise-ready full-stack portfolio featuring .NET, Next.js, SQL, AI-powered projects, and real-world product development experience.",
    keywords: [
      "Software Developer",
      "Full Stack Developer",
      ".NET Developer",
      "Next.js",
      "Node.js",
      "SQL Server",
      "PostgreSQL",
      "JavaScript",
      "C#",
      "AI Developer",
      "Backend Developer",
      "Portfolio"
    ],
    url: "https://kartikeysingh.dev"
  },
  navigation: {
    desktopLabel: "Section Navigation",
    mobileMenuLabel: "Open Navigation",
    items: [
      { id: "hero", label: "Home", shortLabel: "Home", icon: "home" },
      { id: "about", label: "About", shortLabel: "About", icon: "user" },
      { id: "education", label: "Education", shortLabel: "Study", icon: "graduation" },
      { id: "experience", label: "Experience", shortLabel: "Work", icon: "briefcase" },
      { id: "skills", label: "Skills", shortLabel: "Skills", icon: "code" },
      { id: "projects", label: "Projects", shortLabel: "Builds", icon: "folder" },
      { id: "certifications", label: "Certificates", shortLabel: "Certs", icon: "badge" },
      { id: "achievements", label: "Achievements", shortLabel: "Wins", icon: "trophy" },
      { id: "services", label: "Services", shortLabel: "Offer", icon: "sparkles" },
      { id: "contact", label: "Contact", shortLabel: "Contact", icon: "message" }
    ]
  },
  hero: {
    availability: "Open to Work",
    headingLead: "Building enterprise-grade software",
    headingAccent: "with .NET, Next.js, and SQL",
    headingTrail: "for real-world systems and AI-powered workflows.",
    intro:
      "I build secure, scalable full-stack applications across enterprise products, SQL-driven systems, and AI-assisted web experiences with a focus on reliability, clean architecture, and measurable business impact.",
    primaryCta: { label: "View Projects", href: "#projects", icon: "arrowRight" },
    secondaryCta: { label: "Download Resume", href: "/Resume.pdf", icon: "download" },
    tertiaryCta: { label: "Contact Me", href: "#contact", icon: "mail" },
    socialLinks: [
      {
        label: "GitHub",
        href: "https://github.com/iamkartiksingh9",
        icon: "github",
        value: "@iamkartiksingh9"
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/kartikey-singh-06924b2b7",
        icon: "linkedin",
        value: "kartikey-singh-06924b2b7"
      },
      {
        label: "Email",
        href: "mailto:kartikeysingh9090@gmail.com",
        icon: "mail",
        value: "kartikeysingh9090@gmail.com"
      },
      {
        label: "Phone",
        href: "tel:+918787017130",
        icon: "message",
        value: "+91 8787017130"
      }
    ],
    scrollLabel: "Scroll to explore",
    profileImage: "/assets/profilephoto.png",
    spotlight: [".NET", "Next.js", "Full Stack", "SQL", "AI", "REST APIs"]
  },
  about: {
    eyebrow: "About",
    title: "Software built for enterprise workflows, analytics depth, and practical AI use cases.",
    description:
      "I work across enterprise application development, full-stack web systems, and database-heavy products with a strong focus on maintainability, secure access, and real business utility.",
    bio: [
      "I am a Software Developer with hands-on experience in enterprise application development, full-stack web development, and database management. Currently, I am working as a Software Developer Intern at Access Computech Pvt. Ltd., where I contribute to the development of the Smart Entry Pass System (SEPS) for Adani Port using C#, .NET, Microsoft SQL Server, HTML, CSS, JavaScript, and SAP-integrated enterprise systems.",
      "I enjoy building scalable web applications using Next.js, Node.js, PostgreSQL, REST APIs, and modern frontend technologies. Alongside software development, I have experience in SQL analytics, AI-powered applications, and backend development.",
      "I am passionate about solving real-world problems, writing clean and maintainable code, continuously learning new technologies, and delivering reliable software following Agile and SDLC practices."
    ],
    highlights: [
      "Enterprise application development",
      ".NET and Next.js full-stack delivery",
      "SQL analytics and optimization",
      "AI-powered product workflows"
    ],
    experienceSummary:
      "Software Developer Intern at Access Computech Pvt. Ltd. developing enterprise-level applications using C#, .NET, SQL Server, and SAP technologies.",
    educationSummary:
      "Bachelor of Engineering in Computer Engineering from Savitribai Phule Pune University with focus areas across software engineering, full stack development, and databases.",
    achievementsSummary:
      "Built enterprise software for Adani Port, shipped an AI-powered interview platform, and worked inside SAP-integrated software environments.",
    stats: [
      { label: "Projects", value: 2, suffix: "+", description: "Major projects spanning AI and SQL analytics." },
      { label: "Internships", value: 1, suffix: "", description: "Enterprise software experience in a production environment." },
      { label: "Technologies", value: 20, suffix: "+", description: "Working knowledge across modern full-stack, database, and tooling ecosystems." },
      { label: "Years Learning", value: 4, suffix: "+", description: "Continuous growth across core CS, product engineering, and software delivery." },
      { label: "Enterprise", value: 1, suffix: "", description: "Contributed to a live Smart Entry Pass System used in an enterprise SAP setup." }
    ],
    profileCardLabel: "Developer Snapshot",
    profileImage: "/assets/profilephoto.png"
  },
  education: {
    eyebrow: "Education",
    title: "Academic foundations aligned with software engineering and system building.",
    description:
      "A focused education path across engineering fundamentals, databases, object-oriented development, and problem-solving.",
    items: [
      {
        degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
        institution: "Savitribai Phule Pune University (NBN Sinhgad Technical Institutes Campus)",
        duration: "2022 - 2026",
        cgpa: "7.0 CGPA",
        graduation: "Graduation Year: 2026",
        description:
          "Focused on software engineering, full-stack development, database systems, and strong computer science fundamentals for production-grade application development.",
        skills: [
          "Data Structures",
          "Algorithms",
          "DBMS",
          "Operating Systems",
          "Computer Networks",
          "Object-Oriented Programming"
        ],
        marksheetLabel: "",
        marksheetHref: ""
      },
      {
        degree: "Class XII (HSC) - Science",
        institution: "The Sun Shine Sr. Sec. School",
        duration: "2020 - 2021",
        cgpa: "62%",
        graduation: "Graduation Year: 2021",
        description: "Completed higher secondary education with science stream foundation.",
        skills: ["PCM"],
        marksheetLabel: "",
        marksheetHref: ""
      },
      {
        degree: "Class X (SSC)",
        institution: "SOS Hermann Gmeiner School, Varanasi",
        duration: "2018 - 2019",
        cgpa: "72%",
        graduation: "Graduation Year: 2019",
        description: "Completed secondary education with a broad academic base.",
        skills: ["Core Academics"],
        marksheetLabel: "",
        marksheetHref: ""
      }
    ]
  },
  experience: {
    eyebrow: "Experience",
    title: "Production experience inside an enterprise environment.",
    description:
      "Hands-on work across authentication, traffic modules, SQL operations, SAP-integrated systems, and role-based access control.",
    items: [
      {
        company: "Access Computech Pvt. Ltd.",
        role: "Software Developer Intern",
        duration: "Jan 2026 - Present",
        location: "Vadodara",
        logo: "/assets/company-logo.jpeg",
        summary:
          "Working on enterprise software development for the Smart Entry Pass System (SEPS) used at Adani Port, contributing across secure access, driver workflows, monitoring modules, and database logic.",
        techStack: [
          "C#",
          ".NET",
          "HTML",
          "CSS",
          "JavaScript",
          "Microsoft SQL Server",
          "SAP Environment",
          "Git"
        ],
        responsibilities: [
          "Developed secure authentication modules for enterprise access workflows.",
          "Built Driver Authorization System functionality for operational control.",
          "Developed Traffic Control Monitoring modules for live business processes.",
          "Designed SQL queries and stored procedures for database workflows.",
          "Worked with SAP-integrated enterprise systems in a production environment.",
          "Implemented Role-Based Access Control (RBAC) across application modules.",
          "Handled debugging, testing, and deployment support.",
          "Worked within Agile and SDLC-based delivery practices."
        ],
        certificateLabel: "",
        certificateHref: ""
      }
    ]
  },
  skills: {
    eyebrow: "Skills",
    title: "A full-stack toolkit grounded in enterprise development and modern web delivery.",
    description:
      "From .NET and SQL Server to Next.js, REST APIs, AI integration, and DevOps tooling, the stack reflects both academic depth and real implementation work.",
    categories: [
      {
        title: "Languages",
        description: "Core programming and query languages used across application and system development.",
        items: [
          { name: "C#", icon: "code", level: 90 },
          { name: "Java", icon: "terminal", level: 78 },
          { name: "Python", icon: "cpu", level: 76 },
          { name: "JavaScript", icon: "sparkles", level: 86 },
          { name: "SQL", icon: "database", level: 88 }
        ]
      },
      {
        title: "Frontend",
        description: "Interfaces and modern client-side experience building.",
        items: [
          { name: "HTML", icon: "file", level: 90 },
          { name: "CSS", icon: "star", level: 85 },
          { name: "JavaScript", icon: "terminal", level: 86 },
          { name: "Tailwind CSS", icon: "sparkles", level: 82 },
          { name: "Next.js", icon: "rocket", level: 84 }
        ]
      },
      {
        title: "Backend",
        description: "Service design, API workflows, and application logic.",
        items: [
          { name: ".NET", icon: "shield", level: 90 },
          { name: "Node.js", icon: "briefcase", level: 80 },
          { name: "Express.js", icon: "link", level: 78 }
        ]
      },
      {
        title: "Database",
        description: "Relational and document-based data systems.",
        items: [
          { name: "Microsoft SQL Server", icon: "database", level: 90 },
          { name: "PostgreSQL", icon: "database", level: 84 },
          { name: "MongoDB", icon: "database", level: 76 },
          { name: "MySQL", icon: "database", level: 78 }
        ]
      },
      {
        title: "Cloud",
        description: "Containerized environments and deployable application readiness.",
        items: [{ name: "Docker", icon: "cloud", level: 72 }]
      },
      {
        title: "DevOps",
        description: "Build pipelines, messaging infrastructure, and quality workflows.",
        items: [
          { name: "CI/CD", icon: "shield", level: 72 },
          { name: "RabbitMQ", icon: "shield", level: 68 },
          { name: "Jenkins", icon: "shield", level: 66 }
        ]
      },
      {
        title: "Tools",
        description: "Developer workflow, version control, and inspection tooling.",
        items: [
          { name: "Git", icon: "github", level: 88 },
          { name: "GitHub", icon: "github", level: 86 },
          { name: "Postman", icon: "file", level: 82 },
          { name: "SonarQube", icon: "shield", level: 70 }
        ]
      },
      {
        title: "AI",
        description: "Applied AI features integrated into product experiences.",
        items: [
          { name: "Gemini API", icon: "cpu", level: 80 },
          { name: "TensorFlow.js", icon: "cpu", level: 70 }
        ]
      },
      {
        title: "Testing",
        description: "Debugging discipline and software validation practices.",
        items: [
          { name: "Debugging", icon: "terminal", level: 84 },
          { name: "Software Testing", icon: "shield", level: 76 }
        ]
      }
    ]
  },
  projects: {
    eyebrow: "Projects",
    title: "Projects focused on AI-assisted workflows and data-driven problem solving.",
    description:
      "A mix of product-oriented full-stack development and SQL analytics work that reflects practical implementation and business relevance.",
    filters: ["All", "AI", "Database"],
    items: [
      {
        name: "InterviewAI PrepMate",
        category: "AI",
        description:
          "An AI-powered interview preparation platform that delivers personalized mock interviews, resume-based question generation, and real-time feedback.",
        image: "/placeholders/project-prompt.svg",
        stack: ["Next.js", "Node.js", "PostgreSQL", "Gemini API", "TensorFlow.js", "REST APIs"],
        features: [
          "AI-generated interview questions",
          "Resume-based interview generation",
          "Real-time feedback dashboard"
        ],
        caseStudy:
          "Built to help students prepare for technical interviews through personalized AI-based mock interviews using webcam, audio, and performance analysis.",
        github: "",
        liveDemo: ""
      },
      {
        name: "Spotify SQL Analytics",
        category: "Database",
        description:
          "A SQL analytics project for exploring Spotify datasets with advanced querying, trend analysis, and performance-focused data exploration.",
        image: "/placeholders/project-atlas.svg",
        stack: ["PostgreSQL", "SQL"],
        features: ["Window functions", "CTEs and joins", "Trend analysis and optimization"],
        caseStudy:
          "Transforms raw Spotify data into useful business insights using structured SQL analytics and query optimization techniques.",
        github: "",
        liveDemo: ""
      }
    ]
  },
  certifications: {
    eyebrow: "Certifications",
    title: "Verified credentials that support my software and data foundation.",
    description:
      "Professional learning milestones across Oracle technologies and IBM Cognitive Class data analytics coursework.",
    items: [
      {
        name: "Oracle eCertificate",
        provider: "Oracle",
        issueDate: "Issued Jan 2026",
        credentialLabel: "Open Certificate",
        credentialHref: "/certificates/oracle-certificate.pdf",
        verificationLabel: "Download PDF",
        verificationHref: "/certificates/oracle-certificate.pdf",
        logo: "/placeholders/certificate-logo.svg"
      },
      {
        name: "IBM DA0101EN Certificate",
        provider: "IBM Cognitive Class",
        issueDate: "Issued Jan 2024",
        credentialLabel: "Open Certificate",
        credentialHref: "/certificates/ibm-data-analytics-certificate.pdf",
        verificationLabel: "Download PDF",
        verificationHref: "/certificates/ibm-data-analytics-certificate.pdf",
        logo: "/placeholders/certificate-logo-alt.svg"
      }
    ]
  },
  achievements: {
    eyebrow: "Achievements",
    title: "Experience highlights that already show strong practical momentum.",
    description:
      "A compact overview of enterprise exposure, project execution, and the technical range built so far.",
    items: [
      {
        title: "Enterprise Software",
        value: "Adani Port",
        description: "Contributed to the Smart Entry Pass System in a live enterprise environment."
      },
      {
        title: "Major Projects",
        value: "2+",
        description: "Built AI-powered and SQL-focused projects with clear real-world problem framing."
      },
      {
        title: "Technologies",
        value: "20+",
        description: "Worked across full-stack development, databases, APIs, tooling, and AI integrations."
      },
      {
        title: "SAP Integration",
        value: "Hands-on",
        description: "Delivered inside a SAP-integrated environment with operational and access-control workflows."
      }
    ]
  },
  services: {
    eyebrow: "Services",
    title: "Capabilities aligned with product engineering and enterprise application work.",
    description:
      "A service layer that reflects what I can build today across full-stack systems, APIs, databases, and AI-assisted applications.",
    items: [
      {
        title: "Frontend Development",
        description: "Responsive interfaces built with modern web technologies and clean component structure.",
        icon: "sparkles"
      },
      {
        title: "Backend Development",
        description: "Reliable business logic, secure workflows, and maintainable application services.",
        icon: "shield"
      },
      {
        title: "Full Stack Development",
        description: "End-to-end application delivery across interface, API, and database layers.",
        icon: "rocket"
      },
      {
        title: "REST API Development",
        description: "Structured API design for scalable integrations and predictable data flows.",
        icon: "link"
      },
      {
        title: "Database Design",
        description: "SQL-first thinking for schema design, query optimization, and analytics workflows.",
        icon: "database"
      },
      {
        title: "AI Integrations",
        description: "Practical AI features integrated into product experiences using external model APIs.",
        icon: "cpu"
      },
      {
        title: "Enterprise Applications",
        description: "Workflow-oriented systems built for secure access, operational visibility, and scale.",
        icon: "briefcase"
      },
      {
        title: "SQL Optimization",
        description: "Performance-conscious query design and stored procedure work for database-heavy systems.",
        icon: "terminal"
      }
    ]
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "What collaborators say",
    description: "This section will appear once testimonials are added.",
    items: []
  },
  contact: {
    eyebrow: "Contact",
    title: "Let’s build something amazing together.",
    description:
      "If you’re hiring for software development, full-stack engineering, backend systems, or enterprise applications, I’d love to connect.",
    email: "kartikeysingh9090@gmail.com",
    formLabels: {
      name: "Your Name",
      email: "Your Email",
      subject: "Let's Build Something Amazing Together",
      message: "Tell me about the role, project, or product idea",
      submit: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully.",
      error: "Message could not be sent right now."
    },
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/kartikey-singh-06924b2b7",
        icon: "linkedin",
        value: "kartikey-singh-06924b2b7"
      },
      {
        label: "GitHub",
        href: "https://github.com/iamkartiksingh9",
        icon: "github",
        value: "@iamkartiksingh9"
      },
      {
        label: "Email",
        href: "mailto:kartikeysingh9090@gmail.com",
        icon: "mail",
        value: "kartikeysingh9090@gmail.com"
      },
      {
        label: "Phone",
        href: "tel:+918787017130",
        icon: "message",
        value: "+91 8787017130"
      }
    ],
    resumeLabel: "Download Resume",
    resumeHref: "/Resume.pdf"
  },
  footer: {
    tagline: "Focused on enterprise reliability, full-stack delivery, and practical AI-enabled software.",
    copyright: "© 2026 Kartikey Singh. All rights reserved.",
    backToTopLabel: "Back to top"
  }
};
