import Image from 'next/image';
import { Play, Info } from 'lucide-react';
import type { Movie } from '@/lib/api';
import { getImageUrl } from '@/lib/api';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  movie: Movie;
}

export function HeroSection({ movie }: HeroSectionProps) {
  return (
    <div className="relative h-[56.25vw] min-h-[400px] max-h-[90vh] w-full">
      <Image
        src={getImageUrl(movie.backdrop_path, 'original')}
        alt={movie.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent" />
      
      <div className="absolute bottom-[20%] left-4 md:left-8 lg:left-16 w-full max-w-xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-primary-foreground drop-shadow-xl font-headline">
          {movie.title}
        </h1>
        <p className="mt-4 text-sm md:text-lg text-primary-foreground/90 drop-shadow-lg max-w-prose">
          {movie.overview}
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
