use leptos::prelude::*;

#[component]
pub fn GitHubMark(#[prop(default = "h-4 w-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class=class>
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
    }
}

#[component]
pub fn MakimonoScrollArtifact() -> impl IntoView {
    let quotes = [
        "True strength is discipline unseen.",
        "One strike, zero wasted motion.",
        "Build for the storm, ship in the wind.",
    ];
    let (quote_idx, set_quote_idx) = signal::<Option<usize>>(None);

    view! {
        <div class="relative inline-flex items-center gap-3">
            <button
                type="button"
                title="Click to unroll Makimono wisdom"
                on:click=move |_| {
                    set_quote_idx.update(|cur| {
                        *cur = Some(match cur {
                            None => 0,
                            Some(i) => (*i + 1) % quotes.len(),
                        });
                    });
                }
                class="katana-interactive group relative inline-flex items-center cursor-pointer focus:outline-none"
            >
                <svg
                    width="176"
                    height="46"
                    viewBox="0 0 176 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
                >
                    <rect x="16" y="8" width="144" height="30" fill="#EFE6D8" stroke="#1A1614" stroke-width="1.4" />
                    <line x1="28" y1="17" x2="148" y2="17" stroke="#B52328" stroke-width="1.1" stroke-opacity="0.65" />
                    <line x1="28" y1="24" x2="132" y2="24" stroke="#1A1614" stroke-width="1.1" stroke-opacity="0.45" />
                    <line x1="28" y1="30" x2="112" y2="30" stroke="#1A1614" stroke-width="1.1" stroke-opacity="0.3" />
                    <rect x="136" y="21" width="12" height="12" fill="#B52328" />
                    <rect x="8" y="3" width="10" height="40" rx="2" fill="#1A1614" stroke="#C98E27" stroke-width="1.3" />
                    <circle cx="13" cy="23" r="2.2" fill="#C98E27" />
                    <rect x="158" y="3" width="10" height="40" rx="2" fill="#1A1614" stroke="#C98E27" stroke-width="1.3" />
                    <circle cx="163" cy="23" r="2.2" fill="#C98E27" />
                </svg>
            </button>

            {move || quote_idx.get().map(|i| view! {
                <span class="border border-[#B52328]/40 bg-[#EFE6D8] px-3 py-1 font-serif italic text-xs text-[#1A1614] shadow-sm">
                    {format!("\"{}\"", quotes[i])}
                </span>
            })}
        </div>
    }
}

#[component]
pub fn KatanaDividerArtifact() -> impl IntoView {
    let (glint, set_glint) = signal(false);

    view! {
        <button
            type="button"
            aria-label="Strike Sakai katana divider"
            title="Click to flash steel edge"
            on:click=move |_| {
                set_glint.set(true);
                set_timeout(move || set_glint.set(false), std::time::Duration::from_millis(550));
            }
            class="group relative w-full py-2 flex items-center justify-center cursor-pointer focus:outline-none"
        >
            <svg
                viewBox="0 0 640 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="w-full max-w-2xl h-9 overflow-visible"
            >
                <rect x="16" y="15" width="320" height="7" rx="3" fill="#1A1614" stroke="#62584F" stroke-width="1" />
                <rect x="48" y="14" width="18" height="9" fill="#B52328" />
                <path
                    d="M336 16.5L612 13L626 17.5L608 21.5L336 20.5V16.5Z"
                    fill=move || if glint.get() { "#FFF9EE" } else { "#E5DED2" }
                    stroke="#1A1614"
                    stroke-width="1.2"
                    class="transition-colors duration-300"
                />
                <path d="M338 18.2H612" stroke="#B52328" stroke-width="1" />
                <rect x="330" y="8" width="6" height="21" rx="1.5" fill="#C98E27" stroke="#110E0D" stroke-width="1.1" />
                <rect x="230" y="14" width="100" height="9" rx="2" fill="#1A1614" stroke="#B52328" stroke-width="1.1" />
                <path d="M242 15L250 22M256 15L264 22M270 15L278 22M284 15L292 22M298 15L306 22M312 15L320 22" stroke="#F4EFE6" stroke-width="1.1" />
            </svg>
        </button>
    }
}

#[component]
pub fn KunaiTrioArtifact() -> impl IntoView {
    let (spin_count, set_spin_count) = signal(0i32);

    view! {
        <button
            type="button"
            aria-label="Spin throwing Kunai tools"
            title="Click to spin Ghost Kunai"
            on:click=move |_| set_spin_count.update(|c| *c += 1)
            class="katana-interactive group relative inline-flex items-center gap-2 cursor-pointer focus:outline-none"
        >
            {(0..3).map(|i| view! {
                <svg
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style:transform=move || format!("rotate({}deg)", spin_count.get() * 180 + (i - 1) * 18)
                    class="transition-transform duration-500 ease-out"
                >
                    <path d="M22 4L29 21L22 25L15 21L22 4Z" fill="#F4EFE6" stroke="#110E0D" stroke-width="1.3" />
                    <line x1="22" y1="6" x2="22" y2="24" stroke="#B52328" stroke-width="1.2" />
                    <rect x="20.5" y="25" width="3" height="9" fill="#1A1614" />
                    <circle cx="22" cy="37" r="3.2" stroke="#C98E27" stroke-width="1.6" fill="none" />
                </svg>
            }).collect_view()}
        </button>
    }
}

