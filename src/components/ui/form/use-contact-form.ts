import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { toast } from "react-hot-toast";
import { ApiError } from "@/lib/api/client";
import { contactApi } from "@/lib/api/contact";
import type { ContactMessage } from "@/lib/api/contact-contract";

function readMessage(form: HTMLFormElement): ContactMessage {
  const data = new FormData(form);
  const field = (name: string) => {
    const value = data.get(name);
    return typeof value === "string" ? value.trim() : "";
  };

  return {
    name: `${field("firstName")} ${field("lastName")}`,
    senderEmail: field("email"),
    subject: field("subject"),
    message: field("message"),
  };
}

export function useContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pending = useRef(false);

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    pending.current = true;
    setIsSubmitting(true);
    try {
      await contactApi.sendMessage(readMessage(form));
      toast.success("Message Sent! Thanks for reaching out. I'll get back to you soon.");
      if (form.isConnected) {
        form.reset();
        setIsOpen(false);
      }
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Could not send your message. Please try again.");
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  }

  return { isOpen, setIsOpen, isSubmitting, handleKeyDown, handleSubmit };
}
