'use server';

/**
 * @fileOverview A UI/UX improvement suggestion AI agent.
 *
 * - suggestUiUxImprovements - A function that handles the UI/UX improvement suggestion process.
 * - SuggestUiUxImprovementsInput - The input type for the suggestUiUxImprovements function.
 * - SuggestUiUxImprovementsOutput - The return type for the suggestUiUxImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestUiUxImprovementsInputSchema = z.object({
  postContent: z
    .string()
    .describe('The content of the post for which UI/UX improvements are to be suggested.'),
  userFeedback: z
    .string()
    .describe('User feedback related to the post, to be used for analysis.'),
});
export type SuggestUiUxImprovementsInput = z.infer<typeof SuggestUiUxImprovementsInputSchema>;

const SuggestUiUxImprovementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of UI/UX improvements suggested for the post, based on user feedback and design trends, aligned with a minimal neon design style.'
    ),
});
export type SuggestUiUxImprovementsOutput = z.infer<typeof SuggestUiUxImprovementsOutputSchema>;

export async function suggestUiUxImprovements(
  input: SuggestUiUxImprovementsInput
): Promise<SuggestUiUxImprovementsOutput> {
  return suggestUiUxImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestUiUxImprovementsPrompt',
  input: {schema: SuggestUiUxImprovementsInputSchema},
  output: {schema: SuggestUiUxImprovementsOutputSchema},
  prompt: `You are a UI/UX design expert specializing in minimal neon design styles.

You will analyze user feedback and identify popular design trends to suggest UI/UX improvements for a given post.
The suggestions must align with a minimal design and match the existing neon style of the application.

Post Content: {{{postContent}}}
User Feedback: {{{userFeedback}}}

Based on the post content and user feedback, provide a list of UI/UX improvements that can be made to the post. Consider elements, effects, colors, and layout.
Ensure the suggestions align with a minimal neon design style.
`,
});

const suggestUiUxImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestUiUxImprovementsFlow',
    inputSchema: SuggestUiUxImprovementsInputSchema,
    outputSchema: SuggestUiUxImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
