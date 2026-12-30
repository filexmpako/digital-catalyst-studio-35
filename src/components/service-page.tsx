import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, MessageCircle, type LucideIcon } from "lucide-react";

import { useSiteSettings, whatsappLink } from "@/lib/site-settings";
import {
  DEFAULT_CTA,
  Footer,
  SectionHeading,
  SiteHeader,
  WhatsAppButton,
  type Cta,
} from "@/components/site-layout";

interface ServicePageProps {
  name: string;
  headline: string;
  intro: string;
  whatsappMessage: string;
  signsTitle: string;
  signs: string[];
  offeringsHeading: { kicker: string; title: string; text: string };
  offerings: { icon: LucideIcon; title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  closing: string;
  closingText?: string;
  /** Main button. Paid services set their own so they are not advertised as free. */
  cta?: Cta;
  /** Two highlight cards shown side by side between the steps and the questions. */
  children: ReactNode;
}

export function serviceHead(path: string, name: string, description: string) {
  const title = `${name} | Rehoboth InfoTech`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: path },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function ServicePage({
  name,
  headline,
  intro,
  whatsappMessage,
  signsTitle,
  signs,
  offeringsHeading,
  offerings,
  stepsTitle,
  steps,
  faqs,
  closing,
  closingText = "We'll get back to you with a plan, not just a quote.",
  cta = DEFAULT_CTA,
  children,
}: ServicePageProps) {
  const whatsapp = whatsappLink(useSiteSettings().whatsapp, whatsappMessage);

  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      <SiteHeader solid cta={cta} />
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
                <span aria-current="page">{name}</span>
              </nav>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
                {headline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">{intro}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-1"
                >
                  {cta.label} <ArrowRight size={18} />
                </a>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-4 font-bold transition hover:bg-primary-foreground/10"
                >
                  <MessageCircle size={18} /> Discuss on WhatsApp
                </a>
              </div>
            </div>
            <div className="rounded-xl bg-card p-7 text-card-foreground shadow-soft sm:p-8">
              <h2 className="text-xl font-extrabold">{signsTitle}</h2>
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
          <SectionHeading {...offeringsHeading} />
          <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
            {offerings.map((s) => (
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
          <SectionHeading kicker="How it works" title={stepsTitle} />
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
          <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-2 lg:px-8">{children}</div>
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
              <h2 className="text-3xl font-extrabold">{closing}</h2>
              <p className="mt-3 leading-7 text-primary-foreground/75">{closingText}</p>
            </div>
            <a
              href={cta.href}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-1"
            >
              {cta.label} <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton message={whatsappMessage} />
    </div>
  );
}
