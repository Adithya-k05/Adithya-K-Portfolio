"use client";

import { useEffect, useState } from "react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

import type { PrStatusPayload } from "@/app/api/github/pr/route";
import { OPEN_SOURCE } from "@/constants";

function formatShortDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function NeutralContributionIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6 text-purple-300 shrink-0"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M6 8.5V15.5M13 6H16A2 2 0 0 1 18 8V15.5M13 6L15 4M13 6L15 8"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const OpenSource = () => {
  const [prStatus, setPrStatus] = useState<PrStatusPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetch("/api/github/pr")
      .then((res) => res.json() as Promise<PrStatusPayload>)
      .then((data) => {
        if (active) setPrStatus(data);
      })
      .catch(() => {
        if (active) {
          setPrStatus({
            available: false,
            status: "unavailable",
            draft: false,
            title: OPEN_SOURCE[0].contribution,
            reviewState: null,
            updatedAt: null,
            checkedAt: new Date().toISOString(),
            htmlUrl: OPEN_SOURCE[0].pullRequestUrl,
            error: "Unable to load live pull request status.",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const statusMeta = (() => {
    if (loading) {
      return {
        label: "Checking PR status...",
        badgeClass:
          "border-purple-500/40 bg-purple-950/40 text-purple-200 animate-pulse",
        dotClass: "bg-purple-400",
      };
    }
    if (!prStatus || !prStatus.available) {
      return {
        label: prStatus?.rateLimited ? "Rate limited on GitHub" : "Status unavailable",
        badgeClass: "border-amber-500/40 bg-amber-950/35 text-amber-200",
        dotClass: "bg-amber-400",
      };
    }
    if (prStatus.status === "merged") {
      return {
        label: "Merged",
        badgeClass: "border-purple-400/50 bg-purple-950/60 text-purple-200",
        dotClass: "bg-purple-400",
      };
    }
    if (prStatus.status === "closed") {
      return {
        label: "Closed",
        badgeClass: "border-rose-500/40 bg-rose-950/40 text-rose-200",
        dotClass: "bg-rose-400",
      };
    }
    return {
      label: prStatus.draft ? "Open (Draft)" : "Open",
      badgeClass: "border-emerald-500/45 bg-emerald-950/45 text-emerald-200",
      dotClass: "bg-emerald-400",
    };
  })();

  const updatedLabel = formatShortDate(prStatus?.updatedAt ?? null);
  const checkedLabel = formatShortDate(prStatus?.checkedAt ?? null);

  return (
    <section
      id="open-source"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10 relative z-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-12 text-center">
        Open Source Contributions
      </h1>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        {OPEN_SOURCE.map((item) => (
          <article
            key={item.pullRequestUrl}
            className="relative overflow-hidden rounded-xl shadow-lg border border-[#2A0E61] bg-[#0c0622]/70 backdrop-blur-sm p-6 md:p-8 hover:border-purple-500/70 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#7042f88b] bg-[#030014]/70 px-3.5 py-1.5">
                  <NeutralContributionIcon />
                  <span className="text-xs font-medium text-purple-200">
                    {item.organization} / <strong className="text-white">{item.repository}</strong>
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${statusMeta.badgeClass}`}
                  aria-live="polite"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>
                    PR #{item.prNumber}: {statusMeta.label}
                  </span>
                </span>

                {prStatus?.available && prStatus.reviewState === "approved" && (
                  <span className="inline-flex items-center rounded-full border border-cyan-500/40 bg-cyan-950/40 px-3 py-1 text-xs font-medium text-cyan-200">
                    Review: Approved
                  </span>
                )}
                {prStatus?.available && prStatus.reviewState === "changes_requested" && (
                  <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-950/40 px-3 py-1 text-xs font-medium text-amber-200">
                    Review: Changes Requested
                  </span>
                )}
              </div>

              <Link
                href={item.pullRequestUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 py-2 px-4 button-primary text-center text-white text-sm font-medium rounded-lg w-fit transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
              >
                <span>View Pull Request #{item.prNumber}</span>
                <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <h2 className="text-2xl font-semibold text-white mt-5">
              {prStatus?.available && prStatus.title ? prStatus.title : item.contribution}
            </h2>

            <p className="mt-1.5 text-xs font-mono text-cyan-300/90 break-all">
              {item.targetFile}
            </p>

            <p className="mt-3 text-gray-300 leading-relaxed">{item.description}</p>

            <ul className="mt-4 space-y-1.5 text-sm text-gray-300 list-disc pl-5">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mt-5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-full border border-[#7042f88b] bg-[#030014]/80 text-purple-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-[#2A0E61]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
              <span>
                {loading
                  ? "Fetching live status from GitHub API..."
                  : prStatus?.available
                    ? `Live via GitHub API${updatedLabel ? ` · PR updated ${updatedLabel}` : ""}${checkedLabel ? ` · Checked ${checkedLabel}` : ""}`
                    : `${prStatus?.error ?? "Live status temporarily unavailable."} Check directly on GitHub.`}
              </span>
              <Link
                href={item.pullRequestUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-purple-300 hover:text-purple-200 underline underline-offset-2"
              >
                github.com/elastic/elasticsearch/pull/{item.prNumber}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
