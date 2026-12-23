import { NextResponse } from "next/server";

type LimitResult = { success: boolean; reset: number };

export function rateLimitResponse(...limits: LimitResult[]) {
  const blocked = limits.filter((limit) => !limit.success);
  if (!blocked.length) return null;

  const reset = Math.max(...blocked.map((limit) => limit.reset));
  const retryAfter = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
  return NextResponse.json(
    { errorMessage: "Too many requests, please try again later." },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}
