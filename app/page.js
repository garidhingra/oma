export default function Home() {
  return (
    <main className="min-h-screen bg-oma-sage text-oma-charcoal p-8">
      <section className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">OMA Theme Check</h1>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl p-6 shadow-soft bg-oma-cream">
            <div className="text-sm uppercase tracking-wider text-oma-gold mb-1">Card</div>
            <p className="text-sm text-neutral-600">
              Rounded-2xl + soft shadow using OMA’s palette.
            </p>
          </div>

          <div className="rounded-2xl p-6 shadow-soft bg-white/80">
            <div className="text-sm uppercase tracking-wider text-oma-gold mb-1">Accent</div>
            <p className="text-sm text-neutral-600">
              Gold accent: <span className="font-medium text-oma-gold">#D6B25E</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
