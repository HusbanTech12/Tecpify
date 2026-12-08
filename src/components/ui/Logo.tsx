import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "", priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] ${className}`}
      aria-label="Tecpify home"
    >
      <Image
        src="/brand/tecpify-logo.png"
        alt="Tecpify"
        width={180}
        height={48}
        priority={priority}
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}
