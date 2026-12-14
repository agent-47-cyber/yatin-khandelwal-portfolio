#[derive(Clone, Copy, PartialEq, Eq)]
pub struct SiteConfig {
    pub name: &'static str,
    pub first_name: &'static str,
    pub last_name: &'static str,
    pub initials: &'static str,
    pub handle: &'static str,
    pub role: &'static str,
    pub location: &'static str,
    pub education: &'static str,
    pub availability: &'static str,
    pub contact_email: &'static str,
    pub github_url: &'static str,
    pub linkedin_url: &'static str,
    pub instagram_url: &'static str,
    pub instagram_handle: &'static str,
    pub katana_cursor_image: &'static str,
}

pub const SITE_CONFIG: SiteConfig = SiteConfig {
    name: "Yatin Khandelwal",
    first_name: "YATIN",
    last_name: "KHANDELWAL",
    initials: "YK",
    handle: "agent-47-cyber",
    role: "Full-Stack Engineer · System Designer · AI Builder",
    location: "Jaipur, India",
    education: "SKIT Jaipur · B.Tech CSE (2024–2028)",
    availability: "Open to Freelance & Internships",
    contact_email: "khandelwalyatin2@gmail.com",
    github_url: "https://github.com/agent-47-cyber",
    linkedin_url: "https://www.linkedin.com/in/yatin-khandelwal-276068271/",
    instagram_url: "https://www.instagram.com/_this_is_yatin",
    instagram_handle: "_this_is_yatin",
    katana_cursor_image: "/images/katana-cursor.png",
};

#[derive(Clone, Copy, PartialEq, Eq)]
pub struct TsushimaScene {
    pub id: &'static str,
    pub index: &'static str,
    pub title: &'static str,
    pub caption: &'static str,
    pub src: &'static str,
}

