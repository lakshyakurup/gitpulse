// gitpulse - Metrics ranking in Scala

case class RepoStats(name: String, stars: Int, forks: Int, openIssues: Int) {
  def engagement: Double =
    stars * 1.5 + forks * 2.0 - openIssues * 0.3
}

object Metrics extends App {
  val repos = List(
    RepoStats("gitpulse", 12, 3, 1),
    RepoStats("awesome-dashboard", 45, 8, 4),
    RepoStats("telemetry-kit", 7, 1, 0)
  )

  val ranked = repos.sortBy(-_.engagement)

  ranked.foreach { r =>
    println(f"${r.name}%-25s score=${r.engagement}%.1f")
  }
}
