import {
  Headphones,
  LineChart,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  zap: Zap,
  shield: ShieldCheck,
  headset: Headphones,
  chart: LineChart,
};

type BenefitItemProps = {
  title: string;
  description: string;
  icon: keyof typeof icons;
  showDivider?: boolean;
};

export function BenefitItem({
  title,
  description,
  icon,
  showDivider = false,
}: BenefitItemProps) {
  const Icon = icons[icon];

  return (
    <div
      className={`relative flex flex-col items-center gap-3 px-4 text-center ${
        showDivider
          ? "md:after:absolute md:after:top-2 md:after:right-0 md:after:h-[70%] md:after:w-px md:after:bg-[rgba(30,130,255,0.25)]"
          : ""
      }`}
    >
      <span className="grid h-12 w-12 place-items-center rounded-full border border-[rgba(30,130,255,0.35)] bg-[rgba(8,123,255,0.1)] text-[var(--color-cyan)]">
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-muted)]">{description}</p>
      </div>
    </div>
  );
}
