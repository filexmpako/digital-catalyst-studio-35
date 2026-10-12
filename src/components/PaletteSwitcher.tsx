import { useEffect, useState } from "react";
import { Palette, X, Check } from "lucide-react";

type P = { name: string; blue: string; light: string; orange: string; deep: string; bg: string };

const PALETTES: P[] = [
  { name: "Sky & Tangerine", blue: "#2563EB", light: "#60A5FA", orange: "#F97316", deep: "#0F1E3D", bg: "#F7F9FA" },
  { name: "Ocean & Amber", blue: "#0369A1", light: "#38BDF8", orange: "#F59E0B", deep: "#0C2238", bg: "#F8FAFC" },
  { name: "Royal & Ember", blue: "#1D4ED8", light: "#93C5FD", orange: "#EA580C", deep: "#111A3A", bg: "#FFFFFF" },
  { name: "Cobalt & Sunset", blue: "#1E40AF", light: "#3B82F6", orange: "#FB923C", deep: "#0B1430", bg: "#F5F7FB" },
  { name: "Azure & Papaya", blue: "#0EA5E9", light: "#7DD3FC", orange: "#FF7A1A", deep: "#082F49", bg: "#F7FBFD" },
];

const KEY = "rehoboth-palette";

function apply(p: P) {
  const r = document.documentElement.style;
  r.setProperty("--primary", p.blue);
  r.setProperty("--ring", p.blue);
  r.setProperty("--accent", p.light);
  r.setProperty("--sky-soft", `color-mix(in oklab, ${p.light} 18%, white)`);
  r.setProperty("--coral", p.orange);
  r.setProperty("--deep", p.deep);
  r.setProperty("--background", p.bg);
}

export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(PALETTES[0]!.name);

  useEffect(() => {
    const saved = PALETTES.find((p) => p.name === localStorage.getItem(KEY));
    if (saved) {
      apply(saved);
      setActive(saved.name);
    }
  }, []);

  const choose = (p: P) => {
    apply(p);
    setActive(p.name);
    localStorage.setItem(KEY, p.name);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {open && (
        <div className="mb-3 w-64 rounded-xl border border-border bg-card p-3 text-card-foreground shadow-soft">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">Preview a color combo</p>
            <button aria-label="Close" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <ul className="space-y-1">
            {PALETTES.map((p) => (
              <li key={p.name}>
                <button
                  onClick={() => choose(p)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm hover:bg-muted ${active === p.name ? "bg-muted" : ""}`}
                >
                  <span className="flex overflow-hidden rounded-md border border-border">
                    {[p.blue, p.light, p.orange, p.deep, p.bg].map((c) => (
                      <span key={c} className="h-6 w-4" style={{ background: c }} />
                    ))}
                  </span>
                  <span className="flex-1">{p.name}</span>
                  {active === p.name && <Check className="h-4 w-4 text-primary" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        aria-label="Change color palette"
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition hover:scale-105"
      >
        <Palette className="h-5 w-5" />
      </button>
    </div>
  );
}
