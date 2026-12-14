import { NextRequest, NextResponse } from "next/server";

// Optional Redis REST counter. Keep preview and production totals separate.
// A first-party cookie counts a browser once per year, without storing IPs.
export async function POST(request: NextRequest) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token || process.env.NEXT_PUBLIC_VISITOR_COUNTER !== "enabled")
    return new Response(null, { status: 204 });
  const key = "portfolio:visitors:" + (process.env.VERCEL_ENV ?? "local");
  const seen = request.cookies.has("portfolio_seen");
  try {
    const result = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([seen ? "GET" : "INCR", key]),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!result.ok) throw Error();
    const { result: value } = await result.json();
    if (value == null || !Number.isSafeInteger(Number(value))) throw Error();
    const response = NextResponse.json({ count: Number(value) });
    if (!seen)
      response.cookies.set("portfolio_seen", "1", {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        path: "/",
        maxAge: 31536000,
      });
    return response;
  } catch {
    return new Response(null, { status: 503 });
  }
}
