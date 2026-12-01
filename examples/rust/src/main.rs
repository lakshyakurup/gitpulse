// gitpulse - Metrics ranking in Rust

#[derive(Debug)]
struct RepoStats {
    name: String,
    stars: u32,
    forks: u32,
    open_issues: u32,
}

impl RepoStats {
    fn engagement(&self) -> f64 {
        self.stars as f64 * 1.5 + self.forks as f64 * 2.0 - self.open_issues as f64 * 0.3
    }
}

fn main() {
    let mut repos = vec![
        RepoStats {
            name: "gitpulse".into(),
            stars: 12,
            forks: 3,
            open_issues: 1,
        },
        RepoStats {
            name: "awesome-dashboard".into(),
            stars: 45,
            forks: 8,
            open_issues: 4,
        },
        RepoStats {
            name: "telemetry-kit".into(),
            stars: 7,
            forks: 1,
            open_issues: 0,
        },
    ];

    repos.sort_by(|a, b| b.engagement().partial_cmp(&a.engagement()).unwrap());

    for r in &repos {
        println!("{:25} score={:.1}", r.name, r.engagement());
    }
}
