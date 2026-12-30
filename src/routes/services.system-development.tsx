import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Check,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Package,
  ReceiptText,
  ShoppingCart,
  Users,
} from "lucide-react";

import { Footer, SectionHeading, SiteHeader, WhatsAppButton } from "@/components/site-layout";

const TITLE = "System Development | Rehoboth InfoTech";
const DESCRIPTION =
  "Custom business systems for companies in Tanzania: POS, inventory, booking, CRM, invoicing, and dashboards built around how you work.";
const PATH = "/services/system-development";
const WHATSAPP = `https://wa.me/255742898915?text=${encodeURIComponent(
  "Hello Rehoboth InfoTech, I'd like to discuss a custom system for my business.",
)}`;

export const Route = createFileRoute("/services/system-development")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: PATH },
    ],
    links: [{ rel: "canonical", href: PATH }],
  }),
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
  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      <SiteHeader solid />
      <main>
        <section className="bg-deep pb-20 pt-32 text-primary-foreground lg:pb-28 lg:pt-40">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
            <div className="animate-rise">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-sm text-primary-foreground/70"
              >
                <a href="/#services" className="hover:text-primary-foreground">
                  Services
                </a>
                <ChevronRight size={14} aria-hidden />
                <span aria-current="page">System Development</span>
              </nav>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
                Systems built around how your business works
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
                Replace notebooks, scattered spreadsheets, and guesswork with one system for your
                sales, stock, customers, and reports.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-1"
                >
                  Get a Free Consultation <ArrowRight size={18} />
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-4 font-bold transition hover:bg-primary-foreground/10"
                >
                  <MessageCircle size={18} /> Discuss on WhatsApp
                </a>
              </div>
            </div>
            <div className="rounded-xl bg-card p-7 text-card-foreground shadow-soft sm:p-8">
              <h2 className="text-xl font-extrabold">Signs you need a system</h2>
              <ul className="mt-5 space-y-4">
                {signs.map((sign) => (
                  <li key={sign} className="flex gap-3 text-sm leading-6">
                    <Check size={18} className="mt-0.5 shrink-0 text-coral" aria-hidden />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-24">
          <SectionHeading
            kicker="What we develop"
            title="Choose one, or combine them into one system"
            text="These are common starting points. Yours is shaped around your team, your customers, and your daily work."
          />
          <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
            {systems.map((s) => (
              <article
                key={s.title}
                className="rounded-xl border border-primary/25 bg-gradient-to-br from-primary/[0.07] to-card p-7 shadow-soft"
              >
                <span className="grid size-12 place-items-center rounded-lg bg-primary/10 text-primary">
                  <s.icon aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-24">
          <SectionHeading kicker="How it works" title="From daily problem to working system" />
          <ol className="mx-auto mt-14 grid max-w-7xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-primary pt-5">
                <span className="text-sm font-extrabold text-primary">Step {i + 1}</span>
                <h3 className="mt-2 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-2 lg:px-8">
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
              <p className="text-sm font-bold uppercase text-muted-foreground">
                Enterprise package
              </p>
              <h2 className="mt-4 text-3xl font-extrabold">TSh 550,000</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Custom systems are part of our Enterprise package, with a priority development
                timeline, ongoing maintenance and support, and dedicated account support.
              </p>
              <a
                href="/#pricing"
                className="mt-7 inline-flex items-center gap-2 font-bold text-primary"
              >
                Compare packages <ArrowRight size={16} aria-hidden />
              </a>
            </article>
          </div>
        </section>

        <section className="bg-secondary py-24">
          <SectionHeading kicker="Questions" title="Before you start" />
          <div className="mx-auto mt-10 max-w-7xl px-5 lg:px-8">
            <dl className="max-w-3xl divide-y divide-border">
              {faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="text-lg font-extrabold">{f.q}</dt>
                  <dd className="mt-2 leading-7 text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-deep py-20 text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold">Tell us what slows your business down</h2>
              <p className="mt-3 leading-7 text-primary-foreground/75">
                We'll get back to you with a plan, not just a quote.
              </p>
            </div>
            <a
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-1"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton href={WHATSAPP} />
    </div>
  );
}
