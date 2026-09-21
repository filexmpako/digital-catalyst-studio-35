import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, BarChart3, Bot, Check, ChevronRight, Code2, Globe2,
  Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone,
  Quote, Search, ShieldCheck, Sparkles, Timer, X, Zap,
} from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { notifyNewLead } from "@/lib/notify-lead";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rehoboth InfoTech | Digital Growth Tanzania" },
      { name: "description", content: "Websites and digital systems that help businesses in Tanzania get found, win customers, and grow revenue." },
      { property: "og:title", content: "Rehoboth InfoTech | Digital Growth Tanzania" },
      { property: "og:description", content: "Websites and digital systems built to turn visibility into revenue." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const services = [
  { icon: Globe2, title: "Website Design & Development", text: "A fast, professional website that makes the right first impression — built to convert visitors into customers, not just look good." },
  { icon: Code2, title: "Custom Systems & Software", text: "Booking systems, dashboards, POS, and CRM tools built around how your business actually works — so you spend less time on admin and more time growing." },
  { icon: Search, title: "Digital Visibility & SEO", text: "Being online isn't enough if no one can find you. We help your business show up on Google when customers are searching for what you offer." },
  { icon: Bot, title: "Business Automation Tools", text: "Automate payments, inventory tracking, and customer follow-ups — cut manual work and reduce costly mistakes." },
  { icon: ShieldCheck, title: "Maintenance & Support Plans", text: "Your website and systems stay fast, secure, and up to date — with a team on call when you need changes or run into issues." },
];

const projectsFallback = [
  { id: "1", business_name: "Kibo Safari Co. — Sample Project", category: "Websites", project_type: "Website Redesign", result: "Rebuilt their online presence with a modern, mobile-friendly site that improved customer inquiries.", image_label: "Sample travel website interface" },
  { id: "2", business_name: "AfyaConnect Clinic — Sample Project", category: "Systems", project_type: "Custom Booking System", result: "Built a booking and payment system that eliminated manual scheduling.", image_label: "Sample healthcare booking dashboard" },
  { id: "3", business_name: "Zuri Home Market — Sample Project", category: "E-commerce", project_type: "E-commerce Platform", result: "Launched an online store enabling sales beyond their physical location.", image_label: "Sample online shop interface" },
];

const nav = ["Services", "Portfolio", "Pricing", "About", "Contact"];
const fieldClass = "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

function Logo({ dark = false }: { dark?: boolean }) {
  return <a href="#home" className={`flex items-center gap-2 font-extrabold ${dark ? "text-primary-foreground" : "text-foreground"}`}><span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">R</span><span>Rehoboth <span className="text-primary">InfoTech</span></span></a>;
}

function HomePage() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("All");
  const [projects, setProjects] = useState(projectsFallback);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    supabase.from("portfolio_projects").select("id,business_name,category,project_type,result,image_label").order("display_order").then(({ data }) => { if (data?.length) setProjects(data); });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const form = new FormData(event.currentTarget);
    const schema = z.object({ name: z.string().trim().min(2).max(100), business_name: z.string().trim().min(2).max(150), email: z.string().trim().email().max(255), phone: z.string().trim().min(7).max(30), service_interest: z.enum(["Website Design & Development", "Custom Systems & Software", "Digital Visibility & SEO", "Business Automation Tools", "Maintenance & Support Plans", "Not sure yet"]), message: z.string().trim().min(10).max(2000) });
    const parsed = schema.safeParse(Object.fromEntries(form));
    if (!parsed.success) { setStatus("error"); return; }
    const { error } = await supabase.from("contact_leads").insert(parsed.data);
    if (error) { setStatus("error"); return; }
    setStatus("sent"); event.currentTarget.reset();
    notifyNewLead({ data: parsed.data }).catch((err) => console.error("[lead-notify] failed to send notification email", err));
  }

  const visibleProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return <div className="overflow-x-hidden bg-background text-foreground">
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"><Logo dark={!scrolled} />
        <nav className="hidden items-center gap-7 lg:flex">{nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-muted-foreground transition hover:text-primary">{item}</a>)}<a href="#contact" className="rounded-lg bg-coral px-5 py-3 text-sm font-bold text-coral-foreground shadow-soft transition hover:-translate-y-0.5">Get a Free Consultation</a></nav>
        <button type="button" aria-label="Toggle menu" onClick={() => setMenu(!menu)} className="grid size-10 place-items-center rounded-lg border border-border bg-background lg:hidden">{menu ? <X /> : <Menu />}</button>
      </div>
      {menu && <nav className="border-t border-border bg-background px-5 py-5 lg:hidden">{nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)} className="block border-b border-border py-3 font-semibold">{item}</a>)}</nav>}
    </header>

    <main>
      <section id="home" className="relative min-h-[760px] bg-deep pt-32 text-primary-foreground">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--primary)_18%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_18%,transparent)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
          <div className="animate-rise"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold uppercase text-teal-soft"><Sparkles size={15} /> Powering Businesses Into the Digital Age</div>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">Get Found. <span className="text-coral">Get Chosen.</span> Get Paid.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-primary-foreground/75">Rehoboth InfoTech builds websites and digital systems that turn your business into the obvious choice online — so more customers find you, trust you, and buy from you.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-1">Get a Free Consultation <ArrowRight size={18} /></a><a href="#portfolio" className="inline-flex items-center justify-center rounded-lg border border-primary-foreground/30 px-6 py-4 font-bold transition hover:bg-primary-foreground/10">View Our Work</a></div>
            <div className="mt-12 flex flex-wrap gap-7 text-sm text-primary-foreground/70"><span className="flex items-center gap-2"><Check size={17} className="text-primary" /> Built for growth</span><span className="flex items-center gap-2"><Check size={17} className="text-primary" /> Tanzania-based</span><span className="flex items-center gap-2"><Check size={17} className="text-primary" /> Ongoing support</span></div>
          </div>
          <DashboardVisual />
        </div>
      </section>

      <section id="services" className="py-24 lg:py-32"><SectionHeading kicker="What we build" title="Everything Your Business Needs to Win Online" text="From your first website to the systems that run your operations — we build the digital foundation that turns visibility into revenue." />
        <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:grid-cols-6 lg:px-8">{services.map((s, i) => <article key={s.title} className={`group rounded-xl border border-border bg-card p-7 shadow-soft transition hover:-translate-y-1 hover:border-primary ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}><div className="mb-6 grid size-12 place-items-center rounded-lg bg-teal-soft text-primary"><s.icon /></div><h3 className="text-xl font-extrabold">{s.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{s.text}</p><a href="#contact" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary">Learn More <ChevronRight size={16} /></a></article>)}</div>
      </section>

      <section className="bg-deep py-24 text-primary-foreground lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]"><div><p className="text-sm font-bold uppercase text-primary">Why Rehoboth</p><h2 className="mt-4 text-4xl font-extrabold leading-tight">Built for Businesses That Want Results, Not Just a Website</h2></div><div className="grid gap-px overflow-hidden rounded-xl bg-primary-foreground/10 sm:grid-cols-2">{[
        [Globe2,"Local Expertise, Global Standards","We understand the Tanzanian and East African business landscape, and we build to the same quality standards used by top agencies worldwide."], [Timer,"Fast, Reliable Delivery","No endless delays. We scope projects clearly and deliver on time."], [BarChart3,"Pricing Built for SMEs","Professional-grade digital tools shouldn't be reserved for big companies. Our packages are built to fit growing businesses."], [ShieldCheck,"Support That Doesn't Disappear","We stay with you after launch — your systems keep working, and so do we."],
      ].map(([Icon,title,text]) => { const I = Icon as typeof Globe2; return <article key={String(title)} className="bg-deep p-7"><I className="text-coral" /><h3 className="mt-5 text-lg font-bold">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/65">{String(text)}</p></article>; })}</div></div></div></section>

      <section className="py-24"><SectionHeading kicker="Our process" title="From Idea to Launch — A Process That Works" />
        <div className="mx-auto mt-16 grid max-w-7xl gap-8 px-5 md:grid-cols-5 lg:px-8">{[["01","Consultation","We learn your business, your goals, and what 'success' looks like for you."],["02","Design","We map out a site or system tailored to your customers and your workflow."],["03","Build","Our team develops your solution with regular check-ins so you're never left guessing."],["04","Launch","We go live, test everything, and make sure it works exactly as promised."],["05","Support","We stay on to maintain, improve, and grow your digital presence with you."]].map(([n,t,d],i) => <article key={n} className="relative"><div className="flex items-center"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-extrabold text-primary-foreground">{n}</span>{i < 4 && <span className="ml-3 hidden h-0.5 flex-1 bg-primary/30 md:block" />}</div><h3 className="mt-5 font-extrabold">{t}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p></article>)}</div>
      </section>

      <section id="portfolio" className="bg-secondary py-24"><SectionHeading kicker="Selected work" title="Real Businesses. Real Results." text="A look at the websites and systems we've built to help businesses grow their digital presence." />
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-2 px-5 lg:px-8">{["All","Websites","Systems","E-commerce"].map((tab) => <button type="button" key={tab} onClick={() => setFilter(tab)} className={`rounded-lg px-5 py-2.5 text-sm font-bold transition ${filter === tab ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-primary"}`}>{tab}</button>)}</div>
        <div className="mx-auto mt-8 grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">{visibleProjects.map((p, i) => <article key={p.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-soft"><ProjectVisual index={i} label={p.image_label} /><div className="p-6"><span className="rounded-full bg-coral px-3 py-1 text-xs font-bold text-coral-foreground">{p.category}</span><h3 className="mt-4 text-xl font-extrabold">{p.business_name}</h3><p className="mt-1 text-sm font-semibold text-primary">{p.project_type}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{p.result}</p></div></article>)}</div>
      </section>

      <section className="py-24"><SectionHeading kicker="Client perspective" title="Trusted by Businesses That Expect More" />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">{[["Rehoboth InfoTech didn't just build us a website — they helped us understand how to actually get customers from it.","Asha M. — Sample Client","Kipepeo Tours — Sample Business"],["Fast, professional, and they actually listened to what our business needed instead of pushing a generic template.","David K. — Sample Client","Mwangaza Supplies — Sample Business"],["The system they built has saved us hours of manual work every week.","Neema J. — Sample Client","AfyaPoint — Sample Business"]].map(([q,n,b]) => <figure key={q} className="rounded-xl border border-border bg-card p-7 shadow-soft"><Quote className="text-primary" size={34} /><blockquote className="mt-5 text-lg font-semibold leading-8">“{q}”</blockquote><figcaption className="mt-6 border-t border-border pt-5 text-sm"><strong>{n}</strong><span className="mt-1 block text-muted-foreground">{b}</span></figcaption></figure>)}</div>
      </section>

      <section id="pricing" className="bg-deep py-24 text-primary-foreground"><SectionHeading dark kicker="Simple packages" title="Packages Built to Fit Your Business" />
        <div className="mx-auto mt-14 grid max-w-7xl items-stretch gap-6 px-5 lg:grid-cols-3 lg:px-8"><PriceCard title="Starter" desc="For businesses that need a professional online presence, fast." features={["Custom-designed website (up to 5 pages)","Mobile-responsive design","Basic SEO setup","Contact form integration","1 round of revisions"]} /><PriceCard popular title="Growth" desc="For businesses ready to attract more customers and look established." features={["Everything in Starter","Extended pages & custom features","SEO optimization for search visibility","WhatsApp/social media integration","3 rounds of revisions","3 months of support included"]} /><PriceCard title="Enterprise" desc="For businesses that need custom systems, not just a website." features={["Custom web application or business system","Dashboard/CRM/booking/POS functionality","Priority development timeline","Ongoing maintenance & support plan","Dedicated account support"]} /></div>
      </section>

      <section id="about" className="py-24"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8"><div><p className="text-sm font-bold uppercase text-primary">About Rehoboth</p><h2 className="mt-4 text-4xl font-extrabold">Why We Do This</h2><div className="mt-6 space-y-5 leading-8 text-muted-foreground"><p>Rehoboth InfoTech was founded on a simple belief: every business deserves the digital tools that let it compete and win — not just the ones that can afford a big-budget agency.</p><p>We work closely with business owners across Tanzania and East Africa to build websites and systems that don't just look professional, but actually bring in customers and simplify operations. Whether you're a small business launching your first website or an established company that needs a custom system to run more efficiently, we build with one goal in mind: your growth.</p></div></div><div><h3 className="text-xl font-extrabold">The team behind your growth</h3><div className="mt-6 grid grid-cols-2 gap-5">{[["RM","Rahel M. — Sample","Strategy & Growth"],["EN","Elia N. — Sample","Engineering Lead"]].map(([initials,name,role]) => <article key={name}><div className="grid aspect-[4/3] place-items-center rounded-xl bg-teal-soft text-4xl font-extrabold text-primary">{initials}</div><h4 className="mt-3 font-bold">{name}</h4><p className="text-sm text-muted-foreground">{role}</p></article>)}</div></div></div></section>

      <section id="contact" className="bg-deep py-24 text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div><p className="text-sm font-bold uppercase text-primary">Start a conversation</p><h2 className="mt-4 text-4xl font-extrabold leading-tight">Let's Build Something That Grows Your Business</h2><p className="mt-5 leading-7 text-primary-foreground/70">Tell us about your business and what you're looking to achieve — we'll get back to you with a plan, not just a quote.</p><div className="mt-9 space-y-4 text-sm"><p className="flex items-center gap-3"><MapPin className="text-coral" /> Dar es Salaam, Tanzania</p><p className="flex items-center gap-3"><Phone className="text-coral" /> +255 700 000 000 — Sample Number</p><p className="flex items-center gap-3"><Mail className="text-coral" /> hello@rehobothinfotech.co.tz — Sample Address</p><a className="flex items-center gap-3" href="https://wa.me/255700000000" target="_blank" rel="noreferrer"><MessageCircle className="text-coral" /> Chat with us on WhatsApp</a></div><div className="mt-9 grid h-44 place-items-center rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 text-center text-sm text-primary-foreground/55"><span><MapPin className="mx-auto mb-2" />Map embed placeholder<br />Dar es Salaam, Tanzania</span></div></div>
          <form onSubmit={submitLead} className="rounded-xl bg-background p-6 text-foreground shadow-soft sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><Field label="Name" name="name" /><Field label="Business Name" name="business_name" /><Field label="Email" name="email" type="email" /><Field label="Phone Number" name="phone" type="tel" /></div><label className="mt-5 block text-sm font-bold">Service Interested In<select name="service_interest" required className={`${fieldClass} mt-2`}><option value="">Select a service</option>{[...services.map(s=>s.title),"Not sure yet"].map(s=><option key={s}>{s}</option>)}</select></label><label className="mt-5 block text-sm font-bold">Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} className={`${fieldClass} mt-2 resize-none`} placeholder="Tell us what you want to achieve..." /></label><button type="submit" disabled={status === "sending"} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-6 py-4 font-bold text-coral-foreground transition hover:-translate-y-0.5 disabled:opacity-60">{status === "sending" ? "Sending..." : "Get a Free Consultation"}<ArrowRight size={18} /></button>{status === "sent" && <p role="status" className="mt-4 text-center text-sm font-bold text-primary">Thank you — your enquiry has been received.</p>}{status === "error" && <p role="alert" className="mt-4 text-center text-sm font-bold text-destructive">Please check every field and try again.</p>}</form>
        </div></section>
    </main>
    <Footer />
    <a aria-label="Chat on WhatsApp" href="https://wa.me/255700000000" target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition hover:scale-105"><MessageCircle /></a>
  </div>;
}

function SectionHeading({ kicker, title, text, dark=false }: { kicker:string; title:string; text?:string; dark?:boolean }) { return <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-bold uppercase text-primary">{kicker}</p><h2 className={`mt-4 text-4xl font-extrabold leading-tight ${dark ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>{text && <p className={`mt-5 max-w-2xl leading-7 ${dark ? "text-primary-foreground/65" : "text-muted-foreground"}`}>{text}</p>}</div></div>; }
function Field({label,name,type="text"}:{label:string;name:string;type?:string}) { return <label className="block text-sm font-bold">{label}<input className={`${fieldClass} mt-2`} name={name} type={type} required maxLength={type === "email" ? 255 : 150} /></label>; }
function DashboardVisual() { return <div className="animate-float relative mx-auto w-full max-w-lg"><div className="rounded-xl border border-primary-foreground/15 bg-primary-foreground/10 p-4 shadow-2xl backdrop-blur"><div className="flex gap-1.5 border-b border-primary-foreground/10 pb-3"><i className="size-2 rounded-full bg-coral"/><i className="size-2 rounded-full bg-primary"/><i className="size-2 rounded-full bg-primary-foreground/30"/></div><div className="grid grid-cols-[90px_1fr] gap-4 pt-4"><div className="space-y-3 rounded-lg bg-primary-foreground/5 p-3">{[1,2,3,4].map(i=><div key={i} className="h-2 rounded bg-primary-foreground/15" />)}</div><div><div className="grid grid-cols-3 gap-3">{["+48%","3.2×","94%"].map(v=><div key={v} className="rounded-lg bg-primary-foreground/5 p-3 text-center text-sm font-extrabold text-coral">{v}</div>)}</div><div className="mt-4 flex h-40 items-end gap-2 rounded-lg bg-primary-foreground/5 p-4">{[35,55,42,75,62,92,78].map((h,i)=><span key={i} className="flex-1 rounded-t bg-primary" style={{height:`${h}%`}} />)}</div></div></div></div><div className="absolute -bottom-6 -left-6 rounded-lg bg-background p-4 text-foreground shadow-soft"><span className="flex items-center gap-2 text-sm font-bold"><Zap className="text-coral" size={18}/> Built to convert</span></div></div>; }
function ProjectVisual({index,label}:{index:number;label:string}) { return <div role="img" aria-label={label} className="relative h-52 overflow-hidden bg-deep p-7"><div className="absolute right-5 top-5 size-20 rounded-full border border-primary/40"/><div className="h-full rounded-lg border border-primary-foreground/20 bg-background p-3 shadow-xl"><div className="h-3 w-1/3 rounded bg-border"/><div className="mt-4 grid h-28 grid-cols-3 gap-2"><div className="rounded bg-teal-soft"/><div className="col-span-2 rounded bg-secondary p-3"><div className="h-2 w-2/3 rounded bg-primary"/><div className="mt-3 h-2 rounded bg-border"/><div className="mt-2 h-2 w-4/5 rounded bg-border"/></div></div></div><span className="absolute bottom-3 right-4 text-5xl font-extrabold text-primary/25">0{index+1}</span></div>; }
function PriceCard({title,desc,features,popular=false}:{title:string;desc:string;features:string[];popular?:boolean}) { return <article className={`relative rounded-xl bg-background p-8 text-foreground ${popular ? "border-2 border-coral lg:-translate-y-4" : "border border-primary-foreground/10"}`}>{popular && <span className="absolute -top-3 right-5 rounded-full bg-coral px-3 py-1 text-xs font-bold text-coral-foreground">Most Popular</span>}<h3 className="text-2xl font-extrabold">{title}</h3><p className="mt-3 min-h-14 text-sm leading-6 text-muted-foreground">{desc}</p><p className="mt-6 text-4xl font-extrabold">[Price]</p><p className="text-xs text-muted-foreground">Editable pricing placeholder</p><ul className="mt-7 space-y-3">{features.map(f=><li key={f} className="flex gap-3 text-sm"><Check className="shrink-0 text-primary" size={18}/>{f}</li>)}</ul><a href="#contact" className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 font-bold ${popular ? "bg-coral text-coral-foreground" : "bg-primary text-primary-foreground"}`}>Choose {title}</a></article>; }
function Footer() { return <footer className="border-t border-primary-foreground/10 bg-deep py-14 text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 lg:px-8"><div><Logo dark/><p className="mt-4 text-sm text-primary-foreground/60">Powering Businesses Into the Digital Age</p></div><div><h3 className="font-bold">Quick Links</h3><div className="mt-4 space-y-2 text-sm text-primary-foreground/60">{["Home","Services","Portfolio","Pricing","About","Contact"].map(x=><a key={x} className="block hover:text-primary" href={`#${x.toLowerCase()}`}>{x}</a>)}</div></div><div><h3 className="font-bold">Services</h3><div className="mt-4 space-y-2 text-sm text-primary-foreground/60">{["Website Development","Custom Systems","SEO & Visibility","Automation","Support Plans"].map(x=><p key={x}>{x}</p>)}</div></div><div><h3 className="font-bold">Follow our work</h3><div className="mt-4 flex gap-3"><a aria-label="LinkedIn placeholder" href="#home" className="grid size-10 place-items-center rounded-lg border border-primary-foreground/15 hover:text-primary"><Linkedin size={18}/></a><a aria-label="Instagram placeholder" href="#home" className="grid size-10 place-items-center rounded-lg border border-primary-foreground/15 hover:text-primary"><Instagram size={18}/></a></div></div></div><div className="mx-auto mt-12 max-w-7xl border-t border-primary-foreground/10 px-5 pt-7 text-xs text-primary-foreground/50 lg:px-8">© 2026 Rehoboth InfoTech. All rights reserved.</div></footer>; }