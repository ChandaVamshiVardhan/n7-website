import {
  Layers,
  Smartphone,
  Globe2,
  Banknote,
  Wallet,
  UserPlus,
  ArrowLeftRight,
  Percent,
  CreditCard,
  Users,
  Boxes,
  HandCoins,
  ShieldCheck,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#resources" },
  { label: "About Us", href: "#about" },
];

export const TRUSTED_LOGOS = ["SWELL X", "SmartTrade", "Ainfluence", "Dasterbit", "Settle Stack."];

export const SOLUTIONS = [
  {
    icon: Layers,
    title: "Core Banking CB7",
    body: "CB7 helps your financial institution improve client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
  },
  {
    icon: Smartphone,
    title: "Digital Banking N7",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.",
  },
  {
    icon: Globe2,
    title: "Open Banking",
    body: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC and journey initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
  },
  {
    icon: Banknote,
    title: "Loan Origination System",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.",
  },
  {
    icon: Wallet,
    title: "Loan Management System",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.",
  },
];

export const FEATURES = [
  { icon: UserPlus, label: "Customer On-Boarding" },
  { icon: ArrowLeftRight, label: "Managing deposits and withdrawals" },
  { icon: Layers, label: "Transaction Management" },
  { icon: Percent, label: "Interest Calculation" },
  { icon: CreditCard, label: "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)" },
  { icon: Users, label: "CRM Activities" },
  { icon: Boxes, label: "Configuring New Banking Products" },
  { icon: HandCoins, label: "Loan disbursal and Loan management" },
  { icon: ShieldCheck, label: "Establishing criteria for minimum balances, interest, etc" },
];

export const RESOURCES = [
  {
    title: "How to transition from a traditional to a digital bank",
    href: "#",
  },
  {
    title: "How to transition from a traditional to a digital bank",
    href: "#",
  },
  {
    title: "How to transition from a traditional to a digital bank",
    href: "#",
  },
];

export const CASE_STUDIES = [
  {
    eyebrow: "Case study",
    title: "How we help brand reach out to more people",
    description:
      "A complete digital transformation of a regional bank's core systems, delivered in 9 months — and the playbook we used.",
    href: "#",
  },
  {
    eyebrow: "Case study",
    title: "Scaling a digital wallet to 4M customers",
    description:
      "How we designed and deployed an API-first banking stack to power a fast-growing fintech across three markets.",
    href: "#",
  },
];

export const FOOTER_LINKS = {
  Product: ["Core Banking CB7", "Digital Banking N7", "Open Banking", "Loan Origination", "Loan Management"],
  Company: ["About Us", "Careers", "Newsroom", "Contact"],
  Resources: ["Blog", "Case Studies", "Whitepapers", "Documentation"],
  Legal: ["Privacy", "Terms", "Security", "Cookies"],
};
