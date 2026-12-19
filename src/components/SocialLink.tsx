import { ArrowUpRight } from "lucide-react";
import { isSocialName, SocialIcon } from "./SocialIcon";

/** Renders a real link when the URL is set, otherwise a clearly marked placeholder (not clickable). */
export function SocialLink({ href, label }: { href: string; label: string }) {
  const base = "eyebrow inline-flex min-h-11 items-center gap-2 border-b";
  if (!href)
    return (
      <span className={`${base} border-dashed border-current/40`}>
        {label} <span className="normal-case tracking-normal opacity-70">(link to be added)</span>
      </span>
    );
  return (
    <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={`${base} border-current hover:opacity-70`}>
      {isSocialName(label) && <SocialIcon name={label} />}
      {label} <ArrowUpRight className="size-4" />
    </a>
  );
}
