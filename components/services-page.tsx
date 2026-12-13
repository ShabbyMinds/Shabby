"use client";

import type React from "react";
import { isValidElement, cloneElement } from "react";
import {
  Brain,
  Globe,
  MessageSquare,
  Database,
  Users,
  Layers,
  ArrowUpRight,
  Clock,
  Shield,
  Search,
  BarChart3,
  Mail,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import AnimatedButton from "./animated-button";
import SplitText from "./motion/split-text";
import Reveal from "./motion/reveal";
import { cn } from "@/lib/utils";

const tints: Record<string, string> = {
  blue: "bg-sky-light",
  cyan: "bg-sky-light",
  purple: "bg-blush",
  red: "bg-blush",
  orange: "bg-blush-light",
  green: "bg-sage",
};

function smallIcon(icon: React.ReactNode) {
  return isValidElement<{ className?: string }>(icon) ? cloneElement(icon, { className: "h-5 w-5" }) : icon;
}

const services = [
  {
    id: "paid-social",
    title: "Paid Social",
    icon: <TrendingUp className="w-8 h-8" />,
    description:
      "Strategic social media advertising campaigns across Facebook, Instagram, LinkedIn, and other platforms to maximize ROI.",
    features: [
      "Facebook & Instagram Ads",
      "LinkedIn Advertising",
      "Twitter Ads Management",
      "Audience Targeting",
      "Creative Development",
      "Performance Analytics",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "1-2 weeks",
    color: "blue",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    icon: <Search className="w-8 h-8" />,
    description:
      "Comprehensive Google Ads management including search, display, shopping, and YouTube advertising campaigns.",
    features: [
      "Search Campaigns",
      "Display Advertising",
      "Shopping Ads",
      "YouTube Advertising",
      "Keyword Research",
      "Conversion Tracking",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "1-2 weeks",
    color: "green",
  },
  {
    id: "email-sms",
    title: "Email / SMS",
    icon: <Mail className="w-8 h-8" />,
    description:
      "Automated email marketing campaigns and SMS marketing solutions to nurture leads and drive conversions.",
    features: [
      "Email Automation",
      "SMS Campaigns",
      "List Segmentation",
      "A/B Testing",
      "Drip Campaigns",
      "Performance Tracking",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "1-2 weeks",
    color: "purple",
  },
  {
    id: "seo",
    title: "SEO",
    icon: <Search className="w-8 h-8" />,
    description:
      "Search engine optimization services to improve organic rankings and drive qualified traffic to your website.",
    features: [
      "Keyword Research",
      "On-Page Optimization",
      "Technical SEO",
      "Content Strategy",
      "Link Building",
      "Local SEO",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "2-4 weeks",
    color: "orange",
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: <BarChart3 className="w-8 h-8" />,
    description:
      "Comprehensive analytics setup and reporting to track performance and optimize marketing campaigns.",
    features: [
      "Google Analytics Setup",
      "Conversion Tracking",
      "Custom Dashboards",
      "Performance Reports",
      "Data Analysis",
      "ROI Measurement",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "1-2 weeks",
    color: "cyan",
  },
  {
    id: "web-development",
    title: "Web Development",
    icon: <Globe className="w-8 h-8" />,
    description:
      "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    features: [
      "Responsive Design",
      "SEO Optimization",
      "Fast Loading Speed",
      "SSL Security",
      "Content Management",
      "E-commerce Integration",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "2-6 weeks",
    color: "green",
  },
  {
    id: "ai-solutions",
    title: "Agentic AI Solutions",
    icon: <Brain className="w-8 h-8" />,
    description:
      "Intelligent AI agents that can perform complex tasks, make decisions, and interact with your systems autonomously.",
    features: [
      "Natural Language Processing",
      "Decision Making Systems",
      "Task Automation",
      "Learning Capabilities",
      "Custom AI Model Training",
      "API Integration",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "4-8 weeks",
    color: "blue",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation",
    icon: <MessageSquare className="w-8 h-8" />,
    description:
      "Complete WhatsApp business automation with chatbots, bulk messaging, and customer engagement tools.",
    features: [
      "Chatbot Integration",
      "Bulk Messaging",
      "Auto Responses",
      "Analytics Dashboard",
      "Customer Segmentation",
      "Multi-agent Support",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "1-3 weeks",
    color: "purple",
  },
  {
    id: "erp-systems",
    title: "Custom ERP Systems",
    icon: <Database className="w-8 h-8" />,
    description:
      "Tailored Enterprise Resource Planning systems to streamline your business operations and workflows.",
    features: [
      "Inventory Management",
      "Financial Tracking",
      "HR Management",
      "Reporting Tools",
      "System Integration",
      "Cloud Deployment",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "8-16 weeks",
    color: "orange",
  },
  {
    id: "crm-solutions",
    title: "CRM Solutions",
    icon: <Users className="w-8 h-8" />,
    description:
      "Customer Relationship Management systems designed to enhance customer interactions and boost sales.",
    features: [
      "Lead Management",
      "Sales Pipeline",
      "Customer Analytics",
      "Email Integration",
      "Task Automation",
      "Mobile Access",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "6-12 weeks",
    color: "red",
  },
  {
    id: "saas-products",
    title: "SaaS Products",
    icon: <Layers className="w-8 h-8" />,
    description:
      "Complete Software-as-a-Service platforms with subscription management, user authentication, and scalable architecture.",
    features: [
      "Multi-tenant Architecture",
      "Subscription Billing",
      "User Management",
      "API Integration",
      "Analytics Dashboard",
      "Scalable Infrastructure",
    ],
    priceRange: "Contact us for pricing",
    deliveryTime: "10-20 weeks",
    color: "cyan",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 md:pt-44">
        <div aria-hidden className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blush-light/70 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <p className="t-eyebrow mb-6 text-ink/45">Services</p>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display max-w-5xl text-balance">
            Our white label <em className="italic">services.</em>
          </SplitText>
          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal trigger="load" delay={0.5}>
              <p className="t-large max-w-2xl text-ink/65">
                Comprehensive technology solutions that you can offer to your clients under your brand without any
                technical expertise.
              </p>
            </Reveal>
            <Reveal trigger="load" delay={0.7}>
              <p className="flex items-center gap-2 text-sm text-ink/55">
                <Shield className="h-4 w-4" />
                Enterprise-grade solutions with 99.9% uptime guarantee
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services index */}
      <section className="u-container pb-24">
        <Reveal stagger={0.06} className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group relative flex flex-col rounded-[1.75rem] bg-white/70 p-7 ring-1 ring-ink/5 transition-[transform,background-color] duration-700 ease-out-expo hover:-translate-y-1.5 hover:bg-white"
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110",
                    tints[service.color] ?? "bg-mist",
                  )}
                >
                  {smallIcon(service.icon)}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-ink/10 transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-cream group-hover:ring-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="t-h4 mt-12">{service.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/45">
                <Clock className="h-3 w-3" />
                {service.deliveryTime}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {service.features.slice(0, 4).map((feature) => (
                  <span key={feature} className="rounded-full bg-mist/70 px-2.5 py-1 text-[11px] text-ink/70">
                    {feature}
                  </span>
                ))}
                {service.features.length > 4 && (
                  <span className="rounded-full px-2.5 py-1 text-[11px] text-ink/45">
                    +{service.features.length - 4} more features
                  </span>
                )}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-5 text-sm" style={{ marginTop: "1.75rem" }}>
                <span className="text-ink/50">Starting Price</span>
                <span className="font-medium">{service.priceRange}</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Stats */}
      <section data-nav="dark" className="bg-ink py-20 text-cream">
        <Reveal stagger={0.1} className="u-container grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {[
            { number: "500+", label: "Projects Delivered" },
            { number: "99.9%", label: "Uptime Guarantee" },
            { number: "24/7", label: "Support Available" },
            { number: "150+", label: "Happy Partners" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-5xl tracking-display md:text-6xl">{stat.number}</div>
              <div className="mt-2 text-sm text-cream/50">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="u-section u-container">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-blush-light px-6 py-20 text-center">
            <Users className="mb-6 h-8 w-8" />
            <SplitText as="h2" className="t-h2 text-balance">
              Ready to start your <em className="italic">tech agency?</em>
            </SplitText>
            <p className="mt-5 max-w-xl text-ink/65">
              Partner with us to offer these premium services under your brand without any technical expertise.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/become-partner">
                <AnimatedButton size="lg">Become a Partner</AnimatedButton>
              </Link>
              <Link href="/contact">
                <AnimatedButton variant="outline" size="lg">
                  Contact Us
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
