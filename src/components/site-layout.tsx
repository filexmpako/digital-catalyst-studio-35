import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, Menu, MessageCircle, X } from "lucide-react";

import { useSiteSettings, whatsappLink } from "@/lib/site-settings";

const nav = ["Services", "Portfolio", "Pricing", "About", "Contact"];

const footerServices: { label: string; to?: "/services/system-development" | "/services/ai-solutions" | "/services/ai-consultation" }[] = [
  { label: "Website Development" },
  { label: "Custom Systems", to: "/services/system-development" },
  { label: "SEO & Visibility" },
  { label: "Automation" },
  { label: "Support Plans" },
  { label: "AI Solutions", to: "/services/ai-solutions" },
  { label: "AI Consultation", to: "/services/ai-consultation" },
];

function Logo({ dark = false }: { dark?: boolean }) {
  return <a href="/#home" className={`flex items-center gap-2 font-extrabold ${dark ? "text-primary-foreground" : "text-foreground"}`}><span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">R</span><span>Rehoboth <span className="text-primary">InfoTech</span></span></a>;
}

export type Cta = { label: string; href: string };
export const DEFAULT_CTA: Cta = { label: "Get a Free Consultation", href: "/#contact" };

/** `solid` keeps the bar filled from the top, for pages without a dark hero behind it. */
export function SiteHeader({ solid = false, cta = DEFAULT_CTA }: { solid?: boolean; cta?: Cta }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const filled = solid || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${filled ? "border-b border-border bg-background/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"><Logo dark={!filled} />
        <nav className="hidden items-center gap-7 lg:flex">{nav.map((item) => <a key={item} href={`/#${item.toLowerCase()}`} className="text-sm font-semibold text-muted-foreground transition hover:text-primary">{item}</a>)}<a href={cta.href} className="rounded-lg bg-coral px-5 py-3 text-sm font-bold text-coral-foreground shadow-soft transition hover:-translate-y-0.5">{cta.label}</a></nav>
        <button type="button" aria-label="Toggle menu" onClick={() => setMenu(!menu)} className="grid size-10 place-items-center rounded-lg border border-border bg-background lg:hidden">{menu ? <X /> : <Menu />}</button>
      </div>
      {menu && <nav className="border-t border-border bg-background px-5 py-5 lg:hidden">{nav.map((item) => <a key={item} href={`/#${item.toLowerCase()}`} onClick={() => setMenu(false)} className="block border-b border-border py-3 font-semibold">{item}</a>)}</nav>}
    </header>
  );
}

export function WhatsAppButton({ message }: { message?: string }) {
  const { whatsapp } = useSiteSettings();
  return <a aria-label="Chat on WhatsApp" href={whatsappLink(whatsapp, message)} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition hover:scale-105"><MessageCircle /></a>;
}

export function SectionHeading({ kicker, title, text, dark=false }: { kicker:string; title:string; text?:string; dark?:boolean }) { return <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-bold uppercase text-primary">{kicker}</p><h2 className={`mt-4 text-4xl font-extrabold leading-tight ${dark ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>{text && <p className={`mt-5 max-w-2xl leading-7 ${dark ? "text-primary-foreground/65" : "text-muted-foreground"}`}>{text}</p>}</div></div>; }

export function Footer() { const { instagram_url } = useSiteSettings(); return <footer className="border-t border-primary-foreground/10 bg-deep py-14 text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 lg:px-8"><div><Logo dark/><p className="mt-4 text-sm text-primary-foreground/60">Powering Businesses Into the Digital Age</p></div><div><h3 className="font-bold">Quick Links</h3><div className="mt-4 space-y-2 text-sm text-primary-foreground/60">{["Home","Services","Portfolio","Pricing","About","Contact"].map(x=><a key={x} className="block hover:text-primary" href={`/#${x.toLowerCase()}`}>{x}</a>)}</div></div><div><h3 className="font-bold">Services</h3><div className="mt-4 space-y-2 text-sm text-primary-foreground/60">{footerServices.map(({label,to})=>to ? <Link key={label} className="block hover:text-primary" to={to}>{label}</Link> : <p key={label}>{label}</p>)}</div></div><div><h3 className="font-bold">Follow our work</h3><div className="mt-4 flex gap-3"><a aria-label="Instagram" href={instagram_url} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded-lg border border-primary-foreground/15 hover:text-primary"><Instagram size={18}/></a></div></div></div><div className="mx-auto mt-12 max-w-7xl border-t border-primary-foreground/10 px-5 pt-7 text-xs text-primary-foreground/50 lg:px-8">© 2026 Rehoboth InfoTech. All rights reserved.</div></footer>; }