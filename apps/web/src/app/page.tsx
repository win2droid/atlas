export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-semibold tracking-[0.2em] text-cyan-300">ANDROID PC GAME COMPATIBILITY</p>
        <h1 className="text-5xl font-semibold tracking-tight">Win2Droid Atlas</h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Evidence-backed compatibility reports and benchmark configurations for PC games running on Android.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        {["Game catalogue", "Device profiles", "Benchmark submissions"].map((label) => (
          <article key={label} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="font-medium">{label}</h2>
            <p className="mt-2 text-sm text-slate-400">Planned feature — not connected to the API yet.</p>
          </article>
        ))}
      </section>
      <p className="text-sm text-slate-500">Starter UI only. No benchmark data is published by this scaffold.</p>
    </main>
  );
}
