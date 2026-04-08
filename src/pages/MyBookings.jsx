import { Link } from 'react-router-dom';
import { Ticket, Film, Clock, Trash2, Calendar, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function MyBookings() {
  const { bookings, user } = useApp();

  // Not logged in state
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
        <div>
          <div className="w-20 h-20 rounded-2xl bg-gray-800/80 flex items-center justify-center mx-auto mb-5">
            <Ticket size={36} className="text-purple-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Sign in to view bookings</h2>
          <p className="text-gray-400 mb-6 max-w-sm mx-auto">
            You need to be logged in to see your booking history. Click Login in the navbar.
          </p>
          <Link
            to="/"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-500 hover:to-pink-500 transition-all"
          >
            Browse Movies
          </Link>
        </div>
      </div>
    );
  }

  // No bookings yet
  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
        <div>
          <div className="w-20 h-20 rounded-2xl bg-gray-800/80 flex items-center justify-center mx-auto mb-5">
            <Film size={36} className="text-gray-600" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No bookings yet</h2>
          <p className="text-gray-400 mb-6">
            You haven't booked any tickets yet. Start browsing movies!
          </p>
          <Link
            to="/"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-500 hover:to-pink-500 transition-all"
          >
            Browse Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white mb-1">My Bookings</h1>
          <p className="text-gray-400">
            Welcome back, <span className="text-purple-400 font-semibold">{user.name}</span> — you have{' '}
            <span className="text-white font-semibold">{bookings.length}</span> booking{bookings.length !== 1 ? 's' : ''}.
          </p>
        </div>

        {/* Bookings list */}
        <div className="space-y-4">
          {bookings.map((booking, index) => (
            <BookingCard key={booking.id} booking={booking} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function BookingCard({ booking, index }) {
  const bookedDate = new Date(booking.bookedAt);
  const formattedDate = bookedDate.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
  const formattedTime = bookedDate.toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div
      className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:border-purple-500/30 transition-all duration-300 hover:shadow-purple-900/20 hover:shadow-xl"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex gap-4 p-4">
        {/* Poster thumbnail */}
        <div className="shrink-0 w-20 rounded-xl overflow-hidden border border-purple-500/20">
          <img
            src={booking.moviePoster}
            alt={booking.movieTitle}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = `https://placehold.co/80x120/1f1138/a855f7?text=🎬`;
            }}
          />
        </div>

        {/* Booking info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="text-white font-bold text-base leading-tight truncate">
              {booking.movieTitle}
            </h3>
            {/* Booking ID badge */}
            <span className="shrink-0 text-xs font-mono text-purple-400 bg-purple-900/30 border border-purple-700/30 px-2 py-0.5 rounded-lg">
              #{String(booking.id).slice(-6)}
            </span>
          </div>

          {/* Genre tags */}
          {booking.genre && (
            <div className="flex gap-1 mt-1 flex-wrap">
              {booking.genre.slice(0, 2).map((g) => (
                <span key={g} className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">
                  {g}
                </span>
              ))}
            </div>
          )}

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3">
            <InfoItem icon={<Clock size={12} className="text-purple-400" />} text={booking.duration} />
            <InfoItem icon={<MapPin size={12} className="text-purple-400" />} text="PVR Grand" />
            <InfoItem
              icon={<Calendar size={12} className="text-purple-400" />}
              text={`${formattedDate} · ${formattedTime}`}
            />
            <InfoItem
              icon={<Ticket size={12} className="text-purple-400" />}
              text={`${booking.seats.length} seat${booking.seats.length !== 1 ? 's' : ''}`}
            />
          </div>

          {/* Seats row */}
          <div className="mt-2 flex flex-wrap gap-1">
            {booking.seats.sort().map((s) => (
              <span
                key={s}
                className="text-xs font-mono bg-purple-900/40 text-purple-300 px-2 py-0.5 rounded-md border border-purple-700/30"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer with total */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-purple-900/20 to-pink-900/10 border-t border-white/5">
        <p className="text-gray-400 text-sm">
          Total Paid:{' '}
          <span className="text-white font-bold text-lg">₹{booking.totalPrice}</span>
        </p>
        <div className="flex items-center gap-1.5 text-green-400 text-xs font-semibold bg-green-900/20 border border-green-700/30 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Confirmed
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, text }) {
  return (
    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
      {icon}
      <span className="truncate">{text}</span>
    </div>
  );
}