pub const TSUSHIMA_SCENES: &[TsushimaScene] = &[
    TsushimaScene { id: "tsushima-01", index: "01", title: "SUNSET FLEET", caption: "Katana hilt before glowing sunset ships", src: "/tsushima/gallery/tsushima-01.jpg" },
    TsushimaScene { id: "tsushima-02", index: "02", title: "IRON STEED", caption: "Armored samurai riding black horse", src: "/tsushima/gallery/tsushima-02.jpg" },
    TsushimaScene { id: "tsushima-03", index: "03", title: "WHITE REEDS", caption: "Jin riding white horse through reeds", src: "/tsushima/gallery/tsushima-03.jpg" },
    TsushimaScene { id: "tsushima-04", index: "04", title: "GOLDEN TEMPLE", caption: "Golden Temple among yellow ginkgo trees", src: "/tsushima/gallery/tsushima-04.jpg" },
    TsushimaScene { id: "tsushima-05", index: "05", title: "MISTY BLADE", caption: "Jin gripping katana in misty forest", src: "/tsushima/gallery/tsushima-05.jpg" },
    TsushimaScene { id: "tsushima-06", index: "06", title: "AUTUMN CROSSING", caption: "Rider crossing misty golden autumn field", src: "/tsushima/gallery/tsushima-06.jpg" },
    TsushimaScene { id: "tsushima-07", index: "07", title: "KASA MONOCHROME", caption: "Monochrome Jin wearing straw kasa hat", src: "/tsushima/gallery/tsushima-07.jpg" },
    TsushimaScene { id: "tsushima-08", index: "08", title: "NIGHT EMBERS", caption: "Jin with katana amid night embers", src: "/tsushima/gallery/tsushima-08.jpg" },
    TsushimaScene { id: "tsushima-09", index: "09", title: "BAMBOO TRAIL", caption: "Armored rider in lush bamboo forest", src: "/tsushima/gallery/tsushima-09.jpg" },
    TsushimaScene { id: "tsushima-10", index: "10", title: "WAR CRY", caption: "Jin in straw hat shouting fiercely", src: "/tsushima/gallery/tsushima-10.jpg" },
    TsushimaScene { id: "tsushima-11", index: "11", title: "GOLDEN RIVER", caption: "Horseback samurai beside misty golden river", src: "/tsushima/gallery/tsushima-11.jpg" },
    TsushimaScene { id: "tsushima-12", index: "12", title: "SMOKE & STRAW", caption: "Samurai in straw hat amid smoke", src: "/tsushima/gallery/tsushima-12.jpg" },
    TsushimaScene { id: "tsushima-13", index: "13", title: "MOONLIT RIDER", caption: "Rider on armored horse under moon", src: "/tsushima/gallery/tsushima-13.jpg" },
    TsushimaScene { id: "tsushima-14", index: "14", title: "MISTY SHORE", caption: "Jin standing beside misty lake shore", src: "/tsushima/gallery/tsushima-14.jpg" },
    TsushimaScene { id: "tsushima-15", index: "15", title: "INFERNO STAND", caption: "Jin standing before raging orange inferno", src: "/tsushima/gallery/tsushima-15.jpg" },
    TsushimaScene { id: "tsushima-16", index: "16", title: "STANCE IN INK", caption: "Monochrome Jin crouching with drawn katana", src: "/tsushima/gallery/tsushima-16.jpg" },
    TsushimaScene { id: "tsushima-17", index: "17", title: "WEATHERED KASA", caption: "Jin portrait under weathered straw hat", src: "/tsushima/gallery/tsushima-17.jpg" },
    TsushimaScene { id: "tsushima-18", index: "18", title: "SUNLIT WOODS", caption: "Rider galloping into sunlit golden woods", src: "/tsushima/gallery/tsushima-18.jpg" },
    TsushimaScene { id: "tsushima-19", index: "19", title: "GILDED GHOST", caption: "Masked Jin in golden scale armor", src: "/tsushima/gallery/tsushima-19.jpg" },
    TsushimaScene { id: "tsushima-20", index: "20", title: "CRIMSON BRIDGE", caption: "Rider crossing bridge amid red flowers", src: "/tsushima/gallery/tsushima-20.jpg" },
    TsushimaScene { id: "tsushima-21", index: "21", title: "DRAWN STEEL", caption: "Jin brandishing katana on armored horse", src: "/tsushima/gallery/tsushima-21.jpg" },
    TsushimaScene { id: "tsushima-22", index: "22", title: "FROST & GINKGO", caption: "Rider approaching snowy golden autumn forest", src: "/tsushima/gallery/tsushima-22.jpg" },
    TsushimaScene { id: "tsushima-23", index: "23", title: "TWIN BLADES", caption: "Symmetrical mirrored Jin crossing twin katanas", src: "/tsushima/gallery/tsushima-23.jpg" },
    TsushimaScene { id: "tsushima-24", index: "24", title: "SUNSET RIDGE", caption: "Samurai walking across glowing sunset hillside", src: "/tsushima/gallery/tsushima-24.jpg" },
    TsushimaScene { id: "tsushima-25", index: "25", title: "MAPLE STORM", caption: "Masked Ghost amid falling maple leaves", src: "/tsushima/gallery/tsushima-25.jpg" },
    TsushimaScene { id: "tsushima-26", index: "26", title: "PAMPAS WIND", caption: "Masked Ghost riding past white pampas", src: "/tsushima/gallery/tsushima-26.jpg" },
    TsushimaScene { id: "tsushima-27", index: "27", title: "SNOWY BRIDGE", caption: "Horseback rider overlooking snowy river bridge", src: "/tsushima/gallery/tsushima-27.jpg" },
    TsushimaScene { id: "tsushima-28", index: "28", title: "AMBER DRAW", caption: "Jin in orange armor drawing katana", src: "/tsushima/gallery/tsushima-28.jpg" },
    TsushimaScene { id: "tsushima-29", index: "29", title: "HORNED CHARGER", caption: "Rider on horned horse in grass", src: "/tsushima/gallery/tsushima-29.jpg" },
    TsushimaScene { id: "tsushima-30", index: "30", title: "WINTER DUEL", caption: "Jin dueling Khotun Khan in snow", src: "/tsushima/gallery/tsushima-30.jpg" },
];

pub fn get_tsushima_scene(id: &str) -> &'static TsushimaScene {
    TSUSHIMA_SCENES
        .iter()
        .find(|s| s.id == id)
        .unwrap_or(&TSUSHIMA_SCENES[5])
}

#[derive(Clone, Copy, PartialEq, Eq)]
pub struct HeroChapterScene {
    pub id: &'static str,
    pub scene_id: &'static str,
    pub index: &'static str,
    pub kanji: &'static str,
    pub role_tag: &'static str,
    pub title_top: &'static str,
    pub title_accent: &'static str,
    pub subtitle: &'static str,
}

