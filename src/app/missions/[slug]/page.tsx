import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { MAIN_MISSIONS } from "@/data/site";
import { GitHubMark } from "@/components/quanta/BrandIcons";

export function generateStaticParams() {
  return MAIN_MISSIONS.map((m) => ({ slug: m.slug }));
}

export default async function MissionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = MAIN_MISSIONS.findIndex((m) => m.slug === slug);
  if (idx === -1) notFound();

  const mission = MAIN_MISSIONS[idx];
  const nextMission = MAIN_MISSIONS[(idx + 1) % MAIN_MISSIONS.length];

  return (
    <div className="min-h-screen washi-scroll flex flex-col">
      {/* Top Editorial Return Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1A1614]/14 bg-[#F8F2EA]/92 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            prefetch={false}
            className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] text-[#B52328] hover:underline uppercase shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>RETURN TO TALES</span>
          </Link>
          <span className="font-mono text-[10px] tracking-[0.14em] sm:tracking-[0.2em] text-[#62584F] uppercase truncate">
            {mission.taleCode} · {mission.status}
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="seal-crimson px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] uppercase">
            {mission.taleCode}
          </span>
          <span className="border border-[#1A1614]/25 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#1A1614] uppercase">
            {mission.badge}
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-7xl font-normal text-[#1A1614] leading-[0.95]">
          {mission.title}
        </h1>
        <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#62584F]">
          {mission.subtitle}
        </p>

        {/* Action & Metadata Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#1A1614]/15 py-5">
          <div className="flex flex-wrap gap-6 font-mono text-xs uppercase">
            <div>
              <span className="block text-[10px] text-[#62584F]">ROLE</span>
              <span className="text-[#1A1614]">{mission.role}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#62584F]">STATUS</span>
              <span className="text-[#B52328] font-semibold">
                {mission.status}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-[#62584F]">YEAR</span>
              <span className="text-[#1A1614]">{mission.year}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={mission.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#1A1614]/30 px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase text-[#1A1614] hover:border-[#B52328]"
            >
              <GitHubMark className="h-4 w-4" />
              <span>SOURCE CODE</span>
            </a>
            {mission.liveUrl && (
              <a
                href={mission.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A1614] text-[#F8F2EA] px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase hover:bg-[#B52328] transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>LIVE DEPLOYMENT</span>
              </a>
            )}
          </div>
        </div>

        {/* Framed Artwork & Tsushima Backdrop Pair */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 border border-[#1A1614]/15 overflow-hidden bg-[#EFE6D8]">
            <img
              src={mission.image}
              alt={mission.title}
              className="w-full h-full max-h-[420px] object-cover"
            />
          </div>
          <div className="md:col-span-4 border border-[#1A1614]/15 overflow-hidden bg-[#130F0E]">
            <img
              src={mission.tsushimaBg}
              alt={`${mission.title} Tsushima mood`}
              className="w-full h-full max-h-[420px] object-cover"
            />
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {mission.metrics.map((m) => (
            <div
              key={m.label}
              className="border border-[#1A1614]/15 bg-[#EFE6D8]/60 p-5"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B52328] uppercase">
                {m.label}
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#1A1614]">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* Objective & System Architecture */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border-l-2 border-[#B52328] pl-6 py-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#B52328] uppercase mb-3">
              01 // THE OBJECTIVE
            </p>
            <p className="font-serif text-lg leading-relaxed text-[#2D2722]">
              {mission.objective}
            </p>
          </div>

          <div className="border-l-2 border-[#1A1614]/25 pl-6 py-2">
            <p className="font-mono text-xs tracking-[0.2em] text-[#62584F] uppercase mb-3">
              02 // SYSTEM ARCHITECTURE
            </p>
            <p className="font-serif text-lg leading-relaxed text-[#2D2722]">
              {mission.architecture}
            </p>
          </div>
        </div>

        {/* Execution Pipeline */}
        <div className="mt-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1614] mb-6">
            Execution Pipeline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mission.flow.map((node) => (
              <div
                key={node.step}
                className="border border-[#1A1614]/15 bg-[#EFE6D8]/45 p-5"
              >
                <span className="font-serif italic text-3xl text-[#B52328]">
                  {node.step}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#1A1614]">
                  {node.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#62584F]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stack & Next Tale */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#1A1614]/15 pt-8">
          <div className="flex flex-wrap gap-2">
            {mission.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#1A1614]/20 px-3 py-1 font-mono text-xs text-[#1A1614] uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/missions/${nextMission.slug}`}
            prefetch={false}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#B52328] hover:underline uppercase shrink-0"
          >
            <span>NEXT TALE: {nextMission.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
