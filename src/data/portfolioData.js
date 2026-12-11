export const PROFILE = {
  name: "Danesh Verma",
  initials: "DV",
  title: "Full-Stack, .NET & Systems Software Developer",
  tagline:
    "Building reliable desktop, enterprise, database, and web applications across C, C++, Python, Java, C#.NET, VB.NET, Oracle, SQL, and modern JavaScript.",
  email: "daneshverma265@gmail.com",
  phone: "9329871693",
  phoneDisplay: "+91 9329871693",
  location: "India",
  availability: "Open to Software Developer & Full-Stack Roles",
};

export const SKILL_CATEGORIES = [
  "All",
  "Systems & Core",
  "Enterprise & .NET",
  "Web Frontend",
  "Database & Scripting",
];

export const SKILLS = [
  {
    id: "c",
    name: "C",
    short: "C",
    category: "Systems & Core",
    level: 88,
    accent: "#38bdf8",
    summary: "Memory management, pointers, file I/O, and core algorithmic logic.",
    tags: ["Pointers", "Data Structures", "CLI Tools"],
  },
  {
    id: "cpp",
    name: "C++",
    short: "C++",
    category: "Systems & Core",
    level: 86,
    accent: "#60a5fa",
    summary: "Object-oriented design, STL containers, and performance-focused modules.",
    tags: ["OOP", "STL", "Algorithms"],
  },
  {
    id: "python",
    name: "Python",
    short: "Py",
    category: "Database & Scripting",
    level: 90,
    accent: "#facc15",
    summary: "Automation scripts, backend utilities, data processing, and clean APIs.",
    tags: ["Automation", "Scripting", "Backend"],
  },
  {
    id: "html",
    name: "HTML",
    short: "HTML5",
    category: "Web Frontend",
    level: 94,
    accent: "#fb923c",
    summary: "Semantic document structure, accessible forms, and SEO-friendly markup.",
    tags: ["Semantic UI", "Accessibility", "Forms"],
  },
  {
    id: "css",
    name: "CSS",
    short: "CSS3",
    category: "Web Frontend",
    level: 91,
    accent: "#38bdf8",
    summary: "Responsive layouts with Flexbox & Grid, custom theming, and smooth motion.",
    tags: ["Grid & Flexbox", "Responsive", "Animations"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    short: "JS",
    category: "Web Frontend",
    level: 89,
    accent: "#fde047",
    summary: "Interactive client applications, ES6+ patterns, DOM control, and React UI.",
    tags: ["ES6+", "DOM & Async", "React"],
  },
  {
    id: "sql",
    name: "SQL",
    short: "SQL",
    category: "Database & Scripting",
    level: 90,
    accent: "#34d399",
    summary: "Relational schema design, complex joins, views, indexing, and query tuning.",
    tags: ["Schemas", "Joins & Views", "Optimization"],
  },
  {
    id: "csharp",
    name: "C#.NET",
    short: "C#",
    category: "Enterprise & .NET",
    level: 88,
    accent: "#a78bfa",
    summary: "Enterprise desktop & web applications, LINQ, OOP architecture, and ADO.NET.",
    tags: [".NET", "LINQ", "Desktop & Web"],
  },
  {
    id: "java",
    name: "Java",
    short: "Java",
    category: "Enterprise & .NET",
    level: 87,
    accent: "#f87171",
    summary: "Cross-platform OOP applications, JDBC database connectivity, and Swing/backend.",
    tags: ["Core Java", "JDBC", "OOP Systems"],
  },
  {
    id: "oracle",
    name: "Oracle",
    short: "ORA",
    category: "Database & Scripting",
    level: 85,
    accent: "#ef4444",
    summary: "Oracle Database administration, PL/SQL blocks, triggers, and stored procedures.",
    tags: ["Oracle DB", "PL/SQL", "Procedures"],
  },
  {
    id: "vbnet",
    name: "VB.NET",
    short: "VB",
    category: "Enterprise & .NET",
    level: 84,
    accent: "#818cf8",
    summary: "Rapid Windows Forms enterprise tools, event-driven UI, and database integration.",
    tags: ["WinForms", "Event-Driven", ".NET Data"],
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: "Enterprise & .NET Apps",
    description:
      "Designing structured Windows and business applications using C#.NET, VB.NET, and Java backed by robust relational databases.",
    stack: ["C#.NET", "VB.NET", "Java"],
  },
  {
    title: "Database Architecture",
    description:
      "Modeling normalized tables, writing efficient SQL queries, and building PL/SQL triggers & procedures in Oracle Database.",
    stack: ["SQL", "Oracle", "PL/SQL"],
  },
  {
    title: "Systems & Automation",
    description:
      "Solving algorithmic problems in C & C++ and automating repetitive workflows and data tasks with Python.",
    stack: ["C", "C++", "Python"],
  },
  {
    title: "Modern Web Interfaces",
    description:
      "Crafting responsive, interactive, and accessible web experiences using clean HTML, modern CSS, JavaScript, and React.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

export const PROJECTS = [
  {
    id: "inventory-erp",
    title: "Enterprise Inventory & Billing Suite",
    category: "Enterprise & .NET",
    subtitle: "Windows Desktop & Oracle Database Solution",
    description:
      "A comprehensive billing, stock tracking, and invoice management application featuring role-based access, barcode-ready item lookup, and real-time reporting.",
    skills: ["C#.NET", "VB.NET", "Oracle", "SQL"],
    highlights: [
      "Normalized Oracle schema with stored procedures and automated stock triggers",
      "Multi-screen Windows Forms UI with printable invoice generation",
      "Fast search, GST/tax calculation, and daily ledger summaries",
    ],
    accent: "#a78bfa",
  },
  {
    id: "student-management",
    title: "Academic & Student Record Portal",
    category: "Enterprise & .NET",
    subtitle: "Object-Oriented Management System",
    description:
      "End-to-end academic management software handling student admissions, attendance logs, course allocations, and grade transcripts through JDBC connectivity.",
    skills: ["Java", "SQL", "Oracle"],
    highlights: [
      "Clean MVC separation between UI forms, business rules, and JDBC data access",
      "Parameterized SQL queries to protect integrity and speed up lookups",
      "Automated GPA calculation and exportable student report cards",
    ],
    accent: "#f87171",
  },
  {
    id: "systems-toolkit",
    title: "Core Algorithms & Data Structures Engine",
    category: "Systems & Core",
    subtitle: "High-Performance CLI & Memory-Safe Modules",
    description:
      "Modular library and interactive CLI implementing trees, graphs, sorting benchmarks, and custom file-backed record indexing in C and C++.",
    skills: ["C", "C++"],
    highlights: [
      "Zero-overhead pointer structures and STL-powered graph traversal utilities",
      "Built-in execution timer comparing O(n log n) vs O(n^2) workloads",
      "Binary file persistence for lightweight local record storage",
    ],
    accent: "#38bdf8",
  },
  {
    id: "python-data-sync",
    title: "Automated Data Validator & Report CLI",
    category: "Database & Scripting",
    subtitle: "Python + SQL Workflow Automation",
    description:
      "Command-line automation tool that ingests CSV spreadsheets, validates schema constraints, reconciles duplicates against SQL tables, and outputs summary reports.",
    skills: ["Python", "SQL", "Oracle"],
    highlights: [
      "Automated validation rules catching malformed dates, nulls, and duplicate IDs",
      "Batch SQL upsert pipeline reducing manual spreadsheet entry",
      "Clean summary logs and error breakdown exports",
    ],
    accent: "#facc15",
  },
  {
    id: "interactive-web-hub",
    title: "Responsive Portfolio & Skill Matrix Web App",
    category: "Web Frontend",
    subtitle: "Modern Interactive Web Experience",
    description:
      "A fast, accessible, responsive web application featuring live skill filtering, dark/light theme persistence, printable resume view, and instant contact tools.",
    skills: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Semantic HTML5 structure with custom CSS Grid/Flexbox responsive breakpoints",
      "Interactive state filtering, modal architecture views, and clipboard helpers",
      "Optimized typography and crisp accessible color contrast in both themes",
    ],
    accent: "#34d399",
  },
];
