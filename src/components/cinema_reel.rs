use leptos::prelude::*;
use send_wrapper::SendWrapper;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;
use crate::data::TSUSHIMA_SCENES;

#[component]
pub fn CinemaReelSection() -> impl IntoView {
    let (selected_idx, set_selected_idx) = signal::<Option<usize>>(None);
    let total = TSUSHIMA_SCENES.len();

    Effect::new(move |_| {
        let Some(window) = web_sys::window() else { return };
        let cb = SendWrapper::new(Closure::<dyn Fn(web_sys::KeyboardEvent)>::wrap(Box::new(move |ev: web_sys::KeyboardEvent| {
            let Some(cur) = selected_idx.get_untracked() else { return };
            match ev.key().as_str() {
                "Escape" => set_selected_idx.set(None),
                "ArrowLeft" => set_selected_idx.set(Some((cur + total - 1) % total)),
                "ArrowRight" => set_selected_idx.set(Some((cur + 1) % total)),
                _ => {}
            }
        })));
        let _ = window.add_event_listener_with_callback("keydown", cb.as_ref().unchecked_ref());
        on_cleanup(move || {
            if let Some(w) = web_sys::window() {
                let _ = w.remove_event_listener_with_callback("keydown", cb.as_ref().unchecked_ref());
            }
        });
    });

    view! {
        <section
            id="reel"
            aria-label="Stance of the Ghost — Crafted in Rust, Forged for Speed, Shipped to Last"
            class="relative ink-surface py-20 sm:py-28 overflow-hidden border-t border-white/10"
        >
            <div class="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 mb-16 select-none">
                <div class="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.24em] uppercase text-[#C98E27] mb-5">
                    <span class="inline-flex items-center gap-2">
                        <span class="font-jp text-sm text-[#B52328]">"鬼の型"</span>
                        <span>"STANCE OF THE GHOST // FORWARD & REVERSE SCRUB"</span>
                    </span>
                    <span class="hidden sm:inline text-[#A89E91]">"DUEL HORIZON · 60 FPS"</span>
                </div>

                <div
                    data-ghost-slit
                    class="relative overflow-hidden border-y border-[#C98E27]/40 bg-[#110E0D] py-10 sm:py-14 px-4 sm:px-8"
                >
                    <div
                        data-reel-eyes
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
                    >
                        <img
                            src="/tsushima/gallery/tsushima-23.jpg"
                            alt=""
                            class="h-full w-full object-cover object-center grayscale-[20%] contrast-125"
                        />
                        <div class="absolute inset-0 bg-gradient-to-r from-[#110E0D] via-[#B52328]/20 to-[#110E0D]" />
                        <div class="absolute inset-0 bg-gradient-to-b from-[#110E0D]/85 via-transparent to-[#110E0D]/90" />
                    </div>

                    <div class="relative z-10 space-y-2">
                        <p data-stmt-left class="font-impact text-4xl sm:text-7xl lg:text-8xl uppercase leading-[0.9] text-[#F8F2EA]">
                            "CRAFTED IN RUST."
                        </p>
                        <p data-stmt-right class="font-impact text-4xl sm:text-7xl lg:text-8xl uppercase leading-[0.9] text-outline-ivory text-right">
                            "FORGED FOR SPEED."
                        </p>
                        <p data-stmt-left class="font-impact text-4xl sm:text-7xl lg:text-8xl uppercase leading-[0.9] text-[#B52328]">
                            "SHIPPED TO LAST."
                        </p>
                    </div>
                </div>
            </div>

            <div data-reel-wrap class="relative z-20 space-y-4">
                <div class="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-[#A89E91]">
                    <span>"TSUSHIMA CINEMA ARCHIVE · ALL 30 FRAMES"</span>
                    <span>"CLICK ANY FRAME TO INSPECT"</span>
                </div>

                <div data-reel-top class="flex gap-4 w-max px-5">
                    {TSUSHIMA_SCENES[0..15].iter().enumerate().map(|(idx, scene)| view! {
                        <button
                            type="button"
                            on:click=move |_| set_selected_idx.set(Some(idx))
                            class="group relative w-[240px] sm:w-[300px] aspect-[16/10] shrink-0 overflow-hidden border border-white/15 bg-[#191413] cursor-pointer text-left"
                        >
                            <img
                                src=scene.src
                                alt=scene.title
                                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3 flex items-end justify-between">
                                <span class="font-mono text-[10px] tracking-[0.16em] text-[#F8F2EA] uppercase">
                                    {format!("{} · {}", scene.index, scene.title)}
                                </span>
                            </div>
                        </button>
                    }).collect_view()}
                </div>

                <div data-reel-bottom class="flex gap-4 w-max px-5">
                    {TSUSHIMA_SCENES[15..30].iter().enumerate().map(|(idx, scene)| {
                        let full_idx = 15 + idx;
                        view! {
                            <button
                                type="button"
                                on:click=move |_| set_selected_idx.set(Some(full_idx))
                                class="group relative w-[240px] sm:w-[300px] aspect-[16/10] shrink-0 overflow-hidden border border-white/15 bg-[#191413] cursor-pointer text-left"
                            >
                                <img
                                    src=scene.src
                                    alt=scene.title
                                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3 flex items-end justify-between">
                                    <span class="font-mono text-[10px] tracking-[0.16em] text-[#F8F2EA] uppercase">
                                        {format!("{} · {}", scene.index, scene.title)}
                                    </span>
                                </div>
                            </button>
                        }
                    }).collect_view()}
                </div>
            </div>

            {move || selected_idx.get().map(|idx| {
                let scene = TSUSHIMA_SCENES[idx % total];
                view! {
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label=scene.title
                        class="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-10"
                    >
                        <div
                            on:click=move |_| set_selected_idx.set(None)
                            class="fixed inset-0 bg-black/85 backdrop-blur-sm"
                        />
                        <div class="relative z-10 w-full max-w-5xl max-h-[88vh] flex flex-col bg-[#110E0D] border border-white/20 text-[#F8F2EA] overflow-hidden shadow-2xl">
                            <div class="flex items-center justify-between px-5 py-3.5 border-b border-white/15">
                                <div class="font-mono text-xs tracking-[0.18em] uppercase">
                                    <span class="text-[#B52328] font-semibold">
                                        {format!("{} / {}", scene.index, total)}
                                    </span>
                                    {format!(" · {}", scene.title)}
                                </div>
                                <button
                                    type="button"
                                    aria-label="Close lightbox"
                                    on:click=move |_| set_selected_idx.set(None)
                                    class="px-2 py-1 font-mono text-sm text-[#A89E91] hover:text-[#F8F2EA] cursor-pointer"
                                >
                                    "✕"
                                </button>
                            </div>

                            <div class="relative flex-1 min-h-0 bg-black flex items-center justify-center p-2">
                                <img
                                    src=scene.src
                                    alt=scene.caption
                                    class="max-h-[68vh] max-w-full object-contain"
                                />
                            </div>

                            <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-white/15 bg-[#151110]">
                                <p class="font-serif italic text-base text-[#F8F2EA]/85">
                                    {scene.caption}
                                </p>
                                <div class="flex items-center gap-2 shrink-0">
                                    <button
                                        type="button"
                                        aria-label="Previous frame"
                                        on:click=move |_| set_selected_idx.set(Some((idx + total - 1) % total))
                                        class="border border-white/25 px-3 py-1.5 font-mono text-xs hover:border-[#B52328] cursor-pointer"
                                    >
                                        "← PREV"
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next frame"
                                        on:click=move |_| set_selected_idx.set(Some((idx + 1) % total))
                                        class="border border-white/25 px-3 py-1.5 font-mono text-xs hover:border-[#B52328] cursor-pointer"
                                    >
                                        "NEXT →"
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                }
            })}
        </section>
    }
}
