import * as React from "react";

export default function InfoFacts({
  items,
}: {
  items: { term: string; value: React.ReactNode }[];
}) {
  return (
    <dl className="grid gap-x-6 min-[560px]:grid-cols-[7.5rem_minmax(0,1fr)] min-[560px]:gap-y-2">
      {items.map((item) => (
        <React.Fragment key={item.term}>
          <dt className="font-semibold text-foreground">{item.term}</dt>
          <dd className="mb-3 last:mb-0 min-[560px]:mb-0">{item.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
