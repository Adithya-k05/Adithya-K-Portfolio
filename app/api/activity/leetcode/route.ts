import { NextResponse } from "next/server";

export const maxDuration = 10;

type DifficultyStat = {
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  count: number;
};

type LeetCodeGraphqlResponse = {
  data?: {
    matchedUser?: {
      username: string;
      profile?: {
        ranking?: number;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: DifficultyStat[];
      };
    } | null;
    allQuestionsCount?: DifficultyStat[];
  };
};

export type LeetCodeActivityPayload = {
  available: boolean;
  username: string;
  profileUrl: string;
  totalSolved: number | null;
  totalQuestions: number | null;
  easy: { solved: number; total: number } | null;
  medium: { solved: number; total: number } | null;
  hard: { solved: number; total: number } | null;
  ranking: number | null;
  checkedAt: string;
  error?: string;
};

const LEETCODE_USERNAME = "kadithya-pro";
const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;
const CACHE_TTL_MS = 30 * 60 * 1000;

let cachedLeetCode: { data: LeetCodeActivityPayload; expiresAt: number } | null = null;

const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
    allQuestionsCount {
      difficulty
      count
    }
  }
`;

export async function GET() {
  const now = Date.now();
  if (cachedLeetCode && now < cachedLeetCode.expiresAt) {
    return NextResponse.json(cachedLeetCode.data, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  }

  const checkedAt = new Date().toISOString();

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Adithya-K-Portfolio",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`LeetCode returned HTTP ${res.status}`);
    }

    const json = (await res.json()) as LeetCodeGraphqlResponse;
    const matched = json.data?.matchedUser;
    const acStats = matched?.submitStatsGlobal?.acSubmissionNum;
    const allCounts = json.data?.allQuestionsCount;

    if (!matched || !acStats || !allCounts) {
      throw new Error("LeetCode profile statistics were unavailable.");
    }

    const solvedMap = new Map(acStats.map((s) => [s.difficulty, s.count]));
    const totalMap = new Map(allCounts.map((q) => [q.difficulty, q.count]));

    const payload: LeetCodeActivityPayload = {
      available: true,
      username: matched.username,
      profileUrl: LEETCODE_PROFILE_URL,
      totalSolved: solvedMap.get("All") ?? null,
      totalQuestions: totalMap.get("All") ?? null,
      easy: {
        solved: solvedMap.get("Easy") ?? 0,
        total: totalMap.get("Easy") ?? 0,
      },
      medium: {
        solved: solvedMap.get("Medium") ?? 0,
        total: totalMap.get("Medium") ?? 0,
      },
      hard: {
        solved: solvedMap.get("Hard") ?? 0,
        total: totalMap.get("Hard") ?? 0,
      },
      ranking: matched.profile?.ranking ?? null,
      checkedAt,
    };

    cachedLeetCode = { data: payload, expiresAt: now + CACHE_TTL_MS };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    if (cachedLeetCode && cachedLeetCode.data.available) {
      return NextResponse.json(cachedLeetCode.data, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
        },
      });
    }

    const fallback: LeetCodeActivityPayload = {
      available: false,
      username: LEETCODE_USERNAME,
      profileUrl: LEETCODE_PROFILE_URL,
      totalSolved: null,
      totalQuestions: null,
      easy: null,
      medium: null,
      hard: null,
      ranking: null,
      checkedAt,
      error: "Live LeetCode statistics are currently unavailable.",
    };

    return NextResponse.json(fallback, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
