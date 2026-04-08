// Seat component representing a single cinema seat
// States: 'available' | 'selected' | 'booked'
export default function Seat({ seatId, status, onToggle }) {
  const isBooked = status === 'booked';
  const isSelected = status === 'selected';

  return (
    <button
      id={`seat-${seatId}`}
      disabled={isBooked}
      onClick={() => !isBooked && onToggle(seatId)}
      title={isBooked ? 'Already booked' : isSelected ? 'Click to deselect' : 'Click to select'}
      className={`
        w-8 h-7 sm:w-9 sm:h-8 rounded-t-lg text-xs font-semibold transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-purple-400
        ${isBooked
          ? 'bg-gray-700 text-gray-600 cursor-not-allowed'
          : isSelected
          ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-900/50 scale-105'
          : 'bg-gray-700 text-gray-400 hover:bg-purple-700 hover:text-white hover:scale-105 cursor-pointer'
        }
      `}
    >
      {/* Show seat number only on larger seats */}
      <span className="hidden sm:block text-[10px]">{seatId}</span>
    </button>
  );
}
