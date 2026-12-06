export const SITE_CONFIG = {
  name: "Yatin Khandelwal",
  firstName: "YATIN",
  lastName: "KHANDELWAL",
  handle: "agent-47-cyber",
  rank: "47",
  role: "Full-Stack Engineer · System Designer · AI Builder",
  location: "Jaipur, India",
  education: "SKIT Jaipur · B.Tech CSE (2024–2028)",
  availability: "Open to Freelance & Internships",
  contactEmail: "khandelwalyatin2@gmail.com",
  emailPending: false,
  githubUrl: "https://github.com/agent-47-cyber",
};

export interface TsushimaScene {
  id: string;
  index: string;
  title: string;
  caption: string;
  src: string;
  sourceUrl: string;
  isLightMist: boolean;
  motionPrompt: string;
}

export const DEFAULT_SCENE_ID = "tsushima-06";

export const TSUSHIMA_SCENES: TsushimaScene[] = [
  {
    id: "tsushima-01",
    index: "01",
    title: "SUNSET FLEET",
    caption: "Katana hilt before glowing sunset ships",
    src: "/tsushima/gallery/tsushima-01.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.19-16.40.23.96.jpg",
    isLightMist: false,
    motionPrompt: "Subtle atmospheric wind drifting across water and glowing sunset horizon, gentle cloth movement, slow cinematic camera drift, no text",
  },
  {
    id: "tsushima-02",
    index: "02",
    title: "IRON STEED",
    caption: "Armored samurai riding black horse",
    src: "/tsushima/gallery/tsushima-02.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.19-16.40.23.98.jpg",
    isLightMist: false,
    motionPrompt: "Horse mane and samurai armor tassels swaying in mountain wind, drifting dust motes, slow parallax camera motion, no text",
  },
  {
    id: "tsushima-03",
    index: "03",
    title: "WHITE REEDS",
    caption: "Jin riding white horse through reeds",
    src: "/tsushima/gallery/tsushima-03.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.19-16.40.23.99.jpg",
    isLightMist: true,
    motionPrompt: "Tall white pampas reeds swaying in sweeping wind around rider and white horse, drifting mist, serene cinematic motion, no text",
  },
  {
    id: "tsushima-04",
    index: "04",
    title: "GOLDEN TEMPLE",
    caption: "Golden Temple among yellow ginkgo trees",
    src: "/tsushima/gallery/tsushima-04.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.19-16.40.24.99.jpg",
    isLightMist: false,
    motionPrompt: "Golden ginkgo leaves drifting gently past ancient Japanese temple roofs, soft sunlight shafts and wind breeze, no text",
  },
  {
    id: "tsushima-05",
    index: "05",
    title: "MISTY BLADE",
    caption: "Jin gripping katana in misty forest",
    src: "/tsushima/gallery/tsushima-05.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-10.20.14.11.jpg",
    isLightMist: false,
    motionPrompt: "Cool forest fog rolling slowly behind samurai gripping katana, subtle cape ripple and floating leaves, no text",
  },
  {
    id: "tsushima-06",
    index: "06",
    title: "AUTUMN CROSSING",
    caption: "Rider crossing misty golden autumn field",
    src: "/tsushima/gallery/tsushima-06.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-10.20.14.14.jpg",
    isLightMist: true,
    motionPrompt: "Golden pampas grass waving in guiding wind across misty autumn meadow, gentle morning fog drift, slow cinematic motion, no text",
  },
  {
    id: "tsushima-07",
    index: "07",
    title: "KASA MONOCHROME",
    caption: "Monochrome Jin wearing straw kasa hat",
    src: "/tsushima/gallery/tsushima-07.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-10.20.14.16.jpg",
    isLightMist: false,
    motionPrompt: "Kurosawa monochrome wind-blown rain and drifting ash particles around straw kasa hat, subtle dramatic camera push, no text",
  },
  {
    id: "tsushima-08",
    index: "08",
    title: "NIGHT EMBERS",
    caption: "Jin with katana amid night embers",
    src: "/tsushima/gallery/tsushima-08.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.88.jpg",
    isLightMist: false,
    motionPrompt: "Glowing orange fire embers and battle smoke rising past drawn katana in night darkness, subtle flicker, no text",
  },
  {
    id: "tsushima-09",
    index: "09",
    title: "BAMBOO TRAIL",
    caption: "Armored rider in lush bamboo forest",
    src: "/tsushima/gallery/tsushima-09.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.90.jpg",
    isLightMist: false,
    motionPrompt: "Tall green bamboo stalks swaying gently in forest breeze, dappled sunbeams and drifting leaves, no text",
  },
  {
    id: "tsushima-10",
    index: "10",
    title: "WAR CRY",
    caption: "Jin in straw hat shouting fiercely",
    src: "/tsushima/gallery/tsushima-10.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.92.jpg",
    isLightMist: true,
    motionPrompt: "Dramatic gust of wind whipping grass and dust around shouting samurai in straw hat, cinematic tension, no text",
  },
  {
    id: "tsushima-11",
    index: "11",
    title: "GOLDEN RIVER",
    caption: "Horseback samurai beside misty golden river",
    src: "/tsushima/gallery/tsushima-11.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.96.jpg",
    isLightMist: false,
    motionPrompt: "Gentle river ripples and golden mist drifting across autumn shoreline, horse tail and reeds swaying, no text",
  },
  {
    id: "tsushima-12",
    index: "12",
    title: "SMOKE & STRAW",
    caption: "Samurai in straw hat amid smoke",
    src: "/tsushima/gallery/tsushima-12.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.97.jpg",
    isLightMist: true,
    motionPrompt: "Thick pale battlefield smoke swirling slowly around solitary samurai silhouette in straw hat, floating ash, no text",
  },
  {
    id: "tsushima-13",
    index: "13",
    title: "MOONLIT RIDER",
    caption: "Rider on armored horse under moon",
    src: "/tsushima/gallery/tsushima-13.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.98.jpg",
    isLightMist: false,
    motionPrompt: "Silver moonlight mist and drifting night fireflies around armored warhorse, subtle cloth breeze, no text",
  },
  {
    id: "tsushima-14",
    index: "14",
    title: "MISTY SHORE",
    caption: "Jin standing beside misty lake shore",
    src: "/tsushima/gallery/tsushima-14.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.14.99.jpg",
    isLightMist: true,
    motionPrompt: "Calm lake mist gliding across quiet water, subtle ripples and wind in samurai cloak, no text",
  },
  {
    id: "tsushima-15",
    index: "15",
    title: "INFERNO STAND",
    caption: "Jin standing before raging orange inferno",
    src: "/tsushima/gallery/tsushima-15.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.15.99.jpg",
    isLightMist: false,
    motionPrompt: "Roaring orange flames and glowing embers swirling behind stationary samurai silhouette, heat shimmer, no text",
  },
  {
    id: "tsushima-16",
    index: "16",
    title: "STANCE IN INK",
    caption: "Monochrome Jin crouching with drawn katana",
    src: "/tsushima/gallery/tsushima-16.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.20-16.19.16.99.jpg",
    isLightMist: true,
    motionPrompt: "High-contrast monochrome wind blowing dust and grass past crouching samurai with drawn katana, no text",
  },
  {
    id: "tsushima-17",
    index: "17",
    title: "WEATHERED KASA",
    caption: "Jin portrait under weathered straw hat",
    src: "/tsushima/gallery/tsushima-17.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.60.jpg",
    isLightMist: false,
    motionPrompt: "Subtle atmospheric dust and soft wind passing across weathered straw hat portrait, shallow depth of field, no text",
  },
  {
    id: "tsushima-18",
    index: "18",
    title: "SUNLIT WOODS",
    caption: "Rider galloping into sunlit golden woods",
    src: "/tsushima/gallery/tsushima-18.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.62.jpg",
    isLightMist: true,
    motionPrompt: "Warm golden sunbeams filtering through autumn canopy with falling yellow leaves and gentle camera glide, no text",
  },
  {
    id: "tsushima-19",
    index: "19",
    title: "GILDED GHOST",
    caption: "Masked Jin in golden scale armor",
    src: "/tsushima/gallery/tsushima-19.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.66.jpg",
    isLightMist: false,
    motionPrompt: "Wind stirring cape and golden particles around masked samurai in gilded scale armor, no text",
  },
  {
    id: "tsushima-20",
    index: "20",
    title: "CRIMSON BRIDGE",
    caption: "Rider crossing bridge amid red flowers",
    src: "/tsushima/gallery/tsushima-20.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.68.jpg",
    isLightMist: false,
    motionPrompt: "Crimson spider lilies swaying in gentle breeze along wooden bridge with drifting petals and mist, no text",
  },
  {
    id: "tsushima-21",
    index: "21",
    title: "DRAWN STEEL",
    caption: "Jin brandishing katana on armored horse",
    src: "/tsushima/gallery/tsushima-21.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.70.jpg",
    isLightMist: true,
    motionPrompt: "Dramatic wind blowing dust and grass behind samurai raising katana on armored horse, no text",
  },
  {
    id: "tsushima-22",
    index: "22",
    title: "FROST & GINKGO",
    caption: "Rider approaching snowy golden autumn forest",
    src: "/tsushima/gallery/tsushima-22.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.15.10.72.jpg",
    isLightMist: true,
    motionPrompt: "Light snowflakes and golden autumn leaves drifting together in crisp mountain air, slow camera push, no text",
  },
  {
    id: "tsushima-23",
    index: "23",
    title: "TWIN BLADES",
    caption: "Symmetrical mirrored Jin crossing twin katanas",
    src: "/tsushima/gallery/tsushima-23.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.22.28.53.jpg",
    isLightMist: false,
    motionPrompt: "Atmospheric sparks and mist drifting subtly around symmetrical twin katana blades, cinematic stillness, no text",
  },
  {
    id: "tsushima-24",
    index: "24",
    title: "SUNSET RIDGE",
    caption: "Samurai walking across glowing sunset hillside",
    src: "/tsushima/gallery/tsushima-24.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-09.22.28.55.jpg",
    isLightMist: false,
    motionPrompt: "Tall hillside grass rippling in warm amber sunset wind as lone samurai walks slowly, no text",
  },
  {
    id: "tsushima-25",
    index: "25",
    title: "MAPLE STORM",
    caption: "Masked Ghost amid falling maple leaves",
    src: "/tsushima/gallery/tsushima-25.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.22-13.09.54.66.jpg",
    isLightMist: true,
    motionPrompt: "Crimson and amber maple leaves swirling through misty air around masked Ghost, slow motion, no text",
  },
  {
    id: "tsushima-26",
    index: "26",
    title: "PAMPAS WIND",
    caption: "Masked Ghost riding past white pampas",
    src: "/tsushima/gallery/tsushima-26.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.23-10.17.45.93.jpg",
    isLightMist: false,
    motionPrompt: "Silver-white pampas plumes bending in sweeping wind beside masked rider, subtle camera pan, no text",
  },
  {
    id: "tsushima-27",
    index: "27",
    title: "SNOWY BRIDGE",
    caption: "Horseback rider overlooking snowy river bridge",
    src: "/tsushima/gallery/tsushima-27.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.23-10.17.45.95.jpg",
    isLightMist: true,
    motionPrompt: "Gentle snowfall drifting over icy mountain river and wooden bridge, calm winter wind, no text",
  },
  {
    id: "tsushima-28",
    index: "28",
    title: "AMBER DRAW",
    caption: "Jin in orange armor drawing katana",
    src: "/tsushima/gallery/tsushima-28.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.23-10.17.45.98.jpg",
    isLightMist: true,
    motionPrompt: "Wind ruffling armor cords and mist around samurai drawing katana, crisp cinematic motion, no text",
  },
  {
    id: "tsushima-29",
    index: "29",
    title: "HORNED CHARGER",
    caption: "Rider on horned horse in grass",
    src: "/tsushima/gallery/tsushima-29.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.23-17.28.56.33.jpg",
    isLightMist: true,
    motionPrompt: "Field grass waving gently under bright sky around armored horse and rider, no text",
  },
  {
    id: "tsushima-30",
    index: "30",
    title: "WINTER DUEL",
    caption: "Jin dueling Khotun Khan in snow",
    src: "/tsushima/gallery/tsushima-30.jpg",
    sourceUrl: "https://karanbenchmarks.in/wp-content/uploads/2025/07/Ghost-of-Tsushima-Directors-Cut-Screenshot-2025.07.23-17.45.26.52.jpg",
    isLightMist: true,
    motionPrompt: "Swirling snow flurries blowing across frozen bridge duel between two warriors, dramatic wind, no text",
  },
];

