import { InnerMotion } from "@/components/site/InnerMotion";
import { SiteChrome } from "@/components/site/SiteChrome";
import type { SiteNavId } from "@/lib/nav";

export function InnerPage({
  current,
  children,
}: {
  current: SiteNavId | "legal";
  children: React.ReactNode;
}) {
  return (
    <SiteChrome current={current}>
      <InnerMotion />
      {children}
    </SiteChrome>
  );
}
