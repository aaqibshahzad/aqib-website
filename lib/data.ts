// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Muhammad Aqib Shahzad",
  shortName: "Aqib",
  initials: "AS",
  role: "Full-Stack Developer",
  stackLine: "PHP · Laravel · Node.js · Python · DevOps",
  location: "Karachi, Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT / UTC+5",
  availability: "Open to remote work · Relocation: Lahore & Islamabad",
  summary:
    "Full-stack developer with 4+ years of experience building scalable web applications with PHP, Laravel, WordPress and Node.js. I use Python for automation and data analysis, ship with Docker and CI/CD to Linux servers, and turn business data into reports people actually use. I care about clean, secure, maintainable code.",
  email: "aqitech99@gmail.com",
  github: "https://github.com/aaqibshahzad",
  githubHandle: "aaqibshahzad",
  // Remove or set to "" to hide WhatsApp from the site.
  whatsapp: "https://wa.me/923172566633",
  // Put your CV at public/cv.pdf and set this to "/cv.pdf" to show a Download CV button.
  cvUrl: "",
};

export const stats = [
  { value: "4+", label: "Years building for the web" },
  { value: "3", label: "Companies shipped for" },
  { value: "15+", label: "Products & plugins delivered" },
  { value: "PKT", label: "Remote-ready, UTC+5" },
];

