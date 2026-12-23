"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SendHorizonal } from "lucide-react";
import { contactLimits } from "@/lib/api/contact-contract";
import { useContactForm } from "./use-contact-form";

export function ContactForm({ children }: { children: ReactNode }) {
  const { isOpen, setIsOpen, isSubmitting, handleKeyDown, handleSubmit } = useContactForm();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto bg-card sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">Let&rsquo;s Work Together</DialogTitle>
          <DialogDescription>
            I&rsquo;d love to hear from you. Send me a message and I&rsquo;ll respond as soon as possible.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" aria-busy={isSubmitting}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input id="firstName" name="firstName" placeholder="John" maxLength={contactLimits.namePart} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last name</Label>
              <Input id="lastName" name="lastName" placeholder="Doe" maxLength={contactLimits.namePart} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              maxLength={contactLimits.senderEmail}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              placeholder="Let's work together"
              maxLength={contactLimits.subject}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell me about your idea..."
              maxLength={contactLimits.message}
              className="min-h-[120px]"
              onKeyDown={handleKeyDown}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                <SendHorizonal className="h-4 w-4" />
                Send message
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
