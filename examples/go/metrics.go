// gitpulse - Metrics ranking in Go
package main

import (
	"fmt"
	"sort"
)

type RepoStats struct {
	Name       string
	Stars      int
	Forks      int
	OpenIssues int
}

func (r RepoStats) Engagement() float64 {
	return float64(r.Stars)*1.5 + float64(r.Forks)*2.0 - float64(r.OpenIssues)*0.3
}

func main() {
	repos := []RepoStats{
		{"gitpulse", 12, 3, 1},
		{"awesome-dashboard", 45, 8, 4},
		{"telemetry-kit", 7, 1, 0},
	}

	sort.Slice(repos, func(i, j int) bool {
		return repos[i].Engagement() > repos[j].Engagement()
	})

	for _, r := range repos {
		fmt.Printf("%-25s score=%.1f\n", r.Name, r.Engagement())
	}
}