export function getTsushimaScene(idOrSrc: string): TsushimaScene {
  return (
    TSUSHIMA_SCENES.find((s) => s.id === idOrSrc || s.src === idOrSrc) ??
    TSUSHIMA_SCENES.find((s) => s.id === DEFAULT_SCENE_ID) ??
    TSUSHIMA_SCENES[0]
  );
}

export interface Mission {
  slug: string;
  code: string;
  taleCode: string;
  title: string;
  subtitle: string;
  badge: string;
  role: string;
  year: string;
  status: string;
  image: string;
  tsushimaBg: string;
  sceneId: string;
  summary: string;
  objective: string;
  architecture: string;
  flow: { step: string; title: string; detail: string }[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
}

export const MAIN_MISSIONS: Mission[] = [
  {
    slug: "shadow-6",
    code: "MISSION 01",
    taleCode: "TALE I",
    title: "SHADOW-6",
    subtitle: "Offline-First Windows Roman Hinglish Voice Typing",
    badge: "LOCAL AI · PYTHON",
    role: "Creator & Systems Engineer",
    year: "2026",
    status: "Active Build",
    image: "/tsushima/gallery/tsushima-01.jpg",
    tsushimaBg: "/tsushima/gallery/tsushima-08.jpg",
    sceneId: "tsushima-08",
    summary:
      "Speak naturally. Stay on target. An offline-first Windows voice typing companion supporting Hindi and English with Roman Hinglish transcription via global hotkeys.",
    objective:
      "Voice dictation tools break down when speakers naturally mix Hindi and English, or force cloud round-trips with privacy risk. The goal was a local-first desktop companion that transcribes bilingual speech into crisp Roman Hinglish right inside the active application without ever triggering accidental form submits.",
    architecture:
      "Built on a Python Windows tray architecture separating the audio capture worker, local faster-whisper large-v3/medium model-host subprocess, floating status overlay, and non-destructive text injection paired with LiveWhisper's Hindi romanization pipeline.",
    flow: [
      {
        step: "01",
        title: "Global Hotkey & Capture",
        detail:
          "System-wide hotkey activates the dedicated microphone worker while keeping focus in your target window.",
      },
      {
        step: "02",
        title: "Isolated Model Subprocess",
        detail:
          "Runs faster-whisper locally (preferring cached Hugging Face weights) for zero cloud dependency.",
      },
      {
        step: "03",
        title: "Roman Hinglish Pipeline",
        detail:
          "Converts Devanagari/Hindi spans into natural Roman Hinglish while preserving English spans intact.",
      },
      {
        step: "04",
        title: "Safe Text Injection",
        detail:
          "Injects reviewed transcription cleanly without pressing Enter, submitting forms, or firing unintended commands.",
      },
    ],
    stack: ["Python", "faster-whisper", "LiveWhisper", "Windows Tray", "Offline AI"],
    githubUrl: "https://github.com/agent-47-cyber/shadow-6",
    metrics: [
      { label: "MODE", value: "100% Offline-First" },
      { label: "LANGUAGES", value: "English + Roman Hinglish" },
      { label: "SAFETY", value: "Zero Auto-Submit" },
    ],
  },
  {
    slug: "citypulse",
    code: "MISSION 02",
    taleCode: "TALE II",
    title: "CITYPULSE",
    subtitle: "Real-Time Civic Signal & Telemetry Dashboard for Jaipur",
    badge: "AMIHACKS · CIVIC TELEMETRY",
    role: "Full-Stack & System Architect",
    year: "2026",
    status: "Verified Release",
    image: "/tsushima/gallery/tsushima-05.jpg",
    tsushimaBg: "/tsushima/gallery/tsushima-14.jpg",
    sceneId: "tsushima-14",
    summary:
      "Unifies fragmented civic feeds into a resident-friendly spatial dashboard with normalized 3-hour trend charts, live Leaflet mapping, and failure-aware provider contracts.",
    objective:
      "Built for AmiHacks Problem Statement 2 to unify fragmented urban feeds in Jaipur with complete source transparency. Live Open-Meteo weather and AQI readings stay clearly separated from labelled transport and civic simulations, with explicit outage states whenever an upstream feed degrades.",
    architecture:
      "Engineered with Next.js, TypeScript, Supabase, Leaflet, GSAP, Motion, and Zod schema validation. Includes strict API failure contracts (reporting upstream weather/AQI failures as DEGRADED), normalized 3-hour rolling-window analysis, and a deterministic 3-day replay engine isolated from live storage.",
    flow: [
      {
        step: "01",
        title: "Timestamped Ingestion",
        detail:
          "Normalizes civic reports, transport updates, and AQI/weather feeds through strict Zod contracts.",
      },
      {
        step: "02",
        title: "Degraded-Safe Fallbacks",
        detail:
          "Upstream feed failures surface explicit unavailable or degraded states, while simulated transport and report streams stay clearly badged.",
      },
      {
        step: "03",
        title: "Unified Map & Trend Sync",
        detail:
          "Leaflet map selections and report cards share identical timestamped records and 3-hour trend windows.",
      },
      {
        step: "04",
        title: "Deterministic Replay Mode",
        detail:
          "Three 6-moment replay days run the full analysis rules without polluting live Supabase storage.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Leaflet", "GSAP", "Motion", "Zod"],
    githubUrl: "https://github.com/agent-47-cyber/devscope",
    liveUrl: "https://citypulse-iota-bice.vercel.app/",
    metrics: [
      { label: "SOURCE CLARITY", value: "Live + Labelled Sim Feeds" },
      { label: "VERIFICATION", value: "Unit + Integration Suite" },
      { label: "EVENT", value: "AmiHacks PS-2" },
    ],
  },
  {
    slug: "devscope-ai",
    code: "MISSION 03",
    taleCode: "TALE III",
    title: "DEVSCOPE AI",
    subtitle: "Developer Intelligence, Job-Match & Project Gap Analyzer",
    badge: "LIVE · AI ANALYTICS",
    role: "Full-Stack & UI Engineer",
    year: "2026",
    status: "Deployed Live",
    image: "/tsushima/gallery/tsushima-19.jpg",
    tsushimaBg: "/tsushima/gallery/tsushima-25.jpg",
    sceneId: "tsushima-25",
    summary:
      "An AI-powered developer intelligence dashboard that parses resumes, evaluates LinkedIn profiles, audits GitHub repositories, and pinpoints job-match and project gaps.",
    objective:
      "Engineers and students lack clear, unified feedback connecting what their resume claims, what their GitHub repos prove, and what target roles actually demand. DevScope AI consolidates all three evaluations inside one fast analytical workspace.",
    architecture:
      "Combines a modular React/Next.js dashboard with dedicated extraction and analysis views for resume validation, LinkedIn parsing, job-match scoring, and project gap diagnostics backed by structured API endpoints.",
    flow: [
      {
        step: "01",
        title: "Resume & Profile Validation",
        detail:
          "Client-side heuristics verify genuine resume structure and LinkedIn URLs before running analysis.",
      },
      {
        step: "02",
        title: "GitHub & Skill Extraction",
        detail:
          "Maps repository depth and technical signals against target engineering role criteria.",
      },
      {
        step: "03",
        title: "Project Gap Diagnostics",
        detail:
          "Generates actionable gap breakdowns highlighting missing production skills and portfolio proofs.",
      },
      {
        step: "04",
        title: "Live Web Deployment",
        detail:
          "Shipped publicly with responsive interactive analysis cards and clean visual hierarchy.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "AI Pipelines", "Analytics"],
    githubUrl: "https://github.com/agent-47-cyber/devscopeai",
    liveUrl: "https://devscopeai-nine.vercel.app/",
    metrics: [
      { label: "STATUS", value: "Live on Web" },
      { label: "MODULES", value: "Resume · LinkedIn · Gaps" },
      { label: "FOCUS", value: "Career Intelligence" },
    ],
  },
  {
    slug: "wisdom-computers",
    code: "MISSION 04",
    taleCode: "TALE IV",
    title: "WISDOM COMPUTERS",
    subtitle: "Production Commercial Web Platform on Cloudflare Pages",
    badge: "CLIENT SHIP · CLOUDFLARE",
    role: "Lead Freelance Developer",
    year: "2026",
    status: "Live Production",
    image: "/tsushima/gallery/tsushima-04.jpg",
    tsushimaBg: "/tsushima/gallery/tsushima-18.jpg",
    sceneId: "tsushima-18",
    summary:
      "Full commercial storefront, repair workshop showcase, and course explorer engineered for Wisdom Computers (Pratap Nagar, Jaipur) and deployed on Cloudflare Pages.",
    objective:
      "Deliver a fast, trustworthy digital flagship for an established Jaipur computer store, repair center, and training institute—converting local visitors straight into structured WhatsApp Business inquiries.",
    architecture:
      "Built on Next.js, TypeScript, Base UI, Motion, NumberFlow, cmdk command palette, Supabase, and client-side browser image compression, deployed via Cloudflare Wrangler to Cloudflare Pages (wisdom-computers.pages.dev).",
    flow: [
      {
        step: "01",
        title: "Centralized Store Config",
        detail:
          "Single-source business configuration powers open/closed hours, Google review proof, and catalog categories.",
      },
      {
        step: "02",
        title: "Catalog, Workshop & Courses",
        detail:
          "Interactive laptop/PC/monitor browsing, hardware repair workshop tools, and Course Explorer.",
      },
      {
        step: "03",
        title: "WhatsApp Funnel Integration",
        detail:
          "Pre-formatted direct WhatsApp Business enquiry flows tuned for zero friction on mobile.",
      },
      {
        step: "04",
        title: "Cloudflare Edge Delivery",
        detail:
          "Configured with wrangler.toml and deployed on Cloudflare Pages for sub-second global loading.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Base UI",
      "Supabase",
      "Motion",
      "Cloudflare Pages",
    ],
    githubUrl: "https://github.com/agent-47-cyber/wisdom_computers_website",
    liveUrl: "https://wisdom-computers.pages.dev",
    metrics: [
      { label: "HOSTING", value: "Cloudflare Pages" },
      { label: "CLIENT", value: "Jaipur Local Business" },
      { label: "CONVERSION", value: "WhatsApp Direct Flow" },
    ],
  },
];

export interface SideQuest {
  id: string;
  code: string;
  title: string;
  genre: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  sceneId: string;
  tsushimaBg: string;
}

export const SIDE_QUESTS: SideQuest[] = [
  {
    id: "orbit-3d",
    code: "SIDE TALE I",
    title: "ORBIT // 3D",
    genre: "WebGL Spatial Station",
    summary:
      "Interactive 60 FPS orbital observation station built with React Three Fiber, Three.js postprocessing, GSAP camera choreography, and a strict design-system state machine.",
    stack: ["Next.js", "Three.js", "R3F", "GSAP", "Framer Motion"],
    githubUrl: "https://github.com/agent-47-cyber/yatin_portfolio",
    sceneId: "tsushima-23",
    tsushimaBg: "/tsushima/gallery/tsushima-23.jpg",
  },
  {
    id: "pg-project",
    code: "SIDE TALE II",
    title: "PG PROJECT",
    genre: "Full-Stack Housing App",
    summary:
      "Full-stack paying-guest accommodation discovery web platform built with Next.js App Router, TypeScript, and Supabase SSR auth & database integration.",
    stack: ["Next.js", "TypeScript", "Supabase SSR", "Tailwind CSS"],
    githubUrl: "https://github.com/agent-47-cyber/PG_PROJECT",
    liveUrl: "https://pg-project-two.vercel.app",
    sceneId: "tsushima-20",
    tsushimaBg: "/tsushima/gallery/tsushima-20.jpg",
  },
  {
    id: "watermark-remover",
    code: "SIDE TALE III",
    title: "SYNTHID REMOVER",
    genre: "Privacy Utility",
    summary:
      "Privacy-first local Python application designed to inspect and strip AI metadata/watermarks cleanly from content you own on your own machine.",
    stack: ["Python", "Local Processing", "Privacy-First"],
    githubUrl: "https://github.com/agent-47-cyber/syth-id-and-watermarks-remover",
    sceneId: "tsushima-16",
    tsushimaBg: "/tsushima/gallery/tsushima-16.jpg",
  },
  {
    id: "devops-syllabus",
    code: "SIDE TALE IV",
    title: "DEVOPS CS-F-16",
    genre: "Zero-Framework Core",
    summary:
      "Minimalist engineering portfolio built strictly within college DevOps syllabus constraints—proving solid fundamentals without relying on heavy frameworks.",
    stack: ["JavaScript", "HTML/CSS", "Git Workflows"],
    githubUrl: "https://github.com/agent-47-cyber/DEVOPS-2026-CS-F-16",
    sceneId: "tsushima-07",
    tsushimaBg: "/tsushima/gallery/tsushima-07.jpg",
  },
];

export const KATANA_CURSOR_IMAGE: string | null = "/images/katana-cursor.png";

export interface HeroChapterScene {
  id: string;
  sceneId: string;
  index: string;
  kanji: string;
  roleTag: string;
  titleTop: string;
  titleAccent: string;
  subtitle: string;
  particleMode: "autumn" | "maple" | "mist" | "gold" | "embers";
}

export const HERO_CHAPTER_SCENES: HeroChapterScene[] = [
  {
    id: "scene-01",
    sceneId: "tsushima-06",
    index: "01",
    kanji: "第一章",
    roleTag: "UI DESIGNER · GAMER BY HEART",
    titleTop: "YATIN",
    titleAccent: "KHANDELWAL",
    subtitle:
      "I craft interfaces that glide like cinema — disciplined engineering underneath, fluid motion on the surface.",
    particleMode: "autumn",
  },
  {
    id: "scene-02",
    sceneId: "tsushima-25",
    index: "02",
    kanji: "第二幕",
    roleTag: "AI / ML ENGINEER · LOCAL-FIRST",
    titleTop: "AI & ML",
    titleAccent: "ENGINEER",
    subtitle:
      "Offline Roman Hinglish voice typing in SHADOW-6 and developer job-match diagnostics in DevScope AI.",
    particleMode: "maple",
  },
  {
    id: "scene-03",
    sceneId: "tsushima-05",
    index: "03",
    kanji: "第三幕",
    roleTag: "SYSTEM ARCHITECT · DETERMINISTIC",
    titleTop: "SYSTEM",
    titleAccent: "ARCHITECT",
    subtitle:
      "Strict Zod API contracts, outage-aware telemetry, and clearly labelled live + simulated civic feeds in Jaipur's CityPulse.",
    particleMode: "mist",
  },
  {
    id: "scene-04",
    sceneId: "tsushima-19",
    index: "04",
    kanji: "第四幕",
    roleTag: "FULL-STACK · WEBGL & GSAP",
    titleTop: "FULL-STACK",
    titleAccent: "BUILDER",
    subtitle:
      "From Supabase relational schemas to 60 FPS GSAP, Lenis, and Three.js motion built for desktop and mobile.",
    particleMode: "gold",
  },
  {
    id: "scene-05",
    sceneId: "tsushima-15",
    index: "05",
    kanji: "第五幕",
    roleTag: "CLOUDFLARE EDGE · OPEN TO FREELANCE",
    titleTop: "READY",
    titleAccent: "TO SHIP",
    subtitle:
      "Production client storefronts like Wisdom Computers on Cloudflare Pages — keep scrolling to inspect every build.",
    particleMode: "embers",
  },
];

export const HERO_STORY_SCENE_IDS: string[] = [
  "tsushima-06",
  "tsushima-03",
  "tsushima-26",
  "tsushima-18",
  "tsushima-04",
  "tsushima-05",
  "tsushima-28",
  "tsushima-25",
  "tsushima-19",
  "tsushima-08",
  "tsushima-15",
  "tsushima-30",
];

export interface ArsenalLayer {
  code: string;
  label: string;
  tagline: string;
  bg: string;
  isAccentCard?: boolean;
  items: string[];
  usedIn: { label: string; href: string }[];
}

export const ARSENAL_DECK: ArsenalLayer[] = [
  {
    code: "00",
    label: "LANGUAGES",
    tagline: "What I write in",
    bg: "/tsushima/gallery/tsushima-07.jpg",
    items: ["TypeScript", "Python", "JavaScript", "C++", "SQL"],
    usedIn: [
      { label: "SHADOW-6", href: "/missions/shadow-6" },
      { label: "CityPulse", href: "/missions/citypulse" },
      { label: "DevScope AI", href: "/missions/devscope-ai" },
    ],
  },
  {
    code: "01",
    label: "INTERFACE & 3D",
    tagline: "What people touch",
    bg: "/tsushima/gallery/tsushima-23.jpg",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Three.js / R3F",
      "Base UI",
      "Motion",
    ],
    usedIn: [
      { label: "CityPulse", href: "/missions/citypulse" },
      { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
      { label: "DevScope AI", href: "/missions/devscope-ai" },
    ],
  },
  {
    code: "02",
    label: "SYSTEMS & API",
    tagline: "What scales",
    bg: "/tsushima/gallery/tsushima-05.jpg",
    items: [
      "System Design",
      "Zod Contracts",
      "Degraded-Safe APIs",
      "Leaflet Maps",
      "Windows Tray IPC",
    ],
    usedIn: [
      { label: "CityPulse", href: "/missions/citypulse" },
      { label: "SHADOW-6", href: "/missions/shadow-6" },
      { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
    ],
  },
  {
    code: "03",
    label: "DATA & STATE",
    tagline: "What remembers",
    bg: "/tsushima/gallery/tsushima-14.jpg",
    items: [
      "Supabase",
      "PostgreSQL",
      "Supabase SSR Auth",
      "Deterministic Replay",
      "Local Caching",
    ],
    usedIn: [
      { label: "CityPulse", href: "/missions/citypulse" },
      { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
    ],
  },
  {
    code: "04",
    label: "AI & SPEECH",
    tagline: "What thinks",
    bg: "/tsushima/gallery/tsushima-19.jpg",
    items: [
      "faster-whisper",
      "LiveWhisper Hinglish NLP",
      "Resume & Gap Pipelines",
      "Local AI Orchestration",
    ],
    usedIn: [
      { label: "SHADOW-6", href: "/missions/shadow-6" },
      { label: "DevScope AI", href: "/missions/devscope-ai" },
    ],
  },
  {
    code: "05",
    label: "SHIP",
    tagline: "What gets it live",
    bg: "/tsushima/gallery/tsushima-15.jpg",
    isAccentCard: true,
    items: [
      "Cloudflare Pages",
      "Cloudflare Workers",
      "Wrangler",
      "Vercel",
      "Git",
      "GitHub",
    ],
    usedIn: [
      { label: "Wisdom Computers", href: "/missions/wisdom-computers" },
      { label: "DevScope AI", href: "/missions/devscope-ai" },
    ],
  },
];

export interface LoadoutItem {
  name: string;
  missions: string[];
}

export interface LoadoutLayer {
  code: string;
  label: string;
  items: LoadoutItem[];
}

export const LOADOUT_LAYERS: LoadoutLayer[] = [
  {
    code: "01",
    label: "LANGUAGES",
    items: [
      { name: "TypeScript", missions: ["citypulse", "devscope-ai", "wisdom-computers", "orbit-3d"] },
      { name: "Python", missions: ["shadow-6", "watermark-remover"] },
      { name: "JavaScript", missions: ["devscope-ai", "devops-syllabus"] },
      { name: "C++", missions: ["orbit-3d"] },
    ],
  },
  {
    code: "02",
    label: "FRONTEND & 3D MOTION",
    items: [
      { name: "Next.js", missions: ["citypulse", "devscope-ai", "wisdom-computers", "orbit-3d", "pg-project"] },
      { name: "React", missions: ["citypulse", "devscope-ai", "wisdom-computers", "orbit-3d"] },
      { name: "Three.js / WebGL", missions: ["orbit-3d"] },
      { name: "GSAP ScrollTrigger", missions: ["citypulse", "orbit-3d"] },
      { name: "Anime.js", missions: ["orbit-3d"] },
      { name: "Tailwind CSS", missions: ["citypulse", "wisdom-computers", "orbit-3d", "pg-project"] },
    ],
  },
  {
    code: "03",
    label: "SYSTEM DESIGN & DATA",
    items: [
      { name: "System Design", missions: ["citypulse", "shadow-6", "wisdom-computers"] },
      { name: "Supabase", missions: ["citypulse", "wisdom-computers", "pg-project"] },
      { name: "Zod Contracts", missions: ["citypulse"] },
      { name: "Base UI", missions: ["wisdom-computers"] },
      { name: "Leaflet Maps", missions: ["citypulse"] },
    ],
  },
  {
    code: "04",
    label: "AI & CLOUD EDGE",
    items: [
      { name: "faster-whisper", missions: ["shadow-6"] },
      { name: "Hinglish Speech NLP", missions: ["shadow-6"] },
      { name: "Cloudflare Pages / Workers", missions: ["wisdom-computers"] },
      { name: "Vercel", missions: ["devscope-ai", "pg-project"] },
    ],
  },
];

export const QUEST_LOG = [
  {
    index: "01",
    period: "2025 — NOW",
    role: "FREELANCE FULL-STACK & SYSTEM ENGINEER",
    place: "INDEPENDENT · JAIPUR & REMOTE",
    tag: "OPEN TO FREELANCE",
    summary:
      "Designing and shipping production websites, scalable system architectures, AI utilities, and interactive 3D frontends on Cloudflare & Vercel for clients and builders.",
    deliverables: [
      "Shipped Wisdom Computers commercial store & repair portal on Cloudflare Pages",
      "Built resilient Supabase + Next.js architectures with strict contract validation",
      "Custom interactive sites with Three.js, GSAP, Anime.js, and Base UI",
    ],
  },
  {
    index: "02",
    period: "2026",
    role: "SYSTEMS, CIVIC TELEMETRY & AI BUILDS",
    place: "AMIHACKS · OPEN SOURCE · AGENT-47-CYBER",
    tag: "SHIPPED",
    summary:
      "Engineered real-world software across Python desktop AI and civic spatial dashboards—prioritizing verifiable contracts and transparent feed telemetry.",
    deliverables: [
      "CityPulse (AmiHacks PS-2) — Outage-aware Jaipur civic map & 3-hour telemetry",
      "SHADOW-6 — Offline faster-whisper Windows voice typing with Roman Hinglish",
      "DevScope AI — Live developer resume, LinkedIn & project-gap analyzer",
    ],
  },
  {
    index: "03",
    period: "2024 — 2028",
    role: "B.TECH, COMPUTER SCIENCE & ENGINEERING",
    place: "SKIT JAIPUR · RAJASTHAN",
    tag: "IN PROGRESS",
    summary:
      "Engineering fundamentals in C++, Data Structures & Algorithms, OOP, DBMS, and DevOps—paired directly with shipping production software.",
    deliverables: [
      "Core Algorithms & C++ engineering foundations",
      "Full-stack architecture, cloud deployment & 3D UI engineering",
    ],
  },
];

export interface FreelanceContract {
  id: string;
  code: string;
  tabLabel: string;
  shortDesc: string;
  title: string;
  summary: string;
  deliverables: string[];
  proof: string;
  turnaround: string;
}

export const FREELANCE_CONTRACTS: FreelanceContract[] = [
  {
    id: "websites",
    code: "BOUNTY I",
    tabLabel: "Websites & 3D UI",
    shortDesc: "Custom 60 FPS sites & storefronts on Cloudflare",
    title: "BESPOKE WEBSITES & 3D INTERACTIVE PORTFOLIOS",
    summary:
      "High-craft landing pages, commercial storefronts, and interactive WebGL experiences built with Next.js, Three.js, GSAP, and Tailwind—crafted for speed and conversion.",
    deliverables: [
      "Custom visual identity, 3D WebGL & scroll choreography",
      "Fast edge deployment on Cloudflare Pages / Workers",
      "WhatsApp, contact & lead funnels wired cleanly",
    ],
    proof: "Wisdom Computers (Live on Cloudflare Pages) · ORBIT 3D",
    turnaround: "1–3 weeks",
  },
  {
    id: "system-design",
    code: "BOUNTY II",
    tabLabel: "System Design",
    shortDesc: "Resilient API contracts, schemas & edge architecture",
    title: "SYSTEM DESIGN & SCALABLE ARCHITECTURE",
    summary:
      "Clean data modeling, resilient API contracts, graceful outage/degraded state handling, and edge-ready schemas designed before scaling pains hit.",
    deliverables: [
      "Relational schema design (Supabase / PostgreSQL) & Zod contracts",
      "Fault-tolerant error boundaries & caching strategies",
      "Architecture blueprints, technical specs & performance tuning",
    ],
    proof: "CityPulse (DEGRADED-aware contracts & replay engine)",
    turnaround: "Architecture sprints",
  },
  {
    id: "fullstack",
    code: "BOUNTY III",
    tabLabel: "Full-Stack Apps",
    shortDesc: "End-to-end Next.js, TypeScript & Supabase builds",
    title: "END-TO-END FULL-STACK WEB APPLICATIONS",
    summary:
      "Production dashboards, SaaS MVPs, interactive maps, auth systems, and custom admin tools built cleanly from database schema to polished frontend.",
    deliverables: [
      "Next.js App Router + TypeScript + Supabase auth & storage",
      "Interactive data visualization, Leaflet maps & real-time UI",
      "Automated linting, type-safety & verified release builds",
    ],
    proof: "DevScope AI · CityPulse · PG Project",
    turnaround: "2–5 weeks",
  },
  {
    id: "ai-tools",
    code: "BOUNTY IV",
    tabLabel: "AI & Python Tools",
    shortDesc: "Local Whisper pipelines, LLM workflows & automation",
    title: "AI PIPELINES & LOCAL PYTHON UTILITIES",
    summary:
      "Practical AI integrations—offline local speech/Whisper workflows, LLM document/resume analysis pipelines, and privacy-first Python desktop utilities.",
    deliverables: [
      "Local AI model orchestration (faster-whisper, Python workers)",
      "Structured LLM extraction, scoring & diagnostic dashboards",
      "Windows desktop helpers, hotkeys & safe automation",
    ],
    proof: "SHADOW-6 (Offline Hinglish Voice) · DevScope AI",
    turnaround: "1–4 weeks",
  },
];
