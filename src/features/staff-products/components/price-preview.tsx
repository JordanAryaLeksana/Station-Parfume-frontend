import Typography from "@/components/shared/typography";
import { BLEND_ORDER, BLENDS } from "@/features/catalog/blends";
import { formatRupiah } from "@/lib/format";

import type { PriceCell, PriceLine } from "../labels";

type PricePreviewProps = {
  title: string;
  note?: string;
  emptyText: string;
  lines: PriceLine[];
};

export default function PricePreview({
  title,
  note,
  emptyText,
  lines,
}: PricePreviewProps) {
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <Typography
          as="caption"
          variant="label"
          className="pb-2 text-left text-muted-foreground"
        >
          {title}
        </Typography>
        <thead>
          <tr className="border-t border-border">
            <th scope="col" className="py-2 pr-3">
              <span className="sr-only">Ukuran</span>
            </th>
            {BLEND_ORDER.map((concentration) => (
              <Typography
                key={concentration}
                as="th"
                scope="col"
                variant="caption"
                className="py-2 pl-3 text-right font-normal text-muted-foreground"
              >
                {BLENDS[concentration].name}
              </Typography>
            ))}
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.size.id} className="border-t border-border align-top">
              <Typography
                as="th"
                scope="row"
                variant="caption"
                className="py-2 pr-3 font-normal whitespace-nowrap tabular-nums"
              >
                {line.size.label}
              </Typography>
              {BLEND_ORDER.map((concentration) => (
                <td key={concentration} className="py-2 pl-3 text-right">
                  <PriceValue
                    cell={line.cells[concentration]}
                    emptyText={emptyText}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <Typography variant="caption" className="mt-2 text-muted-foreground">
          {note}
        </Typography>
      )}
    </div>
  );
}

function PriceValue({
  cell,
  emptyText,
}: {
  cell?: PriceCell;
  emptyText: string;
}) {
  if (!cell) {
    return (
      <Typography
        as="span"
        variant="caption"
        className="block text-muted-foreground"
      >
        <span aria-hidden>—</span>
        <span className="sr-only">Tidak dijual</span>
      </Typography>
    );
  }
  if (cell.next === null) {
    return (
      <Typography
        as="span"
        variant="caption"
        className="block text-muted-foreground"
      >
        {emptyText}
      </Typography>
    );
  }

  const changed = cell.now !== null && cell.now !== cell.next;

  return (
    <>
      <Typography
        as="span"
        variant="caption"
        className="block font-semibold tabular-nums"
      >
        {changed && <span className="sr-only">Jadi </span>}
        {formatRupiah(cell.next)}
      </Typography>
      {changed && cell.now !== null && (
        <Typography
          as="span"
          variant="caption"
          className="block text-muted-foreground tabular-nums"
        >
          <span className="sr-only">, dari </span>
          <s>{formatRupiah(cell.now)}</s>
        </Typography>
      )}
      {cell.special && (
        <Typography
          as="span"
          variant="caption"
          className="block text-muted-foreground"
        >
          harga khusus
        </Typography>
      )}
    </>
  );
}
