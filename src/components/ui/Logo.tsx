import Link from "next/link";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] ${className}`}
      aria-label="Tecpify home"
    >
      <span
        className="grid h-9 w-9 place-items-center rounded-lg bg-[linear-gradient(145deg,#087BFF,#08C8F5)] text-sm font-black text-white shadow-[0_0_24px_rgba(8,123,255,0.45)]"
        aria-hidden="true"
      >
        T
      </span>
      <span className="text-lg font-bold tracking-tight text-[var(--color-text)]">
        Tecpify
      </span>
    </Link>
  );
}
