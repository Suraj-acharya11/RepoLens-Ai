import { useEffect, useState } from "react";
import { fetchHealth } from "../api/health";
import type { HealthData } from "../types";

export function HomePage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealth()
      .then((res) => setHealth(res.data ?? null))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h2 className="text-2xl font-semibold">Welcome to RepoLens AI</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Upload a repository ZIP or paste a GitHub URL to get a beginner-friendly
          walkthrough of any Node.js / TypeScript project.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h3 className="text-lg font-medium">System Status</h3>

        {loading && <p className="mt-4 text-slate-400">Checking backend...</p>}

        {error && (
          <p className="mt-4 text-red-400">
            Backend unreachable: {error}. Make sure the API is running on port
            5000.
          </p>
        )}

        {health && (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <StatusCard label="API" value={health.status} ok={health.status === "ok"} />
            <StatusCard
              label="MongoDB"
              value={health.services.mongodb}
              ok={health.services.mongodb === "connected"}
            />
            <StatusCard
              label="Redis"
              value={health.services.redis}
              ok={health.services.redis === "connected"}
            />
          </div>
        )}
      </section>
    </div>
  );
}

function StatusCard({
  label,
  value,
  ok,
}: {
  label: string;
  value: string;
  ok: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p
        className={`mt-1 font-mono text-sm capitalize ${
          ok ? "text-emerald-400" : "text-amber-400"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
