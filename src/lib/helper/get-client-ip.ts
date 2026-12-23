import type { NextRequest } from "next/server";
import { isIP } from "node:net";

// Keep unidentified clients in one shared bucket.
export const UNKNOWN_CLIENT_IP = "unknown";

// Only trust these headers when the edge overwrites client-supplied values.
const EDGE_OWNED_HEADERS = [
  "cf-connecting-ip", // Cloudflare
  "x-vercel-forwarded-for", // Vercel
  "x-real-ip", // nginx $remote_addr and most reverse proxies
] as const;

export const getClientIP = (req: NextRequest): string => {
  for (const header of EDGE_OWNED_HEADERS) {
    const value = req.headers.get(header);
    if (!value) continue;

    const candidate = value.split(",").at(-1)?.trim();
    if (candidate && isIP(candidate)) return candidate;
  }

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);

    // Earlier hops can be supplied by the client.
    const candidate = hops.at(-1);
    if (candidate && isIP(candidate)) return candidate;
  }

  return UNKNOWN_CLIENT_IP;
};
