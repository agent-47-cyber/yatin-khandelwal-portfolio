use leptos::prelude::*;
use crate::components::artifacts::StrawKasaArtifact;
use crate::data::{MOMENTS_GALLERY, QUEST_LOG, SITE_CONFIG};

#[component]
pub fn ChronicleSection() -> impl IntoView {
    view! {
        <section
            id="story"
            class="washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
        >
            <div class="relative z-20 mx-auto max-w-7xl">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1A1614]/15 pb-8 mb-14">
                    <div>
                        <div class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
                            <span class="font-jp text-base">"第四章"</span>
                            <span>"CHAPTER 04 · THE CHRONICLE"</span>
                        </div>
                        <h2 class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]">
                            "THE AUTHOR & PATH"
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

                <div data-chronicle-top class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
                    <article
                        data-chronicle-left
                        class="md:col-span-5 border border-[#1A1614]/18 bg-[#EFE6D8]/65 p-7 flex flex-col justify-between"
                    >
                        <div>
                            <span class="font-impact text-5xl text-[#B52328] leading-none">"1"</span>
                            <h3 class="mt-3 font-impact text-3xl uppercase text-[#1A1614]">"JAIPUR"</h3>
                            <p class="mt-3 font-serif text-lg leading-relaxed text-[#2D2722]">
                                "I study Computer Science & Engineering at "
                                <strong>"SKIT Jaipur"</strong>
                                " (Class of 2028) — pairing core C++, Rust, algorithms, and DevOps fundamentals directly with shipping real software."
                            </p>
                        </div>
                        <p class="mt-6 font-mono text-[10px] tracking-[0.18em] text-[#62584F] uppercase">
                            "SKIT JAIPUR · B.TECH CSE 2024–2028"
                        </p>
                    </article>

                    <article
                        data-chronicle-right
                        class="md:col-span-7 bg-[#110E0D] text-[#F8F2EA] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
                    >
                        <img
                            src="/tsushima/gallery/tsushima-17.jpg"
                            alt="Weathered Kasa portrait"
                            class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
                        />
                        <div class="relative z-10">
                            <span class="font-mono text-xs tracking-[0.2em] text-[#B52328] uppercase">
                                "2 · CODE PHILOSOPHY"
                            </span>
                            <blockquote class="mt-5 font-serif italic text-2xl sm:text-4xl leading-snug text-[#F8F2EA]">
                                "“Build software the way great studios craft worlds: disciplined architecture underneath, tactile motion on the surface.”"
                            </blockquote>
                        </div>
                        <p class="relative z-10 mt-6 font-mono text-xs text-[#A89E91] uppercase tracking-[0.16em]">
                            "TRANSPARENT TELEMETRY · LOCAL-FIRST WHERE IT MATTERS"
                        </p>
                    </article>
                </div>

                <div data-chronicle-milestones class="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {QUEST_LOG.iter().enumerate().map(|(idx, entry)| view! {
                        <article
                            data-chronicle-milestone
                            class="md:col-span-4 border border-[#1A1614]/18 bg-[#F8F2EA] p-6 flex flex-col justify-between space-y-4"
                        >
                            <div>
                                <div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase mb-3">
                                    <span class="seal-crimson px-2 py-0.5 font-semibold">
                                        {format!("{} · {}", idx + 3, entry.tag)}
                                    </span>
                                    <span class="text-[#62584F]">{entry.period}</span>
                                </div>
                                <h3 class="font-impact text-2xl uppercase text-[#1A1614] leading-tight">
                                    {entry.role}
                                </h3>
                                <p class="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#62584F] uppercase">
                                    {entry.place}
                                </p>
                                <p class="mt-3 font-serif text-base text-[#2D2722] leading-relaxed">
                                    {entry.summary}
                                </p>
                            </div>

                            <ul class="border-t border-[#1A1614]/12 pt-3 space-y-1.5 text-xs text-[#62584F]">
                                {entry.deliverables.iter().map(|d| view! {
                                    <li class="flex items-start gap-2">
                                        <span class="text-[#B52328] font-bold">"·"</span>
                                        <span>{*d}</span>
                                    </li>
                                }).collect_view()}
                            </ul>
                        </article>
                    }).collect_view()}
                </div>

                <div data-moments-strip class="mt-16 pt-10 border-t border-[#1A1614]/15">
                    <div class="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                        <h3 class="font-impact text-3xl uppercase text-[#1A1614]">
                            "OFF THE PAGE · HACKATHONS & BUILDS"
                        </h3>
                        <span class="font-mono text-[10px] tracking-[0.18em] text-[#62584F] uppercase">
                            "JAIPUR · AMIHACKS · CLOUDFLARE EDGE · OPEN SOURCE"
                        </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {MOMENTS_GALLERY.iter().map(|m| view! {
                            <figure
                                data-moment-tile
                                class="group border border-[#1A1614]/18 bg-[#F8F2EA] p-2.5"
                            >
                                <div class="aspect-[4/3] overflow-hidden bg-[#110E0D]">
                                    <img
                                        src=m.src
                                        alt=m.caption
                                        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <figcaption class="pt-3 pb-1 px-1 space-y-1">
                                    <span class="block font-mono text-[9px] tracking-[0.18em] text-[#B52328] uppercase">
                                        {m.tag}
                                    </span>
                                    <span class="block font-serif text-sm text-[#1A1614]">
                                        {m.caption}
                                    </span>
                                </figcaption>
                            </figure>
                        }).collect_view()}
                    </div>
                </div>
            </div>
        </section>
    }
}
