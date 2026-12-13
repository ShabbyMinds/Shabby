"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Shield, DollarSign, Users, Zap, Clock } from "lucide-react"
import AnimatedButton from "./animated-button"
import Link from "next/link"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Drawer from "./motion/drawer"
import { cn } from "@/lib/utils"

const faqCategories = [
  {
    title: "Partnership Program",
    icon: <Users className="h-4 w-4" />,
    faqs: [
      {
        question: "What is the ShabbyMinds Partnership Program?",
        answer:
          "Our Partnership Program is a white-label technology solutions program that allows businesses to offer premium tech services under their own brand. We handle all technical development, deployment, and maintenance while you focus on client relationships and sales.",
      },
      {
        question: "How much can I earn as a partner?",
        answer:
          "Partners can earn up to 45% profit margins on projects. Earnings depend on your partnership tier, project volume, and client base. Our Platinum partners typically earn $10,000-$50,000+ monthly, while Gold partners earn $5,000-$25,000 monthly.",
      },
      {
        question: "Do I need technical skills to become a partner?",
        answer:
          "No technical skills are required! We handle all technical aspects including development, deployment, testing, and maintenance. You focus on client acquisition, relationship management, and project coordination.",
      },
      {
        question: "What are the partnership tiers?",
        answer:
          "We offer three tiers: Bronze (0-10 projects/month, 25% margin), Gold (11-25 projects/month, 35% margin), and Platinum (26+ projects/month, 45% margin). Tiers are based on monthly project volume and include additional benefits at higher levels.",
      },
      {
        question: "Is there a minimum commitment or upfront fee?",
        answer:
          "No upfront fees or minimum commitments required. You only pay for projects you bring in. This makes it risk-free to start and allows you to scale at your own pace.",
      },
    ],
  },
  {
    title: "Services & Solutions",
    icon: <Zap className="h-4 w-4" />,
    faqs: [
      {
        question: "What services can I offer to my clients?",
        answer:
          "You can offer our complete suite including: AI Automation, WhatsApp Automation, Custom ERP Systems, CRM Solutions, SaaS Products, Web Development, Mobile Apps, IoT Solutions, Data Analytics, and UI/UX Design.",
      },
      {
        question: "How long does it take to deliver projects?",
        answer:
          "Delivery times vary by project complexity: Simple websites (5-7 days), Custom CRM/ERP (2-4 weeks), AI Solutions (3-6 weeks), SaaS Products (4-8 weeks), Mobile Apps (4-6 weeks). We provide detailed timelines for each project.",
      },
      {
        question: "Can I customize solutions for my clients?",
        answer:
          "All solutions are fully customizable. We work with you to understand client requirements and deliver tailored solutions that match their specific needs, branding, and business processes.",
      },
      {
        question: "Do you provide ongoing support and maintenance?",
        answer:
          "Yes, we provide comprehensive support including: 24/7 technical support, regular updates, bug fixes, security patches, performance monitoring, and feature enhancements. Support is included in all partnership packages.",
      },
      {
        question: "What technologies do you use?",
        answer:
          "We use cutting-edge technologies including React, Next.js, Node.js, Python, TypeScript, AWS, MongoDB, PostgreSQL, Docker, Kubernetes, TensorFlow, OpenAI APIs, and more. We stay updated with the latest tech trends.",
      },
    ],
  },
  {
    title: "Pricing & Payments",
    icon: <DollarSign className="h-4 w-4" />,
    faqs: [
      {
        question: "How does the pricing structure work?",
        answer:
          "We use a transparent cost-plus model. You receive wholesale pricing from us, then add your margin when quoting clients. For example: if our cost is $5,000, you can quote $7,000-$10,000 depending on your margin and market positioning.",
      },
      {
        question: "When do I pay for projects?",
        answer:
          "Payment is due when you confirm a project with us. We accept bank transfers, credit cards, and digital payments. For established partners, we offer net-15 payment terms on approved credit.",
      },
      {
        question: "How do I handle client payments?",
        answer:
          "You collect payments directly from your clients according to your terms. We recommend 50% upfront, 50% on completion, but you can structure payments however works best for your business model.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No hidden fees whatsoever. Our pricing includes development, testing, deployment, documentation, and initial support. The only additional costs might be third-party services (hosting, APIs) which are clearly outlined upfront.",
      },
      {
        question: "Do you offer volume discounts?",
        answer:
          "Yes! Higher partnership tiers automatically include better pricing. Additionally, bulk project discounts are available for partners committing to multiple projects simultaneously.",
      },
    ],
  },
  {
    title: "Support & Training",
    icon: <Shield className="h-4 w-4" />,
    faqs: [
      {
        question: "What kind of support do you provide?",
        answer:
          "We provide comprehensive support including: dedicated account manager, technical consultation, sales materials, proposal templates, client presentation support, project management tools, and 24/7 technical assistance.",
      },
      {
        question: "Do you provide training for partners?",
        answer:
          "Yes! We offer complete onboarding including: technology overview training, sales process training, client consultation techniques, project scoping methods, and ongoing educational webinars to keep you updated.",
      },
      {
        question: "How do you handle client communication?",
        answer:
          "You maintain all client relationships. We provide you with technical documentation, progress reports, and updates that you can share with clients. For technical discussions, we can join calls as your 'technical team'.",
      },
      {
        question: "What if a client has issues with a delivered project?",
        answer:
          "We stand behind all our work with comprehensive warranties. Any bugs or issues are fixed free of charge. We also provide detailed testing reports and documentation to minimize post-delivery issues.",
      },
      {
        question: "Can I get help with sales and marketing?",
        answer:
          "We provide sales training, marketing materials, case studies, proposal templates, ROI calculators, and even co-marketing opportunities. Our success depends on your success.",
      },
    ],
  },
  {
    title: "Getting Started",
    icon: <Clock className="h-4 w-4" />,
    faqs: [
      {
        question: "How do I apply to become a partner?",
        answer:
          "Simply fill out our partnership application form on the 'Become a Partner' page. We'll review your application and schedule an introductory call within 24-48 hours to discuss the opportunity.",
      },
      {
        question: "What's the approval process like?",
        answer:
          "Our process includes: 1) Application review, 2) Introductory call, 3) Business verification, 4) Partnership agreement, 5) Onboarding and training. The entire process typically takes 3-5 business days.",
      },
      {
        question: "How quickly can I start offering services?",
        answer:
          "Once approved and onboarded, you can start offering services immediately. We provide you with all necessary materials, pricing guides, and support to begin client conversations right away.",
      },
      {
        question: "What if I'm not satisfied with the partnership?",
        answer:
          "We're confident you'll love working with us, but if you're not satisfied, you can end the partnership at any time with no penalties. We believe in building long-term relationships based on mutual success.",
      },
      {
        question: "Do you work with international partners?",
        answer:
          "Yes! We work with partners globally. We have experience with different time zones, currencies, and business practices. Our support team is available 24/7 to assist international partners.",
      },
    ],
  },
]

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(0)
  const category = faqCategories[activeCategory]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 md:pt-44">
        <div aria-hidden className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-sky-light/40 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <p className="t-eyebrow mb-6 text-ink/45">FAQs</p>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display max-w-4xl text-balance">
            Frequently asked <em className="italic">questions.</em>
          </SplitText>
          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal trigger="load" delay={0.5}>
              <p className="t-large max-w-2xl text-ink/65">
                Everything you need to know about our partnership program, services, and how to get started.
              </p>
            </Reveal>
            <Reveal trigger="load" delay={0.7}>
              <Link href="/contact" className="group flex items-center gap-2 text-sm text-ink/60 transition-colors hover:text-ink">
                <MessageCircle className="h-4 w-4" />
                <span className="underline decoration-ink/20 underline-offset-4 transition-colors group-hover:decoration-ink">
                  Can&apos;t find what you&apos;re looking for? Contact our support team
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="u-container pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="t-eyebrow mb-4 text-ink/45">Categories</p>
              <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:px-0" data-lenis-prevent>
                {faqCategories.map((c, index) => (
                  <button
                    key={c.title}
                    onClick={() => setActiveCategory(index)}
                    className={cn(
                      "relative flex shrink-0 items-center gap-3 rounded-full px-5 py-3 text-left text-sm transition-colors duration-300 lg:rounded-2xl",
                      activeCategory === index ? "text-cream" : "text-ink/60 hover:text-ink",
                    )}
                  >
                    {activeCategory === index && (
                      <motion.span
                        layoutId="faq-cat"
                        className="absolute inset-0 rounded-full bg-ink lg:rounded-2xl"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c.icon}</span>
                    <span className="relative font-medium">{c.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="t-h3 mb-8 flex items-center gap-3">{category.title}</h2>
                <Drawer
                  key={activeCategory}
                  items={category.faqs.map((faq, i) => ({ id: `${activeCategory}-${i}`, title: faq.question, content: faq.answer }))}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="u-container pb-24">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-blush-light px-6 py-20 text-center">
            <SplitText as="h2" className="t-h2">
              Still have <em className="italic">questions?</em>
            </SplitText>
            <p className="t-large mt-5 max-w-2xl text-ink/65">
              Our team is here to help you succeed. Get in touch and we&apos;ll answer any questions you have about our
              partnership program.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact">
                <AnimatedButton size="lg">Contact Support</AnimatedButton>
              </Link>
              <Link href="/become-partner">
                <AnimatedButton variant="outline" size="lg">
                  Apply Now
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
