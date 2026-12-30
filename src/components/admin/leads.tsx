import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { LEAD_STATUSES, leadsToCsv, toWhatsAppNumber, type LeadRow } from "@/lib/lead-tools";
import { whatsappLink } from "@/lib/site-settings";
import { ConfirmDelete, FormField, LoadError, Loading, selectClass } from "./shared";

const KEY = ["admin", "leads"];
const LIMIT = 1000;

const statusStyle: Record<string, string> = {
  new: "bg-coral/15 text-foreground",
  contacted: "bg-primary/10 text-primary",
  qualified: "bg-primary text-primary-foreground",
  closed: "bg-muted text-muted-foreground",
};

const formatDate = (value: string) =>
  new Date(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

export function Leads() {
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const result = await supabase
        .from("contact_leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(LIMIT);
      if (result.error) throw result.error;
      return result.data;
    },
  });

  if (isPending) return <Loading />;
  if (isError) return <LoadError what="enquiries" onRetry={() => void refetch()} />;

  const term = search.trim().toLowerCase();
  const visible = data.filter(
    (lead) =>
      (status === "all" || lead.status === status) &&
      [lead.name, lead.business_name, lead.email, lead.phone, lead.service_interest, lead.message]
        .join(" ")
        .toLowerCase()
        .includes(term),
  );
  const open = data.find((lead) => lead.id === openId);

  function download() {
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", leadsToCsv(visible)], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section>
      <div className="flex flex-wrap gap-2">
        {["all", ...LEAD_STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={status === s}
            onClick={() => setStatus(s)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${status === s ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}
          >
            {s} ({s === "all" ? data.length : data.filter((lead) => lead.status === s).length})
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <Input
          type="search"
          aria-label="Search enquiries"
          placeholder="Search name, business, phone, message..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-card"
        />
        <Button variant="outline" onClick={download} disabled={visible.length === 0}>
          <Download /> <span className="max-sm:sr-only">Download</span>
        </Button>
      </div>
      {data.length === LIMIT && (
        <p className="mt-3 text-sm text-muted-foreground">Showing the newest {LIMIT} enquiries.</p>
      )}
      <ul className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {visible.map((lead) => (
          <li key={lead.id}>
            <button
              type="button"
              onClick={() => setOpenId(lead.id)}
              className="grid w-full gap-1 px-5 py-4 text-left hover:bg-muted sm:grid-cols-[1fr_1fr_6rem] sm:items-center sm:gap-4"
            >
              <span className="min-w-0">
                <span className="block truncate font-bold">{lead.name}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {lead.business_name}
                </span>
              </span>
              <span className="min-w-0 text-sm">
                <span className="block truncate">{lead.service_interest}</span>
                <span className="block text-muted-foreground">{formatDate(lead.created_at)}</span>
              </span>
              <Status value={lead.status} />
            </button>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="px-5 py-12 text-center text-sm text-muted-foreground">
            {data.length === 0
              ? "No enquiries yet. They will appear here when someone uses your contact form."
              : "No enquiries match your search."}
          </li>
        )}
      </ul>
      <Sheet open={!!open} onOpenChange={(isOpen) => !isOpen && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {open && <LeadDetails key={open.id} lead={open} onClose={() => setOpenId(null)} />}
        </SheetContent>
      </Sheet>
    </section>
  );
}

function Status({ value }: { value: string }) {
  return (
    <span
      className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyle[value] ?? "bg-muted"}`}
    >
      {value}
    </span>
  );
}

function LeadDetails({ lead, onClose }: { lead: LeadRow; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState(lead.admin_notes ?? "");

  const save = useMutation({
    mutationFn: async (change: { status?: string; admin_notes?: string | null }) => {
      // Reading the row back turns "nothing was updated" into an error.
      const { data, error } = await supabase
        .from("contact_leads")
        .update(change)
        .eq("id", lead.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<LeadRow[]>(KEY, (rows) =>
        rows?.map((row) => (row.id === updated.id ? updated : row)),
      );
      toast.success("Saved");
    },
    onError: () => toast.error("Couldn't save. Please try again."),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("contact_leads")
        .delete()
        .eq("id", lead.id)
        .select("id")
        .single();
      if (error) throw error;
    },
    onSuccess: () => {
      onClose();
      queryClient.setQueryData<LeadRow[]>(KEY, (rows) => rows?.filter((r) => r.id !== lead.id));
      toast.success("Enquiry deleted");
    },
    onError: () => toast.error("Couldn't delete. Please try again."),
  });

  const greeting = `Hello ${lead.name}, thank you for contacting Rehoboth InfoTech about ${lead.service_interest}.`;

  return (
    <div className="space-y-6">
      <div>
        <SheetTitle className="pr-8 text-2xl font-extrabold">{lead.name}</SheetTitle>
        <SheetDescription>
          {lead.business_name} · {formatDate(lead.created_at)}
        </SheetDescription>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Button asChild>
          <a
            href={whatsappLink(toWhatsAppNumber(lead.phone), greeting)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle /> WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
            <Phone /> Call
          </a>
        </Button>
        <Button asChild variant="outline">
          <a
            href={`mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent("Your enquiry to Rehoboth InfoTech")}&body=${encodeURIComponent(greeting)}`}
          >
            <Mail /> Email
          </a>
        </Button>
      </div>
      <dl className="grid gap-3 text-sm">
        {[
          ["Phone", lead.phone],
          ["Email", lead.email],
          ["Service", lead.service_interest],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="break-words font-semibold">{value}</dd>
          </div>
        ))}
        <div>
          <dt className="text-muted-foreground">Message</dt>
          <dd className="mt-1 whitespace-pre-wrap break-words rounded-lg bg-muted p-4 leading-6">
            {lead.message}
          </dd>
        </div>
      </dl>
      <FormField label="Status">
        <select
          className={`${selectClass} capitalize`}
          value={lead.status}
          disabled={save.isPending}
          onChange={(e) => save.mutate({ status: e.target.value })}
        >
          {LEAD_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </FormField>
      <div>
        <FormField label="Private notes" hint="Only admins can see these.">
          <Textarea
            rows={4}
            maxLength={5000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </FormField>
        <Button
          className="mt-3"
          disabled={save.isPending || notes === (lead.admin_notes ?? "")}
          onClick={() => save.mutate({ admin_notes: notes || null })}
        >
          Save notes
        </Button>
      </div>
      <ConfirmDelete title="Delete this enquiry?" onConfirm={() => remove.mutate()}>
        <Button variant="ghost" className="text-destructive" disabled={remove.isPending}>
          <Trash2 /> Delete enquiry
        </Button>
      </ConfirmDelete>
    </div>
  );
}
