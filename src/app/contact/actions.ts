"use server";

import { sql } from "@/src/lib/db";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export async function submitContactForm(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = field(formData, "name");
  const email = field(formData, "email");
  const company = field(formData, "company");
  const message = field(formData, "message");

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Name, email, and a message are required.",
    };
  }

  const postedAt = new Date().toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  const comment = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "—"}`,
    `Posted: ${postedAt}`,
    "",
    message,
  ].join("\n");

  try {
    await sql`INSERT INTO comments (comment) VALUES (${comment})`;
  } catch {
    return {
      status: "error",
      message: "Could not save your message. Try again.",
    };
  }

  return { status: "success", message: "Message sent." };
}
