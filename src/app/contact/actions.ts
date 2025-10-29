"use server";

import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type ContactFormState = {
    success: boolean;
    message: string;
}

export async function submitContactForm(formData: unknown): Promise<ContactFormState> {
  const parsedData = formSchema.safeParse(formData);

  if (!parsedData.success) {
    return {
      success: false,
      message: 'Invalid form data. Please check your inputs.',
    };
  }
  
  const { name, email, message } = parsedData.data;

  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log it to the console.
  console.log('New contact form submission:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    message: 'Form submitted successfully!',
  };
}
