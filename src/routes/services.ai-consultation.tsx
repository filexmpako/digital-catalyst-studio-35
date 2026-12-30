import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  ListChecks,
  Map as MapIcon,
  Scale,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

import { useSiteSettings } from "@/lib/site-settings";
import { ServicePage, serviceHead } from "@/components/service-page";

export const Route = createFileRoute("/services/ai-consultation")({
  head: () =>
    serviceHead(
      "/services/ai-consultation",
      "AI Consultation",
      "Clear, practical AI advice for businesses in Tanzania: where AI helps, which tools fit, what to avoid, and how to start.",
    ),
  component: AiConsultationPage,
});

const offerings = [
  {
    icon: SearchCheck,
    title: "AI Readiness Review",
    text: "We look at your daily work, tools, and records to see whether you're ready to use AI.",
  },
  {
    icon: ListChecks,
    title: "Finding the Right Uses",
    text: "We list the tasks AI could help with and rank them by value, effort, and risk.",
  },
  {
    icon: Scale,
    title: "Choosing Tools",
    text: "We compare ready-made tools with a custom solution, so you don't pay for what you don't need.",
  },
  {
    icon: MapIcon,
    title: "AI Roadmap",
    text: "You get a step-by-step plan: what to do first, what can wait, and what to leave out.",
  },
  {
    icon: GraduationCap,
    title: "Team Training",
    text: "We show your staff how to use AI tools in their own work, in simple language.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Use Guidelines",
    text: "We help you set simple rules on customer data, accuracy, and who approves AI work.",
  },
];

const signs = [
  "You hear about AI everywhere but don't know what applies to you",
  "Your staff already use AI tools without any guidance",
  "You're comparing tools and can't tell which is worth paying for",
  "You worry about customer data and wrong answers",
  "You want a plan before you spend on development",
];

const steps = [
  {
    title: "Talk",
    text: "You tell us about your business, your goals, and what takes too much time.",
  },
  {
    title: "Review",
    text: "We study how the work is done today and where AI could realistically help.",
  },
  {
    title: "Recommend",
    text: "We explain the options, likely costs, and risks in plain language.",
  },
  {
    title: "Plan",
    text: "You receive clear next steps to follow with us, with your own team, or with others.",
  },
];

const faqs = [
  {
    q: "Do I need technical knowledge?",
    a: "No. You know your business and we explain the technology in plain language.",
  },
  {
    q: "What if AI isn't right for my business?",
    a: "Then we will tell you. Sometimes a simple system or a better process solves the problem at a lower cost.",
  },
  {
    q: "Do I have to build with you afterwards?",
    a: "No. The plan is yours. If you'd like us to build it, we can continue with our AI Solutions service.",
  },
];

function AiConsultationPage() {
  const { ai_consultation_price: price } = useSiteSettings();
  const costFaq = {
    q: "How much does it cost?",
    a: price
      ? `AI Consultation is a paid service, priced at ${price}. We confirm the scope with you before any work starts.`
      : "AI Consultation is a paid service. The fee depends on the help you need, and we confirm it with you before you commit.",
  };

  return (
    <ServicePage
      name="AI Consultation"
      headline="Know where AI fits before you spend on it"
      intro="Get honest, practical advice on what AI can do for your business, what it can't, and the best place to start."
      whatsappMessage="Hello Rehoboth InfoTech, I'd like to book an AI consultation for my business."
      signsTitle="Who this is for"
      signs={signs}
      offeringsHeading={{
        kicker: "What we help with",
        title: "Clear answers, without the hype",
        text: "Choose the help you need, from a first review to training your team.",
      }}
      offerings={offerings}
      stepsTitle="From questions to a clear plan"
      steps={steps}
      faqs={[costFaq, ...faqs]}
      closing="Bring us your questions about AI"
      closingText="We'll reply with the consultation fee and available times."
      cta={{ label: "Book an AI Consultation", href: "/?service=AI+Consultation#contact" }}
    >
      <article className="rounded-xl bg-deep p-8 text-primary-foreground sm:p-10">
        <p className="text-sm font-bold uppercase text-sky-soft">What you leave with</p>
        <h2 className="mt-4 text-3xl font-extrabold">A plan you can act on</h2>
        <p className="mt-4 leading-7 text-primary-foreground/75">
          The best first use of AI for your business, the tools to consider, the risks to manage,
          and the next steps in order.
        </p>
      </article>
      <article className="rounded-xl border border-coral/40 bg-gradient-to-b from-coral/[0.12] to-card p-8 sm:p-10">
        <p className="text-sm font-bold uppercase text-muted-foreground">Ready to build?</p>
        <h2 className="mt-4 text-3xl font-extrabold">Continue with AI Solutions</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          We can build the chat assistant, document processing, or automation your plan calls for.
        </p>
        <Link
          to="/services/ai-solutions"
          className="mt-7 inline-flex items-center gap-2 font-bold text-primary"
        >
          See AI Solutions <ArrowRight size={16} aria-hidden />
        </Link>
      </article>
    </ServicePage>
  );
}
