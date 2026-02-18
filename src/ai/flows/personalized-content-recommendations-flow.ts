'use server';
/**
 * @fileOverview A personalized content recommendation AI agent.
 *
 * - personalizedContentRecommendations - A function that handles the content recommendation process.
 * - PersonalizedContentRecommendationsInput - The input type for the personalizedContentRecommendations function.
 * - PersonalizedContentRecommendationsOutput - The return type for the personalizedContentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedContentRecommendationsInputSchema = z.object({
  favoriteGenres: z
    .array(z.string())
    .optional()
    .describe('A list of genres the user enjoys, e.g., "Action", "Comedy", "Sci-Fi".'),
  moods: z
    .array(z.string())
    .optional()
    .describe('A list of moods the user is in or prefers, e.g., "Excited", "Relaxed", "Thought-provoking".'),
  similarTitles: z
    .array(z.string())
    .optional()
    .describe('A list of titles (movies or shows) that the user likes, e.g., "The Matrix", "Friends".'),
  count: z
    .number()
    .int()
    .min(1)
    .max(10)
    .default(5)
    .optional()
    .describe('The desired number of recommendations, between 1 and 10.'),
});
export type PersonalizedContentRecommendationsInput = z.infer<
  typeof PersonalizedContentRecommendationsInputSchema
>;

const PersonalizedContentRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        title: z.string().describe('The title of the recommended movie, show, or episode.'),
        type: z
          .enum(['movie', 'show', 'episode'])
          .describe('The type of content: movie, show, or episode.'),
        description: z.string().describe('A brief summary or reason for the recommendation.'),
      })
    )
    .describe('A list of personalized content recommendations.'),
});
export type PersonalizedContentRecommendationsOutput = z.infer<
  typeof PersonalizedContentRecommendationsOutputSchema
>;

export async function personalizedContentRecommendations(
  input: PersonalizedContentRecommendationsInput
): Promise<PersonalizedContentRecommendationsOutput> {
  return personalizedContentRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedContentRecommendationsPrompt',
  input: {schema: PersonalizedContentRecommendationsInputSchema},
  output: {schema: PersonalizedContentRecommendationsOutputSchema},
  prompt: `You are an expert content recommender for a streaming service named CineView. Your goal is to provide personalized recommendations for movies, shows, or episodes based on the user's preferences.

Here are the user's preferences:
{{#if favoriteGenres}}
Favorite Genres: {{{favoriteGenres}}}
{{/if}}
{{#if moods}}
Moods: {{{moods}}}
{{/if}}
{{#if similarTitles}}
Similar Titles they enjoy: {{{similarTitles}}}
{{/if}}

Provide {{count}} recommendations. For each recommendation, include the title, content type (movie, show, or episode), and a brief description explaining why it's a good fit based on the provided preferences.`,
});

const personalizedContentRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedContentRecommendationsFlow',
    inputSchema: PersonalizedContentRecommendationsInputSchema,
    outputSchema: PersonalizedContentRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
