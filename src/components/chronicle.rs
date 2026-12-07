use leptos::prelude::*;
use crate::components::artifacts::StrawKasaArtifact;
use crate::data::{QUEST_LOG, SITE_CONFIG};

#[component]
pub fn ChronicleSection() -> impl IntoView {
    view! {
        <section
            id="story"
            class="relative washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
        >
            <span
                aria-hidden="true"
                class="pointer-events-none select-none hidden md:block absolute top-8 right-10 font-impact text-[11rem] leading-none text-outline-watermark"
            >
                "04"
            </span>
            <div class="relative z-20 mx-auto max-w-7xl">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1A1614]/15 pb-8 mb-14">
                    <div>
                        <div class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
                            <span class="font-jp text-base">"第四章"</span>
                            <span>"CHAPTER 04 · PATH OF THE SHINOBI"</span>
                        </div>
                        <h2 class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]">
                            "ORIGIN & BATTLEFIELD LEDGER"
                        </h2>
                    </div>
                    <div class="flex items-center gap-5">
                        <p class="font-serif italic text-lg sm:text-xl text-[#62584F] max-w-md">
                            {format!("{} · {}", SITE_CONFIG.education, SITE_CONFIG.location)}
                        </p>
                        <div data-chronicle-kasa class="hidden sm:block shrink-0">
                            <StrawKasaArtifact />
                        </div>
                    </div>
                </div>

                <div data-chronicle-top class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
                    <article
                        data-chronicle-left
                        class="md:col-span-5 relative border border-[#1A1614]/22 bg-[#EFE6D8]/80 p-7 flex flex-col justify-between"
                    >
                        <span aria-hidden="true" class="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#C98E27]" />
                        <span aria-hidden="true" class="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#C98E27]" />
                        <div>
                            <div class="flex items-center gap-3">
                                <span class="shinobi-wax-seal flex h-9 w-9 items-center justify-center rounded-full font-jp text-xs font-bold text-[#F8F2EA]">"郷"</span>
                                <span class="font-mono text-[10px] tracking-[0.2em] text-[#B52328] uppercase">"ORIGIN · JAIPUR"</span>
                            </div>
                            <h3 class="mt-4 font-impact text-3xl uppercase text-[#1A1614]">"SKIT JAIPUR · CLASS OF 2028"</h3>
                            <p class="mt-3 font-serif text-lg leading-relaxed text-[#2D2722]">
                                "Studying Computer Science & Engineering at "
                                <strong>"SKIT Jaipur"</strong>
                                " — pairing core C++, Rust, algorithms, and DevOps fundamentals directly with shipping production software."
                            </p>
                        </div>
                        <p class="mt-6 pt-3 border-t border-[#1A1614]/12 font-mono text-[10px] tracking-[0.18em] text-[#62584F] uppercase">
                            "B.TECH CSE · 2024 — 2028"
                        </p>
                    </article>

                    <article
                        data-chronicle-right
                        class="md:col-span-7 bg-[#110E0D] text-[#F8F2EA] border border-[#C98E27]/40 p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
                    >
                        <img
                            src="/tsushima/gallery/tsushima-17.jpg"
                            alt="Weathered Kasa portrait"
                            class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
                        />
                        <div class="relative z-10">
                            <span class="font-mono text-[10px] tracking-[0.22em] text-[#C98E27] uppercase">
                                "SHINOBI CREED // DISCIPLINED CRAFT"
                            </span>
                            <blockquote class="mt-5 font-serif italic text-2xl sm:text-4xl leading-snug text-[#F8F2EA]">
                                "“Build software the way great studios craft worlds: disciplined architecture underneath, tactile motion on the surface.”"
                            </blockquote>
                        </div>
                        <p class="relative z-10 mt-6 pt-3 border-t border-white/12 font-mono text-[10px] text-[#A89E91] uppercase tracking-[0.18em]">
                            "TRANSPARENT TELEMETRY · LOCAL-FIRST WHERE IT MATTERS"
                        </p>
                    </article>
                </div>

                <div data-chronicle-milestones class="relative pl-6 sm:pl-10 space-y-6">
                    <div aria-hidden="true" class="absolute top-0 bottom-0 left-2 sm:left-3.5 w-[2px] bg-[#1A1614]/15">
                        <div
                            data-chronicle-spine
                            class="h-full w-full origin-top bg-gradient-to-b from-[#B52328] via-[#C98E27] to-[#B52328]"
                        />
                    </div>

                    {QUEST_LOG.iter().enumerate().map(|(idx, entry)| view! {
                        <article
                            data-experience-row
                            class="relative border border-[#1A1614]/20 bg-[#F8F2EA] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:border-[#B52328] transition-colors"
                        >
                            <span
                                aria-hidden="true"
                                class="absolute -left-[22px] sm:-left-[33px] top-7 h-3.5 w-3.5 rotate-45 bg-[#B52328] border-2 border-[#F8F2EA]"
                            />

                            <div class="lg:col-span-4 space-y-2">
                                <div class="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase">
                                    <span class="seal-crimson px-2.5 py-0.5 font-semibold inline-flex items-center gap-1.5">
                                        {(idx == 0).then(|| view! {
                                            <span class="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        })}
                                        <span>{entry.tag}</span>
                                    </span>
                                    <span class="text-[#62584F] font-semibold">{entry.period}</span>
                                </div>
                                <p class="font-mono text-[10px] tracking-[0.16em] text-[#C98E27] uppercase font-semibold pt-1">
                                    {entry.place}
                                </p>
                            </div>

                            <div class="lg:col-span-8 space-y-3">
                                <h3 class="font-impact text-3xl sm:text-4xl uppercase text-[#1A1614] leading-[0.95]">
                                    {entry.role}
                                </h3>
                                <p class="font-serif text-base sm:text-lg text-[#2D2722] leading-relaxed">
                                    {entry.summary}
                                </p>
                                <ul class="border-t border-[#1A1614]/12 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#62584F]">
                                    {entry.deliverables.iter().map(|d| view! {
                                        <li class="flex items-start gap-2">
                                            <span class="text-[#B52328] font-bold">"◆"</span>
                                            <span>{*d}</span>
                                        </li>
                                    }).collect_view()}
                                </ul>
                            </div>
                        </article>
                    }).collect_view()}
                </div>
            </div>
        </section>
    }
}