export const skillGroups = [
  {
    title: "Back-End",
    icon: "server",
    span: "md:col-span-2",
    items: ["Laravel", "CodeIgniter 3/4", "Node.js", "Express.js", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    title: "Languages",
    icon: "code",
    span: "",
    items: ["PHP (OOP)", "JavaScript ES6+", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Front-End",
    icon: "layout",
    span: "",
    items: ["Vue.js", "React.js", "jQuery", "AJAX", "Responsive UI"],
  },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    span: "md:col-span-2",
    items: ["Docker", "GitHub Actions CI/CD", "Ubuntu Linux", "Nginx", "Apache", "VPS & cPanel", "Git"],
  },
  {
    title: "WordPress",
    icon: "blocks",
    span: "",
    items: ["Custom Plugins", "Theme Development", "WooCommerce"],
  },
  {
    title: "Data Analysis",
    icon: "chart",
    span: "",
    items: ["Pandas", "NumPy", "Matplotlib", "SQL Reporting", "Data Cleaning", "Excel"],
  },
  {
    title: "Databases",
    icon: "database",
    span: "",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
];

export const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Freelance",
    period: "Feb 2026 – Present",
    points: [
      "Building custom web applications and WordPress solutions for clients, from implementation through deployment.",
    ],
    tags: ["Laravel", "Node.js", "WordPress", "REST APIs"],
  },
  {
    role: "PHP / Full-Stack Developer",
    company: "ESCO Logics",
    period: "Jun 2025 – Feb 2026",
    points: [
      "Architected custom WordPress plugins and themes to extend core site functionality.",
      "Led the migration of a legacy CodeIgniter 3 codebase to CodeIgniter 4 with a modernised UI/UX and better performance.",
      "Engineered scalable, secure Laravel back-ends with Vue.js front-ends.",
      "Containerised apps with Docker and set up GitHub Actions CI/CD for automated deploys to Linux servers.",
    ],
    tags: ["Laravel", "Vue.js", "CodeIgniter 4", "Docker", "CI/CD"],
  },
  {
    role: "PHP / Full-Stack Developer",
    company: "Marcel Tech",
    period: "Oct 2023 – Jun 2025",
    points: [
      "Built custom WordPress plugins and themes across multiple client projects.",
      "Delivered Laravel back-ends focused on scalability, security and clean code.",
      "Developed Node.js (Express) services and REST APIs for real-time features and third-party integrations.",
      "Wrote Python scripts for data processing, automation and reporting with Pandas and SQL.",
      "Designed REST APIs and admin dashboards with project managers, from requirement to release.",
    ],
    tags: ["Laravel", "Node.js", "Python", "WordPress", "REST"],
  },
  {
    role: "Web Developer",
    company: "Lamtans Technologies",
    period: "May 2022 – Oct 2023",
    points: [
      "Optimised site performance and resolved critical bugs, improving stability and UX.",
      "Developed and deployed new features with PHP and modern front-end tooling.",
      "Managed deployments on VPS and cPanel servers; kept assets cross-browser and mobile-responsive.",
    ],
    tags: ["PHP", "JavaScript", "VPS", "cPanel"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
};

export const laravelProjects: Project[] = [
  {
    title: "Multi-Tenant SaaS Marketplace",
    description:
      "Daraz/Amazon-style marketplace with isolated tenant databases, subdomain routing and role-based access control.",
    tags: ["Laravel", "Multi-tenancy", "RBAC"],
    featured: true,
  },
  {
    title: "Subscription Billing Platform",
    description:
      "Stripe-powered recurring invoices, usage-based billing and dunning management.",
    tags: ["Laravel", "Stripe", "Queues"],
    featured: true,
  },
  {
    title: "Workflow Automation System",
    description:
      "Dynamic form builder with approval chains, email notifications and full audit logging.",
    tags: ["Laravel", "Vue.js", "Audit Log"],
    featured: true,
  },
  {
    title: "Engineering Job Management (UK)",
    description:
      "Quoting, scheduling, engineer dispatch and client reporting for a UK engineering firm.",
    tags: ["Laravel", "Scheduling", "Reports"],
  },
  {
    title: "Multi-Vendor E-commerce",
    description: "Marketplace with order management and payment gateway integration.",
    tags: ["Laravel", "Payments"],
  },
  {
    title: "Certificate Generation System",
    description:
      "Dynamic PDF templates, QR-code verification and bulk issuance via queued jobs.",
    tags: ["PDF", "QR", "Queues"],
  },
  {
    title: "Dropshipping Portal",
    description:
      "Zendrop-style supplier API sync, automated order routing and real-time inventory tracking.",
    tags: ["APIs", "Automation"],
  },
  {
    title: "HRM System",
    description:
      "Payroll, leave management, attendance tracking and an employee self-service portal.",
    tags: ["Laravel", "HR", "Payroll"],
  },
  {
    title: "Real-Time Live Chat",
    description:
      "WebSockets with Laravel Echo + Pusher: typing indicators, file sharing and chat history.",
    tags: ["WebSockets", "Echo", "Pusher"],
  },
  {
    title: "Video Meetings Platform",
    description: "WebRTC rooms with recording and screen sharing.",
    tags: ["WebRTC", "Node.js"],
  },
  {
    title: "Bot-Based Trading App",
    description:
      "Exchange API integration, automated signal processing and real-time trade execution.",
    tags: ["APIs", "Real-time"],
  },
];

export const wordpressProjects: Project[] = [
  {
    title: "AI Chatbot Plugin",
    description: "OpenAI-powered chatbot trained on the client's own content.",
    tags: ["OpenAI", "WordPress"],
  },
  {
    title: "SSO + Custom Payments",
    description:
      "Single sign-on bridge to a CodeIgniter 4 portal, plus a custom payment-method plugin.",
    tags: ["SSO", "CI4", "Payments"],
  },
  {
    title: "WooCommerce DIY Cards",
    description:
      "Card designer with barcodes on packing slips and QR-code scan tracking.",
    tags: ["WooCommerce", "QR"],
  },
  {
    title: "Investment Calculator",
    description: "Calculator plugin for an Australian government incentive scheme.",
    tags: ["WordPress", "Finance"],
  },
  {
    title: "More Custom Builds",
    description:
      "Luxury property listings, news broadcasting manager, masonry testimonials and a vape flavour builder.",
    tags: ["Plugins", "Themes"],
  },
];

export const education = [
  {
    title: "Bachelor's in Business & IT (BBIT)",
    place: "Virtual University of Pakistan",
    period: "In progress · Expected 2028",
  },
  {
    title: "PHP Programming Certificate",
    place: "Al Fateem Academy",
    period: "2022",
  },
  {
    title: "Intermediate in Science",
    place: "Islamia Science College",
    period: "2020",
  },
];
