import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Film, MapPin, Ticket, IndianRupee, Clock, ChevronLeft, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import movies from '../data/movies.json';
import { useApp } from '../context/AppContext';

export default function BookingSummary() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addBooking, user } = useApp();

  const movie = movies.find((m) => m.id === id);
  const { selectedSeats = [], totalPrice = 0 } = location.state || {};

  // Guard: redirect if arrived without seat data
  if (!selectedSeats.length || !movie) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
        <div>
          <AlertCircle className="w-14 h-14 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No seats selected</h2>
          <p className="text-gray-400 mb-6">Please go back and select your seats first.</p>
          <Link
            to="/"
            className="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-500 transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleConfirmBooking = () => {
    // Require login before confirming
    if (!user) {
      toast.error('Please log in to confirm your booking!', { icon: '🔐' });
      return;
    }

    // Save the booking via context (persists to localStorage)
    addBooking({
      movieId: id,
      movieTitle: movie.title,
      moviePoster: movie.poster,
      seats: selectedSeats,
      totalPrice,
      duration: movie.duration,
      genre: movie.genre,
      userName: user.name,
    });

    // Show success toast
    toast.success('Booking confirmed! Enjoy the show 🎉', {
      duration: 4000,
      style: {
        background: '#1f1138',
        color: '#fff',
        border: '1px solid rgba(168,85,247,0.4)',
      },
      iconTheme: { primary: '#a855f7', secondary: '#fff' },
    });

    // Navigate to My Bookings
    navigate('/bookings');
  };

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={22} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Booking Summary</h1>
            <p className="text-gray-400 text-sm">Review your order before confirming</p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/10 mb-6">
          {/* Movie info header */}
          <div className="flex gap-4 p-5 border-b border-white/5">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-20 rounded-xl object-cover border border-purple-500/20"
              onError={(e) => {
                e.target.src = `https://placehold.co/80x120/1f1138/a855f7?text=${encodeURIComponent(movie.title)}`;
              }}
            />
            <div className="flex-1">
              <div className="flex flex-wrap gap-1 mb-2">
                {movie.genre.slice(0, 2).map((g) => (
                  <span key={g} className="px-2 py-0.5 bg-purple-900/50 text-purple-300 text-xs rounded-full border border-purple-700/30">
                    {g}
                  </span>
                ))}
              </div>
              <h2 className="text-white font-bold text-lg leading-tight">{movie.title}</h2>
              <p className="text-gray-400 text-sm flex items-center gap-1.5 mt-1">
                <Clock size={13} /> {movie.duration}
              </p>
            </div>
          </div>

          {/* Booking details rows */}
          <div className="divide-y divide-white/5">
            <DetailRow
              icon={<Ticket size={16} className="text-purple-400" />}
              label="Seats"
              value={
                <div className="flex flex-wrap gap-1 justify-end">
                  {selectedSeats.sort().map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-purple-600/30 text-purple-300 text-xs rounded-lg font-mono border border-purple-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              }
            />
            <DetailRow
              icon={<Film size={16} className="text-purple-400" />}
              label="Total Seats"
              value={<span className="text-white font-semibold">{selectedSeats.length}</span>}
            />
            <DetailRow
              icon={<IndianRupee size={16} className="text-purple-400" />}
              label="Price per Seat"
              value={<span className="text-white font-semibold">₹{movie.price}</span>}
            />
            <DetailRow
              icon={<MapPin size={16} className="text-purple-400" />}
              label="Venue"
              value={<span className="text-white font-semibold">CinemaX — PVR Grand</span>}
            />
          </div>

          {/* Total price */}
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/20 p-5 flex items-center justify-between">
            <p className="text-white font-semibold text-base">Total Amount</p>
            <p className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ₹{totalPrice}
            </p>
          </div>
        </div>

        {/* Login notice */}
        {!user && (
          <div className="flex items-start gap-3 bg-yellow-900/20 border border-yellow-700/30 rounded-xl p-4 mb-6 text-sm text-yellow-300">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            You must be logged in to confirm your booking. Click Login in the navbar.
          </div>
        )}

        {/* Confirm Button */}
        <button
          id="confirm-booking-btn"
          onClick={handleConfirmBooking}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-200 shadow-2xl shadow-purple-900/40 hover:scale-[1.02] active:scale-100"
        >
          <CheckCircle size={20} /> Confirm Booking
        </button>

        <p className="text-center text-gray-600 text-xs mt-4">
          By confirming, you agree to our terms and cancellation policy.
        </p>
      </div>
    </div>
  );
}

// Helper row component for the summary details
function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 px-5 py-3.5">
      <div className="shrink-0">{icon}</div>
      <p className="text-gray-400 text-sm flex-1">{label}</p>
      <div className="text-sm text-right">{value}</div>
    </div>
  );
}
