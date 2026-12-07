import type * as React from "react";

import Typography from "@/components/shared/typography";

export type InfoDocumentSection = {
  id: string;
  title: string;
  body: React.ReactNode;
};

const PROSE = [
  "mt-4 max-w-none space-y-4 text-muted-foreground",
  "[&_a]:font-semibold [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-gold-accent",
  "[&_strong]:font-semibold [&_strong]:text-foreground",
  "[&_ul]:list-[square] [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-gold-accent",
  "[&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_ol]:marker:font-semibold [&_ol]:marker:text-gold-accent",
].join(" ");

export default function InfoDocument({
  sections,
}: {
  sections: InfoDocumentSection[];
}) {
  return (
    <div className="mt-12 min-[980px]:mt-16 min-[980px]:grid min-[980px]:grid-cols-[14rem_minmax(0,1fr)] min-[980px]:items-start min-[980px]:gap-10 min-[1180px]:grid-cols-[15.5rem_minmax(0,1fr)] min-[1180px]:gap-14">
      <nav
        aria-labelledby="isi-halaman"
        className="min-[980px]:sticky min-[980px]:top-28 min-[980px]:max-h-[calc(100svh-8.5rem)] min-[980px]:overflow-y-auto"
      >
        <Typography
          as="h2"
          id="isi-halaman"
          variant="label"
          className="text-gold-accent"
        >
          Isi halaman
        </Typography>
        <ol className="mt-4 border-l border-border">
          {sections.map((section) => (
            <li key={section.id}>
              <Typography
                as="a"
                variant="caption"
                href={`#${section.id}`}
                className="relative block py-1.5 pl-5 text-muted-foreground transition-colors before:absolute before:top-1/2 before:left-0 before:h-px before:w-2.5 before:bg-gold hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {section.title}
              </Typography>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 max-w-3xl min-[980px]:mt-0">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-judul`}
            className="scroll-mt-28 border-t border-border py-10 last:pb-0 min-[980px]:first:border-t-0 min-[980px]:first:pt-0"
          >
            <Typography as="h2" id={`${section.id}-judul`} variant="title">
              {section.title}
            </Typography>
            <Typography as="div" variant="body" className={PROSE}>
              {section.body}
            </Typography>
          </section>
        ))}
      </div>
    </div>
  );
}
