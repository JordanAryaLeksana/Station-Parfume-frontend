"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { useCompleteOAuth } from "./api";
import { takePendingReturn } from "./return-to";
import { useFinishLogin } from "./use-finish-login";

export function OAuthCallback() {
  const finishLogin = useFinishLogin();
  const started = useRef(false);

  const { mutate, isError } = useCompleteOAuth({
    mutationConfig: {
      onSuccess: (session) => finishLogin(takePendingReturn(), session),
    },
  });

  useEffect(() => {
    if (started.current) {
      return;
    }

    started.current = true;

    const fragment = window.location.hash;

    window.history.replaceState(null, "", window.location.pathname);

    mutate(fragment);
  }, [mutate]);

  if (!isError) {
    return (
      <p role="status" className="text-muted-foreground">
        Sedang masuk…
      </p>
    );
  }

  return (
    <div role="alert" className="space-y-3">
      <p className="text-sm text-destructive">
        Masuk dengan Google gagal. Coba lagi.
      </p>

      <Link href="/login" className="text-sm underline underline-offset-4">
        Kembali ke halaman masuk
      </Link>
    </div>
  );
}
