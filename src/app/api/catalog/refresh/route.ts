import { getStoredAccessToken } from "@/features/auth/session";
import { expireCatalog } from "@/features/catalog/server";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");

  if (site && site !== "same-origin") {
    return Response.json(
      { message: "Cross-site request refused" },
      { status: 403 },
    );
  }

  const accessToken = await getStoredAccessToken();

  if (!accessToken) {
    return Response.json({ message: "No session" }, { status: 401 });
  }

  try {
    await apiClient.get("/admin/sizes", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch (error) {
    const { status, data, code } = getHttpErrorDetails(error);

    return status
      ? Response.json(data ?? null, { status })
      : Response.json(
          { message: "Backend unreachable", code },
          { status: 502 },
        );
  }

  expireCatalog();

  return new Response(null, { status: 204 });
}
