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

            <div
                data-crimson-moon
                aria-hidden="true"
                class="crimson-moon-glow pointer-events-none absolute -top-24 right-4 sm:right-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full z-10"
            />

            <span
                aria-hidden="true"
                class="pointer-events-none select-none hidden md:block absolute top-8 right-10 font-impact text-[11rem] leading-none text-outline-watermark-light z-10"
            >
                "07"
            </span>

            <div class="relative z-20 mx-auto max-w-7xl">
                <div
                    data-contact-reveal
                    class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#C98E27] uppercase mb-4"
                >
                    <span class="font-jp text-base text-[#B52328]">"第七章"</span>
                    <span>"CHAPTER 07 · SHRINE DISPATCH"</span>
                </div>

                <h2
                    data-contact-reveal
                    class="font-impact text-5xl sm:text-8xl uppercase leading-[0.88] text-[#F8F2EA]"
                >
                    "SUMMON "
                    <span class="text-[#B52328]">"THE NEXT BUILD."</span>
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
                            href=SITE_CONFIG.github_url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/20 bg-black/45 px-4 py-3.5 text-[#F8F2EA] hover:border-[#B52328] hover:bg-[#B52328]/15 transition-colors"
                        >
                            <div>
                                <span class="block text-[9px] text-[#A89E91]">"GITHUB"</span>
                                <span class="font-semibold">{SITE_CONFIG.handle}</span>
                            </div>
                            <span class="text-[#B52328] text-sm">"↗"</span>
                        </a>
                        <a
                            href=SITE_CONFIG.linkedin_url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/20 bg-black/45 px-4 py-3.5 text-[#F8F2EA] hover:border-[#B52328] hover:bg-[#B52328]/15 transition-colors"
                        >
                            <div>
                                <span class="block text-[9px] text-[#A89E91]">"LINKEDIN"</span>
                                <span class="font-semibold">"yatin-khandelwal"</span>
                            </div>
                            <span class="text-[#B52328] text-sm">"↗"</span>
                        </a>
                        <a
                            href=SITE_CONFIG.instagram_url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/20 bg-black/45 px-4 py-3.5 text-[#F8F2EA] hover:border-[#B52328] hover:bg-[#B52328]/15 transition-colors"
                        >
                            <div>
                                <span class="block text-[9px] text-[#A89E91]">"INSTAGRAM"</span>
                                <span class="font-semibold">{format!("@{}", SITE_CONFIG.instagram_handle)}</span>
                            </div>
                            <span class="text-[#B52328] text-sm">"↗"</span>
                        </a>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 font-mono text-[10px] tracking-[0.16em] uppercase">
                        <a
                            href="https://citypulse-iota-bice.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/12 bg-black/25 px-4 py-2.5 text-[#F8F2EA]/75 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"CITYPULSE LIVE"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                        <a
                            href="https://devscopeai-nine.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/12 bg-black/25 px-4 py-2.5 text-[#F8F2EA]/75 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"DEVSCOPE AI"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                        <a
                            href="https://wisdom-computers.pages.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/12 bg-black/25 px-4 py-2.5 text-[#F8F2EA]/75 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"WISDOM STORE"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                        <a
                            href="https://maharshichyavana.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex items-center justify-between border border-white/12 bg-black/25 px-4 py-2.5 text-[#F8F2EA]/75 hover:border-[#B52328] hover:text-[#F8F2EA] transition-colors"
                        >
                            <span>"MAHARSHI CHYAVANA"</span>
                            <span class="text-[#B52328]">"↗"</span>
                        </a>
                    </div>
                </div>

                <div
                    data-contact-reveal
                    class="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A89E91]"
                >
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
            </div>
        </footer>
    }
}
