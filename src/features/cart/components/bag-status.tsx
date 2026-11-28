import Link from "next/link";

import { cartErrorMessage } from "@/features/cart/api";

export default function BagStatus({
  added,
  error,
}: {
  added: boolean;
  error: unknown;
}) {
  if (added) {
    return (
      <p role="status" className="mt-3 text-sm">
        Sudah masuk tas.{" "}
        <Link
          href="/tas"
          className="underline underline-offset-4 hover:text-gold-accent"
        >
          Lihat tas
        </Link>
      </p>
    );
  }
  if (error) {
    return (
      <p role="alert" className="mt-3 text-sm text-destructive">
        {cartErrorMessage(error)}
      </p>
    );
  }
  return null;
}
