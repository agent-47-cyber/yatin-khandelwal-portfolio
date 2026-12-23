use leptos::prelude::*;
use leptos_router::components::A;
use leptos_router::hooks::use_params_map;
use crate::components::artifacts::GitHubMark;
use crate::data::{MAIN_MISSIONS, SITE_CONFIG};

#[component]
pub fn MissionDetailPage() -> impl IntoView {
    let params = use_params_map();

    Effect::new(move |_| {
        let _ = params.get();
        if let Some(w) = web_sys::window() {
            w.scroll_to_with_x_and_y(0.0, 0.0);
        }
    });

    view! {
        {move || {
            let slug = params.read().get("slug").unwrap_or_default();
            let idx_opt = MAIN_MISSIONS.iter().position(|m| m.slug == slug);

            match idx_opt {
                None => view! {
                    <div class="min-h-screen washi-scroll flex flex-col items-center justify-center px-6 text-center gap-6">
                        <span class="seal-crimson px-3 py-1 font-mono text-xs uppercase tracking-[0.2em]">"404 · TALE NOT FOUND"</span>
                        <h1 class="font-impact text-5xl sm:text-6xl uppercase text-[#1A1614]">"MISSING SCROLL"</h1>
                        <A href="/" attr:class="bg-[#1A1614] text-[#F8F2EA] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-[#B52328]">
                            "← RETURN TO PORTFOLIO"
                        </A>
                    </div>
                }.into_any(),
                Some(idx) => {
                    let mission = MAIN_MISSIONS[idx];
                    let next_mission = MAIN_MISSIONS[(idx + 1) % MAIN_MISSIONS.len()];
                    let num = format!("{:02}", idx + 1);

                    view! {
                        <div class="min-h-screen washi-scroll flex flex-col">
                            <header class="sticky top-0 z-30 border-b border-[#1A1614]/14 bg-[#F8F2EA]/94 backdrop-blur-md">
                                <div class="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
                                    <A
                                        href="/#work"
                                        attr:class="inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#1A1614] hover:text-[#B52328] uppercase shrink-0"
                                    >
                                        <span class="relative flex h-9 w-9 items-center justify-center">
                                            <img
                                                src="/yk-logo.png?v=yk5"
                                                alt=format!("{} Tsushima Crest", SITE_CONFIG.initials)
                                                class="h-9 w-9 rounded-full object-contain"
                                            />
                                        </span>
                                        <span>"← ALL WORK"</span>
                                    </A>
                                    <span class="font-mono text-[10px] tracking-[0.14em] sm:tracking-[0.2em] text-[#62584F] uppercase truncate">
                                        {format!("CHAPTER 02.{} · {}", num, mission.status)}
                                    </span>
                                </div>
                            </header>

                            <main class="relative flex-1 mx-auto w-full max-w-6xl px-5 sm:px-8 py-12 sm:py-16 overflow-x-clip">
                                <span
                                    aria-hidden="true"
                                    class="pointer-events-none select-none hidden md:block absolute top-6 right-8 font-impact text-[12rem] leading-none text-outline-watermark"
                                >
                                    {num.clone()}
                                </span>

                                <div class="relative z-10 max-w-3xl">
                                    <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[#B52328] mb-3">
                                        <span class="font-jp text-sm">"第二章"</span>
                                        <span>{format!("// CHAPTER 02.{} — {}", num, mission.badge)}</span>
                                    </div>

                                    <h1 class="font-impact text-6xl sm:text-8xl uppercase text-[#1A1614] leading-[0.88]">
                                        {mission.title}
                                    </h1>
                                    <p class="mt-5 font-serif text-xl sm:text-2xl text-[#2D2722]/90 leading-snug max-w-2xl">
                                        {mission.summary}
                                    </p>
                                </div>

                                <div class="relative z-10 mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#1A1614]/25 py-5 font-mono text-xs">
                                    <div>
                                        <span class="block text-[10px] tracking-[0.18em] text-[#62584F] uppercase mb-1">"ROLE"</span>
                                        <span class="text-[#1A1614] font-semibold">{mission.role}</span>
                                    </div>
                                    <div>
                                        <span class="block text-[10px] tracking-[0.18em] text-[#62584F] uppercase mb-1">"STATUS"</span>
                                        <span class="text-[#1A1614] font-semibold">{mission.status}</span>
                                    </div>
                                    <div>
                                        <span class="block text-[10px] tracking-[0.18em] text-[#62584F] uppercase mb-1">"FOCUS"</span>
                                        <span class="inline-block seal-crimson px-2 py-0.5 text-[9px] tracking-[0.14em] uppercase">{mission.badge}</span>
                                    </div>
                                    <div>
                                        <span class="block text-[10px] tracking-[0.18em] text-[#62584F] uppercase mb-1">"LINKS"</span>
                                        <div class="flex flex-wrap items-center gap-3">
                                            {mission.live_url.map(|url| view! {
                                                <a
                                                    href=url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="text-[#B52328] font-semibold underline hover:text-[#1A1614]"
                                                >
                                                    "Live site ↗"
                                                </a>
                                            })}
                                            {mission.github_url.map(|url| view! {
                                                <a
                                                    href=url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="inline-flex items-center gap-1 text-[#1A1614] underline hover:text-[#B52328]"
                                                >
                                                    <GitHubMark class="h-3.5 w-3.5" />
                                                    <span>"GitHub ↗"</span>
                                                </a>
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {match mission.secondary_image {
                                    Some(sec_img) => {
                                        let (alt_1, cap_1, alt_2, cap_2) = match mission.slug {
                                            "fraudlens" => (
                                                "TX-0001956 — Risk Score, SHAP & Map",
                                                "01 // TX-0001956 RISK SCORE, TREESHAP & GEO MAP",
                                                "Self-Hosted Qwen3 8B Investigator",
                                                "02 // LIVE SELF-HOSTED QWEN3 8B INVESTIGATOR (3/3 TOOLS)",
                                            ),
                                            _ => (
                                                "General Controls",
                                                "01 // GENERAL & ROMAN HINGLISH CONTROLS",
                                                "Local Whisper Models",
                                                "02 // LOCAL FASTER-WHISPER MODEL MANAGER",
                                            ),
                                        };
                                        view! {
                                            <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
                                                <figure class="border-2 border-[#1A1614]/85 bg-[#110E0D] overflow-hidden shadow-xl">
                                                    <img src=mission.image alt=format!("{} — {}", mission.title, alt_1) class="w-full h-auto object-cover" />
                                                    <figcaption class="px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F8F2EA]/80 border-t border-white/15">
                                                        {cap_1}
                                                    </figcaption>
                                                </figure>
                                                <figure class="border-2 border-[#1A1614]/85 bg-[#110E0D] overflow-hidden shadow-xl">
                                                    <img src=sec_img alt=format!("{} — {}", mission.title, alt_2) class="w-full h-auto object-cover" />
                                                    <figcaption class="px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F8F2EA]/80 border-t border-white/15">
                                                        {cap_2}
                                                    </figcaption>
                                                </figure>
                                            </div>
                                        }.into_any()
                                    }
                                    None => view! {
                                        <div class="mt-10 border-2 border-[#1A1614]/85 bg-[#110E0D] overflow-hidden shadow-xl">
                                            <img src=mission.image alt=format!("{} — Live Interface", mission.title) class="w-full h-auto max-h-[620px] object-cover object-top" />
                                        </div>
                                    }.into_any(),
                                }}

                                <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {mission.metrics.iter().map(|m| view! {
                                        <div class="border border-[#1A1614]/15 bg-[#EFE6D8]/60 p-5">
                                            <p class="font-mono text-[10px] tracking-[0.2em] text-[#B52328] uppercase">{m.label}</p>
                                            <p class="mt-1 font-serif text-xl font-semibold text-[#1A1614]">{m.value}</p>
                                        </div>
                                    }).collect_view()}
                                </div>

                                <div class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div class="border-l-2 border-[#B52328] pl-6 py-2">
                                        <p class="font-mono text-xs tracking-[0.2em] text-[#B52328] uppercase mb-3">
                                            "01 // THE OBJECTIVE"
                                        </p>
                                        <p class="font-serif text-lg leading-relaxed text-[#2D2722]">
                                            {mission.objective}
                                        </p>
                                    </div>

                                    <div class="border-l-2 border-[#1A1614]/25 pl-6 py-2">
                                        <p class="font-mono text-xs tracking-[0.2em] text-[#62584F] uppercase mb-3">
                                            "02 // SYSTEM ARCHITECTURE"
                                        </p>
                                        <p class="font-serif text-lg leading-relaxed text-[#2D2722]">
                                            {mission.architecture}
                                        </p>
                                    </div>
                                </div>

                                <div class="mt-14">
                                    <h2 class="font-serif text-3xl sm:text-4xl text-[#1A1614] mb-6">
                                        "Execution Pipeline"
                                    </h2>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {mission.flow.iter().map(|node| view! {
                                            <div class="border border-[#1A1614]/15 bg-[#EFE6D8]/45 p-5">
                                                <span class="font-serif italic text-3xl text-[#B52328]">{node.step}</span>
                                                <h3 class="mt-2 font-serif text-lg font-semibold text-[#1A1614]">{node.title}</h3>
                                                <p class="mt-2 text-xs leading-relaxed text-[#62584F]">{node.detail}</p>
                                            </div>
                                        }).collect_view()}
                                    </div>
                                </div>

                                <div class="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#1A1614]/15 pt-8">
                                    <div class="flex flex-wrap gap-2">
                                        {mission.stack.iter().map(|tech| view! {
                                            <span class="border border-[#1A1614]/20 px-3 py-1 font-mono text-xs text-[#1A1614] uppercase">
                                                {*tech}
                                            </span>
                                        }).collect_view()}
                                    </div>

                                    <A
                                        href=format!("/missions/{}", next_mission.slug)
                                        attr:class="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#B52328] hover:underline uppercase shrink-0"
                                    >
                                        <span>{format!("NEXT TALE: {} →", next_mission.title)}</span>
                                    </A>
                                </div>
                            </main>
                        </div>
                    }.into_any()
                }
            }
        }}
    }
}
