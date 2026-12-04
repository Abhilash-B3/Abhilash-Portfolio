import { PROFILE } from '../data/profile';

export interface ContactFormPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  payload: ContactFormPayload
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!payload.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (payload.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!payload.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.subject.trim()) {
    errors.subject = 'Please enter a subject for your message.';
  }

  if (!payload.message.trim()) {
    errors.message = 'Please enter your message before continuing.';
  } else if (payload.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function buildWhatsAppMessage(payload: ContactFormPayload): string {
  return [
    'Hello Abhilash,',
    '',
    `Name: ${payload.fullName.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Subject: ${payload.subject.trim()}`,
    '',
    'Message:',
    payload.message.trim(),
    '',
    "I'm reaching out through your portfolio website.",
  ].join('\n');
}

export function buildWhatsAppUrl(payload: ContactFormPayload): string {
  const encodedMessage = encodeURIComponent(buildWhatsAppMessage(payload));
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodedMessage}`;
}
