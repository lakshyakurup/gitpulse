// gitpulse - Basic metrics calculator in C++
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

struct RepoStats {
    std::string name;
    int stars;
    int forks;
    int open_issues;

    double engagement() const {
        return stars * 1.5 + forks * 2.0 - open_issues * 0.3;
    }
};

int main() {
    std::vector<RepoStats> repos = {
        {"gitpulse", 12, 3, 1},
        {"awesome-dashboard", 45, 8, 4},
        {"telemetry-kit", 7, 1, 0}
    };

    std::sort(repos.begin(), repos.end(),
              [](const RepoStats& a, const RepoStats& b) {
                  return a.engagement() > b.engagement();
              });

    for (const auto& r : repos) {
        std::cout << r.name << " score=" << r.engagement() << "\n";
    }
    return 0;
}
