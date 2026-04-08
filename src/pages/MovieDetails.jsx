import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Clock, Globe, User, ChevronLeft, Ticket, Calendar } from 'lucide-react';
import movies from '../data/movies.json';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === id);

  // If movie not found, show error
  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-3">Movie Not Found</h2>
          <p className="text-gray-400 mb-6">The movie you're looking for doesn't exist.</p>
          <Link to="/" className="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-500 transition-all">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Backdrop */}
      <div className="relative h-[55vh] overflow-hidden">
        <img
          src={movie.backdrop}
          alt={`${movie.title} backdrop`}
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            e.target.src = `https://placehold.co/1280x720/1a0a2e/a855f7?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-black/60 transition-all border border-white/10"
        >
          <ChevronLeft size={16} /> Back
        </button>
      </div>

      {/* Movie Details Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 w-44 sm:w-52 mx-auto md:mx-0">
            <div className="rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-900/50">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-auto"
                onError={(e) => {
                  e.target.src = `https://placehold.co/300x450/1f1138/a855f7?text=${encodeURIComponent(movie.title)}`;
                }}
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            {/* Genres */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-900/50 text-purple-300 border border-purple-700/40"
                >
                  {g}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
              {movie.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start mb-5">
              <div className="flex items-center gap-1.5 text-yellow-400 font-bold text-lg">
                <Star size={18} className="fill-yellow-400" />
                {movie.rating}
                <span className="text-gray-500 font-normal text-sm">/10</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                <Clock size={15} className="text-purple-400" />
                {movie.duration}
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                <Globe size={15} className="text-purple-400" />
                {movie.language}
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                <Calendar size={15} className="text-purple-400" />
                {new Date(movie.releaseDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-base leading-relaxed mb-6 max-w-2xl">
              {movie.description}
            </p>

            {/* Director & Cast */}
            <div className="flex flex-wrap gap-6 mb-8 justify-center md:justify-start">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Director</p>
                <p className="text-white text-sm font-medium flex items-center gap-1.5">
                  <User size={13} className="text-purple-400" /> {movie.director}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Cast</p>
                <p className="text-white text-sm font-medium">{movie.cast.join(', ')}</p>
              </div>
            </div>

            {/* Pricing & CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <div className="bg-gray-800/80 border border-white/10 rounded-xl px-5 py-3 text-center">
                <p className="text-gray-400 text-xs uppercase tracking-wider">Price per seat</p>
                <p className="text-2xl font-bold text-purple-400">₹{movie.price}</p>
              </div>
              <button
                id="book-now-btn"
                onClick={() => navigate(`/seats/${movie.id}`)}
                className="flex items-center gap-2 px-8 py-3.5 rounded-2xl text-base font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-200 shadow-2xl shadow-purple-900/50 hover:scale-105"
              >
                <Ticket size={18} /> Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
