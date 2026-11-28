import { useRouter } from "next/navigation";

import { useAddCartItem } from "@/features/cart/api";

import type { ReturnTo } from "./return-to";

export function useFinishLogin() {
  const router = useRouter();
  const addToBag = useAddCartItem();

  return async function finishLogin(returnTo: ReturnTo) {
    if (returnTo.add) {
      await addToBag
        .mutateAsync({ variantId: returnTo.add, quantity: returnTo.qty })
        .catch(() => undefined);
    }
    router.replace(returnTo.next);
  };
}
