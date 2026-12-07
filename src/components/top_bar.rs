use leptos::prelude::*;
use crate::data::SITE_CONFIG;
use crate::fx_bridge::scroll_to_selector;

struct NavItem {
    id: &'static str,
    num: &'static str,
    label: &'static str,
}

const NAV_ITEMS: &[NavItem] = &[
    NavItem { id: "#opening", num: "01", label: "STORY" },
    NavItem { id: "#work", num: "02", label: "TALES" },
    NavItem { id: "#stack", num: "03", label: "STACK" },
    NavItem { id: "#story", num: "04", label: "CHRONICLE" },
    NavItem { id: "#receipts", num: "05", label: "SEALS" },
    NavItem { id: "#services", num: "06", label: "FOR HIRE" },
    NavItem { id: "#contact", num: "07", label: "CONTACT" },
];

#[component]
pub fn TsushimaTopBar(scroll_progress: ReadSignal<f64>) -> impl IntoView {
    let (mobile_open, set_mobile_open) = signal(false);

    let go = move |selector: &'static str| {
        set_mobile_open.set(false);
        scroll_to_selector(selector);
    };

    view! {
        <header class="fixed top-0 left-0 right-0 z-50 h-14 bg-[#110E0D]/88 backdrop-blur-md border-b border-white/10 text-[#F8F2EA]">
            <div
                aria-hidden="true"
                class="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#B52328] transition-transform duration-75"
                style:transform=move || format!("scaleX({})", scroll_progress.get().clamp(0.0, 1.0))
            />

            <div class="mx-auto max-w-7xl h-full px-4 sm:px-8 flex items-center justify-between gap-4">
                <button
                    type="button"
                    on:click=move |_| go("#opening")
                    class="inline-flex items-center gap-2.5 cursor-pointer group shrink-0"
                >
                    <span class="relative flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <svg viewBox="0 0 64 64" class="h-8 w-8" aria-hidden="true">
                            <defs>
                                <linearGradient id="navBlade" x1="0%" y1="100%" x2="100%" y2="0%">
                                    <stop offset="0%" stop-color="#B52328" />
                                    <stop offset="55%" stop-color="#C98E27" />
                                    <stop offset="100%" stop-color="#FFF8EE" />
                                </linearGradient>
                            </defs>
                            <polygon points="18,3 46,3 61,18 61,46 46,61 18,61 3,46 3,18" fill="#110E0D" stroke="#C98E27" stroke-width="2.4" />
                            <polygon points="20,7 44,7 57,20 57,44 44,57 20,57 7,44 7,20" fill="none" stroke="#B52328" stroke-width="1.2" stroke-opacity="0.75" />
                            <path d="M10,51 L54,13" stroke="url(#navBlade)" stroke-width="2.4" stroke-linecap="round" />
                        </svg>
                        <span class="absolute inset-0 flex items-center justify-center font-serif font-bold text-[11px] tracking-[0.08em] text-[#F8F2EA]">
                            {SITE_CONFIG.initials}
                        </span>
                    </span>
                    <span class="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F8F2EA]">
                        {format!("{} {}", SITE_CONFIG.first_name, SITE_CONFIG.last_name)}
                    </span>
                    <span class="hidden sm:inline-block border border-[#C98E27]/45 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#C98E27]">
                        "RUST WASM"
                    </span>
                </button>

                <nav aria-label="Primary" class="hidden lg:flex items-center gap-4 xl:gap-5">
                    {NAV_ITEMS.iter().map(|item| {
                        let id = item.id;
                        view! {
                            <button
                                type="button"
                                on:click=move |_| go(id)
                                class="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F8F2EA]/75 hover:text-[#F8F2EA] transition-colors cursor-pointer"
                            >
                                <span class="text-[#B52328] font-semibold">{item.num}</span>
                                <span>{item.label}</span>
                            </button>
                        }
                    }).collect_view()}
                </nav>

                <button
                    type="button"
                    aria-expanded=move || mobile_open.get().to_string()
                    aria-label=move || if mobile_open.get() { "Close chapter menu" } else { "Open chapter menu" }
                    on:click=move |_| set_mobile_open.update(|v| *v = !*v)
                    class="lg:hidden inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase border border-white/20 px-2.5 py-1.5 text-[#F8F2EA] cursor-pointer"
                >
                    <span class="text-[#B52328] font-bold">
                        {move || if mobile_open.get() { "✕" } else { "☰" }}
                    </span>
                    <span>"CHAPTERS"</span>
                </button>
            </div>

            {move || mobile_open.get().then(|| view! {
                <div class="lg:hidden absolute top-14 left-0 right-0 bg-[#110E0D]/96 backdrop-blur-md border-b border-white/15 px-5 py-4 shadow-2xl">
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {NAV_ITEMS.iter().map(|item| {
                            let id = item.id;
                            view! {
                                <button
                                    type="button"
                                    on:click=move |_| go(id)
                                    class="flex items-center gap-2 border border-white/15 px-3 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] text-left cursor-pointer"
                                >
                                    <span class="text-[#B52328] font-semibold">{item.num}</span>
                                    <span>{item.label}</span>
                                </button>
                            }
                        }).collect_view()}
                    </div>
                </div>
            })}
        </header>
    }
}
