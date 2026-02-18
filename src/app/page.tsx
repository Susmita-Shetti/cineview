import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/hero-section';
import { ContentCarousel } from '@/components/content-carousel';
import { Recommendations } from '@/components/recommendations';
import { Footer } from '@/components/layout/footer';
import { getTrendingMovies, getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '@/lib/api';

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  const popularMovies = await getPopularMovies();
  const topRatedMovies = await getTopRatedMovies();
  const upcomingMovies = await getUpcomingMovies();

  const heroMovie = trendingMovies.length > 0 ? trendingMovies[0] : null;

  return (
    <>
      <Header />
      <main>
        {heroMovie && <HeroSection movie={heroMovie} />}
        <div className="space-y-4 md:space-y-8">
          <ContentCarousel title="Trending Now" contents={trendingMovies.slice(1)} />
          <ContentCarousel title="Popular" contents={popularMovies} />
          <ContentCarousel title="Top Rated" contents={topRatedMovies} />
          <ContentCarousel title="Upcoming" contents={upcomingMovies} />
        </div>
        <Recommendations />
      </main>
      <Footer />
    </>
  );
}
