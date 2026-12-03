import { NextResponse } from "next/server";

import { fetchGitHubJson } from "@/lib/github";

export const maxDuration = 10;

type GitHubPullResponse = {
  state: "open" | "closed";
  merged?: boolean;
  merged_at: string | null;
  draft?: boolean;
  title: string;
  updated_at: string;
  html_url: string;
};

type GitHubReview = {
  user?: { login?: string };
  state?: string;
  submitted_at?: string;
};

export type PrStatusPayload = {
  available: boolean;
  status: "open" | "merged" | "closed" | "unavailable";
  draft: boolean;
  title: string;
  reviewState: "approved" | "changes_requested" | null;
  updatedAt: string | null;
  checkedAt: string;
  htmlUrl: string;
  rateLimited?: boolean;
  error?: string;
};

const PR_API_URL =
  "https://api.github.com/repos/elastic/elasticsearch/pulls/167827";
const PR_REVIEWS_URL =
  "https://api.github.com/repos/elastic/elasticsearch/pulls/167827/reviews?per_page=100";
const PR_HTML_URL = "https://github.com/elastic/elasticsearch/pull/167827";
const CACHE_TTL_MS = 15 * 60 * 1000;

let cachedPayload: { data: PrStatusPayload; expiresAt: number } | null = null;

function resolveReviewSummary(
  reviews: GitHubReview[]
): "approved" | "changes_requested" | null {
  const latestByUser = new Map<string, string>();
  for (const r of reviews) {
    const login = r.user?.login;
    const state = r.state;
    if (!login || !state) continue;
    if (state === "APPROVED" || state === "CHANGES_REQUESTED" || state === "DISMISSED") {
      latestByUser.set(login, state);
    }
  }
  const states = [...latestByUser.values()];
  if (states.includes("CHANGES_REQUESTED")) return "changes_requested";
  if (states.includes("APPROVED")) return "approved";
  return null;
}

export async function GET() {
  const now = Date.now();
  if (cachedPayload && now < cachedPayload.expiresAt) {
    return NextResponse.json(cachedPayload.data, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  }

  const prRes = await fetchGitHubJson<GitHubPullResponse>(PR_API_URL, 900);
  const checkedAt = new Date().toISOString();

  if (!prRes.ok) {
    if (cachedPayload && cachedPayload.data.available) {
      return NextResponse.json(cachedPayload.data, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
        },
      });
    }

    const fallback: PrStatusPayload = {
      available: false,
      status: "unavailable",
      draft: false,
      title: "Implement mutateInstance in CloseIndexResponseTests",
      reviewState: null,
      updatedAt: null,
      checkedAt,
      htmlUrl: PR_HTML_URL,
      rateLimited: prRes.rateLimited,
      error: prRes.message,
    };

    return NextResponse.json(fallback, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const pr = prRes.data;
  const derivedStatus: "open" | "merged" | "closed" = pr.merged
    ? "merged"
    : pr.state === "closed"
      ? "closed"
      : "open";

  let reviewState: "approved" | "changes_requested" | null = null;
  const reviewsRes = await fetchGitHubJson<GitHubReview[]>(PR_REVIEWS_URL, 900);
  if (reviewsRes.ok && Array.isArray(reviewsRes.data)) {
    reviewState = resolveReviewSummary(reviewsRes.data);
  }

  const payload: PrStatusPayload = {
    available: true,
    status: derivedStatus,
    draft: Boolean(pr.draft),
    title: pr.title,
    reviewState,
    updatedAt: pr.updated_at,
    checkedAt,
    htmlUrl: pr.html_url || PR_HTML_URL,
  };

  cachedPayload = { data: payload, expiresAt: now + CACHE_TTL_MS };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
    },
  });
}
