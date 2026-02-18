import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Content } from '@/app/lib/data';
import { ContentCard } from './content-card';

interface ContentCarouselProps {
  title: string;
  contents: Content[];
}

export function ContentCarousel({ title, contents }: ContentCarouselProps) {
  return (
    <section className="py-6 md:py-8">
      <h2 className="text-2xl font-bold mb-4 px-4 md:px-8 lg:px-16">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4 pl-4 md:pl-8 lg:pl-16 pr-4 md:pr-8 lg:pr-16">
          {contents.map((content) => (
            <CarouselItem key={content.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-2 md:pl-4">
              <ContentCard content={content} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-20 hidden lg:flex" />
        <CarouselNext className="mr-20 hidden lg:flex" />
      </Carousel>
    </section>
  );
}
