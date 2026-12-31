import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, LogOut } from "lucide-react";

import { Leads } from "@/components/admin/leads";
import { Projects } from "@/components/admin/projects";
import { Settings } from "@/components/admin/settings";
import { Loading } from "@/components/admin/shared";
import { CenteredCard, NewPassword, SignIn } from "@/components/admin/sign-in";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin | Rehoboth InfoTech" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type User = { id: string; email: string };

/** The database enforces who can read and change data. These checks only choose what to show. */
function AdminPage() {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [recovering, setRecovering] = useState(() =>
    window.location.hash.includes("type=recovery"),
  );

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
      if (event === "SIGNED_OUT") queryClient.removeQueries({ queryKey: ["admin"] });
      setUser(session ? { id: session.user.id, email: session.user.email ?? "" } : null);
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  const access = useQuery({
    queryKey: ["admin", "access", user?.id],
    enabled: !!user,
    retry: 1,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("is_admin");
      if (error?.code === "PGRST202") return "not-set-up" as const;
      if (error) throw error;
      return data ? ("allowed" as const) : ("denied" as const);
    },
  });

  if (user === undefined)
    return (
      <CenteredCard title="Admin">
        <Loading />
      </CenteredCard>
    );
  if (!user) return <SignIn />;
  if (recovering) return <NewPassword onDone={() => setRecovering(false)} />;

  const signOut = () => void supabase.auth.signOut();

  if (access.data !== "allowed") {
    return (
      <CenteredCard title="Admin">
        {access.isPending ? (
          <Loading />
        ) : (
          <div className="space-y-4 text-sm leading-6">
            <p role="alert">
              {access.isError
                ? "We couldn't check your access. Please try again."
                : access.data === "not-set-up"
                  ? "The admin database update hasn't been run yet."
                  : "This account doesn't have admin access yet."}
            </p>
            <p className="break-words text-muted-foreground">Signed in as {user.email}</p>
            <div className="flex gap-2">
              <Button onClick={() => void access.refetch()} disabled={access.isFetching}>
                Check again
              </Button>
              <Button variant="outline" onClick={signOut}>
                Sign out
              </Button>
            </div>
          </div>
        )}
      </CenteredCard>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-deep text-primary-foreground">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <h1 className="font-extrabold">Rehoboth InfoTech Admin</h1>
            <p className="truncate text-xs text-primary-foreground/70">{user.email}</p>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button asChild variant="ghost" size="sm">
              <a href="/" target="_blank" rel="noreferrer">
                <ExternalLink /> <span className="max-sm:sr-only">View website</span>
              </a>
            </Button>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut /> <span className="max-sm:sr-only">Sign out</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8">
        <Tabs defaultValue="enquiries">
          <TabsList className="mb-6">
            <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="settings">Prices & contact</TabsTrigger>
          </TabsList>
          <TabsContent value="enquiries">
            <Leads />
          </TabsContent>
          <TabsContent value="portfolio">
            <Projects />
          </TabsContent>
          <TabsContent value="settings">
            <Settings />
          </TabsContent>
        </Tabs>
      </main>
      <Toaster richColors position="bottom-left" />
    </div>
  );
}
