import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Film } from 'lucide-react';
import movies from '../data/movies.json';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

// Genre options derived from the movies data + "All"
const ALL_GENRES = ['All', ...new Set(movies.flatMap((m) => m.genre))];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Simulate a brief loading delay for skeleton UI demo
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Filter movies by search query and selected genre
  const filtered = movies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.genre.some((g) => g.toLowerCase().includes(search.toLowerCase()));
    const matchesGenre =
      selectedGenre === 'All' || movie.genre.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950/40 to-gray-950 py-16 px-4">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-700/50 px-4 py-1.5 rounded-full text-purple-300 text-sm font-medium mb-4">
            <Film size={14} /> Now Showing
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 leading-tight">
            Your Cinema,{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Your Experience
            </span>
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Browse the latest blockbusters and book your perfect seats instantly.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              id="search-movies"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies or genres..."
              className="w-full bg-gray-900/80 backdrop-blur text-white border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-200 placeholder-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Genre Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <SlidersHorizontal size={15} className="text-gray-400 shrink-0" />
          {ALL_GENRES.map((genre) => (
            <button
              key={genre}
              id={`genre-${genre.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedGenre(genre)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedGenre === genre
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Movie Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          // Skeleton grid while loading
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          // Empty state
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-2xl bg-gray-800/80 flex items-center justify-center mx-auto mb-4">
              <Film size={36} className="text-gray-600" />
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">No movies found</h3>
            <p className="text-gray-500 text-sm">
              Try a different search term or genre filter.
            </p>
          </div>
        ) : (
          <div>
            <p className="text-gray-500 text-sm mb-4">
              Showing <span className="text-white font-medium">{filtered.length}</span> movie{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filtered.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
