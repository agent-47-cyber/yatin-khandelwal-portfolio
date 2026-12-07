use leptos::prelude::*;
use crate::fx_bridge::scroll_to_selector;

struct RailChapter {
    id: &'static str,
    roman: &'static str,
    label: &'static str,
}

const CHAPTERS: &[RailChapter] = &[
    RailChapter { id: "#opening", roman: "I", label: "Story" },
    RailChapter { id: "#work", roman: "II", label: "Tales" },
    RailChapter { id: "#stack", roman: "III", label: "Stack" },
    RailChapter { id: "#reel", roman: "IV", label: "30 Frames" },
    RailChapter { id: "#story", roman: "V", label: "Chronicle" },
    RailChapter { id: "#receipts", roman: "VI", label: "Proof Seals" },
    RailChapter { id: "#services", roman: "VII", label: "For Hire" },
];

#[component]
pub fn ScrollKatanaRail(scroll_progress: ReadSignal<f64>) -> impl IntoView {
    view! {
        <aside
            aria-label="Story scroll blade"
            class="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 pointer-events-auto"
        >
            <div
                title=move || format!("Scroll Progress: {}%", (scroll_progress.get().clamp(0.0, 1.0) * 100.0).round() as i32)
                class="relative w-8 h-44 flex flex-col items-center bg-[#110E0D]/75 backdrop-blur-md border border-white/15 py-2 shadow-xl overflow-hidden"
            >
                <span class="font-jp text-[10px] text-[#C98E27] mb-1">"刀"</span>

                <div class="relative w-3 flex-1 flex justify-center">
                    <div class="w-[2px] h-full bg-white/15" />
                    <div
                        class="absolute top-0 flex flex-col items-center transition-transform duration-75 will-change-transform"
                        style:transform=move || {
                            let travel = (scroll_progress.get().clamp(0.0, 1.0) * 110.0).round() as i32;
                            format!("translateY({travel}px)")
                        }
                    >
                        <div class="w-1.5 h-4 bg-[#B52328] border border-[#F8F2EA]/60" />
                        <div class="w-4 h-1 bg-[#C98E27]" />
                        <div class="w-[3px] h-10 bg-gradient-to-b from-[#F8F2EA] via-[#D8D1C7] to-[#B52328]" />
                    </div>
                </div>

                <span class="font-mono text-[9px] text-[#F8F2EA]/75 mt-1">
                    {move || format!("{:02}%", (scroll_progress.get().clamp(0.0, 1.0) * 100.0).round() as i32)}
                </span>
            </div>

            <nav
                aria-label="Chapter quick jump"
                class="flex flex-col items-center gap-1.5 bg-[#110E0D]/75 backdrop-blur-md border border-white/15 px-1.5 py-2"
            >
                {CHAPTERS.iter().enumerate().map(|(idx, ch)| {
                    let id = ch.id;
                    let is_active = move || {
                        let clamped = scroll_progress.get().clamp(0.0, 1.0);
                        let active_idx = ((clamped * CHAPTERS.len() as f64).floor() as usize)
                            .min(CHAPTERS.len() - 1);
                        active_idx == idx
                    };
                    view! {
                        <button
                            type="button"
                            title=format!("{} · {}", ch.roman, ch.label)
                            aria-label=format!("Jump to {}", ch.label)
                            on:click=move |_| scroll_to_selector(id)
                            class=move || format!(
                                "w-5 h-5 flex items-center justify-center font-mono text-[9px] transition-all cursor-pointer {}",
                                if is_active() {
                                    "bg-[#B52328] text-[#F8F2EA] font-semibold scale-105"
                                } else {
                                    "text-[#A89E91] hover:text-[#F8F2EA]"
                                }
                            )
                        >
                            {ch.roman}
                        </button>
                    }
                }).collect_view()}
            </nav>
        </aside>
    }
}
