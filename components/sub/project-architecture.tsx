"use client";

export const ProjectArchitecture = () => {
  return (
    <div
      className="rounded-xl border border-[#7042f855] bg-[#06021a]/80 p-4 sm:p-6"
      role="region"
      aria-label="API Defense Intelligence verified request and security architecture"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
          Verified Application Architecture
        </h3>
        <span className="text-xs text-gray-400">
          Based on SecurityConfig &amp; ThreatDetector source
        </span>
      </div>

      {/* Layer 1: Client -> Spring Security Filter Chain */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-3 rounded-lg border border-cyan-500/40 bg-cyan-950/20 p-3 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
              1. Client Layer
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              API Consumers &amp; Dashboard
            </p>
            <p className="mt-1 text-xs text-gray-300">
              HTTP requests and JWT-authenticated monitoring UI (
              <code className="text-cyan-200">frontend/index.html</code>)
            </p>
          </div>
          <div className="mt-2 text-[11px] text-cyan-200/90">
            Headers: <code className="bg-black/40 px-1 rounded">X-API-KEY</code>{" "}
            &amp; <code className="bg-black/40 px-1 rounded">Bearer JWT</code>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-purple-400" aria-hidden="true">
          →
        </div>

        {/* Stateless Filter Chain */}
        <div className="lg:col-span-8 rounded-lg border border-purple-500/45 bg-purple-950/20 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-300">
              2. Spring Security Stateless Filter Chain (SecurityConfig)
            </span>
            <span className="text-[11px] text-gray-400">
              Registered in order before UsernamePasswordAuthenticationFilter
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-md border border-amber-500/35 bg-[#0c0622]/90 p-2.5">
              <p className="text-xs font-semibold text-amber-300">
                1) RateLimitFilter
              </p>
              <p className="mt-1 text-[11px] text-gray-300 leading-snug">
                Per-IP <code className="text-amber-200">ConcurrentHashMap</code>{" "}
                counter (100 req/min). Blocks excess traffic with{" "}
                <span className="text-amber-200 font-medium">429</span>.
              </p>
            </div>

            <div className="rounded-md border border-rose-500/35 bg-[#0c0622]/90 p-2.5">
              <p className="text-xs font-semibold text-rose-300">
                2) SecurityFilter
              </p>
              <p className="mt-1 text-[11px] text-gray-300 leading-snug">
                Decodes query string, calls{" "}
                <code className="text-rose-200">ThreatDetector</code>, logs
                threats, blocks with{" "}
                <span className="text-rose-200 font-medium">403</span>.
              </p>
            </div>

            <div className="rounded-md border border-indigo-400/35 bg-[#0c0622]/90 p-2.5">
              <p className="text-xs font-semibold text-indigo-300">
                3) JwtAuthenticationFilter
              </p>
              <p className="mt-1 text-[11px] text-gray-300 leading-snug">
                Skips <code className="text-indigo-200">/auth/login</code> &amp;{" "}
                <code className="text-indigo-200">/auth/register</code>; validates
                API Key + JWT or returns{" "}
                <span className="text-indigo-200 font-medium">401</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Down connector */}
      <div className="my-2 flex justify-center text-purple-400 text-sm" aria-hidden="true">
        ↓
      </div>

      {/* Layer 2: REST Controllers & Threat Detection */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 rounded-lg border border-[#7042f855] bg-[#0c0622]/85 p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-300">
            3. REST API Controllers
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded border border-white/10 bg-black/30 p-2">
              <p className="font-semibold text-white">AuthController</p>
              <p className="text-[11px] text-gray-400">/auth/register, /login</p>
            </div>
            <div className="rounded border border-white/10 bg-black/30 p-2">
              <p className="font-semibold text-white">ApiController</p>
              <p className="text-[11px] text-gray-400">/api/test, /scan, /logs</p>
            </div>
            <div className="rounded border border-white/10 bg-black/30 p-2">
              <p className="font-semibold text-white">ThreatController</p>
              <p className="text-[11px] text-gray-400">/threat/logs, /stats</p>
            </div>
            <div className="rounded border border-white/10 bg-black/30 p-2">
              <p className="font-semibold text-white">AiController</p>
              <p className="text-[11px] text-gray-400">/ai/analyze, /ai/logs</p>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-purple-400" aria-hidden="true">
          ⇄
        </div>

        <div className="lg:col-span-6 rounded-lg border border-emerald-500/40 bg-emerald-950/15 p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
            4. Hybrid ThreatDetector Pipeline
          </span>
          <div className="mt-2 flex flex-col sm:flex-row items-stretch gap-2">
            <div className="flex-1 rounded border border-emerald-500/30 bg-[#0c0622]/90 p-2.5">
              <p className="text-xs font-semibold text-emerald-200">
                RequestAnalyzer (Rules)
              </p>
              <p className="mt-1 text-[11px] text-gray-300">
                Fast SQLi &amp; XSS pattern check. Rule hits block immediately
                (AI skipped: <code className="text-emerald-200">NOT_CALLED</code>).
              </p>
            </div>
            <div className="flex items-center justify-center text-emerald-400 text-xs font-semibold px-1">
              if SAFE →
            </div>
            <div className="flex-1 rounded border border-cyan-500/35 bg-[#0c0622]/90 p-2.5">
              <p className="text-xs font-semibold text-cyan-200">
                AiThreatAnalyzer (Spring AI)
              </p>
              <p className="mt-1 text-[11px] text-gray-300">
                Prompts local <strong className="text-white">Ollama (llama3)</strong>{" "}
                for threat classification; fails open to SAFE if unavailable.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Down connector */}
      <div className="my-2 flex justify-center text-purple-400 text-sm" aria-hidden="true">
        ↓
      </div>

      {/* Layer 3: JPA Services & PostgreSQL */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-sky-500/35 bg-sky-950/15 p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-sky-300">
            5. PostgreSQL Persistence (Spring Data JPA)
          </span>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
            <span className="rounded border border-sky-400/30 bg-[#0c0622]/90 px-2.5 py-1 text-sky-100">
              <code>app_users</code> (BCrypt users)
            </span>
            <span className="rounded border border-sky-400/30 bg-[#0c0622]/90 px-2.5 py-1 text-sky-100">
              <code>threat_log</code> (IP, endpoint, type)
            </span>
            <span className="rounded border border-sky-400/30 bg-[#0c0622]/90 px-2.5 py-1 text-sky-100">
              <code>ai_analysis_log</code> (rule, AI, final)
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-purple-500/35 bg-purple-950/15 p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-300">
            6. Monitoring Dashboard Feedback Loop
          </span>
          <p className="mt-1.5 text-xs text-gray-300 leading-relaxed">
            Dashboard polls <code className="text-purple-200">/threat/stats</code>{" "}
            and <code className="text-purple-200">/threat/logs</code> every 30s,
            filtering attacks by category and managing logged events.
          </p>
        </div>
      </div>
    </div>
  );
};
