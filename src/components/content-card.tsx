import Image from 'next/image';
import { PlayCircle } from 'lucide-react';
import type { Content } from '@/app/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ContentCardProps {
  content: Content;
}

export function ContentCard({ content }: ContentCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === content.imageId);

  if (!image) return null;

  return (
    <div className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-md shadow-lg transition-transform duration-300 ease-in-out hover:z-10 hover:scale-110">
      <Image
        src={image.imageUrl}
        alt={content.title}
        width={480}
        height={270}
        className="object-cover w-full h-full"
        data-ai-hint={image.imageHint}
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
        <PlayCircle className="h-12 w-12 text-white/80" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="font-semibold text-white truncate">{content.title}</h3>
      </div>
    </div>
  );
}
