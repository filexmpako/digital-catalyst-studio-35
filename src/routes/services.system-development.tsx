import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  ExternalLink,
  Package,
  ReceiptText,
  ShoppingCart,
  Users,
} from "lucide-react";

import { useSiteSettings } from "@/lib/site-settings";
import { ServicePage, serviceHead } from "@/components/service-page";

export const Route = createFileRoute("/services/system-development")({
  head: () =>
    serviceHead(
      "/services/system-development",
      "System Development",
      "Custom business systems for companies in Tanzania: POS, inventory, booking, CRM, invoicing, and dashboards built around how you work.",
    ),
  component: SystemDevelopmentPage,
});

const systems = [
  {
    icon: ShoppingCart,
    title: "Point of Sale (POS)",
    text: "Record every sale at the counter and see what was sold, by whom, and for how much.",
  },
  {
    icon: Package,
    title: "Stock & Inventory",
    text: "Know what is in stock, what is running low, and what needs to be reordered.",
  },
  {
    icon: CalendarCheck,
    title: "Booking & Appointments",
    text: "Let customers reserve a time or a service, and keep your whole schedule in one place.",
  },
  {
    icon: Users,
    title: "Customer Management (CRM)",
    text: "Keep customer details, history, and follow-ups together so no opportunity is forgotten.",
  },
  {
    icon: ReceiptText,
    title: "Invoices, Expenses & Debts",
    text: "Create invoices, record payments and expenses, and see exactly who still owes you.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & Reports",
    text: "Turn daily records into clear figures, so you can make decisions without guessing.",
  },
];

const signs = [
  "Sales and stock are written in notebooks or scattered spreadsheets",
  "You only find out about missing stock or money after the fact",
  "Customer debts and follow-ups depend on someone's memory",
  "Preparing a simple report takes hours",
  "The software you tried doesn't match how your business works",
];

const steps = [
  {
    title: "Understand",
    text: "We go through how you work today and agree on the problems the system must solve.",
  },
  {
    title: "Design",
    text: "We map out the screens, users, and reports, so you can review them before we build.",
  },
  {
    title: "Build",
    text: "We develop the system with regular check-ins, so you're never left guessing.",
  },
  {
    title: "Launch & support",
    text: "We test everything, go live, and stay on to maintain and improve the system.",
  },
];

const faqs = [
  {
    q: "Do I need a system if my business is small?",
    a: "Not always. If a simple website or an existing tool is enough, that may be the better place to start. A custom system makes sense when manual work is costing you time, money, or customers.",
  },
  {
    q: "Can we start small and add more later?",
    a: "Yes. We can begin with the part that solves your biggest problem, then add other features as your business grows.",
  },
  {
    q: "What do you need from me to begin?",
    a: "A conversation about how your business runs today, and any records you already use, such as notebooks, spreadsheets, or receipts. You don't need technical knowledge.",
  },
];

function SystemDevelopmentPage() {
  const { enterprise_price } = useSiteSettings();

  return (
    <ServicePage
      name="System Development"
      headline="Systems built around how your business works"
      intro="Replace notebooks, scattered spreadsheets, and guesswork with one system for your sales, stock, customers, and reports."
      whatsappMessage="Hello Rehoboth InfoTech, I'd like to discuss a custom system for my business."
      signsTitle="Signs you need a system"
      signs={signs}
      offeringsHeading={{
        kicker: "What we develop",
        title: "Choose one, or combine them into one system",
        text: "These are common starting points. Yours is shaped around your team, your customers, and your daily work.",
      }}
      offerings={systems}
      stepsTitle="From daily problem to working system"
      steps={steps}
      faqs={faqs}
      closing="Tell us what slows your business down"
    >
      <article className="rounded-xl bg-deep p-8 text-primary-foreground sm:p-10">
        <p className="text-sm font-bold uppercase text-sky-soft">A system we built</p>
        <h2 className="mt-4 text-3xl font-extrabold">ShopeX+</h2>
        <p className="mt-4 leading-7 text-primary-foreground/75">
          A business management system that helps shop owners track sales, invoices, payments,
          expenses, and customer debts, with its own dashboard per business.
        </p>
        <a
          href="https://shopexplus.store"
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center gap-2 font-bold underline underline-offset-4"
        >
          Visit ShopeX+ <ExternalLink size={16} aria-hidden />
        </a>
      </article>
      <article className="rounded-xl border border-coral/40 bg-gradient-to-b from-coral/[0.12] to-card p-8 sm:p-10">
        <p className="text-sm font-bold uppercase text-muted-foreground">Enterprise package</p>
        <h2 className="mt-4 text-3xl font-extrabold">{enterprise_price}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Custom systems are part of our Enterprise package, with a priority development timeline,
          ongoing maintenance and support, and dedicated account support.
        </p>
        <a href="/#pricing" className="mt-7 inline-flex items-center gap-2 font-bold text-primary">
          Compare packages <ArrowRight size={16} aria-hidden />
        </a>
      </article>
    </ServicePage>
  );
}
