'use client';

import { useFormStatus } from 'react-dom';
import { Wand2, Loader2, Film, Tv, Clapperboard } from 'lucide-react';
import { getRecommendationsAction, FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useActionState } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

const contentIcons = {
  movie: <Film className="h-5 w-5 text-muted-foreground" />,
  show: <Tv className="h-5 w-5 text-muted-foreground" />,
  episode: <Clapperboard className="h-5 w-5 text-muted-foreground" />,
};

export function Recommendations() {
  const [state, formAction] = useActionState(getRecommendationsAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && (state.message.toLowerCase().includes('error') || state.message.toLowerCase().includes('failed'))) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <section className="py-12 md:py-24 bg-background/50">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline text-accent">AI-Powered Picks</h2>
            <p className="text-muted-foreground">
              Not sure what to watch? Let our AI find the perfect title for you.
              Tell us what you're in the mood for.
            </p>
          </div>
          <form action={formAction} className="space-y-4">
            <div>
              <Label htmlFor="favoriteGenres">Favorite Genres (comma-separated)</Label>
              <Input
                id="favoriteGenres"
                name="favoriteGenres"
                placeholder="e.g. Sci-Fi, Comedy, Thriller"
                className="mt-1"
              />
              {state.errors?.favoriteGenres && <p className="text-sm text-destructive mt-1">{state.errors.favoriteGenres.join(', ')}</p>}
            </div>
            <div>
              <Label htmlFor="moods">What's the Vibe? (comma-separated)</Label>
              <Input
                id="moods"
                name="moods"
                placeholder="e.g. Thought-provoking, Lighthearted"
                className="mt-1"
              />
              {state.errors?.moods && <p className="text-sm text-destructive mt-1">{state.errors.moods.join(', ')}</p>}
            </div>
            <div>
              <Label htmlFor="similarTitles">Similar to... (comma-separated)</Label>
              <Input
                id="similarTitles"
                name="similarTitles"
                placeholder="e.g. The Matrix, Inception"
                className="mt-1"
              />
              {state.errors?.similarTitles && <p className="text-sm text-destructive mt-1">{state.errors.similarTitles.join(', ')}</p>}
            </div>
            <SubmitButton />
          </form>
        </div>
        <div className="lg:col-span-2">
          {state.recommendations && state.recommendations.length > 0 ? (
            <div className="space-y-4">
              {state.recommendations.map((rec, index) => (
                <Card key={index} className="bg-background">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="flex-shrink-0">{contentIcons[rec.type]}</div>
                    <div className="flex-1">
                      <CardTitle>{rec.title}</CardTitle>
                      <CardDescription className="capitalize">{rec.type}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{rec.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] border-2 border-dashed rounded-lg bg-background p-8 text-center">
              <Wand2 className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-xl font-semibold">Your recommendations will appear here</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the form to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
