import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Monitor, Info } from 'lucide-react';
import movies from '../data/movies.json';
import Seat from '../components/Seat';
import { useApp } from '../context/AppContext';

// Generate 6 rows (A-F) × 10 seats each
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const SEATS_PER_ROW = 10;

// Create a reproducible set of pre-booked seats based on movieId hash
function generatePrebooked(movieId) {
  const seed = movieId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const booked = new Set();
  for (let i = 0; i < 12; i++) {
    const row = ROWS[(seed * (i + 3)) % ROWS.length];
    const col = ((seed * (i + 7)) % SEATS_PER_ROW) + 1;
    booked.add(`${row}${col}`);
  }
  return booked;
}

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookedSeatsForMovie } = useApp();

  const movie = movies.find((m) => m.id === id);

  // Seats already booked by other users (from localStorage)
  const userBookedSeats = useMemo(() => new Set(getBookedSeatsForMovie(id)), [id]);
  // Deterministic pre-booked seats for this movie
  const preBooked = useMemo(() => generatePrebooked(id || '1'), [id]);
  // Combined set of all booked seats
  const allBooked = useMemo(() => new Set([...preBooked, ...userBookedSeats]), [preBooked, userBookedSeats]);

  // Track which seats the current user has selected
  const [selected, setSelected] = useState(new Set());

  const toggleSeat = (seatId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(seatId)) {
        next.delete(seatId);
      } else {
        next.add(seatId);
      }
      return next;
    });
  };

  // Compute seat status for rendering
  const getSeatStatus = (seatId) => {
    if (allBooked.has(seatId)) return 'booked';
    if (selected.has(seatId)) return 'selected';
    return 'available';
  };

  const totalPrice = selected.size * (movie?.price || 150);

  const handleProceed = () => {
    if (selected.size === 0) return;
    // Pass selected seats via navigation state
    navigate(`/booking-summary/${id}`, {
      state: { selectedSeats: Array.from(selected), totalPrice },
    });
  };

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{movie.title}</h1>
            <p className="text-gray-400 text-sm">Select your seats</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Price/seat</p>
            <p className="text-purple-400 font-bold text-lg">₹{movie.price}</p>
          </div>
        </div>

        {/* Screen indicator */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Monitor size={16} className="text-purple-400" />
            <span className="text-gray-400 text-sm uppercase tracking-widest font-medium">Screen</span>
          </div>
          <div className="h-2 bg-gradient-to-r from-transparent via-purple-500/60 to-transparent rounded-full mx-auto w-4/5 blur-sm" />
          <div className="h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full mx-auto w-4/5" />
        </div>

        {/* Seat Grid */}
        <div className="bg-gray-900/60 border border-white/5 rounded-2xl p-4 sm:p-6 mb-6">
          <div className="space-y-2">
            {ROWS.map((row) => (
              <div key={row} className="flex items-center gap-2">
                {/* Row label */}
                <span className="text-gray-600 text-xs font-bold w-5 text-center shrink-0">{row}</span>
                {/* Seats */}
                <div className="flex gap-1 sm:gap-1.5 flex-1 justify-center">
                  {Array.from({ length: SEATS_PER_ROW }, (_, i) => {
                    const seatId = `${row}${i + 1}`;
                    return (
                      <Seat
                        key={seatId}
                        seatId={seatId}
                        status={getSeatStatus(seatId)}
                        onToggle={toggleSeat}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-4 rounded-t-md bg-gray-700" />
            <span className="text-gray-400 text-xs">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-4 rounded-t-md bg-gradient-to-br from-purple-500 to-pink-500" />
            <span className="text-gray-400 text-xs">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-4 rounded-t-md bg-gray-800 opacity-50" />
            <span className="text-gray-400 text-xs">Booked</span>
          </div>
        </div>

        {/* Sticky booking bar */}
        <div className="sticky bottom-4 bg-gray-900/90 backdrop-blur border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-2xl shadow-black/40">
          <div className="flex-1 text-center sm:text-left">
            {selected.size > 0 ? (
              <>
                <p className="text-gray-400 text-sm">
                  <span className="font-semibold text-white">{selected.size}</span> seat{selected.size > 1 ? 's' : ''} selected:{' '}
                  <span className="text-purple-400 text-xs font-medium">{Array.from(selected).sort().join(', ')}</span>
                </p>
                <p className="text-white font-bold text-xl mt-0.5">
                  Total: <span className="text-purple-400">₹{totalPrice}</span>
                </p>
              </>
            ) : (
              <p className="text-gray-400 text-sm flex items-center gap-1.5 justify-center sm:justify-start">
                <Info size={14} /> Click seats above to select them
              </p>
            )}
          </div>
          <button
            id="proceed-btn"
            onClick={handleProceed}
            disabled={selected.size === 0}
            className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
              selected.size > 0
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-900/40 hover:scale-105'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