pub const HERO_CHAPTER_SCENES: &[HeroChapterScene] = &[
    HeroChapterScene {
        id: "scene-01",
        scene_id: "tsushima-06",
        index: "01",
        kanji: "第一章",
        role_tag: "UI DESIGNER · GAMER BY HEART",
        title_top: "YATIN",
        title_accent: "KHANDELWAL",
        subtitle: "I craft interfaces that glide like cinema — disciplined engineering underneath, fluid motion on the surface.",
    },
    HeroChapterScene {
        id: "scene-02",
        scene_id: "tsushima-25",
        index: "02",
        kanji: "第二幕",
        role_tag: "AI / ML ENGINEER · LOCAL-FIRST",
        title_top: "AI & ML",
        title_accent: "ENGINEER",
        subtitle: "Offline Roman Hinglish voice typing in SHADOW-6 and developer job-match diagnostics in DevScope AI.",
    },
    HeroChapterScene {
        id: "scene-03",
        scene_id: "tsushima-05",
        index: "03",
        kanji: "第三幕",
        role_tag: "SYSTEM ARCHITECT · DETERMINISTIC",
        title_top: "SYSTEM",
        title_accent: "ARCHITECT",
        subtitle: "Strict Zod API contracts, outage-aware telemetry, and clearly labelled live + simulated civic feeds in Jaipur's CityPulse.",
    },
    HeroChapterScene {
        id: "scene-04",
        scene_id: "tsushima-19",
        index: "04",
        kanji: "第四幕",
        role_tag: "FULL-STACK · WEBGL & GSAP",
        title_top: "FULL-STACK",
        title_accent: "BUILDER",
        subtitle: "From Supabase relational schemas to 60 FPS GSAP, Lenis, Three.js, and Rust WebAssembly motion built for desktop and mobile.",
    },
    HeroChapterScene {
        id: "scene-05",
        scene_id: "tsushima-15",
        index: "05",
        kanji: "第五幕",
        role_tag: "CLOUDFLARE EDGE · OPEN TO FREELANCE",
        title_top: "READY",
        title_accent: "TO SHIP",
        subtitle: "Production client storefronts like Wisdom Computers on Cloudflare Pages — keep scrolling to inspect every build.",
    },
];

#[derive(Clone, Copy)]
pub struct MissionFlowStep {
    pub step: &'static str,
    pub title: &'static str,
    pub detail: &'static str,
}

#[derive(Clone, Copy)]
pub struct MissionMetric {
    pub label: &'static str,
    pub value: &'static str,
}

#[derive(Clone, Copy)]
#[allow(dead_code)]
pub struct Mission {
    pub slug: &'static str,
    pub tale_code: &'static str,
    pub kanji_seal: &'static str,
    pub kanji_spine: &'static str,
    pub stance_group: &'static str,
    pub title: &'static str,
    pub subtitle: &'static str,
    pub badge: &'static str,
    pub role: &'static str,
    pub year: &'static str,
    pub status: &'static str,
    pub image: &'static str,
    pub secondary_image: Option<&'static str>,
    pub tsushima_bg: &'static str,
    pub summary: &'static str,
    pub objective: &'static str,
    pub architecture: &'static str,
    pub flow: &'static [MissionFlowStep],
    pub stack: &'static [&'static str],
    pub github_url: Option<&'static str>,
    pub live_url: Option<&'static str>,
    pub metrics: &'static [MissionMetric],
}

