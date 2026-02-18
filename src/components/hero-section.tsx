import Image from 'next/image';
import { Play, Info } from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  if (!heroImage) return null;

  return (
    <div className="relative h-[56.25vw] min-h-[400px] max-h-[90vh] w-full">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        priority
        className="object-cover"
        data-ai-hint={heroImage.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent" />
      
      <div className="absolute bottom-[20%] left-4 md:left-8 lg:left-16 w-full max-w-xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-primary-foreground drop-shadow-xl font-headline">
          Guardians of the Galaxy Vol. 2
        </h1>
        <p className="mt-4 text-sm md:text-lg text-primary-foreground/90 drop-shadow-lg max-w-prose">
          The Guardians struggle to keep together as a team while dealing with their personal family issues, notably Star-Lord's encounter with his father, the ambitious celestial being Ego.
        </p>
        <div className="mt-6 flex items-center gap-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Play className="mr-2 h-6 w-6 fill-current" /> Play
          </Button>
          <Button size="lg" variant="secondary" className="bg-secondary/70 hover:bg-secondary/90 text-secondary-foreground font-semibold backdrop-blur-sm">
            <Info className="mr-2 h-6 w-6" /> More Info
          </Button>
        </div>
      </div>
    </div>
  );
}
