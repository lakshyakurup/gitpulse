#!/usr/bin/env python3
"""
gitpulse helper – simple repository engagement ranking
"""

from dataclasses import dataclass
from typing import List


@dataclass
class Repo:
    name: str
    stars: int
    forks: int
    open_issues: int

    @property
    def score(self) -> float:
        return self.stars * 1.5 + self.forks * 2.0 - self.open_issues * 0.3


def rank(repos: List[Repo]) -> List[Repo]:
    return sorted(repos, key=lambda r: r.score, reverse=True)


if __name__ == "__main__":
    sample = [
        Repo("gitpulse", 12, 3, 1),
        Repo("awesome-dashboard", 45, 8, 4),
        Repo("telemetry-kit", 7, 1, 0),
    ]

    print(f"{'Repository':<25} {'Score':>8}")
    print("-" * 35)
    for repo in rank(sample):
        print(f"{repo.name:<25} {repo.score:>8.1f}")
