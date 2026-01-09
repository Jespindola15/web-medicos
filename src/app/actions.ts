"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().trim().min(10, { message: "Message must be at least 10 characters." }),
});

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors and try again.',
      success: false,
    };
  }

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Form submitted successfully:', validatedFields.data);

  return {
    message: "Thank you for your message! We'll get back to you soon.",
    success: true,
  };
}
