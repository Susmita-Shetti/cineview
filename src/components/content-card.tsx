import Image from 'next/image';
import { PlayCircle } from 'lucide-react';
import type { Movie } from '@/lib/api';
import { getImageUrl } from '@/lib/api';

interface ContentCardProps {
  content: Movie;
}

export function ContentCard({ content }: ContentCardProps) {
  return (
    <div className="group relative block aspect-[2/3] w-full cursor-pointer overflow-hidden rounded-md shadow-lg transition-transform duration-300 ease-in-out hover:z-10 hover:scale-105">
      <Image
        src={getImageUrl(content.poster_path, 'w500')}
        alt={content.title}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center p-4 text-center">
         <div className="flex flex-col items-center">
            <PlayCircle className="h-12 w-12 text-white/80 mb-2" />
         </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="font-semibold text-white truncate">{content.title}</h3>
      </div>
    </div>
  );
}
