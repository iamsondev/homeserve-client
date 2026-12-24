import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = (
  process.env.SERVER_API_URL ||
  (process.env.NEXT_PUBLIC_API_URL?.startsWith("http")
    ? process.env.NEXT_PUBLIC_API_URL
    : null) ||
  (process.env.NODE_ENV === "production"
    ? "https://homeserve-server.vercel.app/api/v1"
    : "http://localhost:5000/api/v1")
).replace(/\/$/, "");

export async function POST(req: NextRequest) {
  const cookieHeader = req.headers.get("cookie") || "";
  if (!cookieHeader) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const authRes = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });
    if (!authRes.ok) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const authData = (await authRes.json()) as {
      data?: { user?: { role?: string } };
    };
    const role = authData?.data?.user?.role;
    if (role !== "SERVICE_PROVIDER" && role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = (await req.json().catch(() => ({}))) as {
      serviceId?: string;
    };

    revalidateTag("services");
    if (body.serviceId) {
      revalidateTag(`service-${body.serviceId}`);
      revalidatePath(`/services/${body.serviceId}`);
    }
    revalidatePath("/");
    revalidatePath("/services");

    return NextResponse.json({ revalidated: true });
  } catch {
    return NextResponse.json(
      { message: "Revalidation failed" },
      { status: 500 }
    );
  }
}
