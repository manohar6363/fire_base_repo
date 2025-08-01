'use server';
/**
 * @fileOverview A form submission AI agent.
 *
 * - submitForm - A function that handles the form submission process.
 */

import {ai} from '@/ai/genkit';
import type { SubmitFormInput, SubmitFormOutput } from '@/lib/types';
import { SubmitFormInputSchema, SubmitFormOutputSchema } from '@/lib/types';


export async function submitForm(input: SubmitFormInput): Promise<SubmitFormOutput> {
  return submitFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'submitFormPrompt',
  input: {schema: SubmitFormInputSchema},
  output: {schema: SubmitFormOutputSchema},
  prompt: `You are an expert at analyzing user feedback. Analyze the user's message and provide a brief prediction or sentiment analysis.

You will use this information to create a response.

Name: {{name}}
Age: {{age}}
Email: {{email}}
Message: {{{message}}}

Provide a confirmation message and a prediction.`,
});

const submitFormFlow = ai.defineFlow(
  {
    name: 'submitFormFlow',
    inputSchema: SubmitFormInputSchema,
    outputSchema: SubmitFormOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
