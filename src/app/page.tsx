import { Activity, GitFork, GitPullRequest, Star, Users, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Top Navigation */}
      <header className="border-b border-slate-800/80 bg-[#020617]/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center font-bold text-sm">
              gp
            </div>
            <span className="font-semibold text-lg tracking-tight">gitpulse</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">Dashboard</a>
            <a href="#" className="hover:text-white transition">Repositories</a>
            <a href="#" className="hover:text-white transition">Analytics</a>
            <a href="#" className="hover:text-white transition">Settings</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="text-sm px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800 transition">
              Sign in
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Hero / Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            Developer Telemetry
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Real-time overview of your GitHub activity, repository performance, and contribution health.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <StatCard
            title="Total Stars"
            value="1,284"
            change="+12.4%"
            positive
            icon={<Star className="w-5 h-5 text-amber-400" />}
          />
          <StatCard
            title="Total Forks"
            value="327"
            change="+5.1%"
            positive
            icon={<GitFork className="w-5 h-5 text-sky-400" />}
          />
          <StatCard
            title="Open PRs"
            value="18"
            change="-2"
            positive={false}
            icon={<GitPullRequest className="w-5 h-5 text-violet-400" />}
          />
          <StatCard
            title="Followers"
            value="892"
            change="+3.8%"
            positive
            icon={<Users className="w-5 h-5 text-emerald-400" />}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Repositories */}
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Zap className="w-5 h-5 text-sky-400" />
                  Top Repositories
                </h2>
                <button className="text-sm text-sky-400 hover:text-sky-300 transition">
                  View all
                </button>
              </div>

              <div className="space-y-4">
                <RepoRow
                  name="gitpulse"
                  description="Real-time developer portfolio tracker & telemetry dashboard"
                  language="TypeScript"
                  stars={42}
                  forks={7}
                  score={75.3}
                />
                <RepoRow
                  name="mumbai-local-delay-tracker"
                  description="Live train delay tracking for Mumbai local network"
                  language="Python"
                  stars={28}
                  forks={5}
                  score={48.1}
                />
                <RepoRow
                  name="awesome-dashboard"
                  description="Collection of modern dashboard components"
                  language="JavaScript"
                  stars={156}
                  forks={23}
                  score={281.0}
                />
                <RepoRow
                  name="telemetry-kit"
                  description="Lightweight metrics collection utilities"
                  language="Go"
                  stars={19}
                  forks={3}
                  score={32.5}
                />
              </div>
            </section>

            {/* Activity Feed */}
            <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <Activity className="w-5 h-5 text-indigo-400" />
                Recent Activity
              </h2>

              <div className="space-y-5">
                <ActivityItem
                  action="Pushed 4 commits to"
                  target="gitpulse"
                  time="2 hours ago"
                />
                <ActivityItem
                  action="Opened pull request in"
                  target="mumbai-local-delay-tracker"
                  time="5 hours ago"
                />
                <ActivityItem
                  action="Starred"
                  target="vercel/next.js"
                  time="Yesterday"
                />
                <ActivityItem
                  action="Created repository"
                  target="telemetry-kit"
                  time="3 days ago"
                />
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Profile Card */}
            <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-xl font-bold">
                  LK
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Lakshya Kurup</h3>
                  <p className="text-sm text-slate-400">@lakshyakurup</p>
                </div>
              </div>

              <p className="text-sm text-slate-400 mb-5 leading-relaxed">
                Student @ St Xavier&apos;s College | Frontend Developer | AWS Certified Cloud Practitioner
              </p>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-slate-800/50 rounded-lg py-3">
                  <div className="text-lg font-semibold">18</div>
                  <div className="text-xs text-slate-500">Repos</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg py-3">
                  <div className="text-lg font-semibold">4</div>
                  <div className="text-xs text-slate-500">Followers</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg py-3">
                  <div className="text-lg font-semibold">4</div>
                  <div className="text-xs text-slate-500">Following</div>
                </div>
              </div>
            </section>

            {/* Performance */}
            <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-5">System Health</h2>

              <div className="space-y-4">
                <HealthBar label="API Latency" value={92} display="142ms" />
                <HealthBar label="Cache Hit Rate" value={78} display="78%" />
                <HealthBar label="Uptime" value={99} display="99.9%" />
                <HealthBar label="Error Rate" value={12} display="0.4%" invert />
              </div>
            </section>

            {/* Quick Tips */}
            <section className="bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-sky-500/20 rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Pro Tip</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Enable client-side caching to reduce GitHub API overhead by up to 45% and keep latency under 200ms.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-sm text-slate-500">
          <span>© 2026 gitpulse</span>
          <span>Built with Next.js + TypeScript</span>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  title,
  value,
  change,
  positive,
  icon,
}: {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-400">{title}</span>
        {icon}
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className={`text-xs ${positive ? "text-emerald-400" : "text-rose-400"}`}>
        {change} from last week
      </div>
    </div>
  );
}

function RepoRow({
  name,
  description,
  language,
  stars,
  forks,
  score,
}: {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  score: number;
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-4 rounded-xl hover:bg-slate-800/40 transition group">
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-medium group-hover:text-sky-400 transition truncate">{name}</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{language}</span>
        </div>
        <p className="text-sm text-slate-500 truncate">{description}</p>
      </div>

      <div className="flex items-center gap-4 text-sm text-slate-400 shrink-0">
        <span className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5" /> {stars}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="w-3.5 h-3.5" /> {forks}
        </span>
        <span className="text-sky-400 font-medium w-12 text-right">{score.toFixed(1)}</span>
      </div>
    </div>
  );
}

function ActivityItem({
  action,
  target,
  time,
}: {
  action: string;
  target: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 mt-2 rounded-full bg-sky-400 shrink-0" />
      <div>
        <p className="text-sm">
          {action} <span className="text-sky-400 font-medium">{target}</span>
        </p>
        <p className="text-xs text-slate-500 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function HealthBar({
  label,
  value,
  display,
  invert = false,
}: {
  label: string;
  value: number;
  display: string;
  invert?: boolean;
}) {
  const color = invert
    ? value > 20
      ? "bg-rose-500"
      : "bg-emerald-500"
    : value > 80
    ? "bg-emerald-500"
    : value > 50
    ? "bg-amber-500"
    : "bg-rose-500";

  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-slate-400">{label}</span>
        <span className="font-medium">{display}</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}
