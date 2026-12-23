import { NextResponse, type NextRequest } from "next/server";
import type { ContactResponse } from "@/lib/api/contact-contract";
import { getClientIP } from "@/lib/helper/get-client-ip";
import { EmailSendingGlobalLimiter, EmailSendingRouteLimiter, GLOBAL_RATE_LIMIT_KEY } from "@/lib/redis";
import { rateLimitResponse } from "@/lib/redis/rate-limit-response";
import { sendContactEmail } from "./email.service";
import { parseContactMessage } from "./validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;

function errorResponse(status: number, errorMessage: string) {
  return NextResponse.json({ errorMessage }, { status });
}

export async function POST(req: NextRequest) {
  try {
    // Content-Length can be missing or inaccurate. Check the actual body too.
    if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) {
      return errorResponse(413, "Request payload too large.");
    }
    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return errorResponse(413, "Request payload too large.");
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return errorResponse(400, "Invalid request body.");
    }

    const message = parseContactMessage(body);
    if (!message) return errorResponse(400, "Invalid contact form submission.");

    const limits = await Promise.all([
      EmailSendingRouteLimiter.limit(getClientIP(req)),
      EmailSendingGlobalLimiter.limit(GLOBAL_RATE_LIMIT_KEY),
    ]);
    const blocked = rateLimitResponse(...limits);
    if (blocked) return blocked;

    const { data, error } = await sendContactEmail(message);
    if (error) {
      console.error("[send-email] resend rejected the request:", error);
      return errorResponse(502, "Failed to send message.");
    }

    return NextResponse.json<ContactResponse>({ payload: data });
  } catch (error) {
    console.error("[send-email] unexpected error:", error);
    return errorResponse(500, "Failed to send message.");
  }
}
