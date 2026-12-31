import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { ConfirmDelete, FormField, LoadError, Loading, selectClass } from "./shared";

type Project = Tables<"portfolio_projects">;

const KEY = ["admin", "projects"];
const CATEGORIES = ["Websites", "Systems", "E-commerce"] as const;

const projectSchema = z.object({
  business_name: z.string().trim().min(2, "Enter at least 2 characters").max(150),
  category: z.enum(CATEGORIES),
  project_type: z.string().trim().min(2, "Enter at least 2 characters").max(100),
  result: z.string().trim().min(10, "Enter at least 10 characters").max(500),
  project_url: z
    .string()
    .trim()
    .refine((v) => v === "" || (/^https?:\/\//i.test(v) && URL.canParse(v)), {
      message: "Enter a full link starting with https://",
    })
    .transform((v) => v || null),
  display_order: z.coerce.number().int("Use a whole number").min(0).max(9999),
});

export function Projects() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  const refresh = () => queryClient.invalidateQueries({ queryKey: KEY });

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const result = await supabase
        .from("portfolio_projects")
        .select("*")
        .order("display_order")
        .order("created_at");
      if (result.error) throw result.error;
      return result.data;
    },
  });

  const publish = useMutation({
    mutationFn: async ({ id, is_published }: { id: string; is_published: boolean }) => {
      const { error } = await supabase
        .from("portfolio_projects")
        .update({ is_published })
        .eq("id", id)
        .select("id")
        .single();
      if (error) throw error;
      return is_published;
    },
    onSuccess: (shown) => toast.success(shown ? "Now on your website" : "Hidden from your website"),
    onError: () => toast.error("Couldn't save. Please try again."),
    onSettled: refresh,
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("portfolio_projects")
        .delete()
        .eq("id", id)
        .select("id")
        .single();
      if (error) throw error;
    },
    onSuccess: () => toast.success("Project deleted"),
    onError: () => toast.error("Couldn't delete. Please try again."),
    onSettled: refresh,
  });

  if (isPending) return <Loading />;
  if (isError) return <LoadError what="projects" onRetry={() => void refetch()} />;

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {data.filter((p) => p.is_published).length} of {data.length} shown on your website
        </p>
        <Button onClick={() => setEditing("new")}>
          <Plus /> Add project
        </Button>
      </div>
      <ul className="mt-5 divide-y divide-border rounded-xl border border-border bg-card">
        {data.map((project) => (
          <li key={project.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <div className="min-w-0 flex-1 basis-60">
              <p className="font-bold">{project.business_name}</p>
              <p className="text-sm text-muted-foreground">
                {project.category} · {project.project_type}
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Switch
                checked={project.is_published}
                disabled={publish.isPending}
                onCheckedChange={(is_published) => publish.mutate({ id: project.id, is_published })}
              />
              {project.is_published ? "Shown" : "Hidden"}
            </label>
            <div className="flex">
              {project.project_url && (
                <Button asChild variant="ghost" size="icon">
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.business_name}`}
                  >
                    <ExternalLink />
                  </a>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit ${project.business_name}`}
                onClick={() => setEditing(project)}
              >
                <Pencil />
              </Button>
              <ConfirmDelete
                title={`Delete ${project.business_name}?`}
                onConfirm={() => remove.mutate(project.id)}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive"
                  aria-label={`Delete ${project.business_name}`}
                >
                  <Trash2 />
                </Button>
              </ConfirmDelete>
            </div>
          </li>
        ))}
        {data.length === 0 && (
          <li className="px-5 py-12 text-center text-sm text-muted-foreground">
            No projects yet. Add the first one to show your work.
          </li>
        )}
      </ul>
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          {editing && (
            <ProjectForm
              project={editing === "new" ? null : editing}
              nextOrder={Math.max(0, ...data.map((p) => p.display_order)) + 1}
              onSaved={() => {
                setEditing(null);
                void refresh();
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ProjectForm({
  project,
  nextOrder,
  onSaved,
}: {
  project: Project | null;
  nextOrder: number;
  onSaved: () => void;
}) {
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = projectSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }
    setErrors({});
    setBusy(true);
    // image_label describes the card's illustration to screen readers.
    const values = { ...parsed.data, image_label: `${parsed.data.project_type} preview` };
    const table = supabase.from("portfolio_projects");
    const { error } = project
      ? await table.update(values).eq("id", project.id).select("id").single()
      : await table.insert(values).select("id").single();
    setBusy(false);
    if (error) {
      toast.error("Couldn't save. Please try again.");
      return;
    }
    toast.success(project ? "Project saved" : "Project added. Switch it on to show it.");
    onSaved();
  }

  return (
    <>
      <div>
        <DialogTitle>{project ? "Edit project" : "Add project"}</DialogTitle>
        <DialogDescription>
          {project ? "Changes appear on your website." : "New projects start hidden."}
        </DialogDescription>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <FormField label="Business name" error={errors["business_name"]?.[0]}>
          <Input name="business_name" defaultValue={project?.business_name} required />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Category">
            <select name="category" defaultValue={project?.category} className={selectClass}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </FormField>
          <FormField
            label="Position"
            hint="Lower numbers come first"
            error={errors["display_order"]?.[0]}
          >
            <Input
              name="display_order"
              type="number"
              min={0}
              defaultValue={project?.display_order ?? nextOrder}
              required
            />
          </FormField>
        </div>
        <FormField label="What you built" error={errors["project_type"]?.[0]}>
          <Input
            name="project_type"
            placeholder="Custom Booking System"
            defaultValue={project?.project_type}
            required
          />
        </FormField>
        <FormField label="Result for the client" error={errors["result"]?.[0]}>
          <Textarea
            name="result"
            rows={3}
            maxLength={500}
            defaultValue={project?.result}
            required
          />
        </FormField>
        <FormField label="Website link (optional)" error={errors["project_url"]?.[0]}>
          <Input
            name="project_url"
            placeholder="https://"
            defaultValue={project?.project_url ?? ""}
          />
        </FormField>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Saving..." : "Save project"}
        </Button>
      </form>
    </>
  );
}
