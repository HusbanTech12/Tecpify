import { BriefcaseBusiness, Star, Users, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  briefcase: BriefcaseBusiness,
  users: Users,
  star: Star,
};

type StatItemProps = {
  value: string;
  label: string;
  icon: keyof typeof icons;
};

export function StatItem({ value, label, icon }: StatItemProps) {
  const Icon = icons[icon];

  return (
    <div className="flex items-start gap-3 rounded-xl border border-[rgba(30,130,255,0.18)] bg-[rgba(7,21,43,0.55)] px-4 py-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[rgba(8,123,255,0.12)] text-[var(--color-cyan)]">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <p className="text-xl font-bold text-[var(--color-text)]">{value}</p>
        <p className="text-sm text-[var(--color-muted)]">{label}</p>
      </div>
    </div>
  );
}
