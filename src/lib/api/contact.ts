import { isRecord } from "@/lib/helper/is-record";
import { postJson } from "./client";
import type { ContactMessage, ContactResponse } from "./contact-contract";

function isContactResponse(data: unknown): data is ContactResponse {
  return isRecord(data) && isRecord(data.payload) && typeof data.payload.id === "string" && data.payload.id.length > 0;
}

export const contactApi = {
  sendMessage(message: ContactMessage, signal?: AbortSignal) {
    return postJson("/api/send-email", message, isContactResponse, signal);
  },
};
