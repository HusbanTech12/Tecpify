export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      aria-hidden="true"
    >
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(8,123,255,0.28),transparent_65%)] blur-2xl" />
      <div className="hero-orbit absolute inset-[6%] rounded-full border border-[rgba(8,200,245,0.35)]" />
      <div className="hero-orbit-reverse absolute inset-[16%] rounded-full border border-[rgba(8,123,255,0.28)]" />
      <div className="absolute inset-[28%] rounded-full border border-[rgba(8,200,245,0.18)]" />

      <div className="absolute inset-x-[18%] top-[28%] bottom-[22%]">
        <div className="hero-float relative h-full rounded-[1.4rem] border border-[rgba(120,170,255,0.35)] bg-[linear-gradient(160deg,#0b1a33_0%,#06101f_100%)] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
          <div className="flex h-full flex-col overflow-hidden rounded-[1rem] border border-[rgba(30,130,255,0.25)] bg-[#040b18]">
            <div className="flex items-center gap-1.5 border-b border-[rgba(30,130,255,0.2)] px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="relative grid flex-1 place-items-center bg-[radial-gradient(circle_at_center,rgba(8,123,255,0.22),transparent_60%)]">
              <div className="grid h-20 w-20 place-items-center rounded-2xl bg-[linear-gradient(145deg,#087BFF,#08C8F5)] text-3xl font-black text-white shadow-[0_0_40px_rgba(8,123,255,0.55)]">
                T
              </div>
              <div className="absolute inset-x-6 bottom-6 h-px bg-[linear-gradient(90deg,transparent,rgba(8,200,245,0.7),transparent)]" />
            </div>
          </div>
          <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-[rgba(180,200,230,0.35)]" />
        </div>
      </div>

      <div className="absolute inset-x-[22%] bottom-[10%] h-10 rounded-[100%] bg-[radial-gradient(ellipse,rgba(8,123,255,0.45),transparent_70%)] blur-md" />
      <div className="absolute inset-x-[28%] bottom-[8%] h-3 rounded-[100%] border border-[rgba(8,200,245,0.25)] bg-[rgba(8,123,255,0.15)]" />
    </div>
  );
}
