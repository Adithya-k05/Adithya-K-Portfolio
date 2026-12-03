export type GitHubFetchResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; rateLimited: boolean; message: string };

/**
 * Builds standard GitHub API headers, optionally attaching a server-only
 * GITHUB_TOKEN when configured in environment variables.
 */
export function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Adithya-K-Portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Fetches JSON from GitHub with Next.js data-cache revalidation and
 * structured rate-limit / failure handling.
 */
export async function fetchGitHubJson<T>(
  url: string,
  revalidateSeconds = 900
): Promise<GitHubFetchResult<T>> {
  try {
    const res = await fetch(url, {
      headers: buildGitHubHeaders(),
      signal: AbortSignal.timeout(8000),
      next: { revalidate: revalidateSeconds },
    });

    if (!res.ok) {
      const remaining = res.headers.get("x-ratelimit-remaining");
      const rateLimited =
        res.status === 429 || (res.status === 403 && remaining === "0");
      return {
        ok: false,
        status: res.status,
        rateLimited,
        message: rateLimited
          ? "GitHub API rate limit reached. Try again later or open GitHub directly."
          : `GitHub API returned HTTP ${res.status}.`,
      };
    }

    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      status: 503,
      rateLimited: false,
      message: "Unable to reach GitHub right now.",
    };
  }
}
