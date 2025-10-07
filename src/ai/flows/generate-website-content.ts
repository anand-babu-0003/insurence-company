'use server';

/**
 * @fileOverview An AI agent that generates website content for the 'About Us' and blog sections.
 *
 * - generateWebsiteContent - A function that generates website content.
 * - GenerateWebsiteContentInput - The input type for the generateWebsiteContent function.
 * - GenerateWebsiteContentOutput - The return type for the generateWebsiteContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWebsiteContentInputSchema = z.object({
  section: z
    .enum(['About Us', 'Blog'])
    .describe("The section of the website for which content needs to be generated."),
  topic: z.string().describe('The specific topic or subject for the content.'),
  tone: z
    .string()
    .optional()
    .default('professional')
    .describe('The tone of the content (e.g., professional, casual, friendly).'),
  style: z
    .string()
    .optional()
    .default('informative')
    .describe('The writing style of the content (e.g., informative, persuasive, narrative).'),
});

export type GenerateWebsiteContentInput = z.infer<typeof GenerateWebsiteContentInputSchema>;

const GenerateWebsiteContentOutputSchema = z.object({
  content: z.string().describe('The generated content for the website section.'),
});

export type GenerateWebsiteContentOutput = z.infer<typeof GenerateWebsiteContentOutputSchema>;

export async function generateWebsiteContent(
  input: GenerateWebsiteContentInput
): Promise<GenerateWebsiteContentOutput> {
  return generateWebsiteContentFlow(input);
}

const generateWebsiteContentPrompt = ai.definePrompt({
  name: 'generateWebsiteContentPrompt',
  input: {schema: GenerateWebsiteContentInputSchema},
  output: {schema: GenerateWebsiteContentOutputSchema},
  prompt: `You are a content writer for an insurance company website.

You will generate content for the 'About Us' or blog section based on the provided topic, tone, and style.

Section: {{{section}}}
Topic: {{{topic}}}
Tone: {{{tone}}}
Style: {{{style}}}

Content:`,
});

const generateWebsiteContentFlow = ai.defineFlow(
  {
    name: 'generateWebsiteContentFlow',
    inputSchema: GenerateWebsiteContentInputSchema,
    outputSchema: GenerateWebsiteContentOutputSchema,
  },
  async input => {
    const {output} = await generateWebsiteContentPrompt(input);
    return output!;
  }
);
