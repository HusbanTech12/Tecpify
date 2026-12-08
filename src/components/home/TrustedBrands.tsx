const placeholders = [
  "Growth Labs",
  "Northline",
  "Orbit Soft",
  "BluePeak",
  "Signal Co",
  "Aurora Ops",
];

export function TrustedBrands() {
  return (
    <section
      aria-label="Trusted by innovative brands"
      className="border-y border-[rgba(30,130,255,0.14)] bg-[rgba(7,21,43,0.45)]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
        <p className="shrink-0 text-sm font-semibold tracking-wide text-[var(--color-muted)]">
          Trusted by Innovative Brands
        </p>
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {placeholders.map((name) => (
            <div
              key={name}
              className="rounded-lg border border-[rgba(30,130,255,0.14)] bg-[rgba(2,8,23,0.4)] px-3 py-3 text-center text-xs font-medium tracking-wide text-[rgba(183,196,216,0.75)]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
      <p className="sr-only">
        Illustrative brand placeholders only. Not presented as client
        endorsements.
      </p>
    </section>
  );
}