pub const MAIN_MISSIONS: &[Mission] = &[
    Mission {
        slug: "maharshi-chyavana",
        tale_code: "TALE I",
        kanji_seal: "壱",
        kanji_spine: "薬草商店",
        stance_group: "EDGE WEB",
        title: "MAHARSHI CHYAVANA",
        subtitle: "Bilingual Ayurvedic E-Commerce Storefront with Razorpay Checkout",
        badge: "CLIENT SHIP · E-COMMERCE",
        role: "Full-Stack Commerce Developer",
        year: "2026",
        status: "Live Production",
        image: "/projects/maharshi-live.png",
        secondary_image: None,
        tsushima_bg: "/tsushima/gallery/tsushima-09.jpg",
        summary: "Production bilingual (English & Hindi) online Ayurvedic medicine storefront for Maharshi Chyavana (Nehru Bazar, Jaipur) with category browsing, instant search, cart, Razorpay UPI/card checkout, and WhatsApp order support.",
        objective: "Bring an established Nehru Bazar, Jaipur Ayurvedic store online with bilingual English/Hindi browsing across 6 wellness categories, full ingredient transparency, and Razorpay UPI/card/net-banking checkout.",
        architecture: "Built on Next.js App Router with React Server Components, bilingual English/Hindi switching, live medicine search, multi-category product carousels with MRP savings badges, Razorpay payment processing (UPI, Google Pay, PhonePe, Paytm, Visa/Mastercard/RuPay, net banking), and floating WhatsApp support.",
        flow: &[
            MissionFlowStep { step: "01", title: "Bilingual Catalog & Search", detail: "Instant English/Hindi toggle alongside fast search across 6 wellness categories and 30+ classical formulations." },
            MissionFlowStep { step: "02", title: "Ingredient Transparency", detail: "Dedicated product cards with MRP savings, herbal formulation details, and one-click Add to Cart or Buy Now." },
            MissionFlowStep { step: "03", title: "Razorpay Checkout", detail: "End-to-end 3-step ordering flow supporting UPI, Google Pay, PhonePe, Paytm, cards, and net banking." },
            MissionFlowStep { step: "04", title: "Direct Store Support", detail: "Integrated Nehru Bazar shop contact, call line, and floating WhatsApp assistance before and after ordering." },
        ],
        stack: &["Next.js", "TypeScript", "App Router", "Razorpay", "Bilingual EN/HI", "E-Commerce"],
        github_url: None,
        live_url: Some("https://maharshichyavana.com/"),
        metrics: &[
            MissionMetric { label: "DOMAIN", value: "maharshichyavana.com" },
            MissionMetric { label: "LANGUAGES", value: "English + हिंदी" },
            MissionMetric { label: "PAYMENTS", value: "Razorpay UPI & Cards" },
        ],
    },
    Mission {
        slug: "shadow-6",
        tale_code: "TALE II",
        kanji_seal: "弐",
        kanji_spine: "影六音声",
        stance_group: "LOCAL AI",
        title: "SHADOW-6",
        subtitle: "Offline-First Windows Roman Hinglish Voice Typing",
        badge: "LOCAL AI · PYTHON",
        role: "Creator & Systems Engineer",
        year: "2026",
        status: "Active Build",
        image: "/projects/shadow6-general.jpg",
        secondary_image: Some("/projects/shadow6-models.jpg"),
        tsushima_bg: "/tsushima/gallery/tsushima-08.jpg",
        summary: "Offline-first Windows desktop voice typing with Ctrl+1 global hotkey, Roman Hinglish transcription, custom vocabulary, and a built-in Whisper model manager.",
        objective: "Voice dictation tools break down when speakers naturally mix Hindi and English, or force cloud round-trips with privacy risk. SHADOW-6 runs 100% locally on Windows—transcribing bilingual speech into crisp Roman Hinglish inside any active app with safe Clipboard or Typing paste modes and zero accidental submits.",
        architecture: "Built on a Python Windows desktop dashboard (General, Models, and History tabs) separating the Realtek/mic capture worker, local faster-whisper model manager (Distil Large v3, Large v3 Turbo, Medium, Small, Base, Tiny, Large v3), custom vocabulary & auto-formatting pipeline, and LiveWhisper Hindi-to-Roman-Hinglish conversion.",
        flow: &[
            MissionFlowStep { step: "01", title: "Ctrl+1 Global Hotkey", detail: "Toggle dictation from any Windows app with adjustable mic sensitivity and soft audio chime feedback." },
            MissionFlowStep { step: "02", title: "Local Model Manager", detail: "Download and switch between Distil Large v3, Large v3 Turbo, Medium, Small, Base, Tiny, and Large v3 locally." },
            MissionFlowStep { step: "03", title: "Roman Hinglish & Vocab", detail: "Writes spoken Hindi in Latin letters while preserving English terms and user-defined custom vocabulary." },
            MissionFlowStep { step: "04", title: "Safe Injection & History", detail: "Auto-formats capitalization/spacing, saves dictation history, and injects via Clipboard or Typing mode without pressing Enter." },
        ],
        stack: &["Python", "faster-whisper", "LiveWhisper", "Windows Tray", "Offline AI"],
        github_url: Some("https://github.com/agent-47-cyber/shadow-6"),
        live_url: None,
        metrics: &[
            MissionMetric { label: "MODE", value: "100% Offline-First" },
            MissionMetric { label: "LANGUAGES", value: "English + Roman Hinglish" },
            MissionMetric { label: "SAFETY", value: "Zero Auto-Submit" },
        ],
    },
    Mission {
        slug: "citypulse",
        tale_code: "TALE III",
        kanji_seal: "参",
        kanji_spine: "都脈監視",
        stance_group: "SYSTEMS",
        title: "CITYPULSE",
        subtitle: "Real-Time Civic Signal & Telemetry Dashboard for Jaipur",
        badge: "AMIHACKS · CIVIC TELEMETRY",
        role: "Full-Stack & System Architect",
        year: "2026",
        status: "Verified Release",
        image: "/projects/citypulse-live.png",
        secondary_image: None,
        tsushima_bg: "/tsushima/gallery/tsushima-14.jpg",
        summary: "Unifies fragmented civic feeds into a resident-friendly spatial dashboard with normalized 3-hour trend charts, live Leaflet mapping, and failure-aware provider contracts.",
        objective: "Built for AmiHacks Problem Statement 2 to unify fragmented urban feeds in Jaipur with complete source transparency. Live Open-Meteo weather and AQI readings stay clearly separated from labelled transport and civic simulations, with explicit outage states whenever an upstream feed degrades.",
        architecture: "Engineered with Next.js, TypeScript, Supabase, Leaflet, GSAP, Motion, and Zod schema validation. Includes strict API failure contracts (reporting upstream weather/AQI failures as DEGRADED), normalized 3-hour rolling-window analysis, and a deterministic 3-day replay engine isolated from live storage.",
        flow: &[
            MissionFlowStep { step: "01", title: "Timestamped Ingestion", detail: "Normalizes civic reports, transport updates, and AQI/weather feeds through strict Zod contracts." },
            MissionFlowStep { step: "02", title: "Degraded-Safe Fallbacks", detail: "Upstream feed failures surface explicit unavailable or degraded states, while simulated transport and report streams stay clearly badged." },
            MissionFlowStep { step: "03", title: "Unified Map & Trend Sync", detail: "Leaflet map selections and report cards share identical timestamped records and 3-hour trend windows." },
            MissionFlowStep { step: "04", title: "Deterministic Replay Mode", detail: "Three 6-moment replay days run the full analysis rules without polluting live Supabase storage." },
        ],
        stack: &["Next.js", "TypeScript", "Supabase", "Leaflet", "GSAP", "Motion", "Zod"],
        github_url: Some("https://github.com/agent-47-cyber/devscope"),
        live_url: Some("https://citypulse-iota-bice.vercel.app/"),
        metrics: &[
            MissionMetric { label: "SOURCE CLARITY", value: "Live + Labelled Sim Feeds" },
            MissionMetric { label: "VERIFICATION", value: "Unit + Integration Suite" },
            MissionMetric { label: "EVENT", value: "AmiHacks PS-2" },
        ],
    },
    Mission {
        slug: "devscope-ai",
        tale_code: "TALE IV",
        kanji_seal: "肆",
        kanji_spine: "開眼解析",
        stance_group: "LOCAL AI",
        title: "DEVSCOPE AI",
        subtitle: "Developer Intelligence, Job-Match & Project Gap Analyzer",
        badge: "LIVE · AI ANALYTICS",
        role: "Full-Stack & UI Engineer",
        year: "2026",
        status: "Deployed Live",
        image: "/projects/devscope-live.png",
        secondary_image: None,
        tsushima_bg: "/tsushima/gallery/tsushima-25.jpg",
        summary: "An AI-powered developer intelligence dashboard that parses resumes, evaluates LinkedIn profiles, audits GitHub repositories, and pinpoints job-match and project gaps.",
        objective: "Engineers and students lack clear, unified feedback connecting what their resume claims, what their GitHub repos prove, and what target roles actually demand. DevScope AI consolidates all three evaluations inside one fast analytical workspace.",
        architecture: "Combines a modular React/Next.js dashboard with dedicated extraction and analysis views for resume validation, LinkedIn parsing, job-match scoring, and project gap diagnostics backed by structured API endpoints.",
        flow: &[
            MissionFlowStep { step: "01", title: "Resume & Profile Validation", detail: "Client-side heuristics verify genuine resume structure and LinkedIn URLs before running analysis." },
            MissionFlowStep { step: "02", title: "GitHub & Skill Extraction", detail: "Maps repository depth and technical signals against target engineering role criteria." },
            MissionFlowStep { step: "03", title: "Project Gap Diagnostics", detail: "Generates actionable gap breakdowns highlighting missing production skills and portfolio proofs." },
            MissionFlowStep { step: "04", title: "Live Web Deployment", detail: "Shipped publicly with responsive interactive analysis cards and clean visual hierarchy." },
        ],
        stack: &["Next.js", "React", "TypeScript", "AI Pipelines", "Analytics"],
        github_url: Some("https://github.com/agent-47-cyber/devscopeai"),
        live_url: Some("https://devscopeai-nine.vercel.app/"),
        metrics: &[
            MissionMetric { label: "STATUS", value: "Live on Web" },
            MissionMetric { label: "MODULES", value: "Resume · LinkedIn · Gaps" },
            MissionMetric { label: "FOCUS", value: "Career Intelligence" },
        ],
    },
    Mission {
        slug: "wisdom-computers",
        tale_code: "TALE V",
        kanji_seal: "伍",
        kanji_spine: "智店縁端",
        stance_group: "EDGE WEB",
        title: "WISDOM COMPUTERS",
        subtitle: "Production Commercial Web Platform on Cloudflare Pages",
        badge: "CLIENT SHIP · CLOUDFLARE",
        role: "Lead Freelance Developer",
        year: "2026",
        status: "Live Production",
        image: "/projects/wisdom-live.png",
        secondary_image: None,
        tsushima_bg: "/tsushima/gallery/tsushima-18.jpg",
        summary: "Full commercial storefront, repair workshop showcase, and course explorer engineered for Wisdom Computers (Pratap Nagar, Jaipur) and deployed on Cloudflare Pages.",
        objective: "Deliver a fast, trustworthy digital flagship for an established Jaipur computer store, repair center, and training institute—converting local visitors straight into structured WhatsApp Business inquiries.",
        architecture: "Built on Next.js, TypeScript, Base UI, Motion, NumberFlow, cmdk command palette, Supabase, and client-side browser image compression, deployed via Cloudflare Wrangler to Cloudflare Pages (wisdom-computers.pages.dev).",
        flow: &[
            MissionFlowStep { step: "01", title: "Centralized Store Config", detail: "Single-source business configuration powers open/closed hours, Google review proof, and catalog categories." },
            MissionFlowStep { step: "02", title: "Catalog, Workshop & Courses", detail: "Interactive laptop/PC/monitor browsing, hardware repair workshop tools, and Course Explorer." },
            MissionFlowStep { step: "03", title: "WhatsApp Funnel Integration", detail: "Pre-formatted direct WhatsApp Business enquiry flows tuned for zero friction on mobile." },
            MissionFlowStep { step: "04", title: "Cloudflare Edge Delivery", detail: "Configured with wrangler.toml and deployed on Cloudflare Pages for sub-second global loading." },
        ],
        stack: &["Next.js", "TypeScript", "Base UI", "Supabase", "Motion", "Cloudflare Pages"],
        github_url: Some("https://github.com/agent-47-cyber/wisdom_computers_website"),
        live_url: Some("https://wisdom-computers.pages.dev"),
        metrics: &[
            MissionMetric { label: "HOSTING", value: "Cloudflare Pages" },
            MissionMetric { label: "CLIENT", value: "Jaipur Local Business" },
            MissionMetric { label: "CONVERSION", value: "WhatsApp Direct Flow" },
        ],
    },
];

