import Head from 'next/head';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { getMyEvents } from '../../utils/api';
import RoleGuard from '../../components/RoleGuard';
import toast from 'react-hot-toast';
import { FiPlus, FiCalendar, FiMapPin, FiClock, FiCheckCircle, FiX, FiLogOut, FiUser, FiZap, FiAlertCircle, FiUsers } from 'react-icons/fi';

const statusConfig = {
  pending:  { label: 'Pending Review', color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30', icon: FiClock },
  approved: { label: 'Approved',       color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/30', icon: FiCheckCircle },
  rejected: { label: 'Rejected',       color: 'text-red-600',   bg: 'bg-red-100 dark:bg-red-900/30',   icon: FiX },
};

function OrganiserDashboard() {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyEvents()
      .then(res => setEvents(res.data.events))
      .catch(() => toast.error('Failed to load events'))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: events.length,
    approved: events.filter(e => e.status === 'approved').length,
    pending: events.filter(e => e.status === 'pending').length,
    rejected: events.filter(e => e.status === 'rejected').length,
  };

  return (
    <>
      <Head><title>Organiser Dashboard – LocalVibe</title></Head>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">

        {/* Nav */}
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <FiZap className="text-white w-4 h-4" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-lg">LocalVibe <span className="text-xs font-normal text-purple-500 ml-1">Organiser</span></span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="hidden sm:flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FiUser className="w-4 h-4" /> {user?.name}
              </span>
              <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors">
                <FiLogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Events</h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage and track your event submissions</p>
            </div>
            <Link href="/events/submit"
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all">
              <FiPlus className="w-4 h-4" /> Submit New Event
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Events', value: stats.total, icon: FiCalendar, color: 'from-blue-500 to-indigo-600' },
              { label: 'Approved', value: stats.approved, icon: FiCheckCircle, color: 'from-green-500 to-emerald-600' },
              { label: 'Pending', value: stats.pending, icon: FiClock, color: 'from-amber-500 to-orange-600' },
              { label: 'Rejected', value: stats.rejected, icon: FiX, color: 'from-red-500 to-rose-600' },
            ].map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="card p-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
                    <Icon className="text-white w-5 h-5" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</p>
                </div>
              );
            })}
          </div>

          {/* Event List */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 spinner" />
            </div>
          ) : events.length === 0 ? (
            <div className="card p-12 text-center">
              <FiCalendar className="mx-auto w-12 h-12 text-gray-300 dark:text-gray-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Events Yet</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Submit your first event to get started</p>
              <Link href="/events/submit" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5">
                <FiPlus /> Submit Event
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map(event => {
                const cfg = statusConfig[event.status] || statusConfig.pending;
                const StatusIcon = cfg.icon;
                return (
                  <div key={event._id} className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                    {event.image && (
                      <img src={`http://localhost:5000${event.image}`} alt={event.title}
                        className="w-full sm:w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{event.title}</h3>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {cfg.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><FiCalendar className="w-3.5 h-3.5" /> {new Date(event.date).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><FiMapPin className="w-3.5 h-3.5" /> {event.location}</span>
                        <span className="flex items-center gap-1"><FiUsers className="w-3.5 h-3.5" /> {event.seatsBooked}/{event.totalSeats} booked</span>
                      </div>
                      {event.status === 'rejected' && event.rejectionReason && (
                        <div className="mt-2 flex items-start gap-1.5 text-xs text-red-600 dark:text-red-400">
                          <FiAlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                          <span>Rejected: {event.rejectionReason}</span>
                        </div>
                      )}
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

export default RoleGuard(OrganiserDashboard, ['organiser']);
