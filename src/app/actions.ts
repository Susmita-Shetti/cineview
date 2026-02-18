
'use server';

import { z } from 'zod';
import { personalizedContentRecommendations, PersonalizedContentRecommendationsOutput } from '@/ai/flows/personalized-content-recommendations-flow';

const PersonalizedContentRecommendationsInputSchema = z.object({
  favoriteGenres: z.string().optional(),
  moods: z.string().optional(),
  similarTitles: z.string().optional(),
  count: z.coerce.number().int().min(1).max(10).default(5),
});

export type FormState = {
  message: string;
  recommendations?: PersonalizedContentRecommendationsOutput['recommendations'];
  errors?: {
    favoriteGenres?: string[];
    moods?: string[];
    similarTitles?: string[];
    count?: string[];
    _form?: string[];
  } | null;
};

function splitAndTrim(input: string | undefined): string[] | undefined {
  if (!input) return undefined;
  const items = input.split(',').map(s => s.trim()).filter(Boolean);
  return items.length > 0 ? items : undefined;
}


export async function getRecommendationsAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  
  const validatedFields = PersonalizedContentRecommendationsInputSchema.safeParse({
    favoriteGenres: formData.get('favoriteGenres'),
    moods: formData.get('moods'),
    similarTitles: formData.get('similarTitles'),
    count: formData.get('count'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Failed to parse form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { favoriteGenres, moods, similarTitles, count } = validatedFields.data;

  const aiInput = {
    favoriteGenres: splitAndTrim(favoriteGenres),
    moods: splitAndTrim(moods),
    similarTitles: splitAndTrim(similarTitles),
    count,
  };

  try {
    const result = await personalizedContentRecommendations(aiInput);
    if (result && result.recommendations) {
      return {
        message: 'Successfully generated recommendations.',
        recommendations: result.recommendations,
      };
    }
    return {
      message: 'AI did not return any recommendations.',
    };
  } catch (error) {
    console.error('AI recommendation error:', error);
    return {
      message: 'An unexpected error occurred while generating recommendations.',
    };
  }
}
