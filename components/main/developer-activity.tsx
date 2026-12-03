"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FaCode } from "react-icons/fa";
import { RxGithubLogo } from "react-icons/rx";

import type {
  ContributionDay,
  GitHubActivityPayload,
} from "@/app/api/activity/github/route";
import type { LeetCodeActivityPayload } from "@/app/api/activity/leetcode/route";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#0d0624]/85 border-[#2e1568]/60",
  1: "bg-[#7c3aed] border-[#a78bfa] shadow-[0_0_6px_rgba(139,92,246,0.65)]",
  2: "bg-[#a855f7] border-[#e9d5ff] shadow-[0_0_8px_rgba(168,85,247,0.8)]",
  3: "bg-[#38bdf8] border-[#bae6fd] shadow-[0_0_8px_rgba(56,189,248,0.85)]",
  4: "bg-[#22d3ee] border-[#cffafe] shadow-[0_0_10px_rgba(34,211,238,0.95)]",
};

function groupIntoWeeks(days: ContributionDay[]): Array<Array<ContributionDay | null>> {
  if (days.length === 0) return [];
  const weeks: Array<Array<ContributionDay | null>> = [];
  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let currentWeek: Array<ContributionDay | null> = Array(firstDayOfWeek).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }
  return weeks;
}

function formatCheckedTime(iso: string | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export const DeveloperActivity = () => {
  const prefersReducedMotion = useReducedMotion();
  const [github, setGithub] = useState<GitHubActivityPayload | null>(null);
  const [leetcode, setLeetcode] = useState<LeetCodeActivityPayload | null>(null);
  const [loadingGithub, setLoadingGithub] = useState(true);
  const [loadingLeetcode, setLoadingLeetcode] = useState(true);

  useEffect(() => {
    let active = true;

    fetch("/api/activity/github")
      .then((res) => res.json() as Promise<GitHubActivityPayload>)
      .then((data) => {
        if (active) setGithub(data);
      })
      .catch(() => {
        if (active) {
          setGithub({
            available: false,
            profileUrl: "https://github.com/Adithya-k05",
            username: "Adithya-k05",
            publicRepos: null,
            followers: null,
            languages: [],
            contributionsAvailable: false,
            totalContributions: null,
            days: [],
            checkedAt: new Date().toISOString(),
            error: "Unable to load GitHub activity.",
          });
        }
      })
      .finally(() => {
        if (active) setLoadingGithub(false);
      });

    fetch("/api/activity/leetcode")
      .then((res) => res.json() as Promise<LeetCodeActivityPayload>)
      .then((data) => {
        if (active) setLeetcode(data);
      })
      .catch(() => {
        if (active) {
          setLeetcode({
            available: false,
            username: "kadithya-pro",
            profileUrl: "https://leetcode.com/u/kadithya-pro/",
            totalSolved: null,
            totalQuestions: null,
            easy: null,
            medium: null,
            hard: null,
            ranking: null,
            checkedAt: new Date().toISOString(),
            error: "Unable to load LeetCode statistics.",
          });
        }
      })
      .finally(() => {
        if (active) setLoadingLeetcode(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(
    () => (github?.days ? groupIntoWeeks(github.days) : []),
    [github]
  );

  // Donut segment math for LeetCode breakdown
  const donutSegments = useMemo(() => {
    const r = 42;
    const c = 2 * Math.PI * r;
    const easy = leetcode?.easy?.solved ?? 0;
    const medium = leetcode?.medium?.solved ?? 0;
    const hard = leetcode?.hard?.solved ?? 0;
    const sum = easy + medium + hard;
    if (sum <= 0) {
      return { c, easyLen: 0, mediumLen: 0, hardLen: 0 };
    }
    return {
      c,
      easyLen: (easy / sum) * c,
      mediumLen: (medium / sum) * c,
      hardLen: (hard / sum) * c,
    };
  }, [leetcode?.easy?.solved, leetcode?.medium?.solved, leetcode?.hard?.solved]);

  const cardMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45 },
      };

  return (
    <section
      id="activity"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10 relative z-20"
    >
      <div className="max-w-3xl text-center mb-12">
        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Developer Activity
        </h1>
        <p className="mt-3 text-base md:text-lg text-gray-300">
          Learning continuously, solving problems, and contributing to the
          developer community.
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* GitHub Activity Card */}
        <motion.article
          {...cardMotion}
          className="flex flex-col justify-between rounded-xl border border-[#2A0E61] bg-[#0c0622]/70 backdrop-blur-sm p-6 sm:p-7 shadow-lg hover:border-purple-500/70 transition-colors duration-300"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7042f88b] bg-[#030014]/80 text-white">
                  <RxGithubLogo className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    GitHub Activity
                  </h2>
                  <p className="text-xs text-purple-300">@Adithya-k05</p>
                </div>
              </div>

              <Link
                href="https://github.com/Adithya-k05"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg py-2 px-3.5 button-primary text-xs font-medium text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
              >
                <span>View GitHub Profile</span>
                <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {loadingGithub ? (
              <div className="mt-6 space-y-4 animate-pulse" aria-live="polite">
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-16 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
                  <div className="h-16 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
                  <div className="h-16 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
                </div>
                <div className="h-28 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
              </div>
            ) : github?.available ? (
              <>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/75 p-3">
                    <p className="text-[11px] text-gray-400">Public Repos</p>
                    <p className="mt-1 text-xl font-bold text-white">
                      {github.publicRepos ?? "—"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/75 p-3">
                    <p className="text-[11px] text-gray-400">Yearly Contribs</p>
                    <p className="mt-1 text-xl font-bold text-cyan-300">
                      {github.totalContributions ?? "—"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/75 p-3">
                    <p className="text-[11px] text-gray-400">OSS Highlight</p>
                    <Link
                      href="https://github.com/elastic/elasticsearch/pull/167827"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-1 inline-block text-sm font-semibold text-purple-300 hover:text-purple-200 underline underline-offset-2"
                    >
                      Elastic #167827
                    </Link>
                  </div>
                </div>

                {github.languages.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-gray-400">Top Languages:</span>
                    {github.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2.5 py-0.5 text-xs rounded-full border border-[#7042f88b] bg-[#030014]/80 text-purple-200"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 rounded-lg border border-[#7042f844] bg-[#06021a]/80 p-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-gray-200">
                      Contribution Graph (Last 12 Months)
                    </span>

                    <div className="flex items-center gap-1 text-[10px] text-gray-400">
                      <span>Less</span>
                      {([0, 1, 2, 3, 4] as const).map((lvl) => (
                        <span
                          key={lvl}
                          className={`inline-block h-2.5 w-2.5 rounded-[2px] border ${LEVEL_COLORS[lvl]}`}
                          aria-hidden="true"
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                  {github.contributionsAvailable && weeks.length > 0 ? (
                    <div
                      className="overflow-x-auto pb-1 scrollbar-hidden"
                      role="img"
                      aria-label={`GitHub contribution heatmap showing ${github.totalContributions ?? 0} verified contributions in the last year across ${github.days.length} days`}
                    >
                      <div
                        className="grid w-full min-w-[380px] sm:min-w-0 gap-[2px]"
                        style={{
                          gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {weeks.map((week, wIdx) => (
                          <div key={wIdx} className="grid grid-rows-7 gap-[2px]">
                            {week.map((day, dIdx) =>
                              day ? (
                                <span
                                  key={day.date}
                                  title={day.label}
                                  className={`aspect-square w-full rounded-[2px] border ${LEVEL_COLORS[day.level]}`}
                                />
                              ) : (
                                <span
                                  key={`empty-${wIdx}-${dIdx}`}
                                  className="aspect-square w-full"
                                  aria-hidden="true"
                                />
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 py-3">
                      Contribution calendar unavailable right now.{" "}
                      <Link
                        href="https://github.com/Adithya-k05"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-purple-300 underline"
                      >
                        View official contribution graph on GitHub
                      </Link>
                      .
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="mt-6 rounded-lg border border-amber-500/35 bg-amber-950/20 p-4 text-sm text-amber-200">
                <p>
                  {github?.error ??
                    "GitHub activity is temporarily unavailable."}
                </p>
                <Link
                  href="https://github.com/Adithya-k05"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 inline-block text-xs text-purple-300 underline"
                >
                  Open official GitHub profile →
                </Link>
              </div>
            )}
          </div>

          <div className="mt-5 pt-3 border-t border-[#2A0E61]/70 text-xs text-gray-400">
            {loadingGithub
              ? "Loading live GitHub profile data..."
              : `Live via GitHub public profile${formatCheckedTime(github?.checkedAt) ? ` · Checked ${formatCheckedTime(github?.checkedAt)}` : ""}`}
          </div>
        </motion.article>

        {/* LeetCode Activity Card */}
        <motion.article
          {...cardMotion}
          className="flex flex-col justify-between rounded-xl border border-[#2A0E61] bg-[#0c0622]/70 backdrop-blur-sm p-6 sm:p-7 shadow-lg hover:border-purple-500/70 transition-colors duration-300"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7042f88b] bg-[#030014]/80 text-cyan-300">
                  <FaCode className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    LeetCode Activity
                  </h2>
                  <p className="text-xs text-cyan-300">@kadithya-pro</p>
                </div>
              </div>

              <Link
                href="https://leetcode.com/u/kadithya-pro/"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg py-2 px-3.5 button-primary text-xs font-medium text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
              >
                <span>View LeetCode Profile</span>
                <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {loadingLeetcode ? (
              <div className="mt-6 space-y-4 animate-pulse" aria-live="polite">
                <div className="h-32 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
                <div className="h-20 rounded-lg bg-purple-950/40 border border-[#2A0E61]" />
              </div>
            ) : leetcode?.available ? (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Donut Chart */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-lg border border-[#7042f844] bg-[#06021a]/80 p-4">
                  <div className="relative h-28 w-28 flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full -rotate-90"
                      role="img"
                      aria-label={`LeetCode total solved: ${leetcode.totalSolved ?? 0} of ${leetcode.totalQuestions ?? 0}. Easy ${leetcode.easy?.solved ?? 0}, Medium ${leetcode.medium?.solved ?? 0}, Hard ${leetcode.hard?.solved ?? 0}.`}
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#1e1345"
                        strokeWidth="10"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="10"
                        strokeDasharray={`${donutSegments.easyLen} ${donutSegments.c}`}
                        strokeDashoffset={0}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="10"
                        strokeDasharray={`${donutSegments.mediumLen} ${donutSegments.c}`}
                        strokeDashoffset={-donutSegments.easyLen}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#fb7185"
                        strokeWidth="10"
                        strokeDasharray={`${donutSegments.hardLen} ${donutSegments.c}`}
                        strokeDashoffset={-(donutSegments.easyLen + donutSegments.mediumLen)}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-bold text-white leading-none">
                        {leetcode.totalSolved ?? "—"}
                      </span>
                      <span className="mt-1 text-[10px] uppercase tracking-wider text-gray-400">
                        Solved
                      </span>
                    </div>
                  </div>
                  {leetcode.totalQuestions !== null && (
                    <p className="mt-2 text-xs text-gray-400">
                      Out of {leetcode.totalQuestions.toLocaleString()} problems
                    </p>
                  )}
                  {leetcode.ranking !== null && (
                    <p className="mt-1 text-[11px] text-purple-300">
                      Rank #{leetcode.ranking.toLocaleString()}
                    </p>
                  )}
                </div>

                {/* Difficulty Progress Bars */}
                <div className="sm:col-span-7 space-y-3.5">
                  {[
                    {
                      label: "Easy",
                      stat: leetcode.easy,
                      textClass: "text-emerald-300",
                      barClass: "bg-emerald-400",
                    },
                    {
                      label: "Medium",
                      stat: leetcode.medium,
                      textClass: "text-amber-300",
                      barClass: "bg-amber-400",
                    },
                    {
                      label: "Hard",
                      stat: leetcode.hard,
                      textClass: "text-rose-300",
                      barClass: "bg-rose-400",
                    },
                  ].map(({ label, stat, textClass, barClass }) => {
                    const solved = stat?.solved ?? 0;
                    const total = stat?.total ?? 0;
                    const pct = total > 0 ? Math.min(100, (solved / total) * 100) : 0;

                    return (
                      <div
                        key={label}
                        className="rounded-lg border border-[#7042f833] bg-[#06021a]/75 p-3"
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className={`font-semibold ${textClass}`}>
                            {label}
                          </span>
                          <span className="text-gray-200 font-medium">
                            {solved}
                            <span className="text-gray-500"> / {total}</span>
                          </span>
                        </div>
                        <div
                          className="h-2 w-full rounded-full bg-[#190f3d] overflow-hidden"
                          role="progressbar"
                          aria-label={`${label} problems solved`}
                          aria-valuenow={solved}
                          aria-valuemin={0}
                          aria-valuemax={total || 100}
                        >
                          <div
                            className={`h-full rounded-full ${barClass} transition-all duration-500`}
                            style={{ width: `${Math.max(pct, solved > 0 ? 2 : 0)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-lg border border-amber-500/35 bg-amber-950/20 p-4 text-sm text-amber-200">
                <p>
                  {leetcode?.error ??
                    "Live LeetCode statistics are currently unavailable."}
                </p>
                <Link
                  href="https://leetcode.com/u/kadithya-pro/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 inline-block text-xs text-purple-300 underline"
                >
                  View live stats directly on LeetCode →
                </Link>
              </div>
            )}
          </div>

          <div className="mt-5 pt-3 border-t border-[#2A0E61]/70 text-xs text-gray-400">
            {loadingLeetcode
              ? "Loading live LeetCode statistics..."
              : `Live via LeetCode public GraphQL${formatCheckedTime(leetcode?.checkedAt) ? ` · Checked ${formatCheckedTime(leetcode?.checkedAt)}` : ""}`}
          </div>
        </motion.article>
      </div>
    </section>
  );
};
