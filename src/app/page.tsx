import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/hero-section';
import { ContentCarousel } from '@/components/content-carousel';
import { trendingNow, continueWatching, topPicks, newReleases } from '@/app/lib/data';
import { Recommendations } from '@/components/recommendations';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <div className="space-y-4 md:space-y-8">
          <ContentCarousel title="Trending Now" contents={trendingNow} />
          <ContentCarousel title="Continue Watching" contents={continueWatching} />
          <ContentCarousel title="Top Picks For You" contents={topPicks} />
          <ContentCarousel title="New Releases" contents={newReleases} />
        </div>
        <Recommendations />
      </main>
      <footer className="text-center py-8 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} CineView. All rights reserved.</p>
      </footer>
    </>
  );
}
