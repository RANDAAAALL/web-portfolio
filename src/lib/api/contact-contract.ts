export type ContactMessage = {
  name: string;
  senderEmail: string;
  subject: string;
  message: string;
};

export type ContactResponse = { payload: { id: string } };

export const contactLimits = {
  namePart: 60,
  senderEmail: 254,
  subject: 200,
  message: 5000,
} as const;
