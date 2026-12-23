import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// CI can build without credentials. Limiter errors block delivery at request time.
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

function emailLimiter(scope: string, requests: number) {
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(requests, "60 s"),
    analytics: false,
    prefix: `portfolio:ratelimit:email:${scope}`,
  });
}

// The route must enforce its own limits even if the proxy is bypassed.
export const EmailSendingRateLimiter = emailLimiter("proxy", 5);
export const EmailSendingRouteLimiter = emailLimiter("route", 5);
export const EmailSendingGlobalLimiter = emailLimiter("global", 20);
export const GLOBAL_RATE_LIMIT_KEY = "global";
