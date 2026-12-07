use leptos::prelude::*;
use leptos_router::components::A;
use crate::components::artifacts::{
    GitHubMark, KatanaDividerArtifact, KunaiTrioArtifact, MakimonoScrollArtifact,
};
use crate::data::{MAIN_MISSIONS, SIDE_QUESTS};

#[component]
pub fn TalesSection() -> impl IntoView {
    view! {
        <section
            id="work"
            class="washi-surface overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 border-t border-[#1A1614]/12"
        >
            <div class="relative z-20 mx-auto max-w-7xl">
                <div
                    data-tales-header
                    class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-16 relative"
                >
                    <div>
                        <div
                            data-tales-kanji
                            class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3"
                        >
                            <span class="font-jp text-base">"第二章"</span>
                            <span>"CHAPTER 02 · SELECTED TALES"</span>
                        </div>
                        <div class="overflow-hidden">
                            <h2
                                data-tales-title
                                class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#1A1614]"
                            >
                                "SHIPPED IN PRODUCTION"
                            </h2>
                        </div>
                    </div>

                    <div class="space-y-3 max-w-md">
                        <div data-tales-scroll>
                            <MakimonoScrollArtifact />
                        </div>
                        <p class="font-serif italic text-lg sm:text-xl text-[#62584F]">
                            "Four flagship builds across local AI, civic telemetry, developer intelligence, and Cloudflare edge commerce."
                        </p>
                    </div>

                    <div
                        data-tales-rule
                        class="absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-[#1A1614]/18"
                    />
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4">
                    {MAIN_MISSIONS.iter().enumerate().map(|(idx, mission)| {
                        let num = format!("{:02}", idx + 1);
                        let panel_clip = if idx % 2 == 0 {
                            "manga-panel-left"
                        } else {
                            "manga-panel-right"
                        };
                        let stack_line = mission.stack.join(" · ");

                        view! {
                            <article
                                data-tale-spread
                                data-tale-card
                                class=format!(
                                    "group {panel_clip} relative flex flex-col justify-between border-2 border-[#1A1614]/85 bg-[#EFE6D8] text-[#1A1614] overflow-hidden transition-all duration-300 hover:bg-[#110E0D] hover:text-[#F8F2EA] hover:border-[#B52328] hover:shadow-2xl"
                                )
                            >
                                <A
                                    href=format!("/missions/{}", mission.slug)
                                    attr:class="block relative overflow-hidden border-b-2 border-[#1A1614]/85 group-hover:border-white/20 bg-[#110E0D] aspect-[16/10]"
                                >
                                    <img
                                        src=mission.image
                                        alt=format!("{} — live interface preview", mission.title)
                                        data-tale-media
                                        class="h-full w-full object-cover object-top grayscale-[18%] contrast-105 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.03]"
                                    />
                                    <div
                                        aria-hidden="true"
                                        class="halftone-sheen pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-0"
                                    />
                                    <div class="absolute bottom-0 left-0 bg-[#110E0D] text-[#F8F2EA] px-3.5 py-1.5 font-impact text-2xl leading-none tracking-wide border-t-2 border-r-2 border-[#1A1614]/85 group-hover:bg-[#B52328] transition-colors">
                                        {num}
                                    </div>
                                    <span class="absolute top-3 right-3 bg-[#110E0D]/85 text-[#F8F2EA] px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] uppercase border border-white/15">
                                        {mission.status}
                                    </span>
                                </A>

                                <div class="flex-1 flex flex-col justify-between p-5 sm:p-7 space-y-5">
                                    <div class="space-y-3">
                                        <div class="flex items-center justify-between gap-3">
                                            <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-[#62584F] group-hover:text-[#A89E91] transition-colors">
                                                {mission.role}
                                            </span>
                                            <span class="seal-crimson px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] uppercase shrink-0">
                                                {mission.badge}
                                            </span>
                                        </div>

                                        <A
                                            href=format!("/missions/{}", mission.slug)
                                            attr:class="block"
                                        >
                                            <h3 class="font-impact text-4xl sm:text-5xl uppercase leading-[0.92] text-[#1A1614] group-hover:text-[#F8F2EA] transition-colors">
                                                {mission.title}
                                            </h3>
                                        </A>

                                        <p class="font-serif text-base sm:text-lg leading-relaxed text-[#2D2722] group-hover:text-[#F8F2EA]/85 transition-colors">
                                            {mission.summary}
                                        </p>
                                    </div>

                                    <div class="pt-4 border-t border-[#1A1614]/20 group-hover:border-white/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors">
                                        <span class="text-[#62584F] group-hover:text-[#A89E91] truncate max-w-[62%]">
                                            {stack_line}
                                        </span>

                                        <div class="flex items-center gap-3 shrink-0">
                                            {mission.live_url.map(|url| view! {
                                                <a
                                                    href=url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="text-[#B52328] group-hover:text-[#C98E27] font-semibold hover:underline"
                                                >
                                                    "LIVE ↗"
                                                </a>
                                            })}
                                            <a
                                                href=mission.github_url
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="inline-flex items-center gap-1 text-[#1A1614]/80 group-hover:text-[#F8F2EA]/80 hover:text-[#B52328]"
                                            >
                                                <GitHubMark class="h-3 w-3" />
                                                <span>"CODE"</span>
                                            </a>
                                            <A
                                                href=format!("/missions/{}", mission.slug)
                                                attr:class="font-semibold text-[#1A1614] group-hover:text-[#F8F2EA] hover:text-[#B52328]"
                                            >
                                                "READ →"
                                            </A>
                                        </div>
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
