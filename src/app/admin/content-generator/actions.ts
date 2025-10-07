'use server';

import { z } from 'zod';
import { generateWebsiteContent, GenerateWebsiteContentInput } from '@/ai/flows/generate-website-content';

export const GenerateContentSchema = z.object({
  section: z.enum(['About Us', 'Blog']),
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters long.' }),
  tone: z.string().optional(),
  style: z.string().optional(),
});

type FormState = {
  data: string | null;
  error: string | null;
};

export async function handleGenerateContent(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = GenerateContentSchema.safeParse({
    section: formData.get('section'),
    topic: formData.get('topic'),
    tone: formData.get('tone'),
    style: formData.get('style'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.topic?.[0] || 'Invalid input.',
      data: null,
    };
  }

  const input: GenerateWebsiteContentInput = {
    section: validatedFields.data.section,
    topic: validatedFields.data.topic,
    tone: validatedFields.data.tone || 'professional',
    style: validatedFields.data.style || 'informative',
  };

  try {
    const result = await generateWebsiteContent(input);
    return { data: result.content, error: null };
  } catch (error) {
    console.error(error);
    return {
      error: 'Failed to generate content. Please try again.',
      data: null,
    };
  }
}
