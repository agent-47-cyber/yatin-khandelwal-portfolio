use leptos::prelude::*;

#[component]
pub fn HeroDiagonalMarquee() -> impl IntoView {
    let strip = "YATIN KHANDELWAL · RUST + WASM · UI DESIGNER · AI & ML ENGINEER · SYSTEM ARCHITECT · CLOUDFLARE EDGE · ";
    let repeated = format!("{strip}{strip}{strip}{strip}");

    view! {
        <div
            aria-hidden="true"
            class="relative z-30 w-full overflow-hidden bg-[#110E0D] py-3 select-none"
        >
            <div class="-mx-6 -rotate-1 bg-[#B52328] border-y border-[#F8F2EA]/25 py-2.5 shadow-xl">
                <div
                    data-marquee-hero
                    class="flex w-max whitespace-nowrap font-mono text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#F8F2EA]"
                >
                    <span>{repeated.clone()}</span>
                </div>
            </div>
        </div>
    }
}

#[component]
pub fn CrossMarqueeDivider() -> impl IntoView {
    let text_a = "SHADOW-6 LOCAL AI · CITYPULSE TELEMETRY · DEVSCOPE AI · WISDOM COMPUTERS · ";
    let text_b = "RUST WEBASSEMBLY · THREE.JS WEAPON STAGE · GSAP SCRUB · LENIS SMOOTH · ";
    let loop_a = format!("{text_a}{text_a}{text_a}");
    let loop_b = format!("{text_b}{text_b}{text_b}");

    view! {
        <div
            data-marquee-cross
            aria-hidden="true"
            class="relative w-full overflow-hidden bg-[#110E0D] py-10 sm:py-12 border-y border-white/10 select-none"
        >
            <div class="-mx-10 -rotate-2 bg-[#B52328] border-y border-[#F8F2EA]/25 py-2.5 shadow-lg">
                <div
                    data-marquee-band-a
                    class="flex w-max whitespace-nowrap font-mono text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#F8F2EA]"
                >
                    <span>{loop_a}</span>
                </div>
            </div>

            <div class="-mx-10 rotate-2 -mt-3 bg-[#1A1614] border-y border-[#C98E27]/45 py-2.5 shadow-lg">
                <div
                    data-marquee-band-b
                    class="flex w-max whitespace-nowrap font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#C98E27]"
                >
                    <span>{loop_b}</span>
                </div>
            </div>
        </div>
    }
}
