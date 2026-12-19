import { contact, projectTypes } from "@/content/profile";
import { EMAIL_PATTERN } from "@/lib/contact";

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Sends one plain-text email through Resend. Returns false (and logs why) if it was not accepted. */
async function sendEmail(key: string, mail: { from: string; to: string; reply_to: string; subject: string; text: string }) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(mail),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Resend rejected the email:", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Resend could not be reached:", error);
    return false;
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Invalid request.");

  const text = (key: string, max: number) => (typeof body[key] === "string" ? body[key].trim().slice(0, max) : "");
  const message = {
    name: text("name", 100),
    email: text("email", 200),
    projectType: text("projectType", 60),
    budget: text("budget", 100),
    message: text("message", 4000),
  };

  if (text("company", 200)) return fail(400, "Invalid request.");
  if (!message.name || !EMAIL_PATTERN.test(message.email) || !projectTypes.includes(message.projectType) || message.message.length < 10)
    return fail(422, "Please check the highlighted fields and try again.");

  const key = process.env.RESEND_API_KEY;
  if (!key) return fail(503, "The contact form is not connected yet, so your message was not sent.");

  // A sender on a domain verified in Resend. Without one, Resend only delivers to the account owner's own address.
  const verifiedFrom = process.env.CONTACT_FROM_EMAIL;
  const from = verifiedFrom || "Website enquiry <onboarding@resend.dev>";
  const inbox = process.env.CONTACT_TO_EMAIL || contact.email;

  const delivered = await sendEmail(key, {
    from,
    to: inbox,
    reply_to: message.email,
    subject: `New enquiry: ${message.projectType} from ${message.name.replace(/\s+/g, " ")}`,
    text: [
      `Name: ${message.name}`,
      `Email: ${message.email}`,
      `Project type: ${message.projectType}`,
      `Budget: ${message.budget || "Not given"}`,
      "",
      message.message,
    ].join("\n"),
  });
  if (!delivered) return fail(502, "Your message could not be sent. Please try again later.");

  // The visitor's acknowledgement. It repeats nothing they typed, so the form cannot be used to mail others custom text.
  const confirmed =
    !!verifiedFrom &&
    (await sendEmail(key, {
      from: verifiedFrom,
      to: message.email,
      reply_to: inbox,
      subject: "Your enquiry has reached Mohit Anand",
      text: "Hello,\n\nThank you for getting in touch. Your enquiry has been received and I will reply soon.\n\nMohit Anand",
    }));

  return Response.json({ ok: true, confirmed });
}
