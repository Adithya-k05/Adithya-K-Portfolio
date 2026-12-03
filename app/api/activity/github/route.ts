import { NextResponse } from "next/server";

import { fetchGitHubJson } from "@/lib/github";

export const maxDuration = 10;

type GitHubUserResponse = {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

type GitHubRepoItem = {
  name: string;
  language: string | null;
  fork: boolean;
  stargazers_count: number;
};

export type ContributionDay = {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
  label: string;
};

export type GitHubActivityPayload = {
  available: boolean;
  profileUrl: string;
  username: string;
  publicRepos: number | null;
  followers: number | null;
  languages: string[];
  contributionsAvailable: boolean;
  totalContributions: number | null;
  days: ContributionDay[];
  checkedAt: string;
  rateLimited?: boolean;
  error?: string;
};

const GITHUB_USERNAME = "Adithya-k05";
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 30 * 60 * 1000;

let cachedActivity: { data: GitHubActivityPayload; expiresAt: number } | null = null;

function parseContributionCount(tooltip: string, level: number): number {
  if (/no contributions/i.test(tooltip)) return 0;
  const match = tooltip.match(/^(\d+)\s+contribution/i);
  if (match) return Number.parseInt(match[1], 10);
  return level > 0 ? level : 0;
}

function parseContributionsHtml(html: string): {
  totalContributions: number | null;
  days: ContributionDay[];
} {
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const totalContributions = totalMatch
    ? Number.parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : null;

  const tooltips = new Map<string, string>();
  const tooltipRegex = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let ttMatch: RegExpExecArray | null;
  while ((ttMatch = tooltipRegex.exec(html)) !== null) {
    tooltips.set(ttMatch[1], ttMatch[2].trim());
  }

  const days: ContributionDay[] = [];
  const tdRegex = /<td\b([^>]*)>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const attrs = tdMatch[1];
    const dateMatch = attrs.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = attrs.match(/\bdata-level="([0-4])"/);
    if (!dateMatch || !levelMatch) continue;

    const idMatch = attrs.match(/\bid="([^"]+)"/);
    const date = dateMatch[1];
    const level = Number.parseInt(levelMatch[1], 10) as 0 | 1 | 2 | 3 | 4;
    const label = (idMatch && tooltips.get(idMatch[1])) || `${date} (activity level ${level})`;
    const count = parseContributionCount(label, level);

    days.push({ date, level, count, label });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  return { totalContributions, days };
}

export async function GET() {
  const now = Date.now();
  if (cachedActivity && now < cachedActivity.expiresAt) {
    return NextResponse.json(cachedActivity.data, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  }

  const [userRes, reposRes, contribHtml] = await Promise.all([
    fetchGitHubJson<GitHubUserResponse>(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      1800
    ),
    fetchGitHubJson<GitHubRepoItem[]>(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
      1800
    ),
    fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
      headers: {
        "User-Agent": "Adithya-K-Portfolio",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 1800 },
    })
      .then(async (res) => (res.ok ? res.text() : null))
      .catch(() => null),
  ]);

  const checkedAt = new Date().toISOString();

  if (!userRes.ok && !contribHtml) {
    if (cachedActivity && cachedActivity.data.available) {
      return NextResponse.json(cachedActivity.data, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
        },
      });
    }

    const unavailable: GitHubActivityPayload = {
      available: false,
      profileUrl: PROFILE_URL,
      username: GITHUB_USERNAME,
      publicRepos: null,
      followers: null,
      languages: [],
      contributionsAvailable: false,
      totalContributions: null,
      days: [],
      checkedAt,
      rateLimited: !userRes.ok && userRes.rateLimited,
      error: !userRes.ok
        ? userRes.message
        : "Unable to retrieve GitHub activity right now.",
    };

    return NextResponse.json(unavailable, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const languageCounts = new Map<string, number>();
  if (reposRes.ok && Array.isArray(reposRes.data)) {
    for (const repo of reposRes.data) {
      if (!repo.fork && repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }
  }
  const languages = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang]) => lang);

  const parsedContrib = contribHtml ? parseContributionsHtml(contribHtml) : null;
  const contributionsAvailable = Boolean(parsedContrib && parsedContrib.days.length > 0);

  const payload: GitHubActivityPayload = {
    available: true,
    profileUrl: userRes.ok ? userRes.data.html_url : PROFILE_URL,
    username: GITHUB_USERNAME,
    publicRepos: userRes.ok ? userRes.data.public_repos : null,
    followers: userRes.ok ? userRes.data.followers : null,
    languages,
    contributionsAvailable,
    totalContributions: parsedContrib?.totalContributions ?? null,
    days: parsedContrib?.days ?? [],
    checkedAt,
  };

  cachedActivity = { data: payload, expiresAt: now + CACHE_TTL_MS };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
