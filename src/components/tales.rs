use leptos::prelude::*;
use leptos_router::components::A;
use crate::components::artifacts::{
    GitHubMark, KatanaDividerArtifact, KunaiTrioArtifact, MakimonoScrollArtifact,
};
use crate::data::{MAIN_MISSIONS, SIDE_QUESTS};

#[component]
pub fn TalesSection() -> impl IntoView {
    let (active_stance, set_active_stance) = signal("ALL");
    let stances = &[
        ("ALL", "ALL TALES"),
        ("LOCAL AI", "GHOST AI"),
        ("SYSTEMS", "CIVIC SYSTEMS"),
        ("EDGE WEB", "EDGE COMMERCE"),
    ];

    view! {
        <section
            id="work"
            class="washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
        >
            <div class="relative z-20 mx-auto max-w-7xl">
                <div
                    data-tales-header
                    class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 relative"
                >
                    <div>
                        <div
                            data-tales-kanji
                            class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3"
                        >
                            <span class="font-jp text-base">"第二章"</span>
                            <span>"CHAPTER 02 · SHINOBI DOSSIERS"</span>
                        </div>
                        <div class="overflow-hidden">
                            <h2
                                data-tales-title
                                class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]"
                            >
                                "TALES FORGED IN PRODUCTION"
                            </h2>
                        </div>
                    </div>

                    <div class="space-y-3 max-w-md">
                        <div data-tales-scroll>
                            <MakimonoScrollArtifact />
                        </div>
                        <p class="font-serif italic text-lg sm:text-xl text-[#62584F]">
                            "Filter by engineering stance or unroll any scroll to inspect live architecture and real product captures."
                        </p>
                    </div>

                    <div
                        data-tales-rule
                        class="absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-[#1A1614]/18"
                    />
                </div>

                <div class="mb-12 flex flex-wrap items-center gap-2.5">
                    {stances.iter().map(|(key, label)| {
                        let k = *key;
                        let is_selected = move || active_stance.get() == k;
                        view! {
                            <button
                                type="button"
                                on:click=move |_| set_active_stance.set(k)
                                class=move || format!(
                                    "inline-flex items-center gap-2 px-4 py-2 font-mono text-[10px] tracking-[0.2em] uppercase border transition-all cursor-pointer {}",
                                    if is_selected() {
                                        "bg-[#110E0D] text-[#F8F2EA] border-[#C98E27] shadow-md"
                                    } else {
                                        "bg-[#EFE6D8]/70 text-[#1A1614]/80 border-[#1A1614]/20 hover:border-[#B52328] hover:text-[#B52328]"
                                    }
                                )
                            >
                                <span class=move || format!(
                                    "h-1.5 w-1.5 rotate-45 {}",
                                    if is_selected() { "bg-[#B52328]" } else { "bg-[#1A1614]/35" }
                                ) />
                                <span>{*label}</span>
                            </button>
                        }
                    }).collect_view()}
                </div>

                <div class="space-y-12 sm:space-y-16">
                    {MAIN_MISSIONS.iter().enumerate().map(|(idx, mission)| {
                        let reversed = idx % 2 == 1;
                        let num = format!("{:02}", idx + 1);
                        let frame_order = if reversed { "lg:order-2" } else { "" };
                        let text_order = if reversed { "lg:order-1" } else { "" };
                        let group = mission.stance_group;

                        view! {
                            <article
                                data-tale-spread
                                data-tale-card
                                class=move || {
                                    let hidden = active_stance.get() != "ALL" && active_stance.get() != group;
                                    format!(
                                        "group shinobi-dossier relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch border border-[#1A1614]/22 bg-[#EFE6D8]/80 p-4 sm:p-6 transition-all duration-300 hover:bg-[#110E0D] hover:border-[#C98E27] hover:shadow-2xl {}",
                                        if hidden { "hidden" } else { "" }
                                    )
                                }
                            >
                                <span aria-hidden="true" class="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#C98E27] transition-all duration-300 group-hover:h-7 group-hover:w-7 group-hover:border-[#B52328]" />
                                <span aria-hidden="true" class="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#C98E27] transition-all duration-300 group-hover:h-7 group-hover:w-7 group-hover:border-[#B52328]" />
                                <span aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#C98E27] transition-all duration-300 group-hover:h-7 group-hover:w-7 group-hover:border-[#B52328]" />
                                <span aria-hidden="true" class="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#C98E27] transition-all duration-300 group-hover:h-7 group-hover:w-7 group-hover:border-[#B52328]" />

                                <A
                                    href=format!("/missions/{}", mission.slug)
                                    attr:class=format!(
                                        "lg:col-span-7 relative overflow-hidden border border-[#1A1614]/30 group-hover:border-[#C98E27]/60 bg-[#110E0D] aspect-[16/10] block {frame_order}"
                                    )
                                >
                                    <div data-tale-slash-reveal class="h-full w-full overflow-hidden">
                                        <img
                                            src=mission.image
                                            alt=format!("{} — live interface preview", mission.title)
                                            data-tale-media
                                            class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                                        />
                                    </div>
                                    <div
                                        data-tale-blade-sweep
                                        aria-hidden="true"
                                        class="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#C98E27]/65 to-[#B52328]/75 blur-[1px] z-10"
                                    />
                                    <div
                                        aria-hidden="true"
                                        class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#110E0D]/55 via-transparent to-[#C98E27]/10 opacity-85 group-hover:opacity-25 transition-opacity duration-500"
                                    />
                                    <div class="absolute top-3.5 left-3.5 flex items-center gap-2 z-10">
                                        <span class="shinobi-wax-seal flex h-8 w-8 items-center justify-center rounded-full font-jp text-xs font-bold text-[#F8F2EA]">
                                            {mission.kanji_seal}
                                        </span>
                                        <span class="bg-[#110E0D]/88 border border-[#C98E27]/45 text-[#F8F2EA] px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] uppercase">
                                            {format!("{} · {}", mission.tale_code, mission.status)}
                                        </span>
                                    </div>
                                    <span class="absolute bottom-3.5 right-3.5 bg-[#110E0D]/90 border border-[#B52328] text-[#F8F2EA] px-3 py-1 font-mono text-[9px] tracking-[0.2em] uppercase translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        "UNROLL DOSSIER ↗"
                                    </span>
                                </A>

                                <div class=format!("lg:col-span-5 relative flex flex-col justify-between py-1 pr-0 sm:pr-7 space-y-5 {text_order}")>
                                    <span
                                        aria-hidden="true"
                                        class="hidden sm:block tategaki pointer-events-none select-none absolute top-1 right-0 font-jp text-xs tracking-[0.3em] text-[#B52328]/55 group-hover:text-[#C98E27]/80 transition-colors"
                                    >
                                        {mission.kanji_spine}
                                    </span>

                                    <div class="space-y-4">
                                        <div data-tale-num class="flex items-center gap-3">
                                            <span class="font-impact text-5xl leading-none text-[#B52328]">
                                                {num}
                                            </span>
                                            <div class="h-8 w-[1px] bg-[#1A1614]/20 group-hover:bg-white/20" />
                                            <div class="font-mono text-[10px] tracking-[0.18em] uppercase">
                                                <span class="block text-[#C98E27] font-semibold">{mission.badge}</span>
                                                <span class="block text-[#62584F] group-hover:text-[#A89E91] transition-colors">
                                                    {format!("{} · {}", mission.role, mission.year)}
                                                </span>
                                            </div>
                                        </div>

                                        <div data-tale-title>
                                            <A href=format!("/missions/{}", mission.slug) attr:class="block">
                                                <h3 class="font-impact text-4xl sm:text-5xl uppercase leading-[0.92] text-[#1A1614] group-hover:text-[#F8F2EA] transition-colors">
                                                    {mission.title}
                                                </h3>
                                            </A>
                                            <p class="mt-2 font-serif italic text-lg text-[#62584F] group-hover:text-[#C98E27] transition-colors">
                                                {mission.subtitle}
                                            </p>
                                        </div>

                                        <p data-tale-summary class="font-serif text-base sm:text-lg leading-relaxed text-[#2D2722] group-hover:text-[#F8F2EA]/85 transition-colors">
                                            {mission.summary}
                                        </p>

                                        <div class="flex flex-wrap gap-1.5">
                                            {mission.stack.iter().map(|tech| view! {
                                                <span data-tale-pill class="border border-[#1A1614]/20 group-hover:border-[#C98E27]/45 bg-white/35 group-hover:bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#1A1614] group-hover:text-[#F8F2EA] transition-colors">
                                                    {*tech}
                                                </span>
                                            }).collect_view()}
                                        </div>
                                    </div>

                                    <div data-tale-actions class="pt-4 border-t border-[#1A1614]/15 group-hover:border-white/15 flex flex-wrap items-center gap-4">
                                        <A
                                            href=format!("/missions/{}", mission.slug)
                                            attr:class="inline-flex items-center gap-2 bg-[#1A1614] group-hover:bg-[#B52328] text-[#F8F2EA] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors"
                                        >
                                            <span>"UNROLL CASE STUDY"</span>
                                            <span>"→"</span>
                                        </A>

                                        {mission.github_url.map(|url| view! {
                                            <a
                                                href=url
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#1A1614] group-hover:text-[#F8F2EA] hover:text-[#B52328] transition-colors"
                                            >
                                                <GitHubMark class="h-3.5 w-3.5" />
                                                <span>"GITHUB ↗"</span>
                                            </a>
                                        })}

                                        {mission.live_url.map(|url| view! {
                                            <a
                                                href=url
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="inline-flex items-center gap-1 font-mono text-[11px] uppercase font-semibold text-[#B52328] group-hover:text-[#C98E27] hover:underline transition-colors"
                                            >
                                                <span>"LIVE ↗"</span>
                                            </a>
                                        })}
                                    </div>
                                </div>
                            </article>
                        }
                    }).collect_view()}
                </div>

                <div data-tales-katana class="mt-20 mb-4">
                    <KatanaDividerArtifact />
                </div>

                <div class="mt-8 pt-10 border-t border-[#1A1614]/15">
                    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <div>
                            <h3 class="font-impact text-3xl sm:text-4xl uppercase text-[#1A1614]">
                                "ALSO ON THE SHELF · SIDE TALES"
                            </h3>
                            <span class="font-mono text-xs tracking-[0.18em] text-[#62584F] uppercase">
                                "3D WEBGL · PRIVACY UTILITY"
                            </span>
                        </div>
                        <div data-tales-kunai class="hidden sm:block">
                            <KunaiTrioArtifact />
                        </div>
                    </div>

                    <div
                        data-side-grid
                        class="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                        {SIDE_QUESTS.iter().map(|sq| view! {
                            <div
                                data-side-tale
                                class="group border border-[#1A1614]/18 bg-[#EFE6D8]/70 flex flex-col justify-between overflow-hidden"
                            >
                                <div>
                                    <div class="relative aspect-[16/10] overflow-hidden bg-[#110E0D]">
                                        <img
                                            src=sq.tsushima_bg
                                            alt=sq.title
                                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span class="absolute top-2.5 left-2.5 bg-[#110E0D]/80 text-[#F8F2EA] px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] uppercase">
                                            {sq.code}
                                        </span>
                                    </div>

                                    <div class="p-5 space-y-2">
                                        <p class="font-mono text-[10px] tracking-[0.16em] text-[#B52328] uppercase">
                                            {sq.genre}
                                        </p>
                                        <h4 class="font-impact text-2xl uppercase text-[#1A1614]">
                                            {sq.title}
                                        </h4>
                                        <p class="font-serif text-base text-[#2D2722]/90 leading-snug">
                                            {sq.summary}
                                        </p>
                                    </div>
                                </div>

                                <div class="px-5 pb-5 pt-2 flex items-center gap-4 font-mono text-[11px] uppercase border-t border-[#1A1614]/10">
                                    <a
                                        href=sq.github_url
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="text-[#1A1614] hover:text-[#B52328] underline"
                                    >
                                        "GitHub ↗"
                                    </a>
                                    {sq.live_url.map(|url| view! {
                                        <a
                                            href=url
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="text-[#B52328] font-semibold hover:underline"
                                        >
                                            "Live ↗"
                                        </a>
                                    })}
                                </div>
                            </div>
                        }).collect_view()}
                    </div>
                </div>
            </div>
        </section>
    }
}
