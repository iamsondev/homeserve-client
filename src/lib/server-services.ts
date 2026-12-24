import type {
  Service,
  ServiceDetailResponse,
  ServiceQueryParams,
  ServicesListResponse,
} from "@/types/service";

const API_BASE_URL = (
  process.env.SERVER_API_URL ||
  (process.env.NEXT_PUBLIC_API_URL?.startsWith("http")
    ? process.env.NEXT_PUBLIC_API_URL
    : null) ||
  (process.env.NODE_ENV === "production"
    ? "https://homeserve-server.vercel.app/api/v1"
    : "http://localhost:5000/api/v1")
).replace(/\/$/, "");

export async function getPublicServices(
  params: ServiceQueryParams = {},
  revalidateSeconds = 120
): Promise<ServicesListResponse | null> {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.search) sp.set("search", params.search);
  if (params.category) sp.set("category", params.category);
  if (params.sortBy) sp.set("sortBy", params.sortBy);
  if (params.sortOrder) sp.set("sortOrder", params.sortOrder);
  const qs = sp.toString();

  try {
    const res = await fetch(`${API_BASE_URL}/services${qs ? `?${qs}` : ""}`, {
      next: { revalidate: revalidateSeconds, tags: ["services"] },
    });
    if (!res.ok) return null;
    return (await res.json()) as ServicesListResponse;
  } catch {
    return null;
  }
}

export async function getPublicServiceById(
  id: string,
  revalidateSeconds = 120
): Promise<Service | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/services/${id}`, {
      next: { revalidate: revalidateSeconds, tags: ["services", `service-${id}`] },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ServiceDetailResponse;
    return json?.data?.service ?? null;
  } catch {
    return null;
  }
}
