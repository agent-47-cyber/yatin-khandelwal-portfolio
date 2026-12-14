use leptos::prelude::*;
use leptos_router::components::A;
use crate::components::artifacts::GhostMaskArtifact;
use crate::data::ARSENAL_DECK;

#[component]
pub fn ArsenalStackSection() -> impl IntoView {
    view! {
        <section
            id="stack"
            class="ink-surface pt-24 pb-20 border-t border-white/10"
        >
            <div class="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15 mb-10">
                    <div>
                        <div class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#B52328] uppercase mb-3">
                            <span class="font-jp text-base">"第三章"</span>
                            <span>"CHAPTER 03 · THE STACK"</span>
                        </div>
                        <h2 class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#F8F2EA]">
                            "EVERY LAYER"
                        </h2>
                    </div>
                    <div class="flex items-center gap-6">
                        <p class="font-serif italic text-lg sm:text-xl text-[#A89E91] max-w-md">
                            "Keep scrolling and the layers stack up — what I write in, what people touch, and how it ships to production."
                        </p>
                        <div data-stack-mask class="hidden md:block shrink-0">
                            <GhostMaskArtifact class="w-20 h-20" />
                        </div>
                    </div>
                </div>
            </div>

            <div class="relative z-20 w-full pb-20 space-y-10">
                    {ARSENAL_DECK.iter().enumerate().map(|(idx, layer)| {
                        let is_accent = layer.is_accent_card;
                        let card_bg = if is_accent {
                            "bg-[#B52328] text-[#F8F2EA]"
                        } else {
                            "bg-[#151110] text-[#F8F2EA]"
                        };
                        let img_cls = if is_accent {
                            "pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
                        } else {
                            "pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
                        };
                        let code_badge = if is_accent {
                            "px-2 py-0.5 text-[10px] font-semibold bg-[#110E0D] text-[#F8F2EA]"
                        } else {
                            "px-2 py-0.5 text-[10px] font-semibold bg-[#B52328] text-[#F8F2EA]"
                        };
                        let chip_cls = if is_accent {
                            "px-3.5 py-1.5 font-mono text-xs sm:text-sm border border-[#F8F2EA]/55 bg-black/15 text-[#F8F2EA]"
                        } else {
                            "px-3.5 py-1.5 font-mono text-xs sm:text-sm border border-white/25 bg-black/40 text-[#F8F2EA]"
                        };
                        let used_in_cls = if is_accent {
                            "px-2.5 py-1 border border-[#F8F2EA]/45 text-[#F8F2EA]"
                        } else {
                            "px-2.5 py-1 border border-white/20 text-[#A89E91]"
                        };

                        view! {
                            <div
                                data-stack-card
                                style=format!("--stack-idx: {idx};")
                                class=format!("arsenal-sticky-card sticky w-full min-h-[56vh] sm:min-h-[64vh] border-t border-white/20 overflow-hidden shadow-2xl flex flex-col justify-between origin-top {card_bg}")
                            >
                                <img
                                    src=layer.bg
                                    alt=layer.label
                                    class=img_cls
                                />
                                {(!is_accent).then(|| view! {
                                    <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#110E0D]/92 via-[#110E0D]/78 to-[#110E0D]/55" />
                                })}

                                <div class="relative z-10 w-full border-b border-white/15 bg-black/30 backdrop-blur-sm">
                                    <div class="mx-auto w-full max-w-[1440px] flex items-center justify-between gap-4 px-5 sm:px-10 h-11">
                                        <div class="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
                                            <span class=code_badge>{layer.code}</span>
                                            <span>{layer.label}</span>
                                        </div>
                                        <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F8F2EA]/75">
                                            {layer.tagline}
                                        </span>
                                    </div>
                                </div>

                                <div class="relative z-10 mx-auto w-full max-w-[1440px] flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center px-5 sm:px-10 pt-8 pb-14">
                                    <div data-stack-title class="lg:col-span-5">
                                        <h3 class="font-impact text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88] tracking-tight text-[#F8F2EA]">
                                            {layer.label}
                                        </h3>
                                        <p class="mt-3 font-serif italic text-xl sm:text-2xl text-[#F8F2EA]/85">
                                            {layer.tagline}
                                        </p>
                                    </div>

                                    <div class="lg:col-span-7 space-y-6">
                                        <div class="flex flex-wrap gap-2.5">
                                            {layer.items.iter().map(|tech| view! {
                                                <span data-stack-chip class=chip_cls>
                                                    {*tech}
                                                </span>
                                            }).collect_view()}
                                        </div>

                                        <div
                                            data-stack-refs
                                            class="flex flex-wrap items-center gap-3 pt-2 font-mono text-[11px] tracking-[0.14em] uppercase"
                                        >
                                            <span class=used_in_cls>"USED IN"</span>
                                            {layer.used_in.iter().map(|r| view! {
                                                <A
                                                    href=r.href
                                                    attr:class="underline underline-offset-4 hover:text-white/80"
                                                >
                                                    {format!("{} →", r.label)}
                                                </A>
                                            }).collect_view()}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        }
                    }).collect_view()}
            </div>
        </section>
    }
}
