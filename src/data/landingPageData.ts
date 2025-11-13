import { Monitor, Smartphone, ShoppingCart, CreditCard, Code, Cloud, PenTool, Search, MessageSquare } from "lucide-react";

export const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Services", href: "#services", hasDropdown: true },
  { label: "Careers", href: "#" },
  { label: "Contact Us", href: "#" },
];

export const serviceCategories = [
  {
    title: "Web & App Solutions",
    items: [
      { label: "Web Development", icon: Monitor, href: "#web-development" },
      { label: "App Development", icon: Smartphone, href: "#app-development" },
      { label: "E-Commerce Solution", icon: ShoppingCart, href: "#ecommerce-solution" },
      { label: "Payment Gateway & Orchestration", icon: CreditCard, href: "#payment-gateway-orchestration" },
    ],
  },
  {
    title: "Engineering & AI",
    items: [
      { label: "Software Development", icon: Code, href: "#software-development" },
      { label: "SaaS", icon: Cloud, href: "#saas" },
    ],
  },
  {
    title: "Build, Design & Develop",
    items: [
      { label: "UI/UX Design", icon: PenTool, href: "#ui-ux-design" },
    ],
  },
  {
    title: "Growth Strategy & Consulting",
    items: [
      { label: "SEO/AEO", icon: Search, href: "#seo-aeo" },
      { label: "Consulting & Strategy", icon: MessageSquare, href: "#consulting-strategy" },
    ],
  },
];

export const categories = [
  "All Categories",
  "Web Design",
  "Mobile Design",
  "Branding",
  "Social Media",
];

export const projectImages = [
  {
    src: "/rectangle-30.png",
    alt: "Project 1",
    className: "top-[2290px] left-[calc(50.00%_-_200px)] w-[400px] h-[560px] z-[36]",
  },
  {
    src: "/rectangle-35.png",
    alt: "Project 2",
    className: "top-[2360px] left-[calc(50.00%_-_430px)] w-[380px] h-[460px] z-20",
  },
  {
    src: "/rectangle-34.png",
    alt: "Project 3",
    className: "top-[2360px] left-[calc(50.00%_+_40px)] w-[380px] h-[460px] z-[35]",
  },
  {
    src: "/rectangle-33.png",
    alt: "Project 4",
    className: "top-[2430px] left-[calc(50.00%_-_590px)] w-[340px] h-[380px] z-10",
  },
  {
    src: "/rectangle-31.png",
    alt: "Project 5",
    className: "top-[2430px] left-[calc(50.00%_+_310px)] w-[340px] h-[380px] z-10",
  },
];

export const clientLogos = Array(15).fill("LOGO");

export const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Person Name",
    destination: "Destination",
    image: "/ellipse-6.png",
    isDark: false,
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Person Name",
    destination: "Destination",
    image: "/ellipse-5.png",
    isDark: true,
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Person Name",
    destination: "Destination",
    image: "/ellipse-7.png",
    isDark: false,
  },
];

export const coreValues = [
  {
    title: "Innovation",
    description:
      "Ideas that spark, ignite, and grow,\nTurning complexity into a simple flow,\nWhere vision leads — innovation follows.",
  },
  {
    title: "Adaptability",
    description:
      "We move with change, not away,\nShaping new paths in shifting clay,\nFinding strength in each new day.",
  },
  {
    title: "Excellence",
    description:
      "In every detail, our purpose stays,\nPrecision refined in subtle ways,\nExcellence — the craft that never fades.",
  },
];

export const contactMethods = [
  {
    icon: "/telephone--1--1.png",
    title: "Phone Support",
    value: "+91 99722 00910",
    note: "Mon-Fri, 9 AM - 6 PM IST",
  },
  {
    icon: "/telephone--1--2.png",
    title: "Email Support",
    value: "contact@inteloite.com",
    note: "We'll respond within 24 hours",
  },
  {
    icon: "/telephone--1--3.png",
    title: "Headquarters",
    value:
      "2423 KK HALLI, Kacharakanahalli, St. Thomas Town\nBangalore, Karnataka, India",
    note: "By appointment only",
  },
];

export const faqItems = [
  "What does Inteloite Technologies specialize in?",
  "What does Inteloite Technologies specialize in?",
  "What does Inteloite Technologies specialize in?",
  "What does Inteloite Technologies specialize in?",
  "What does Inteloite Technologies specialize in?",
];

export const socialIcons = [
  { src: "/image-19.png", alt: "Social 1" },
  { src: "/image-15-1.png", alt: "Social 2" },
  { src: "/image-16-1.png", alt: "Social 3" },
  { src: "/image-17-1.png", alt: "Social 4" },
  { src: "/image-18-1.png", alt: "Social 5" },
];

export const footerServices = [
  "Web Development",
  "App Development",
  "E-Commerce Solutions",
  "Payment Gateway & Orchestration",
  "Custom Software",
];

export const footerCompany = [
  "About",
  "Careers",
  "Terms of Services",
  "Privacy Policy",
];

export const footerHelp = [
  "Support",
  "Pricing",
  "Contact Us",
  "FAQ",
  "Report an Issue",
];
