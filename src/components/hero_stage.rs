use leptos::prelude::*;
use crate::data::{get_tsushima_scene, HERO_CHAPTER_SCENES};
use crate::fx_bridge::{scroll_to_hero_scene, scroll_to_selector};

#[component]
pub fn TsushimaHeroStage(active_scene: ReadSignal<usize>) -> impl IntoView {
    let total = HERO_CHAPTER_SCENES.len();

    view! {
        <section
            id="opening"
            aria-label="Ghost of Tsushima 5-Scene Hero Story"
            class="relative w-full h-[380vh] sm:h-[440vh] lg:h-[500vh] bg-[#110E0D]"
        >
            <div class="sticky top-0 h-[100dvh] min-h-[560px] w-full overflow-hidden">
                {HERO_CHAPTER_SCENES.iter().enumerate().map(|(idx, scene)| {
                    let media = get_tsushima_scene(scene.scene_id);
                    view! {
                        <div
                            data-hero-bg=idx
                            style=format!("z-index: {};", idx + 1)
                            class="absolute inset-0 h-full w-full pointer-events-none will-change-transform"
                        >
                            <img
                                src=media.src
                                alt=media.caption
                                class="h-full w-full object-cover"
                            />
                        </div>
                    }
                }).collect_view()}

                <div class="absolute inset-0 z-10 bg-gradient-to-r from-[#110E0D]/88 via-[#110E0D]/46 to-[#110E0D]/15 pointer-events-none" />
                <div class="absolute inset-0 z-10 bg-gradient-to-t from-[#110E0D]/84 via-transparent to-[#110E0D]/45 pointer-events-none" />

                <canvas
                    id="hero-particles-canvas"
                    class="absolute inset-0 z-10 h-full w-full pointer-events-none"
                />

                <div class="relative z-20 mx-auto max-w-7xl h-full px-5 sm:px-8 pt-20 pb-6 sm:pt-24 sm:pb-10 flex flex-col justify-between text-[#F8F2EA]">
                    <div class="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.22em] uppercase">
                        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <span class="seal-crimson px-2 py-0.5 font-jp text-xs font-semibold whitespace-nowrap shrink-0">
                                {move || HERO_CHAPTER_SCENES[active_scene.get().min(total - 1)].kanji}
                            </span>
                            <span class="text-[#F8F2EA]/85 leading-snug">
                                {move || {
                                    let s = HERO_CHAPTER_SCENES[active_scene.get().min(total - 1)];
                                    format!("{} / 0{} · {}", s.index, total, s.role_tag)
                                }}
                            </span>
                        </div>

                        <span class="hidden sm:inline-block border border-white/20 bg-black/45 px-3 py-1 backdrop-blur-sm text-[#F8F2EA]/85 whitespace-nowrap">
                            "TAP OR CLICK TO SLASH"
                        </span>
                    </div>

                    <div class="relative my-auto min-h-[340px] flex items-center">
                        {HERO_CHAPTER_SCENES.iter().enumerate().map(|(idx, scene)| {
                            let is_active = move || active_scene.get() == idx;
                            view! {
                                <div
                                    data-hero-text=idx
                                    class=move || format!(
                                        "absolute inset-0 flex flex-col justify-center max-w-3xl {}",
                                        if is_active() { "pointer-events-auto" } else { "pointer-events-none" }
                                    )
                                >
                                    <div class="flex items-center gap-3 mb-3">
                                        <span class="font-jp text-3xl sm:text-5xl text-[#B52328] leading-none">
                                            "鬼"
                                        </span>
                                        <span class="font-mono text-xs tracking-[0.2em] uppercase text-[#F8F2EA]/80">
                                            {format!("{} · {}", scene.kanji, scene.role_tag)}
                                        </span>
                                    </div>

                                    {if idx == 0 {
                                        view! {
                                            <h1 class="font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.4rem] uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                                                {format!("{} ", scene.title_top)}
                                                <span class="text-[#B52328]">{scene.title_accent}</span>
                                            </h1>
                                        }.into_any()
                                    } else {
                                        view! {
                                            <h2 class="font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.4rem] uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                                                {format!("{} ", scene.title_top)}
                                                <span class="text-[#B52328]">{scene.title_accent}</span>
                                            </h2>
                                        }.into_any()
                                    }}

                                    {(idx == 0).then(|| view! {
                                        <div
                                            data-hero-slash-rule
                                            aria-hidden="true"
                                            class="mt-4 h-[2px] w-48 sm:w-72 origin-left bg-gradient-to-r from-[#B52328] via-[#C98E27] to-transparent"
                                        />
                                    })}

                                    <p class="mt-5 font-serif italic text-xl sm:text-3xl text-[#F8F2EA]/90 max-w-2xl leading-snug">
                                        {scene.subtitle}
                                    </p>

                                    {(idx == 0 || idx == total - 1).then(|| view! {
                                        <div class="mt-8 flex flex-wrap items-center gap-4">
                                            <button
                                                type="button"
                                                on:click=move |_| scroll_to_selector("#work")
                                                class="katana-interactive inline-flex items-stretch bg-[#F8F2EA] text-[#110E0D] hover:bg-[#B52328] hover:text-[#F8F2EA] cursor-pointer"
                                            >
                                                <span class="px-5 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase flex items-center gap-2">
                                                    <span>"EXPLORE TALES"</span>
                                                    <span>"↓"</span>
                                                </span>
                                            </button>

                                            <button
                                                type="button"
                                                on:click=move |_| scroll_to_selector("#services")
                                                class="katana-interactive inline-flex items-stretch border border-[#F8F2EA]/40 bg-black/45 text-[#F8F2EA] hover:border-[#B52328] hover:bg-[#B52328] cursor-pointer"
                                            >
                                                <span class="px-5 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase flex items-center gap-2">
                                                    <span>"HIRE / COMMISSION"</span>
                                                    <span>"→"</span>
                                                </span>
                                            </button>
                                        </div>
                                    })}
                                </div>
                            }
                        }).collect_view()}
                    </div>

                    <div class="hidden md:flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-t border-white/15 pt-3 pb-1 font-mono text-[10px] tracking-[0.15em] uppercase text-[#A89E91]">
                        <div class="flex items-center gap-2">
                            <span class="text-[#B52328] font-semibold shrink-0">"NOW //"</span>
                            <span class="text-[#F8F2EA]/90">"SKIT JAIPUR · B.TECH CSE · LIVE BUILDS"</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="text-[#C98E27] font-semibold shrink-0">"STACK //"</span>
                            <span class="text-[#F8F2EA]/90">"RUST WASM · NEXT.JS · THREE.JS · GSAP"</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                            <span class="text-[#F8F2EA]/90">"OPEN TO FREELANCE & INTERNSHIPS"</span>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                        <div class="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#F8F2EA]/80">
                            <span class="inline-block h-2 w-2 rounded-full bg-[#B52328] animate-pulse" />
                            <span>"SCROLL DOWN & UP TO SCRUB ALL 5 SCENES"</span>
                        </div>

                        <div class="flex items-center gap-1.5 bg-black/50 border border-white/15 p-1">
                            {HERO_CHAPTER_SCENES.iter().enumerate().map(|(idx, scene)| {
                                view! {
                                    <button
                                        type="button"
                                        aria-label=format!("Jump to Hero Scene {}: {} {}", scene.index, scene.title_top, scene.title_accent)
                                        on:click=move |_| scroll_to_hero_scene(idx, total)
                                        class=move || format!(
                                            "px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer {}",
                                            if active_scene.get() == idx {
                                                "bg-[#B52328] text-[#F8F2EA] font-semibold"
                                            } else {
                                                "text-[#A89E91] hover:text-[#F8F2EA]"
                                            }
                                        )
                                    >
                                        {scene.index}
                                    </button>
                                }
                            }).collect_view()}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    }
}
