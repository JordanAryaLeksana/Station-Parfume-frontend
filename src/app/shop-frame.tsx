import { Suspense, type ReactNode } from "react";

import SiteFooter from "@/components/shared/site-footer";
import SiteHeader from "@/components/shared/site-header";
import UtilityBar from "@/components/shared/utility-bar";
import WhatsAppButton, {
  WhatsAppLink,
} from "@/components/shared/whatsapp-button";

export default function ShopFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <UtilityBar />
      <SiteHeader />
      <main
        id="konten"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </main>
      <SiteFooter />
      <Suspense fallback={<WhatsAppLink />}>
        <WhatsAppButton />
      </Suspense>
    </>
  );
}
