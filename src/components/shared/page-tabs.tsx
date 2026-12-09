import Link from "next/link";
import { cn } from "cn";

export type PageTab = {
  href: string;
  label: string;
};

type PageTabsProps = {
  label: string;
  tabs: PageTab[];
  current: string;
  className?: string;
};

export default function PageTabs({
  label,
  tabs,
  current,
  className,
}: PageTabsProps) {
  return (
    <nav aria-label={label} className={cn("mt-6", className)}>
      <ul className="flex gap-2 border-b border-border">
        {tabs.map((tab) => {
          const active = tab.href === current;

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-px flex items-center border-b-2 px-3 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-primary font-semibold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
