export type RoleType = "internship" | "full-time"

export type Role = {
  slug: string
  title: string
  type: RoleType
  team: string
  location: string
  summary: string
  youWill: string[]
  lookingFor: string[]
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
    youWill: ["Build REST APIs and background jobs", "Design database schemas", "Integrate payment, CRM and messaging APIs"],
    lookingFor: ["Node.js or Python", "SQL or MongoDB basics", "Comfort with Git"],
  },
  {
    slug: "frontend-intern",
    title: "Frontend Developer Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Turn designs into fast, polished, responsive websites and dashboards.",
    youWill: ["Build pages and components from Figma", "Add motion and interactions", "Keep sites fast and accessible"],
    lookingFor: ["HTML, CSS and JavaScript", "Tailwind CSS or similar", "An eye for detail"],
  },
  {
    slug: "fullstack-intern",
    title: "Full-Stack Developer Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Ship whole features, from the database to the screen.",
    youWill: ["Build features end to end in Next.js", "Write APIs and the UI that uses them", "Deploy to Vercel and the cloud"],
    lookingFor: ["React and Node.js", "A database you know well", "Projects you can show us"],
  },
  {
    slug: "ai-intern",
    title: "AI Intern",
    type: "internship",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Build AI agents, chatbots and automations on top of large language models.",
    youWill: ["Build LLM-powered agents and chatbots", "Write and test prompts and tools", "Connect AI to WhatsApp, CRMs and internal data"],
    lookingFor: ["Python or TypeScript", "Hands-on use of LLM APIs", "Curiosity about new AI tools"],
  },
  {
    slug: "ml-intern",
    title: "ML Intern",
    type: "internship",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Train, evaluate and ship machine-learning models that solve real client problems.",
    youWill: ["Clean data and build features", "Train and evaluate models", "Put models behind an API"],
    lookingFor: ["Python, pandas, scikit-learn", "PyTorch or TensorFlow basics", "Solid statistics fundamentals"],
  },
  {
    slug: "react-intern",
    title: "React Intern",
    type: "internship",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Build interactive web apps and dashboards in React and Next.js.",
    youWill: ["Build React components and pages", "Manage state and data fetching", "Work with designers on UI details"],
    lookingFor: ["React fundamentals and hooks", "TypeScript is a plus", "A portfolio or GitHub"],
  },
  {
    slug: "react-native-intern",
    title: "React Native Mobile App Developer Intern",
    type: "internship",
    team: "Mobile",
    location: "Mumbai / Remote",
    summary: "Build Android and iOS apps with React Native.",
    youWill: ["Build app screens and navigation", "Connect apps to APIs and push notifications", "Ship builds to the Play Store and App Store"],
    lookingFor: ["React Native or Expo", "JavaScript or TypeScript", "An app you have built, even a small one"],
  },

  // Full-time
  {
    slug: "principal-engineer",
    title: "Principal Engineer",
    type: "full-time",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Set the technical direction across our client projects and lead the engineering team.",
    youWill: ["Own architecture across web, mobile and AI projects", "Review code and mentor engineers", "Set standards for quality, security and delivery"],
    lookingFor: ["8+ years building production software", "Deep experience with cloud and distributed systems", "A track record of leading teams"],
  },
  {
    slug: "senior-fullstack-engineer",
    title: "Senior Full-Stack Engineer",
    type: "full-time",
    team: "Engineering",
    location: "Mumbai / Remote",
    summary: "Lead delivery of client products from first commit to launch.",
    youWill: ["Build and ship full products in Next.js and Node.js", "Break projects into clear milestones", "Guide interns and junior engineers"],
    lookingFor: ["4+ years of full-stack experience", "Strong React, Node.js and databases", "Clear communication with clients"],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    type: "full-time",
    team: "AI",
    location: "Mumbai / Remote",
    summary: "Design and ship AI agents and automations for our clients.",
    youWill: ["Build production LLM agents, RAG and tool use", "Measure quality with evals", "Own reliability and cost"],
    lookingFor: ["3+ years of software engineering", "Production experience with LLMs", "Python or TypeScript"],
  },
  {
    slug: "product-manager",
    title: "Product Manager",
    type: "full-time",
    team: "Product",
    location: "Mumbai / Remote",
    summary: "Turn client goals into clear plans and products that ship on time.",
    youWill: ["Write specs and own the roadmap", "Run planning with design and engineering", "Talk to clients and measure outcomes"],
    lookingFor: ["3+ years in product management", "Experience with software or agency work", "Strong writing and prioritisation"],
  },
  {
    slug: "sales-gtm-lead",
    title: "Sales & GTM Lead",
    type: "full-time",
    team: "Growth",
    location: "Mumbai / Remote",
    summary: "Grow our partner network and own how we go to market.",
    youWill: ["Build and run the sales pipeline", "Recruit and onboard white-label partners", "Shape pricing, positioning and campaigns"],
    lookingFor: ["4+ years in B2B sales or GTM", "Experience selling tech or agency services", "A network you can bring"],
  },
]

export const roleBySlug = (slug: string) => roles.find((r) => r.slug === slug)
