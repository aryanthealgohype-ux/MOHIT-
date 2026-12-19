"use client";

import { Button, FieldError, Form, Input, Label, ListBox, Select, Spinner, TextArea, TextField } from "@heroui/react";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { contact, copyrightYear, nav, projectTypes } from "@/content/profile";
import { EMAIL_PATTERN } from "@/lib/contact";
import { SocialIcon } from "./SocialIcon";
import { SocialLink } from "./SocialLink";
import { Lines, SectionLabel } from "./ui";

const footerSocials = [
  { name: "Instagram", href: contact.instagram },
  { name: "LinkedIn", href: contact.linkedin },
  { name: "YouTube", href: contact.youtube },
] as const;

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

const label = "eyebrow !text-stone";
const error = "mt-2 text-xs !text-[#b03a1a]";

export default function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [confirmed, setConfirmed] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => null);
      if (res.ok) {
        setConfirmed(!!body?.confirmed);
        return setStatus({ state: "sent" });
      }
      setStatus({ state: "error", message: body?.error ?? "Your message could not be sent. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Network problem. Your message was not sent." });
    }
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#fdf3e7] pt-16 text-ink md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_35%_at_0%_10%,rgb(250_180_140/0.4),transparent_70%),radial-gradient(45%_40%_at_100%_45%,rgb(245_200_120/0.35),transparent_70%),radial-gradient(40%_25%_at_30%_100%,rgb(238_150_175/0.25),transparent_70%)]"
      />
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <SectionLabel n="10">Contact &amp; Collaboration</SectionLabel>
          <h2 className="display text-6xl md:text-8xl">
            <Lines lines={["Have a story", <em key="e" className="bg-gradient-to-r from-[#a23f55] via-[#c4603c] to-[#a8802f] bg-clip-text pr-[0.12em] text-transparent">worth telling?</em>]} />
          </h2>
          <p className="display mt-8 text-2xl md:text-3xl">Let&apos;s create something meaningful together.</p>
          <a href="#project-form" className="eyebrow mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-gradient-to-r from-[#a23f55] via-[#b8563a] to-[#96682a] px-8 text-white shadow-[0_20px_50px_-18px_rgba(162,63,85,0.7)] transition hover:-translate-y-1">
            Start a Project <ArrowRight className="size-4" />
          </a>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            <SocialLink href={contact.email && `mailto:${contact.email}`} label="Email Mohit" />
            <SocialLink href={contact.instagram} label="Instagram" />
            <SocialLink href={contact.linkedin} label="LinkedIn" />
            <SocialLink href={contact.youtube} label="YouTube" />
          </div>
        </div>

        <div id="project-form" className="scroll-mt-24 rounded-[2rem] border border-white bg-white/75 p-6 shadow-[0_50px_100px_-45px_rgba(150,90,45,0.55)] backdrop-blur md:p-10">
          {status.state === "sent" ? (
            <div role="status" className="rounded-2xl border border-champagne/50 p-10">
              <Check className="size-8 text-bronze" />
              <p className="display mt-6 text-4xl">Message sent.</p>
              <p className="mt-3 text-sm text-stone">Thank you. Your enquiry has been delivered.{confirmed && " A confirmation is on its way to your inbox."}</p>
              <Button variant="ghost" className="eyebrow mt-8 rounded-full border border-ink/30 text-ink" onPress={() => setStatus({ state: "idle" })}>
                Send another
              </Button>
            </div>
          ) : (
            <Form className="grid gap-8 sm:grid-cols-2" onSubmit={onSubmit}>
              <TextField name="name" isRequired maxLength={100} validate={(v) => (v.trim() ? null : "Please enter your name.")}>
                <Label className={label}>Name</Label>
                <Input className="field" autoComplete="name" />
                <FieldError className={error} />
              </TextField>
              <TextField name="email" type="email" isRequired maxLength={200} validate={(v) => (EMAIL_PATTERN.test(v) ? null : "Please enter a valid email address.")}>
                <Label className={label}>Email</Label>
                <Input className="field" autoComplete="email" />
                <FieldError className={error} />
              </TextField>
              <Select name="projectType" isRequired placeholder="Choose one">
                <Label className={label}>Project type</Label>
                <Select.Trigger className="field !min-h-9">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <FieldError className={error} />
                <Select.Popover>
                  <ListBox>
                    {projectTypes.map((t) => (
                      <ListBox.Item key={t} id={t} textValue={t}>
                        {t}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
              <TextField name="budget" maxLength={100}>
                <Label className={label}>Budget (optional)</Label>
                <Input className="field" />
              </TextField>
              <TextField
                name="message"
                isRequired
                maxLength={4000}
                className="sm:col-span-2"
                validate={(v) => (v.trim().length >= 10 ? null : "Please write at least 10 characters.")}
              >
                <Label className={label}>Message</Label>
                <TextArea className="field" rows={4} />
                <FieldError className={error} />
              </TextField>
              {/* honeypot */}
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  isPending={status.state === "sending"}
                  className="eyebrow h-14 w-full rounded-full bg-[#96492a] text-white hover:bg-[#6b3a1f] sm:w-auto sm:px-10"
                >
                  {({ isPending }) => (
                    <>
                      {isPending && <Spinner color="current" size="sm" />}
                      {isPending ? "Sending…" : "Send enquiry"}
                    </>
                  )}
                </Button>
                {status.state === "error" && (
                  <p role="alert" className="mt-5 border-l-2 border-[#b03a1a] pl-4 text-sm text-[#b03a1a]">
                    {status.message}
                  </p>
                )}
              </div>
            </Form>
          )}
        </div>
      </div>

      <footer className="relative mt-16 border-t border-[#a4532f]/20 bg-gradient-to-b from-white/60 to-[#f9e3d0] pb-10 pt-16">
        <div className="mx-auto max-w-[1600px] px-5 text-center md:px-10">
          <p aria-hidden className="text-2xl text-[#c46a3c]">✦</p>
          <p className="display mt-4 bg-gradient-to-r from-[#6b3a1f] via-[#c4603c] to-[#96682a] bg-clip-text pb-2 text-[clamp(3rem,11.5vw,11.5rem)] uppercase text-transparent">
            Mohit Anand
          </p>
          <p className="display mt-4 text-2xl italic md:text-3xl">Creative Producer · Visual Storyteller</p>
          <p className="mt-2 text-sm text-stone">Delhi NCR, India</p>
          <ul className="mt-8 flex justify-center gap-4">
            {footerSocials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="grid size-12 place-items-center rounded-full border border-[#a4532f]/25 bg-white/70 text-[#96492a] transition hover:-translate-y-0.5 hover:border-[#96492a] hover:bg-[#96492a] hover:text-white"
                  >
                    <SocialIcon name={s.name} className="size-5" />
                  </a>
                </li>
              ))}
          </ul>
          <nav aria-label="Footer" className="mt-10 flex flex-wrap justify-center gap-3">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="eyebrow rounded-full border border-[#a4532f]/25 bg-white/70 px-5 py-3 transition hover:-translate-y-0.5 hover:border-[#96492a] hover:bg-[#96492a] hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#a4532f]/20 pt-6 text-xs text-stone sm:flex-row">
            <p>© {copyrightYear} Mohit Anand. All rights reserved.</p>
            <a href="#top" className="eyebrow py-2 hover:text-[#96492a]">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
