import {
  Code2,
  LayoutGrid,
  PenTool,
  Rocket,
  Settings2,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  rocket: Rocket,
  code: Code2,
  layout: LayoutGrid,
  cog: Settings2,
  pen: PenTool,
};

type ServiceCardProps = {
  title: string;
  description: string;
  icon: keyof typeof icons;
};

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  const Icon = icons[icon];

  return (
    <article className="group relative flex h-full min-w-[240px] flex-col gap-4 rounded-2xl border border-[rgba(30,130,255,0.22)] bg-[linear-gradient(180deg,rgba(7,21,43,0.95),rgba(2,8,23,0.92))] p-6 shadow-[0_0_0_1px_rgba(8,123,255,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[rgba(8,200,245,0.45)] hover:shadow-[0_20px_40px_rgba(8,123,255,0.15)]">
      <div className="grid h-12 w-12 place-items-center rounded-xl border border-[rgba(30,130,255,0.35)] bg-[rgba(8,123,255,0.12)] text-[var(--color-cyan)] shadow-[0_0_24px_rgba(8,123,255,0.25)] transition group-hover:shadow-[0_0_28px_rgba(8,200,245,0.35)]">
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          {description}
        </p>
      </div>
    </article>
  );
}
