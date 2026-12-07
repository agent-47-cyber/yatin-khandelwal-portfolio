use std::time::Duration;
use leptos::prelude::*;
use crate::components::artifacts::{GitHubMark, SmokeBombHankoArtifact};
use crate::data::SITE_CONFIG;
use crate::fx_bridge::{copy_text_with_fallback, scroll_to_selector};

#[component]
pub fn ContactColophon() -> impl IntoView {
    let (copied, set_copied) = signal(false);

    let handle_copy_email = move |_| {
        copy_text_with_fallback(SITE_CONFIG.contact_email);
        set_copied.set(true);
        set_timeout(move || set_copied.set(false), Duration::from_millis(2200));
    };

    view! {
        <footer
            id="contact"
            class="relative ink-surface overflow-x-clip pt-24 pb-12 px-5 sm:px-8 border-t border-white/10"
        >
            <img
                src="/tsushima/gallery/tsushima-15.jpg"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14"
            />
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110E0D] via-[#110E0D]/85 to-[#110E0D]/75" />

            <span
                aria-hidden="true"
                class="pointer-events-none select-none hidden md:block absolute top-8 right-10 font-impact text-[11rem] leading-none text-outline-watermark-light z-10"
            >
                "07"
            </span>

            <div class="relative z-20 mx-auto max-w-7xl">
                <div
                    data-contact-reveal
                    class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-4"
                >
                    <span class="font-jp text-base">"第七章"</span>
                    <span>"CHAPTER 07 · CONTACT"</span>
                </div>

                <h2
                    data-contact-reveal
                    class="font-impact text-5xl sm:text-8xl uppercase leading-[0.88] text-[#F8F2EA]"
                >
                    "NEXT CHAPTER: YOUR PROJECT."
                </h2>

                <div data-contact-reveal class="mt-10 border-y border-white/15 py-10 space-y-6">
                    <a
                        href=format!(
                            "mailto:{}?subject=Project%20Inquiry%20%E2%80%94%20Yatin%20Khandelwal",
                            SITE_CONFIG.contact_email
                        )
                        class="block break-all font-serif italic text-3xl sm:text-5xl text-[#F8F2EA] hover:text-[#B52328] transition-colors"
                    >
                        {SITE_CONFIG.contact_email}
                    </a>

                    <div class="flex flex-wrap items-center gap-4 pt-2">
                        <button
                            type="button"
                            on:click=move |_| scroll_to_selector("#services")
                            class="inline-flex items-center gap-2 bg-[#B52328] text-[#F8F2EA] px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#F8F2EA] hover:text-[#110E0D] transition-colors cursor-pointer"
                        >
                            <span>"START A PROJECT ↑"</span>
                        </button>

                        <button
                            type="button"
                            on:click=handle_copy_email
                            class="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors cursor-pointer"
                        >
                            <span>{move || if copied.get() { "✓ COPIED" } else { "COPY EMAIL" }}</span>
                        </button>

                        <a
                            href=SITE_CONFIG.github_url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors"
                        >
                            <GitHubMark class="h-4 w-4" />
                            <span>{format!("{} ↗", SITE_CONFIG.handle)}</span>
                        </a>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 font-mono text-[11px] tracking-[0.16em] uppercase">
                        <a
                            href="https://citypulse-iota-bice.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/15 bg-black/35 px-4 py-3 text-[#F8F2EA]/85 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"CITYPULSE LIVE"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                        <a
                            href="https://devscopeai-nine.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/15 bg-black/35 px-4 py-3 text-[#F8F2EA]/85 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"DEVSCOPE AI"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                        <a
                            href="https://wisdom-computers.pages.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/15 bg-black/35 px-4 py-3 text-[#F8F2EA]/85 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"WISDOM STORE"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                    </div>
                </div>

                <div
                    data-contact-reveal
                    class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono text-[11px] tracking-[0.16em] uppercase text-[#A89E91]"
                >
                    <div class="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div class="flex items-center gap-4">
                            <SmokeBombHankoArtifact />
                            <div class="space-y-1">
                                <p class="text-[#F8F2EA]">
                                    <span class="font-jp text-[#B52328] mr-2">"完"</span>
                                    {format!("END OF VOLUME 01 · {}", SITE_CONFIG.name)}
                                </p>
                                <p>
                                    {format!(
                                        "{} · {} · Forged in Rust + WebAssembly (Leptos), GSAP, Lenis & Three.js",
                                        SITE_CONFIG.education, SITE_CONFIG.location
                                    )}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            on:click=move |_| scroll_to_selector("#opening")
                            class="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[#F8F2EA] hover:border-[#B52328] hover:text-[#B52328] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                        >
                            <span>"READ IT AGAIN ↑"</span>
                        </button>
                    </div>

                    <div class="lg:col-span-4 flex justify-start lg:justify-end">
                        <div class="vol-book-wrap">
                            <div
                                data-vol-book
                                style="transform: rotateY(-14deg);"
                                class="vol-book relative w-52 h-64 bg-[#191413] border border-white/20 shadow-2xl overflow-hidden flex"
                            >
                                <div class="w-4 h-full bg-[#B52328] border-r border-black/40 flex flex-col items-center justify-between py-3 shrink-0">
                                    <span class="font-jp text-[10px] text-[#F8F2EA] font-bold">"鬼"</span>
                                    <span class="font-mono text-[8px] text-[#F8F2EA]/85 rotate-90 origin-center whitespace-nowrap">"VOL. 01"</span>
                                </div>
                                <div class="relative flex-1 flex flex-col justify-between p-4">
                                    <img
                                        src="/tsushima/gallery/tsushima-06.jpg"
                                        alt="Tsushima Monograph Volume 01 Cover"
                                        class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
                                    />
                                    <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110E0D] via-[#110E0D]/35 to-[#110E0D]/75" />
                                    <div class="relative z-10 flex items-center justify-between text-[9px] text-[#C98E27]">
                                        <span>"AGENT-47"</span>
                                        <span>"RUST WASM"</span>
                                    </div>
                                    <div class="relative z-10 space-y-1">
                                        <p class="font-impact text-2xl leading-[0.9] text-[#F8F2EA]">"YATIN"</p>
                                        <p class="font-impact text-xl leading-[0.9] text-[#B52328]">"KHANDELWAL"</p>
                                        <p class="font-serif italic text-[11px] text-[#F8F2EA]/80 normal-case tracking-normal pt-1">
                                            "Ghost of Tsushima · Vol. 01"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    }
}
