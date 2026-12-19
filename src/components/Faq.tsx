import { faqs } from "@/lib/seo";

export default function Faq() {
  return (
    <section id="faq" className="bg-[linear-gradient(180deg,#fbf5ec,#fdf3e7)] py-16 text-ink md:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="display text-center text-4xl md:text-6xl">
          Questions, <em className="text-bronze">answered.</em>
        </h2>
        {/* native details: every answer is in the page for search engines, no script needed */}
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white bg-white/75 px-6 shadow-[0_20px_40px_-30px_rgb(150_98_42/0.6)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="display text-2xl">{f.q}</h3>
                <span aria-hidden className="text-2xl text-bronze transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-stone">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
