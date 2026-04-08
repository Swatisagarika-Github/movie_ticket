import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Mock authentication state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cinemaUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Bookings stored in localStorage
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('cinemaBookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('cinemaUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('cinemaUser');
    }
  }, [user]);

  // Persist bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cinemaBookings', JSON.stringify(bookings));
  }, [bookings]);

  // Mock login: just sets a user object with a name/email
  const login = (name, email) => {
    setUser({ name, email, avatar: name.charAt(0).toUpperCase() });
  };

  // Mock logout: clears user state
  const logout = () => {
    setUser(null);
  };

  // Add a new booking to the list
  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      bookedAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  // Get already-booked seats for a given movie (to disable in seat selection)
  const getBookedSeatsForMovie = (movieId) => {
    return bookings
      .filter((b) => b.movieId === movieId)
      .flatMap((b) => b.seats);
  };

  return (
    <AppContext.Provider
      value={{ user, login, logout, bookings, addBooking, getBookedSeatsForMovie }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook so any component can easily access context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
