import { OAuthCallback } from "@/features/auth/oauth-callback";

// The backend redirects here after an OAuth login.
export default function OAuthSuccessPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <OAuthCallback />
    </div>
  );
}
