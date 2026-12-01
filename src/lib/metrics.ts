import type { RepoStats, EngagementScore } from "@/types/github";

/**
 * Calculate a simple engagement score for a repository.
 */
export function calculateEngagement(repo: RepoStats): number {
  return (
    repo.stargazers_count * 1.5 +
    repo.forks_count * 2.0 -
    repo.open_issues_count * 0.3
  );
}

/**
 * Rank repositories by engagement score (highest first).
 */
export function rankRepos(repos: RepoStats[]): EngagementScore[] {
  return repos
    .map((repo) => ({
      name: repo.name,
      score: calculateEngagement(repo),
      stars: repo.stargazers_count,
      forks: repo.forks_count,
    }))
    .sort((a, b) => b.score - a.score);
}
