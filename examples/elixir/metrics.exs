# gitpulse - Metrics ranking in Elixir

defmodule RepoStats do
  defstruct [:name, :stars, :forks, :open_issues]

  def engagement(%__MODULE__{} = r) do
    r.stars * 1.5 + r.forks * 2.0 - r.open_issues * 0.3
  end
end

repos = [
  %RepoStats{name: "gitpulse", stars: 12, forks: 3, open_issues: 1},
  %RepoStats{name: "awesome-dashboard", stars: 45, forks: 8, open_issues: 4},
  %RepoStats{name: "telemetry-kit", stars: 7, forks: 1, open_issues: 0}
]

ranked =
  repos
  |> Enum.sort_by(&RepoStats.engagement/1, :desc)

Enum.each(ranked, fn r ->
  IO.puts("#{String.pad_trailing(r.name, 25)} score=#{RepoStats.engagement(r)}")
end)