#[derive(Clone, Copy)]
#[allow(dead_code)]
pub struct SideQuest {
    pub id: &'static str,
    pub code: &'static str,
    pub title: &'static str,
    pub genre: &'static str,
    pub summary: &'static str,
    pub github_url: &'static str,
    pub live_url: Option<&'static str>,
    pub tsushima_bg: &'static str,
}

pub const SIDE_QUESTS: &[SideQuest] = &[
    SideQuest {
        id: "orbit-3d",
        code: "SIDE TALE I",
        title: "ORBIT // 3D",
        genre: "WebGL Spatial Station",
        summary: "Interactive 60 FPS orbital observation station built with React Three Fiber, Three.js postprocessing, GSAP camera choreography, and a strict design-system state machine.",
        github_url: "https://github.com/agent-47-cyber/yatin_portfolio",
        live_url: None,
        tsushima_bg: "/tsushima/gallery/tsushima-23.jpg",
    },
    SideQuest {
        id: "watermark-remover",
        code: "SIDE TALE II",
        title: "SYNTHID REMOVER",
        genre: "Privacy Utility",
        summary: "Privacy-first local Python application designed to inspect and strip AI metadata/watermarks cleanly from content you own on your own machine.",
        github_url: "https://github.com/agent-47-cyber/syth-id-and-watermarks-remover",
        live_url: None,
        tsushima_bg: "/tsushima/gallery/tsushima-16.jpg",
    },
];

