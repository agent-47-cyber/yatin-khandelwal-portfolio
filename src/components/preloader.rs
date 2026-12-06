use std::time::Duration;
use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;
use crate::data::SITE_CONFIG;
use crate::fx_bridge::{run_preloader_curtain, set_scroll_locked};

#[component]
pub fn TsushimaPreloader() -> impl IntoView {
    let (progress, set_progress) = signal(0u8);
    let (parting, set_parting) = signal(false);
    let (done, set_done) = signal(false);

    let trigger_exit = move || {
        if parting.get_untracked() || done.get_untracked() {
            return;
        }
        set_parting.set(true);
        set_scroll_locked(false);

        let cb = Closure::once_into_js(move || {
            set_done.set(true);
        });
        run_preloader_curtain(cb.as_ref().unchecked_ref());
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

        if let Ok(handle) = set_interval_with_handle(
            move || {
                let cur = progress.get_untracked();
                if cur < 100 {
                    let step = if cur < 70 { 4 } else { 3 };
                    let next = cur.saturating_add(step).min(100);
                    set_progress.set(next);
                    if next >= 100 {
                        trigger_exit();
                    }
                }
            },
            Duration::from_millis(45),
        ) {
            on_cleanup(move || {
                handle.clear();
                set_scroll_locked(false);
            });
        }
    });

    view! {
        {move || (!done.get()).then(|| {
            let clamped = progress.get().min(100);
            let phase_label = if clamped < 35 {
                "UNSHEATHING BLADE..."
            } else if clamped < 75 {
                "INKING CHAPTER 01..."
            } else {
                "ENTER TSUSHIMA"
            };
            let is_parting = parting.get();
            view! {
                <div
                    role="status"
                    aria-live="polite"
                    aria-label="Loading Yatin Khandelwal Portfolio"
                    class=format!(
                        "fixed inset-0 z-[120] overflow-hidden select-none {}",
                        if is_parting { "pointer-events-none" } else { "pointer-events-auto" }
                    )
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
                                <span class="text-[#A89E91]">{phase_label}</span>
                            </div>
                            <span class="text-xl sm:text-2xl font-semibold text-[#F8F2EA] tabular-nums">
                                {format!("{clamped:03}")}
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
                                    style=format!("clip-path: inset(0 {}% 0 0);", 100 - clamped)
                                    class="absolute inset-0 block transition-[clip-path] duration-75"
                                >
                                    <span class="text-[#F4EFE6]">{format!("{} ", SITE_CONFIG.first_name)}</span>
                                    <span class="text-[#B52328]">{SITE_CONFIG.last_name}</span>
                                </span>
                            </div>

                            <div class="relative mx-auto mt-8 max-w-md h-[2px] bg-white/15">
                                <div
                                    class="h-full origin-left bg-gradient-to-r from-[#B52328] via-[#C98E27] to-[#FFF8EE]"
                                    style=format!("transform: scaleX({});", f64::from(clamped) / 100.0)
                                />
                                <img
                                    src=SITE_CONFIG.katana_cursor_image
                                    alt=""
                                    aria-hidden="true"
                                    style=format!("left: {}%;", clamped)
                                    class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-9 w-9 object-contain drop-shadow-[0_0_10px_rgba(181,35,40,0.85)] pointer-events-none"
                                />
                            </div>
                        </div>

                        <div class="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A89E91]">
                            <span>"RUST + WEBASSEMBLY · UI · AI / ML · SYSTEMS"</span>
                            <button
                                type="button"
                                on:click=move |_| trigger_exit()
                                class="border border-white/25 px-3 py-1.5 text-[#F8F2EA] hover:border-[#B52328] hover:text-[#B52328] transition-colors cursor-pointer"
                            >
                                "SKIP →"
                            </button>
                        </div>
                    </div>
                </div>
            }
        })}
    }
}
