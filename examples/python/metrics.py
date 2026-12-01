#!/usr/bin/env python3
"""
gitpulse - Simple GitHub metrics calculator (Python)
"""

from dataclasses import dataclass
from typing import List

@dataclass
class RepoStats:
    name: str
    stars: int
    forks: int
    open_issues: int

    @property
    def engagement_score(self) -> float:
        return self.stars * 1.5 + self.forks * 2.0 - self.open_issues * 0.3

def rank_repos(repos: List[RepoStats]) -> List[RepoStats]:
    return sorted(repos, key=lambda r: r.engagement_score, reverse=True)

if __name__ == "__main__":
    sample = [
        RepoStats("gitpulse", 12, 3, 1),
        RepoStats("awesome-dashboard", 45, 8, 4),
        RepoStats("telemetry-kit", 7, 1, 0),
    ]
    for repo in rank_repos(sample):
        print(f"{repo.name:25} score={repo.engagement_score:6.1f}")
