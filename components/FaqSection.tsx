import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/sunesis-content";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative border-t border-black/[0.07] bg-[#FAF8F5] dark:border-white/[0.06] dark:bg-[#0A0A0A] py-24 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B47814] dark:text-[#E5A93C]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#121212] dark:text-[#F5F5F5] sm:text-5xl"
          >
            Everything About Sunesis Media
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Quick answers about our studio, photography and 4K video production services, remote editing workflow, and booking process.
          </p>
        </div>

        <div className="mt-12 divide-y divide-black/[0.08] dark:divide-white/[0.08] rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx < 2}
              className="group px-6 py-5 sm:px-8 sm:py-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#121212] dark:text-[#F5F5F5] sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[#B47814] dark:text-[#E5A93C] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