#[component]
pub fn GhostMaskArtifact(#[prop(default = "w-20 h-20")] class: &'static str) -> impl IntoView {
    view! {
        <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            class=format!("pointer-events-none select-none {class}")
        >
            <circle cx="60" cy="60" r="52" stroke="#B52328" stroke-width="1.4" stroke-opacity="0.55" stroke-dasharray="6 4" />
            <path d="M28 42C28 30 42 22 60 22C78 22 92 30 92 42L87 82L60 100L33 82L28 42Z" fill="#151110" stroke="#C98E27" stroke-width="1.6" />
            <path d="M35 43L56 50L50 56L33 50L35 43Z" fill="#B52328" />
            <path d="M85 43L64 50L70 56L87 50L85 43Z" fill="#B52328" />
            <path d="M36 66L60 76L84 66L79 84L60 95L41 84L36 66Z" fill="#110E0D" stroke="#B52328" stroke-width="1.4" />
            <path d="M44 74L49 82M54 77L57 85M66 77L63 85M76 74L71 82" stroke="#F4EFE6" stroke-width="1.3" />
        </svg>
    }
}

#[component]
pub fn StrawKasaArtifact() -> impl IntoView {
    let (tilt, set_tilt) = signal(false);

    view! {
        <button
            type="button"
            aria-label="Tilt Ronin Kasa hat"
            title="Click to tip hat"
            on:click=move |_| set_tilt.update(|v| *v = !*v)
            class=move || format!(
                "inline-block cursor-pointer focus:outline-none transition-transform duration-500 {}",
                if tilt.get() { "-rotate-6 scale-105" } else { "rotate-0" }
            )
        >
            <svg width="136" height="58" viewBox="0 0 136 58" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M68 6L130 42C102 48 34 48 6 42L68 6Z" fill="#EFE6D8" stroke="#1A1614" stroke-width="1.6" />
                <path d="M68 6L46 45M68 6L68 46M68 6L90 45M32 27C55 31 81 31 104 27" stroke="#62584F" stroke-width="1" stroke-opacity="0.65" />
                <path d="M48 45L58 55M88 45L78 55" stroke="#B52328" stroke-width="1.6" />
            </svg>
        </button>
    }
}

#[component]
pub fn ToriiShrineArtifact(#[prop(default = "w-28 h-24")] class: &'static str) -> impl IntoView {
    view! {
        <svg
            viewBox="0 0 160 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            class=format!("pointer-events-none select-none {class}")
        >
            <path d="M12 22C46 30 114 30 148 22L142 32C112 37 48 37 18 32L12 22Z" fill="#110E0D" stroke="#F8F2EA" stroke-width="1.2" stroke-opacity="0.5" />
            <rect x="24" y="46" width="112" height="7" fill="#110E0D" stroke="#F8F2EA" stroke-width="1" stroke-opacity="0.4" />
            <rect x="40" y="31" width="9" height="82" fill="#110E0D" />
            <rect x="111" y="31" width="9" height="82" fill="#110E0D" />
            <rect x="74" y="33" width="12" height="15" fill="#C98E27" />
        </svg>
    }
}

#[component]
pub fn SmokeBombHankoArtifact() -> impl IntoView {
    let (popped, set_popped) = signal(false);

    view! {
        <button
            type="button"
            aria-label="Drop Tsushima Kemuridama smoke bomb"
            title="Click to trigger Kemuridama puff"
            on:click=move |_| {
                set_popped.set(true);
                set_timeout(move || set_popped.set(false), std::time::Duration::from_millis(750));
            }
            class="katana-interactive relative inline-flex items-center gap-2 cursor-pointer focus:outline-none"
        >
            {move || popped.get().then(|| view! {
                <span aria-hidden="true" class="absolute -inset-3 rounded-full bg-[#B52328]/35 animate-ping pointer-events-none" />
            })}
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 6C24 2 28 3 30 6" stroke="#C98E27" stroke-width="1.6" />
                <rect x="18" y="8" width="8" height="4" fill="#1A1614" stroke="#C98E27" />
                <circle cx="22" cy="25" r="13" fill="#191413" stroke="#B52328" stroke-width="1.6" />
                <path d="M10 25H34" stroke="#B52328" stroke-width="2.5" />
                <circle cx="22" cy="25" r="3" fill="#F4EFE6" />
            </svg>
        </button>
    }
}
