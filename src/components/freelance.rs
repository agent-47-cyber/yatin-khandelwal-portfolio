use std::time::Duration;
use leptos::prelude::*;
use leptos::ev::SubmitEvent;
use serde::Serialize;
use wasm_bindgen_futures::spawn_local;
use crate::components::artifacts::ToriiShrineArtifact;
use crate::data::{BUDGETS, FREELANCE_CONTRACTS, SITE_CONFIG, TIMELINES};
use crate::fx_bridge::{copy_text_with_fallback, post_json, url_encode};

#[derive(Clone, Copy, PartialEq, Eq)]
enum SubmitState {
    Idle,
    Sending,
    Sent,
    Error,
}

#[derive(Serialize)]
struct FormSubmitPayload<'a> {
    name: &'a str,
    email: &'a str,
    _replyto: &'a str,
    _subject: &'a str,
    scope: &'a str,
    timeline: &'a str,
    budget: &'a str,
    message: &'a str,
    _template: &'a str,
    _captcha: &'a str,
}

#[component]
pub fn FreelanceSection() -> impl IntoView {
    let (name, set_name) = signal(String::new());
    let (client_email, set_client_email) = signal(String::new());
    let (selected_service, set_selected_service) = signal(FREELANCE_CONTRACTS[0].tab_label);
    let (timeline, set_timeline) = signal(TIMELINES[1]);
    let (budget, set_budget) = signal(BUDGETS[3]);
    let (details, set_details) = signal(String::new());
    let (copied, set_copied) = signal(false);
    let (submit_state, set_submit_state) = signal(SubmitState::Idle);

    let build_brief = move || {
        let n = name.get();
        let e = client_email.get();
        let d = details.get();
        format!(
            "Hi Yatin,\n\nI'd like to commission a freelance project:\n- Name: {}\n- Reply Email: {}\n- Scope: {}\n- Timeline: {}\n- Budget: {}\n- Details:\n{}\n",
            if n.trim().is_empty() { "[Your Name]" } else { n.trim() },
            if e.trim().is_empty() { "[Your Email]" } else { e.trim() },
            selected_service.get(),
            timeline.get(),
            budget.get(),
            if d.trim().is_empty() { "[Project goals, links, or deadline]" } else { d.trim() }
        )
    };

    let mailto_href = move || {
        let subj = format!("Freelance Commission: {} ({})", selected_service.get(), timeline.get());
        let brief = build_brief();
        format!(
            "mailto:{}?subject={}&body={}",
            SITE_CONFIG.contact_email,
            url_encode(&subj),
            url_encode(&brief)
        )
    };

    let handle_copy = move |_| {
        copy_text_with_fallback(&build_brief());
        set_copied.set(true);
        set_timeout(move || set_copied.set(false), Duration::from_millis(2400));
    };

    let handle_submit = move |ev: SubmitEvent| {
        ev.prevent_default();
        if submit_state.get_untracked() == SubmitState::Sending {
            return;
        }
        set_submit_state.set(SubmitState::Sending);

        let n = name.get_untracked();
        let em = client_email.get_untracked();
        let sc = selected_service.get_untracked();
        let tl = timeline.get_untracked();
        let bg = budget.get_untracked();
        let dt = details.get_untracked();
        let subj = format!("Freelance Commission: {sc} ({tl})");
        let msg = if dt.trim().is_empty() {
            "No additional project notes provided."
        } else {
            dt.trim()
        };

        let body_json = serde_json::to_string(&FormSubmitPayload {
            name: n.trim(),
            email: em.trim(),
            _replyto: em.trim(),
            _subject: &subj,
            scope: sc,
            timeline: tl,
            budget: bg,
            message: msg,
            _template: "table",
            _captcha: "false",
        })
        .unwrap_or_default();

        let endpoint = format!("https://formsubmit.co/ajax/{}", SITE_CONFIG.contact_email);
        spawn_local(async move {
            match post_json(&endpoint, &body_json).await {
                Ok(_) => {
                    set_submit_state.set(SubmitState::Sent);
                    set_name.set(String::new());
                    set_client_email.set(String::new());
                    set_details.set(String::new());
                }
                Err(_) => {
                    set_submit_state.set(SubmitState::Error);
                }
            }
        });
    };

    view! {
        <section
            id="services"
            class="relative bg-[#B52328] text-[#F8F2EA] py-24 sm:py-32 px-5 sm:px-8 overflow-x-clip"
        >
            <img
                src="/tsushima/gallery/tsushima-20.jpg"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
            />

            <div class="relative z-20 mx-auto max-w-7xl">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/25 pb-8 mb-14">
                    <div>
                        <div class="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-[#F8F2EA]/85 mb-3">
                            <span class="font-jp text-base">"第五章"</span>
                            <span>"CHAPTER 05 · FOR HIRE"</span>
                        </div>
                        <h2 class="font-impact text-5xl sm:text-7xl uppercase leading-[0.9] text-[#F8F2EA]">
                            "FREELANCE & COMMISSIONS"
                        </h2>
                    </div>
                    <div class="flex items-center gap-6">
                        <p class="font-serif italic text-lg sm:text-xl text-[#F8F2EA]/90 max-w-md">
                            "Select a discipline below and send your project brief directly — engineered for speed, clarity, and real-world launch."
                        </p>
                        <div data-services-torii class="hidden md:block shrink-0">
                            <ToriiShrineArtifact class="w-28 h-24" />
                        </div>
                    </div>
                </div>

                <div data-services-grid class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                    {FREELANCE_CONTRACTS.iter().enumerate().map(|(i, c)| {
                        let label = c.tab_label;
                        let is_active = move || selected_service.get() == label;
                        view! {
                            <button
                                type="button"
                                data-service-card
                                on:click=move |_| set_selected_service.set(label)
                                class=move || format!(
                                    "text-left p-6 border transition-all cursor-pointer flex flex-col justify-between {}",
                                    if is_active() {
                                        "bg-[#110E0D] border-[#F8F2EA] text-[#F8F2EA] shadow-2xl"
                                    } else {
                                        "bg-black/20 border-white/30 text-[#F8F2EA] hover:bg-black/35"
                                    }
                                )
                            >
                                <div>
                                    <div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase mb-3">
                                        <span class="opacity-80">{format!("0{} · {}", i + 1, c.turnaround)}</span>
                                        <span class=move || format!(
                                            "px-2 py-0.5 text-[9px] {}",
                                            if is_active() { "bg-[#B52328] text-[#F8F2EA]" } else { "border border-white/30" }
                                        )>
                                            {move || if is_active() { "SELECTED" } else { "SELECT" }}
                                        </span>
                                    </div>
                                    <h3 class="font-impact text-2xl uppercase leading-tight">{c.tab_label}</h3>
                                    <p class="mt-2 font-serif text-base text-[#F8F2EA]/85 leading-snug">{c.short_desc}</p>
                                </div>
                                <p class="mt-5 pt-3 border-t border-white/15 font-mono text-[10px] uppercase text-[#F8F2EA]/75">
                                    {format!("Proof: {}", c.proof)}
                                </p>
                            </button>
                        }
                    }).collect_view()}
                </div>

                <div
                    data-commission-box
                    class="bg-[#110E0D] text-[#F8F2EA] border border-white/20 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                    <div class="lg:col-span-5 space-y-4">
                        <p class="font-mono text-[11px] tracking-[0.2em] text-[#B52328] uppercase">
                            "COMMISSION BRIEF BUILDER"
                        </p>
                        <h3 class="font-impact text-4xl sm:text-5xl uppercase leading-[0.92]">
                            "START A PROJECT"
                        </h3>
                        <p class="font-serif text-lg text-[#F8F2EA]/80 leading-relaxed">
                            "Tell me what you need built, your target launch window, and any existing stack. Your brief formats automatically for instant email or copy-paste."
                        </p>

                        <div class="border-t border-white/15 pt-4 space-y-2 font-mono text-xs text-[#A89E91]">
                            <div>
                                <span class="text-[#F8F2EA]">"ACTIVE SCOPE: "</span>
                                {move || selected_service.get()}
                            </div>
                            <div>
                                <span class="text-[#F8F2EA]">"TIMELINE: "</span>
                                {move || timeline.get()}
                            </div>
                            <div>
                                <span class="text-[#F8F2EA]">"BUDGET: "</span>
                                {move || budget.get()}
                            </div>
                        </div>
                    </div>

                    <form on:submit=handle_submit class="lg:col-span-7 space-y-5">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label class="block space-y-1.5">
                                <span class="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                                    "YOUR NAME"
                                </span>
                                <input
                                    type="text"
                                    required
                                    prop:value=move || name.get()
                                    on:input=move |ev| set_name.set(event_target_value(&ev))
                                    placeholder="Alex Mercer"
                                    class="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
                                />
                            </label>

                            <label class="block space-y-1.5">
                                <span class="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                                    "YOUR EMAIL"
                                </span>
                                <input
                                    type="email"
                                    required
                                    prop:value=move || client_email.get()
                                    on:input=move |ev| set_client_email.set(event_target_value(&ev))
                                    placeholder="you@company.com"
                                    class="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
                                />
                            </label>
                        </div>

                        <div class="space-y-1.5">
                            <span class="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                                "TIMELINE"
                            </span>
                            <div class="flex flex-wrap gap-2">
                                {TIMELINES.iter().map(|t| {
                                    let val = *t;
                                    view! {
                                        <button
                                            type="button"
                                            on:click=move |_| set_timeline.set(val)
                                            class=move || format!(
                                                "px-3 py-1.5 font-mono text-[11px] uppercase border cursor-pointer transition-colors {}",
                                                if timeline.get() == val {
                                                    "bg-[#B52328] border-[#B52328] text-[#F8F2EA]"
                                                } else {
                                                    "border-white/20 text-[#F8F2EA]/80 hover:border-white/50"
                                                }
                                            )
                                        >
                                            {val}
                                        </button>
                                    }
                                }).collect_view()}
                            </div>
                        </div>

                        <div class="space-y-1.5">
                            <span class="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                                "ESTIMATED BUDGET"
                            </span>
                            <div class="flex flex-wrap gap-2">
                                {BUDGETS.iter().map(|b| {
                                    let val = *b;
                                    view! {
                                        <button
                                            type="button"
                                            on:click=move |_| set_budget.set(val)
                                            class=move || format!(
                                                "px-3 py-1.5 font-mono text-[11px] uppercase border cursor-pointer transition-colors {}",
                                                if budget.get() == val {
                                                    "bg-[#F8F2EA] border-[#F8F2EA] text-[#110E0D] font-semibold"
                                                } else {
                                                    "border-white/20 text-[#F8F2EA]/80 hover:border-white/50"
                                                }
                                            )
                                        >
                                            {val}
                                        </button>
                                    }
                                }).collect_view()}
                            </div>
                        </div>

                        <label class="block space-y-1.5">
                            <span class="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A89E91]">
                                "PROJECT DETAILS"
                            </span>
                            <textarea
                                rows="3"
                                prop:value=move || details.get()
                                on:input=move |ev| set_details.set(event_target_value(&ev))
                                placeholder="Describe what you're building, key features, or target launch date..."
                                class="w-full bg-[#191413] border border-white/20 px-3.5 py-2.5 text-sm text-[#F8F2EA] placeholder:text-[#A89E91]/50 focus:border-[#B52328] focus:outline-none"
                            />
                        </label>

                        <div class="space-y-3 pt-2">
                            <div class="flex flex-wrap items-center gap-3">
                                <button
                                    type="submit"
                                    disabled=move || submit_state.get() == SubmitState::Sending
                                    class="inline-flex items-center gap-2 bg-[#B52328] text-[#F8F2EA] px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#F8F2EA] hover:text-[#110E0D] transition-colors cursor-pointer disabled:opacity-60"
                                >
                                    <span>
                                        {move || if submit_state.get() == SubmitState::Sending {
                                            "SENDING BRIEF..."
                                        } else {
                                            "SEND COMMISSION BRIEF"
                                        }}
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    on:click=handle_copy
                                    class="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F8F2EA] hover:border-[#B52328] transition-colors cursor-pointer"
                                >
                                    <span>
                                        {move || if copied.get() { "✓ BRIEF COPIED" } else { "COPY BRIEF" }}
                                    </span>
                                </button>
                            </div>

                            {move || (submit_state.get() == SubmitState::Sent).then(|| view! {
                                <p role="status" class="border border-emerald-400/40 bg-emerald-950/50 px-4 py-2.5 font-mono text-xs text-emerald-200">
                                    {format!("Brief sent directly to {} — I'll get back to you soon.", SITE_CONFIG.contact_email)}
                                </p>
                            })}

                            {move || (submit_state.get() == SubmitState::Error).then(|| view! {
                                <div role="status" class="border border-[#B52328]/50 bg-[#191413] px-4 py-2.5 font-mono text-xs text-[#F8F2EA] flex flex-wrap items-center justify-between gap-2">
                                    <span>"Direct form relay unavailable right now — use your email app or Copy Brief."</span>
                                    <a href=mailto_href class="text-[#C98E27] underline uppercase font-semibold">
                                        "OPEN EMAIL APP ↗"
                                    </a>
                                </div>
                            })}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    }
}
