import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  FileText,
  Languages,
  MessagesSquare,
  Plug,
  Workflow,
} from "lucide-react";

import { useSiteSettings } from "@/lib/site-settings";
import { ServicePage, serviceHead } from "@/components/service-page";

export const Route = createFileRoute("/services/ai-solutions")({
  head: () =>
    serviceHead(
      "/services/ai-solutions",
      "AI Solutions",
      "Practical AI for businesses in Tanzania: chat assistants, document processing, workflow automation, and smart reports.",
    ),
  component: AiSolutionsPage,
});

const offerings = [
  {
    icon: MessagesSquare,
    title: "AI Chat Assistants",
    text: "Answer common customer questions on your website or WhatsApp, and pass the rest to your team.",
  },
  {
    icon: FileText,
    title: "Document Processing",
    text: "Pull key details from invoices, receipts, and forms, so nobody has to retype them.",
  },
  {
    icon: Workflow,
    title: "AI Workflow Automation",
    text: "Sort messages, prepare replies, and move information between the tools you already use.",
  },
  {
    icon: BarChart3,
    title: "Smart Reports",
    text: "Get plain-language summaries of your sales and operations, not just tables of numbers.",
  },
  {
    icon: Languages,
    title: "Content & Translation",
    text: "Draft product descriptions, posts, and messages in English and Swahili for your team to approve.",
  },
  {
    icon: Plug,
    title: "AI in Your Existing System",
    text: "Add AI features to the website or business system you already have, where it can be connected.",
  },
];

const signs = [
  "Your team answers the same customer questions every day",
  "Messages that arrive after hours wait until morning",
  "Staff spend hours copying details from documents",
  "You have plenty of data but little time to study it",
  "You want to use AI, but with your team still in control",
];

const steps = [
  {
    title: "Choose the task",
    text: "We pick one repetitive task where AI can make a clear difference.",
  },
  {
    title: "Try it small",
    text: "We build a first version and test it on real examples from your business.",
  },
  {
    title: "Connect it",
    text: "We link it to your tools and agree when a person must check or take over.",
  },
  {
    title: "Improve it",
    text: "We review its results with you, correct mistakes, and extend what works.",
  },
];

const faqs = [
  {
    q: "Will AI replace my staff?",
    a: "That isn't the goal. We use AI for repetitive work, so your people have more time for customers and for decisions that need human judgement.",
  },
  {
    q: "Can AI make mistakes?",
    a: "Yes. That is why we test on your own examples, limit what the AI is allowed to do, and keep a person in charge of important decisions.",
  },
  {
    q: "What happens to my business data?",
    a: "Before we build, we agree with you which information the AI may use and explain which outside services would process it.",
  },
];

function AiSolutionsPage() {
  const { ai_solutions_price: price } = useSiteSettings();
  const costFaq = {
    q: "How much does it cost?",
    a: price
      ? `AI Solutions is a paid service, priced at ${price}. We confirm the scope with you before any work starts.`
      : "AI Solutions is a paid service. The price depends on the task, the tools involved, and how much needs to be connected. We agree on the scope and price with you before any work starts.",
  };

  return (
    <ServicePage
      name="AI Solutions"
      headline="Put AI to work on your repetitive tasks"
      intro="We build practical AI tools that answer customers, read documents, and prepare reports, with your team in control."
      whatsappMessage="Hello Rehoboth InfoTech, I'd like to discuss an AI solution for my business."
      signsTitle="Signs AI could help"
      signs={signs}
      offeringsHeading={{
        kicker: "What we build",
        title: "AI that solves a real business problem",
        text: "Start with one task that takes too much time. We can add more once it proves useful.",
      }}
      offerings={offerings}
      stepsTitle="Start small, then grow what works"
      steps={steps}
      faqs={[costFaq, ...faqs]}
      closing="Tell us which task takes too much of your time"
      closingText="We'll reply with the scope and price before any work starts."
      cta={{ label: "Request a Quote", href: "/?service=AI+Solutions#contact" }}
    >
      <article className="rounded-xl bg-deep p-8 text-primary-foreground sm:p-10">
        <p className="text-sm font-bold uppercase text-sky-soft">How we use AI</p>
        <h2 className="mt-4 text-3xl font-extrabold">Your team stays in charge</h2>
        <p className="mt-4 leading-7 text-primary-foreground/75">
          We agree on what the AI may do alone, what needs approval, and when a customer should be
          handed to a person.
        </p>
      </article>
      <article className="rounded-xl border border-coral/40 bg-gradient-to-b from-coral/[0.12] to-card p-8 sm:p-10">
        <p className="text-sm font-bold uppercase text-muted-foreground">
          Not sure where to start?
        </p>
        <h2 className="mt-4 text-3xl font-extrabold">Begin with AI Consultation</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          In a paid session, we look at how you work and tell you honestly where AI is worth it and
          where it isn't.
        </p>
        <Link
          to="/services/ai-consultation"
          className="mt-7 inline-flex items-center gap-2 font-bold text-primary"
        >
          See AI Consultation <ArrowRight size={16} aria-hidden />
        </Link>
      </article>
    </ServicePage>
  );
}
