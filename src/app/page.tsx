export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          gitpulse
        </h1>
        <p className="text-slate-400 text-lg">
          Real-time developer portfolio tracker & telemetry dashboard
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <StatCard label="Stars" value="—" />
          <StatCard label="Forks" value="—" />
          <StatCard label="Repos" value="—" />
          <StatCard label="Latency" value="<200ms" />
        </div>
        <p className="text-sm text-slate-500 mt-8">
          Core scaffolding is ready. Metrics integration coming next.
        </p>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
        {label}
      </div>
      <div className="text-2xl font-semibold text-sky-400">{value}</div>
    </div>
  );
}
