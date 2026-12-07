use leptos::prelude::*;
use leptos_router::components::A;
use crate::data::PROOF_SEALS;

#[component]
pub fn ReceiptsSection() -> impl IntoView {
    view! {
        <section
            id="receipts"
            class="relative washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
        >
            <span
                aria-hidden="true"
                class="pointer-events-none select-none hidden md:block absolute top-8 right-10 font-impact text-[11rem] leading-none text-outline-watermark"
            >
                "05"
            </span>

            <div class="relative z-20 mx-auto max-w-7xl">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1A1614]/15 pb-8 mb-14">
                    <div>
                        <div class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
                            <span class="font-jp text-base">"印"</span>
                            <span>"CHAPTER 05 · VERIFIED SEALS & PROOF"</span>
                        </div>
                        <h2 class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]">
                            "SHIPPED LEDGER"
                        </h2>
                    </div>
                    <p class="font-serif italic text-lg sm:text-xl text-[#62584F] max-w-md">
                        "Perforated bounty slips stamped against live deployments, offline pipelines, and production systems."
                    </p>
                </div>

                <div data-receipts-grid class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PROOF_SEALS.iter().map(|seal| view! {
                        <article
                            data-receipt-card
                            class="group relative receipt-perforated bg-[#EFE6D8] border-x border-[#1A1614]/18 px-6 sm:px-8 py-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#B52328]/60 hover:shadow-xl"
                        >
                            <div
                                data-receipt-stamp
                                class="pointer-events-none absolute top-6 right-6 border-2 border-[#B52328] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#B52328] uppercase"
                            >
                                {seal.stamp}
                            </div>

                            <div>
                                <div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] text-[#62584F] uppercase pb-3 border-b border-dashed border-[#1A1614]/25 pr-24">
                                    <span>{seal.no}</span>
                                    <span class="text-[#B52328] font-semibold">{seal.badge}</span>
                                </div>

                                <h3 class="mt-5 font-impact text-3xl sm:text-4xl uppercase text-[#1A1614] leading-[0.95] group-hover:text-[#B52328] transition-colors">
                                    {seal.title}
                                </h3>

                                <p class="mt-2 font-mono text-[10px] tracking-[0.16em] text-[#62584F] uppercase">
                                    {seal.venue}
                                </p>

                                <p class="mt-4 font-serif text-base sm:text-lg leading-relaxed text-[#2D2722]">
                                    {seal.summary}
                                </p>
                            </div>

                            <div class="mt-6 pt-4 border-t border-dashed border-[#1A1614]/25 flex items-center justify-between gap-4 font-mono text-xs uppercase">
                                <span class="text-[#62584F] text-[10px] tracking-[0.16em]">"STATUS · LIVE PROOF"</span>
                                {if seal.external {
                                    view! {
                                        <a
                                            href=seal.href
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#1A1614] hover:text-[#B52328] underline underline-offset-4"
                                        >
                                            <span>{format!("{} ↗", seal.built_label)}</span>
                                        </a>
                                    }.into_any()
                                } else {
                                    view! {
                                        <A
                                            href=seal.href
                                            attr:class="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#B52328] hover:underline underline-offset-4"
                                        >
                                            <span>{format!("{} →", seal.built_label)}</span>
                                        </A>
                                    }.into_any()
                                }}
                            </div>
                        </article>
                    }).collect_view()}
                </div>
            </div>
        </section>
    }
}
