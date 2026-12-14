export type RoleType = "internship" | "full-time"

export type Role = {
  slug: string
  title: string
  type: RoleType
  team: string
  location: string
  /** One line shown in the role list. */
  summary: string
  /** A short paragraph shown when the role is opened. */
  about: string
  youWill: string[]
  lookingFor: string[]
  niceToHave: string[]
}

/** What every role of a type comes with. Shown under each job description. */
export const perks: Record<RoleType, string[]> = {
  internship: [
    "Work on live client projects, not practice tasks",
    "Code reviews and weekly mentoring from senior engineers",
    "Work from Mumbai or remotely",
    "A clear path to a full-time role for strong interns",
  ],
  "full-time": [
    "Ownership of real products used by real businesses",
    "A small team where your decisions ship quickly",
    "Work from Mumbai or remotely",
    "Room to grow as we grow our partner network",
  ],
}

/** Open roles. The careers API accepts applications only for slugs in this list. */
export const roles: Role[] = [
  // Internships
  {
    slug: "backend-intern",
    title: "Backend Developer Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Build the APIs, databases and integrations behind our clients' products.",
    about:
      "Our partners sell websites, apps and AI tools to their clients, and we build them. As a backend intern you'll work on the services that power those products: the APIs, the data and the connections to payment, CRM and messaging platforms. You'll pair with a senior engineer, own small pieces end to end and see your code go live.",
    youWill: [
      "Build and document REST APIs in Node.js or Python",
      "Design database schemas and write efficient queries",
      "Integrate third-party APIs such as payment gateways, CRMs and WhatsApp",
      "Write background jobs, webhooks and scheduled tasks",
      "Add tests and logging so problems are caught early",
      "Take part in code reviews and daily stand-ups",
    ],
    lookingFor: [
      "A solid grasp of JavaScript/TypeScript or Python",
      "Basic SQL or MongoDB knowledge",
      "Understanding of HTTP, REST and JSON",
      "Comfort with Git and the command line",
      "At least one project you can walk us through",
    ],
    niceToHave: ["Express, NestJS, FastAPI or Django", "Experience deploying to a cloud provider", "Familiarity with Docker"],
  },
  {
    slug: "frontend-intern",
    title: "Frontend Developer Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Turn designs into fast, polished, responsive websites and dashboards.",
    about:
      "The first thing a client sees is the frontend, so it has to feel right. You'll turn Figma designs into responsive pages and dashboards, add the motion that makes them feel alive and make sure everything loads fast on any device.",
    youWill: [
      "Build pages and reusable components from Figma designs",
      "Make layouts work on every screen size",
      "Add animations and micro-interactions",
      "Connect interfaces to APIs and handle loading and error states",
      "Improve performance, accessibility and SEO basics",
    ],
    lookingFor: [
      "Strong HTML, CSS and modern JavaScript",
      "Experience with Tailwind CSS or a similar framework",
      "An eye for spacing, typography and detail",
      "Comfort with Git",
      "A portfolio, live site or GitHub we can look at",
    ],
    niceToHave: ["React or Next.js", "Framer Motion or GSAP", "Basic understanding of Lighthouse and Core Web Vitals"],
  },
  {
    slug: "fullstack-intern",
    title: "Full-Stack Developer Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Ship whole features, from the database to the screen.",
    about:
      "Some people like to own a feature from start to finish. In this role you'll take features from a short brief to production: design the data, write the API, build the UI and deploy it. You'll work in Next.js on real client products with guidance from our senior engineers.",
    youWill: [
      "Build features end to end in Next.js and Node.js",
      "Design data models and write the APIs that use them",
      "Build the screens, forms and dashboards on top",
      "Deploy to Vercel and the cloud, and fix what breaks",
      "Write clear pull requests and respond to review",
    ],
    lookingFor: [
      "Working knowledge of React and Node.js",
      "One database you know well (PostgreSQL, MySQL or MongoDB)",
      "Understanding of authentication and REST APIs",
      "Projects you built yourself and can explain",
    ],
    niceToHave: ["TypeScript", "Prisma or another ORM", "Experience with Stripe, Razorpay or similar"],
  },
  {
    slug: "ai-intern",
    title: "AI Intern",
    type: "internship",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Build AI agents, chatbots and automations on top of large language models.",
    about:
      "AI agents and automations are a fast-growing part of what our partners sell. You'll help build chatbots, voice and WhatsApp agents and workflow automations on top of today's large language models, and learn how to make them reliable enough for real customers.",
    youWill: [
      "Build chatbots and agents with LLM APIs",
      "Write, test and improve prompts and tool definitions",
      "Connect AI to WhatsApp, CRMs, spreadsheets and internal data",
      "Build retrieval (RAG) over client documents",
      "Track quality and cost, and report what you find",
    ],
    lookingFor: [
      "Python or TypeScript",
      "Hands-on experience calling an LLM API",
      "Clear thinking and clear writing",
      "Curiosity about new AI tools and models",
    ],
    niceToHave: ["LangChain, LlamaIndex or an agents SDK", "Vector databases", "Automation tools such as n8n, Make or Zapier"],
  },
  {
    slug: "ml-intern",
    title: "ML Intern",
    type: "internship",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Train, evaluate and ship machine-learning models that solve real client problems.",
    about:
      "Not every problem needs a large language model. You'll work on forecasting, classification and recommendation problems from client projects: cleaning data, training models, measuring them honestly and putting the good ones behind an API.",
    youWill: [
      "Clean, explore and visualise client datasets",
      "Engineer features and train models",
      "Evaluate models with the right metrics and baselines",
      "Serve models behind an API",
      "Write up results so non-technical clients can follow them",
    ],
    lookingFor: [
      "Python with pandas, NumPy and scikit-learn",
      "Basics of PyTorch or TensorFlow",
      "Solid statistics and probability fundamentals",
      "A notebook or project that shows your work",
    ],
    niceToHave: ["Experience with time-series or NLP", "FastAPI or Flask", "Kaggle or research experience"],
  },
  {
    slug: "react-intern",
    title: "React Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Build interactive web apps and dashboards in React and Next.js.",
    about:
      "Many of our client products are data-heavy web apps: admin panels, analytics dashboards and booking flows. You'll build them in React and Next.js, work closely with our designers and learn how to keep a growing codebase clean.",
    youWill: [
      "Build React components, pages and forms",
      "Manage state and data fetching",
      "Build tables, charts and dashboards",
      "Work with designers on UI details and interactions",
      "Write components others can reuse",
    ],
    lookingFor: [
      "React fundamentals: components, props, state and hooks",
      "Good JavaScript and CSS",
      "Comfort with Git",
      "A portfolio or GitHub with React work",
    ],
    niceToHave: ["TypeScript", "Next.js App Router", "React Query, Zustand or Redux"],
  },
  {
    slug: "react-native-intern",
    title: "React Native Mobile App Developer Intern",
    type: "internship",
    team: "Mobile",
    location: "Mumbai / Remote",
    summary: "Build Android and iOS apps with React Native.",
    about:
      "Our partners' clients want apps on both stores, and we build them with one codebase. You'll build screens, connect them to APIs, add push notifications and help ship builds to the Play Store and App Store.",
    youWill: [
      "Build app screens, navigation and forms",
      "Connect apps to APIs and handle offline and error states",
      "Add push notifications, deep links and analytics",
      "Test on real Android and iOS devices",
      "Help prepare builds for the Play Store and App Store",
    ],
    lookingFor: [
      "React Native or Expo experience",
      "JavaScript or TypeScript",
      "An app you have built, even a small one",
      "Patience for debugging on real devices",
    ],
    niceToHave: ["Firebase", "EAS Build or Fastlane", "Some native Android or iOS knowledge"],
  },

  // Full-time
  {
    slug: "principal-engineer",
    title: "Principal Engineer",
    type: "full-time",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Set the technical direction across our client projects and lead the engineering team.",
    about:
      "We build many products at once for many clients, so good shared foundations matter more than anywhere. As Principal Engineer you'll set the architecture, standards and tooling across web, mobile and AI work, lead the engineering team and be the final technical voice on what we build and how.",
    youWill: [
      "Own architecture across web, mobile and AI projects",
      "Build shared starters, libraries and deployment pipelines",
      "Review designs and code, and mentor engineers at every level",
      "Set standards for quality, security, performance and delivery",
      "Join client calls to scope and de-risk complex projects",
      "Help hire and grow the engineering team",
    ],
    lookingFor: [
      "8+ years building production software",
      "Deep experience with cloud infrastructure and distributed systems",
      "Strong TypeScript/Node.js or Python",
      "A track record of leading teams and shipping on time",
      "Clear writing and the judgement to make trade-offs",
    ],
    niceToHave: ["Agency or consulting experience", "Production LLM systems", "Security and compliance work"],
  },
  {
    slug: "senior-fullstack-engineer",
    title: "Senior Full-Stack Engineer",
    type: "full-time",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Lead delivery of client products from first commit to launch.",
    about:
      "You'll lead projects from the first commit to launch day. That means turning a brief into milestones, building most of the hard parts yourself, guiding the interns and juniors on your project and keeping the client confident along the way.",
    youWill: [
      "Build and ship full products in Next.js and Node.js",
      "Break projects into clear milestones and estimates",
      "Design data models, APIs and integrations",
      "Guide interns and junior engineers through reviews and pairing",
      "Own deployments, monitoring and fixes after launch",
    ],
    lookingFor: [
      "4+ years of full-stack experience",
      "Strong React, Node.js and SQL or NoSQL databases",
      "Experience deploying and running apps in production",
      "Clear communication with clients and teammates",
    ],
    niceToHave: ["TypeScript everywhere", "AWS or GCP", "React Native"],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    type: "full-time",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Design and ship AI agents and automations for our clients.",
    about:
      "You'll design and ship the AI agents, retrieval systems and automations our partners sell, and make them dependable. That means picking the right models, building evaluations, controlling cost and latency and owning the system once real customers use it.",
    youWill: [
      "Build production LLM agents with tool use and retrieval (RAG)",
      "Design evaluations and measure quality before and after changes",
      "Own reliability, latency and cost",
      "Integrate AI with WhatsApp, voice, CRMs and client data",
      "Turn what works into reusable building blocks for the team",
    ],
    lookingFor: [
      "3+ years of software engineering",
      "Production experience with LLM APIs",
      "Strong Python or TypeScript",
      "A habit of measuring instead of guessing",
    ],
    niceToHave: ["Vector databases and search", "Voice AI or speech APIs", "Fine-tuning or classic ML"],
  },
  {
    slug: "product-manager",
    title: "Product Manager",
    type: "full-time",
    team: "Product",
    location: "Mumbai / Remote",
    summary: "Turn client goals into clear plans and products that ship on time.",
    about:
      "Our partners bring us client goals; you'll turn them into products that ship on time. You'll write the specs, run planning with design and engineering, keep clients informed and make sure what we launch actually moves their numbers.",
    youWill: [
      "Turn client briefs into clear specs and scopes",
      "Own roadmaps and timelines across several projects",
      "Run planning, stand-ups and reviews with design and engineering",
      "Be the main contact for partners and their clients",
      "Measure outcomes after launch and plan what comes next",
    ],
    lookingFor: [
      "3+ years in product or project management",
      "Experience with software, SaaS or agency work",
      "Strong writing and prioritisation",
      "Comfort saying no and explaining why",
    ],
    niceToHave: ["A technical background", "Experience with AI products", "Jira, Linear or Notion"],
  },
  {
    slug: "sales-gtm-lead",
    title: "Sales & GTM Lead",
    type: "full-time",
    team: "Growth",
    location: "Mumbai / Remote",
    summary: "Grow our partner network and own how we go to market.",
    about:
      "We grow through partners: agencies, freelancers and entrepreneurs who resell our services. You'll build and run the pipeline that brings them in, help them close their first clients and shape our pricing, positioning and campaigns.",
    youWill: [
      "Build and run the partner sales pipeline",
      "Recruit, onboard and support white-label partners",
      "Shape pricing, packaging and positioning",
      "Plan and run outbound and inbound campaigns",
      "Report on pipeline and revenue, and feed what you learn back to the team",
    ],
    lookingFor: [
      "4+ years in B2B sales or go-to-market",
      "Experience selling tech, SaaS or agency services",
      "A network of agencies or founders you can bring",
      "Comfort with a CRM and with numbers",
    ],
    niceToHave: ["Experience in partner or channel sales", "International markets (US, UAE)", "Content or LinkedIn presence"],
  },
]

export const roleBySlug = (slug: string) => roles.find((r) => r.slug === slug)
