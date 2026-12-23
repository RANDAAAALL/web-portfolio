import { getClientIP } from "@/lib/helper/get-client-ip";
import { EmailSendingRateLimiter } from "@/lib/redis";
import { rateLimitResponse } from "@/lib/redis/rate-limit-response";
import { type NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  if (request.method !== "POST") return NextResponse.next();

  try {
    const rateLimit = await EmailSendingRateLimiter.limit(getClientIP(request));
    return rateLimitResponse(rateLimit) ?? NextResponse.next();
  } catch (error) {
    console.error("[proxy] rate limiter unavailable:", error);
    return NextResponse.json({ errorMessage: "Service temporarily unavailable." }, { status: 503 });
  }
}

export const config = {
  matcher: ["/api/send-email"],
};
