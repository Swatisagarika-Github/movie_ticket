import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import SeatSelection from './pages/SeatSelection';
import BookingSummary from './pages/BookingSummary';
import MyBookings from './pages/MyBookings';

export default function App() {
  return (
    // Wrap the entire app in our global context provider
    <AppProvider>
      <BrowserRouter>
        {/* Toast notification container */}
        <Toaster
          position="top-center"
          gutter={8}
          containerStyle={{ top: 72 }}
          toastOptions={{
            duration: 3500,
            style: {
              background: '#111827',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />

        {/* Persistent Navbar */}
        <Navbar />

        {/* Page routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/seats/:id" element={<SeatSelection />} />
          <Route path="/booking-summary/:id" element={<BookingSummary />} />
          <Route path="/bookings" element={<MyBookings />} />
          {/* Catch-all 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
                <div>
                  <p className="text-8xl font-black text-purple-500 mb-4">404</p>
                  <h2 className="text-2xl font-bold text-white mb-2">Page not found</h2>
                  <p className="text-gray-400 mb-6">The page you're looking for doesn't exist.</p>
                  <a
                    href="/"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-500 hover:to-pink-500 transition-all"
                  >
                    Go Home
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
