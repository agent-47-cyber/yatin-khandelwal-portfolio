use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;
use crate::data::SITE_CONFIG;
use crate::fx_bridge::{
    set_scroll_locked, skip_preloader_sequence, start_preloader_sequence,
};

#[component]
pub fn TsushimaPreloader() -> impl IntoView {
    let (done, set_done) = signal(false);

    let finish_done = move || {
        if !done.get_untracked() {
            set_done.set(true);
        }
    };

    Effect::new(move |_| {
        let Some(window) = web_sys::window() else { return };

        let has_hash = window
            .location()
            .hash()
            .map(|h| !h.is_empty() && h != "#opening")
            .unwrap_or(false);

        let reduced = window
            .match_media("(prefers-reduced-motion: reduce)")
            .ok()
            .flatten()
            .map(|m| m.matches())
            .unwrap_or(false);

        if has_hash || reduced {
            set_scroll_locked(false);
            set_done.set(true);
            return;
        }

        set_scroll_locked(true);
        request_animation_frame(move || {
            let cb = Closure::once_into_js(move || {
                finish_done();
            });
            start_preloader_sequence(cb.as_ref().unchecked_ref());
        });
    });

    view! {
        <Show when=move || !done.get()>
            <div
                role="status"
                aria-live="polite"
                aria-label="Loading Yatin Khandelwal Portfolio"
                class="fixed inset-0 z-[120] overflow-hidden select-none pointer-events-auto"
            >
                <div
                    data-preloader-top
                    class="absolute top-0 left-0 right-0 h-1/2 bg-[#110E0D] border-b border-white/5 will-change-transform"
                />
                <div
                    data-preloader-bot
                    class="absolute bottom-0 left-0 right-0 h-1/2 bg-[#110E0D] border-t border-white/5 will-change-transform"
                />
                <div
                    data-preloader-slash
                    aria-hidden="true"
                    class="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] z-30 origin-left bg-[#FFF8EE] shadow-[0_0_24px_#B52328] scale-x-0 opacity-0"
                />

                <div
                    data-preloader-center
                    class="relative z-20 h-full w-full flex flex-col justify-between px-5 sm:px-10 py-8 sm:py-10 text-[#F8F2EA]"
                >
                    <div class="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.22em] uppercase">
                        <div class="flex items-center gap-3">
                            <span class="seal-crimson px-2.5 py-0.5 font-jp text-xs font-semibold whitespace-nowrap shrink-0">
                                "第一章"
                            </span>
                            <span data-preloader-phase class="text-[#A89E91]">"UNSHEATHING BLADE..."</span>
                        </div>
                        <span data-preloader-counter class="text-xl sm:text-2xl font-semibold text-[#F8F2EA] tabular-nums">
                            "000"
                        </span>
                    </div>

                    <div class="mx-auto w-full max-w-5xl text-center">
                        <p class="font-mono text-[10px] sm:text-xs tracking-[0.28em] text-[#C98E27] uppercase mb-3">
                            "GHOST OF TSUSHIMA · RUST + WASM MONOGRAPH"
                        </p>

                        <div class="relative inline-block leading-[0.88] tracking-tight uppercase font-impact text-5xl sm:text-7xl md:text-8xl lg:text-[7.8rem]">
                            <span
                                aria-hidden="true"
                                style="-webkit-text-stroke: 1.5px rgba(244, 239, 230, 0.28); color: transparent;"
                                class="block"
                            >
                                {format!("{} {}", SITE_CONFIG.first_name, SITE_CONFIG.last_name)}
                            </span>
                            <span
                                data-preloader-fill
                                style="clip-path: inset(0 100% 0 0);"
                                class="absolute inset-0 block will-change-[clip-path]"
                            >
                                <span class="text-[#F4EFE6]">{format!("{} ", SITE_CONFIG.first_name)}</span>
                                <span class="text-[#B52328]">{SITE_CONFIG.last_name}</span>
                            </span>
                        </div>

                        <div data-preloader-track class="relative mx-auto mt-8 max-w-md h-[2px] bg-white/15">
                            <div
                                data-preloader-bar
                                style="transform: scaleX(0);"
                                class="h-full origin-left bg-gradient-to-r from-[#B52328] via-[#C98E27] to-[#FFF8EE] will-change-transform"
                            />
                            <img
                                data-preloader-blade
                                src=SITE_CONFIG.katana_cursor_image
                                alt=""
                                aria-hidden="true"
                                style="left: 0; top: 50%; transform: translate3d(0px, -50%, 0); margin-left: -18px;"
                                class="absolute h-9 w-9 object-contain drop-shadow-[0_0_10px_rgba(181,35,40,0.85)] pointer-events-none will-change-transform"
                            />
                        </div>
                    </div>

                    <div class="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A89E91]">
                        <span>"RUST + WEBASSEMBLY · UI · AI / ML · SYSTEMS"</span>
                        <button
                            type="button"
                            on:click=move |_| {
                                let cb = Closure::once_into_js(move || {
                                    finish_done();
                                });
                                skip_preloader_sequence(cb.as_ref().unchecked_ref());
                            }
                            class="border border-white/25 px-3 py-1.5 text-[#F8F2EA] hover:border-[#B52328] hover:text-[#B52328] transition-colors cursor-pointer"
                        >
                            "SKIP →"
                        </button>
                    </div>
                </div>
            </div>
        </Show>
    }
}
