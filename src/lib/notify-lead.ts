import { createServerFn } from "@tanstack/react-start";
import { sendLovableEmail } from "@lovable.dev/email-js";

const NOTIFY_EMAIL = "lixdreyz@gmail.com";
const FROM_EMAIL = { name: "Rehoboth InfoTech", address: "leads@rehobothinfotech.co.tz" };

interface LeadNotification {
  name: string;
  business_name: string;
  email: string;
  phone: string;
  service_interest: string;
  message: string;
}

export const notifyNewLead = createServerFn({ method: "POST" })
  .validator((data: LeadNotification) => data)
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) {
      console.error("[notify-lead] LOVABLE_API_KEY is not set — skipping lead notification email.");
      return { sent: false };
    }

    await sendLovableEmail(
      {
        to: NOTIFY_EMAIL,
        from: FROM_EMAIL,
        reply_to: data.email,
        subject: `New free consultation request — ${data.business_name}`,
        purpose: "transactional",
        idempotency_key: `lead-${data.email}-${Date.now()}`,
        text: [
          `New free consultation request from the Rehoboth InfoTech website.`,
          ``,
          `Name: ${data.name}`,
          `Business: ${data.business_name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Service interested in: ${data.service_interest}`,
          ``,
          `Message:`,
          data.message,
        ].join("\n"),
        html: `
          <h2>New free consultation request</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Business:</strong> ${escapeHtml(data.business_name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
          <p><strong>Service interested in:</strong> ${escapeHtml(data.service_interest)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>
        `,
      },
      { apiKey },
    );

    return { sent: true };
  });

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!,
  );
}