#[derive(Clone, Copy)]
pub struct StackRef {
    pub label: &'static str,
    pub href: &'static str,
}

#[derive(Clone, Copy)]
pub struct ArsenalLayer {
    pub code: &'static str,
    pub label: &'static str,
    pub tagline: &'static str,
    pub bg: &'static str,
    pub is_accent_card: bool,
    pub items: &'static [&'static str],
    pub used_in: &'static [StackRef],
}

pub const ARSENAL_DECK: &[ArsenalLayer] = &[
    ArsenalLayer {
        code: "00",
        label: "LANGUAGES",
        tagline: "What I write in",
        bg: "/tsushima/gallery/tsushima-07.jpg",
        is_accent_card: false,
        items: &["Rust (WASM)", "TypeScript", "Python", "JavaScript", "C++", "SQL"],
        used_in: &[
            StackRef { label: "SHADOW-6", href: "/missions/shadow-6" },
            StackRef { label: "CityPulse", href: "/missions/citypulse" },
            StackRef { label: "DevScope AI", href: "/missions/devscope-ai" },
        ],
    },
    ArsenalLayer {
        code: "01",
        label: "INTERFACE & 3D",
        tagline: "What people touch",
        bg: "/tsushima/gallery/tsushima-23.jpg",
        is_accent_card: false,
        items: &["Leptos / WASM", "Next.js", "React", "Tailwind CSS", "GSAP", "Lenis", "Three.js / R3F", "Motion"],
        used_in: &[
            StackRef { label: "CityPulse", href: "/missions/citypulse" },
            StackRef { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
            StackRef { label: "Maharshi Chyavana", href: "/missions/maharshi-chyavana" },
            StackRef { label: "DevScope AI", href: "/missions/devscope-ai" },
        ],
    },
    ArsenalLayer {
        code: "02",
        label: "SYSTEMS & API",
        tagline: "What scales",
        bg: "/tsushima/gallery/tsushima-05.jpg",
        is_accent_card: false,
        items: &["System Design", "Zod Contracts", "Degraded-Safe APIs", "Leaflet Maps", "Windows Tray IPC"],
        used_in: &[
            StackRef { label: "CityPulse", href: "/missions/citypulse" },
            StackRef { label: "SHADOW-6", href: "/missions/shadow-6" },
            StackRef { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
        ],
    },
    ArsenalLayer {
        code: "03",
        label: "DATA & STATE",
        tagline: "What remembers",
        bg: "/tsushima/gallery/tsushima-14.jpg",
        is_accent_card: false,
        items: &["Supabase", "PostgreSQL", "Supabase SSR Auth", "Deterministic Replay", "Local Caching"],
        used_in: &[
            StackRef { label: "CityPulse", href: "/missions/citypulse" },
            StackRef { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
        ],
    },
    ArsenalLayer {
        code: "04",
        label: "AI & SPEECH",
        tagline: "What thinks",
        bg: "/tsushima/gallery/tsushima-19.jpg",
        is_accent_card: false,
        items: &["faster-whisper", "LiveWhisper Hinglish NLP", "Resume & Gap Pipelines", "Local AI Orchestration"],
        used_in: &[
            StackRef { label: "SHADOW-6", href: "/missions/shadow-6" },
            StackRef { label: "DevScope AI", href: "/missions/devscope-ai" },
        ],
    },
    ArsenalLayer {
        code: "05",
        label: "SHIP",
        tagline: "What gets it live",
        bg: "/tsushima/gallery/tsushima-15.jpg",
        is_accent_card: true,
        items: &["Trunk WASM", "Cloudflare Pages", "Cloudflare Workers", "Wrangler", "Vercel", "GitHub"],
        used_in: &[
            StackRef { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
            StackRef { label: "Maharshi Chyavana", href: "/missions/maharshi-chyavana" },
            StackRef { label: "DevScope AI", href: "/missions/devscope-ai" },
        ],
    },
];

#[derive(Clone, Copy)]
#[allow(dead_code)]
pub struct QuestLogEntry {
    pub index: &'static str,
    pub period: &'static str,
    pub role: &'static str,
    pub place: &'static str,
    pub tag: &'static str,
    pub summary: &'static str,
    pub deliverables: &'static [&'static str],
}

pub const QUEST_LOG: &[QuestLogEntry] = &[
    QuestLogEntry {
        index: "01",
        period: "2025 — NOW",
        role: "FREELANCE FULL-STACK & SYSTEM ENGINEER",
        place: "INDEPENDENT · JAIPUR & REMOTE",
        tag: "OPEN TO FREELANCE",
        summary: "Designing and shipping production websites, scalable system architectures, AI utilities, and interactive 3D frontends on Cloudflare & Vercel for clients and builders.",
        deliverables: &[
            "Shipped Wisdom Computers commercial store & repair portal on Cloudflare Pages",
            "Built resilient Supabase + Next.js architectures with strict contract validation",
            "Custom interactive sites with Rust/WASM, Three.js, GSAP & Lenis",
        ],
    },
    QuestLogEntry {
        index: "02",
        period: "2026",
        role: "SYSTEMS, CIVIC TELEMETRY & AI BUILDS",
        place: "AMIHACKS · OPEN SOURCE · AGENT-47-CYBER",
        tag: "SHIPPED",
        summary: "Engineered real-world software across Python desktop AI and civic spatial dashboards—prioritizing verifiable contracts and transparent feed telemetry.",
        deliverables: &[
            "CityPulse (AmiHacks PS-2) — Outage-aware Jaipur civic map & 3-hour telemetry",
            "SHADOW-6 — Offline faster-whisper Windows voice typing with Roman Hinglish",
            "DevScope AI — Live developer resume, LinkedIn & project-gap analyzer",
        ],
    },
    QuestLogEntry {
        index: "03",
        period: "2024 — 2028",
        role: "B.TECH, COMPUTER SCIENCE & ENGINEERING",
        place: "SKIT JAIPUR · RAJASTHAN",
        tag: "IN PROGRESS",
        summary: "Engineering fundamentals in C++, Data Structures & Algorithms, OOP, DBMS, and DevOps—paired directly with shipping production software.",
        deliverables: &[
            "Core Algorithms & C++ / Rust engineering foundations",
            "Full-stack architecture, cloud deployment & 3D UI engineering",
        ],
    },
];

#[derive(Clone, Copy)]
#[allow(dead_code)]
pub struct FreelanceContract {
    pub id: &'static str,
    pub tab_label: &'static str,
    pub short_desc: &'static str,
    pub proof: &'static str,
    pub turnaround: &'static str,
}

pub const FREELANCE_CONTRACTS: &[FreelanceContract] = &[
    FreelanceContract {
        id: "websites",
        tab_label: "Websites & 3D UI",
        short_desc: "Custom 60 FPS sites & storefronts on Cloudflare",
        proof: "Wisdom Computers · Maharshi Chyavana (Live Commerce)",
        turnaround: "1–3 weeks",
    },
    FreelanceContract {
        id: "system-design",
        tab_label: "System Design",
        short_desc: "Resilient API contracts, schemas & edge architecture",
        proof: "CityPulse (DEGRADED-aware contracts & replay engine)",
        turnaround: "Architecture sprints",
    },
    FreelanceContract {
        id: "fullstack",
        tab_label: "Full-Stack Apps",
        short_desc: "End-to-end Next.js, TypeScript & Supabase builds",
        proof: "DevScope AI · CityPulse",
        turnaround: "2–5 weeks",
    },
    FreelanceContract {
        id: "ai-tools",
        tab_label: "AI & Python Tools",
        short_desc: "Local Whisper pipelines, LLM workflows & automation",
        proof: "SHADOW-6 (Offline Hinglish Voice) · DevScope AI",
        turnaround: "1–4 weeks",
    },
];

pub const TIMELINES: &[&str] = &["1 Week Sprint", "2–4 Weeks", "1–2 Months", "Ongoing"];
pub const BUDGETS: &[&str] = &["$300 – $800", "$800 – $2,000", "$2,000+", "Let's Discuss"];

#[derive(Clone, Copy)]
pub struct ProofSeal {
    pub no: &'static str,
    pub stamp: &'static str,
    pub badge: &'static str,
    pub title: &'static str,
    pub venue: &'static str,
    pub summary: &'static str,
    pub built_label: &'static str,
    pub href: &'static str,
    pub external: bool,
}

pub const PROOF_SEALS: &[ProofSeal] = &[
    ProofSeal {
        no: "SEAL NO. 01",
        stamp: "VERIFIED 完",
        badge: "AMIHACKS PS-2",
        title: "CITYPULSE JAIPUR TELEMETRY",
        venue: "LIVE OPEN-METEO · ZOD CONTRACTS · SUPABASE",
        summary: "Outage-aware civic signal dashboard unifying live weather/AQI with deterministic 3-day replay and Leaflet spatial mapping.",
        built_label: "BUILT CITYPULSE",
        href: "https://citypulse-iota-bice.vercel.app/",
        external: true,
    },
    ProofSeal {
        no: "SEAL NO. 02",
        stamp: "SHIPPED 完",
        badge: "CLIENT PRODUCTION",
        title: "WISDOM COMPUTERS EDGE STORE",
        venue: "PRATAP NAGAR, JAIPUR · CLOUDFLARE PAGES",
        summary: "Production storefront, hardware repair bench, and Course Explorer with compressed media and direct WhatsApp Business conversion.",
        built_label: "OPEN LIVE STORE",
        href: "https://wisdom-computers.pages.dev",
        external: true,
    },
    ProofSeal {
        no: "SEAL NO. 03",
        stamp: "OFFLINE 完",
        badge: "LOCAL AI · WINDOWS",
        title: "SHADOW-6 HINGLISH VOICE",
        venue: "FASTER-WHISPER · LIVEWHISPER · HOTKEY IPC",
        summary: "100% offline Windows system tray dictation converting bilingual Hindi + English speech into safe non-submitting Roman Hinglish.",
        built_label: "READ CASE STUDY",
        href: "/missions/shadow-6",
        external: false,
    },
    ProofSeal {
        no: "SEAL NO. 04",
        stamp: "DEPLOYED 完",
        badge: "AI DIAGNOSTICS",
        title: "DEVSCOPE AI ANALYZER",
        venue: "RESUME · LINKEDIN · GITHUB PROJECT GAPS",
        summary: "Unified career intelligence scoring resume structure, repository depth, and target engineering role alignment live on Vercel.",
        built_label: "LAUNCH DEVSCOPE",
        href: "https://devscopeai-nine.vercel.app/",
        external: true,
    },
    ProofSeal {
        no: "SEAL NO. 05",
        stamp: "COMPILED 完",
        badge: "RUST + WASM",
        title: "TSUSHIMA VOL. 01 MONOGRAPH",
        venue: "LEPTOS CSR · TRUNK · GSAP · THREE.JS",
        summary: "Hand-forged Ghost of Tsushima portfolio rewritten cleanly from Next.js into compiled Rust WebAssembly on Cloudflare Pages.",
        built_label: "INSPECT GITHUB",
        href: "https://github.com/agent-47-cyber/yatin-khandelwal-portfolio/tree/rust-wasm",
        external: true,
    },
    ProofSeal {
        no: "SEAL NO. 06",
        stamp: "LIVE 完",
        badge: "CLIENT E-COMMERCE",
        title: "MAHARSHI CHYAVANA STORE",
        venue: "NEHRU BAZAR, JAIPUR · NEXT.JS · RAZORPAY",
        summary: "Bilingual English & Hindi Ayurvedic medicine storefront with 6 wellness categories, instant search, cart, and Razorpay UPI/card checkout.",
        built_label: "VISIT LIVE STORE",
        href: "https://maharshichyavana.com/",
        external: true,
    },
];
