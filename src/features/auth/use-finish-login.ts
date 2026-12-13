import { useRouter } from "next/navigation";

import { useAddCartItem } from "@/features/cart/api";

import type { Session } from "./api";
import { DEFAULT_NEXT, STAFF_HOME, type ReturnTo } from "./return-to";
import { isStaff } from "./roles";

export function useFinishLogin() {
  const router = useRouter();
  const addToBag = useAddCartItem();

  return async function finishLogin(returnTo: ReturnTo, session: Session) {
    if (returnTo.add) {
      await addToBag
        .mutateAsync({ variantId: returnTo.add, quantity: returnTo.qty })
        .catch(() => undefined);
    }
    router.replace(
      returnTo.next ?? (isStaff(session.user.role) ? STAFF_HOME : DEFAULT_NEXT),
    );
  };
}
