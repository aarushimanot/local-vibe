import Head from 'next/head';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { getMyBookings } from '../../utils/api';
import RoleGuard from '../../components/RoleGuard';
import toast from 'react-hot-toast';
import { FiCalendar, FiMapPin, FiClock, FiTag, FiHash, FiLogOut, FiUser, FiZap, FiHome } from 'react-icons/fi';

function MyBookings() {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyBookings()
      .then(res => setBookings(res.data.bookings))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Head><title>My Bookings – LocalVibe</title></Head>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">

        {/* Nav */}
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <FiZap className="text-white w-4 h-4" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-lg">LocalVibe</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-500 transition-colors">
                <FiHome className="w-4 h-4" /> Browse Events
              </Link>
              <span className="hidden sm:flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FiUser className="w-4 h-4" /> {user?.name}
              </span>
              <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors">
                <FiLogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Bookings</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">All your booked events in one place</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 spinner" />
            </div>
          ) : bookings.length === 0 ? (
            <div className="card p-12 text-center">
              <FiCalendar className="mx-auto w-12 h-12 text-gray-300 dark:text-gray-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Bookings Yet</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Browse events and book your spot!</p>
              <Link href="/" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5">
                <FiHome /> Explore Events
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map(booking => {
                const event = booking.event;
                if (!event) return null;
                return (
                  <div key={booking._id} className="card p-5 flex flex-col sm:flex-row gap-4">
                    {event.image && (
                      <img src={`http://localhost:5000${event.image}`} alt={event.title}
                        className="w-full sm:w-28 h-28 object-cover rounded-xl flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-base">{event.title}</h3>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          ✓ {booking.paymentStatus === 'paid' ? 'Paid' : 'Confirmed'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mt-3 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <FiCalendar className="w-3.5 h-3.5 text-blue-500" />
                          {new Date(event.date).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiClock className="w-3.5 h-3.5 text-purple-500" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiMapPin className="w-3.5 h-3.5 text-red-500" />
                          {event.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiTag className="w-3.5 h-3.5 text-green-500" />
                          {booking.tickets} ticket{booking.tickets > 1 ? 's' : ''} · ₹{booking.totalAmount}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <FiHash className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-xs font-mono text-gray-400 dark:text-gray-500">Booking Ref: </span>
                        <span className="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">{booking.bookingRef}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default RoleGuard(MyBookings, ['user']);
