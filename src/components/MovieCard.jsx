import { Link } from 'react-router-dom';
import { Star, Clock, Zap } from 'lucide-react';

// Individual movie card shown on the Home page grid
export default function MovieCard({ movie }) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative bg-gray-900 rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-900/30"
    >
      {/* Poster */}
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://placehold.co/300x450/1f1138/a855f7?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />

        {/* Rating badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-yellow-500/30">
          <Star size={11} className="text-yellow-400 fill-yellow-400" />
          <span className="text-yellow-400 text-xs font-bold">{movie.rating}</span>
        </div>

        {/* Quick Book overlay button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-xl text-sm font-semibold shadow-lg">
            <Zap size={14} /> Book Now
          </div>
        </div>
      </div>

      {/* Card info */}
      <div className="p-3">
        <h3 className="text-white font-semibold text-sm leading-tight truncate group-hover:text-purple-300 transition-colors duration-200">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="flex items-center gap-1 text-gray-400 text-xs">
            <Clock size={11} /> {movie.duration}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-600" />
          <span className="text-gray-400 text-xs truncate">
            {movie.genre.slice(0, 2).join(', ')}
          </span>
        </div>
        {/* Price */}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-purple-400 text-xs font-semibold">₹{movie.price}/seat</span>
          <span className="text-gray-500 text-xs">{movie.language}</span>
        </div>
      </div>
    </Link>
  );
}
