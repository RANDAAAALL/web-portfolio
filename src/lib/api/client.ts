import { isRecord } from "@/lib/helper/is-record";

export class ApiError extends Error {
  readonly status: number;
  readonly retryAfterSeconds?: number;

  constructor(message: string, response: Response) {
    super(message);
    this.name = "ApiError";
    this.status = response.status;
    const retryAfter = Number(response.headers.get("Retry-After"));
    if (Number.isInteger(retryAfter) && retryAfter > 0) this.retryAfterSeconds = retryAfter;
  }
}

export async function postJson<T>(
  path: `/api/${string}`,
  body: unknown,
  isResponse: (value: unknown) => value is T,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

  const data: unknown = await response.json().catch(() => null);
  signal?.throwIfAborted();

  if (!response.ok) {
    const message = isRecord(data) && typeof data.errorMessage === "string" && data.errorMessage;
    throw new ApiError(message || "Request failed. Please try again.", response);
  }
  if (!isResponse(data)) throw new ApiError("Unexpected server response.", response);

  return data;
}
