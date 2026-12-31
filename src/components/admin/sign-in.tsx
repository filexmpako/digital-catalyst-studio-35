import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { FormField } from "./shared";

type Mode = "signin" | "signup" | "reset";

const copy: Record<Mode, { title: string; button: string }> = {
  signin: { title: "Sign in", button: "Sign in" },
  signup: { title: "Create an account", button: "Create account" },
  reset: { title: "Reset your password", button: "Send reset link" },
};

export function SignIn() {
  const [mode, setMode] = useState<Mode>("signin");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ error: boolean; text: string } | null>(null);

  const change = (next: Mode) => {
    setMode(next);
    setMessage(null);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password") ?? "");
    const redirect = `${window.location.origin}/admin`;
    setBusy(true);
    setMessage(null);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMessage({ error: true, text: error.message });
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirect },
        });
        if (error) setMessage({ error: true, text: error.message });
        else if (!data.session)
          setMessage({ error: false, text: "Check your email to confirm your account." });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: redirect,
        });
        setMessage(
          error
            ? { error: true, text: error.message }
            : { error: false, text: "If that account exists, a reset link is on its way." },
        );
      }
    } catch {
      setMessage({ error: true, text: "We couldn't reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <CenteredCard title={copy[mode].title}>
      <form onSubmit={submit} className="space-y-4">
        <FormField label="Email">
          <Input name="email" type="email" autoComplete="email" required />
        </FormField>
        {mode !== "reset" && (
          <FormField label="Password">
            <Input
              name="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              minLength={mode === "signup" ? 10 : undefined}
              required
            />
          </FormField>
        )}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Please wait..." : copy[mode].button}
        </Button>
        {message && (
          <p
            role={message.error ? "alert" : "status"}
            className={`text-sm font-semibold ${message.error ? "text-destructive" : "text-primary"}`}
          >
            {message.text}
          </p>
        )}
      </form>
      <div className="mt-5 flex justify-between text-sm">
        {mode === "signin" ? (
          <>
            <button type="button" className="text-primary" onClick={() => change("signup")}>
              Create an account
            </button>
            <button type="button" className="text-primary" onClick={() => change("reset")}>
              Forgot password?
            </button>
          </>
        ) : (
          <button type="button" className="text-primary" onClick={() => change("signin")}>
            Back to sign in
          </button>
        )}
      </div>
    </CenteredCard>
  );
}

export function NewPassword({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    setBusy(true);
    const result = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (result.error) setError(result.error.message);
    else onDone();
  }

  return (
    <CenteredCard title="Choose a new password">
      <form onSubmit={submit} className="space-y-4">
        <FormField label="New password" hint="At least 10 characters">
          <Input
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={10}
            required
          />
        </FormField>
        <Button type="submit" className="w-full" disabled={busy}>
          Save password
        </Button>
        {error && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
      </form>
    </CenteredCard>
  );
}

export function CenteredCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-deep p-5">
      <div className="w-full max-w-sm rounded-xl bg-card p-7 text-card-foreground shadow-soft">
        <p className="text-sm font-bold text-primary">Rehoboth InfoTech</p>
        <h1 className="mb-6 mt-1 text-2xl font-extrabold">{title}</h1>
        {children}
      </div>
    </main>
  );
}
