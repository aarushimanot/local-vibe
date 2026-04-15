import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { getEvent, toggleRSVP, getRSVPStatus, createBooking } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import Link from 'next/link';
import {
  FiCalendar, FiMapPin, FiUser, FiMail, FiUsers,
  FiShare2, FiArrowLeft, FiCheck, FiClock, FiTag,
  FiDollarSign, FiShoppingCart, FiPlus, FiMinus
} from 'react-icons/fi';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const CATEGORY_COLORS = {
  'College Events': 'bg-blue-100 text-blue-700',
  'Workshops': 'bg-green-100 text-green-700',
  'Cultural Events': 'bg-purple-100 text-purple-700',
  'Tech Meetups': 'bg-cyan-100 text-cyan-700',
  'Art & Music': 'bg-pink-100 text-pink-700',
  'Community Programs': 'bg-orange-100 text-orange-700',
};

export default function EventDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  const { isAuth, isUser, isOrganiser, isAdmin } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvped, setRsvped] = useState(false);
  const [rsvpLoading, setRsvpLoading] = useState(false);
  // Booking state
  const [ticketCount, setTicketCount] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!id) return;
    getEvent(id)
      .then(res => setEvent(res.data.event))
      .catch(() => toast.error('Failed to load event'))
      .finally(() => setLoading(false));

    if (isAuth) {
      getRSVPStatus(id)
        .then(res => setRsvped(res.data.rsvped))
        .catch(() => {});
    }
  }, [id, isAuth]);

  const handleRSVP = async () => {
    if (!isAuth) { router.push('/login'); return; }
    setRsvpLoading(true);
    try {
      const res = await toggleRSVP(id);
      setRsvped(res.data.rsvped);
      setEvent(prev => ({
        ...prev,
        rsvpCount: prev.rsvpCount + (res.data.rsvped ? 1 : -1)
      }));
      toast.success(res.data.message);
    } catch {
      toast.error('Failed to update RSVP');
    } finally {
      setRsvpLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!isAuth) { router.push('/login'); return; }
    setBookingLoading(true);
    try {
      const res = await createBooking(id, ticketCount);
      toast.success(`🎉 Booked! Ref: ${res.data.booking.bookingRef}`);
      setBooked(true);
      setEvent(prev => ({ ...prev, seatsBooked: (prev.seatsBooked || 0) + ticketCount }));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: event.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 spinner" />
    </div>
  );

  if (!event) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="text-5xl">😔</div>
      <h2 className="text-xl font-semibold">Event not found</h2>
      <Link href="/events" className="btn-primary">Browse Events</Link>
    </div>
  );

  const imageUrl = event.image
    ? (event.image.startsWith('http') ? event.image : `${API_URL}${event.image}`)
    : `https://picsum.photos/seed/${event._id}/900/400`;

  const catColor = CATEGORY_COLORS[event.category] || 'bg-gray-100 text-gray-700';
  const availableSeats = (event.totalSeats || 100) - (event.seatsBooked || 0);
  const isFree = !event.ticketPrice || event.ticketPrice === 0;
  const totalPrice = (event.ticketPrice || 0) * ticketCount;

  return (
    <>
      <Head>
        <title>{event.title} – LocalVibe</title>
      </Head>

      <div className="pt-6 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Back */}
          <button onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-6 transition-colors text-sm font-medium">
            <FiArrowLeft /> Back to Events
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left / Main */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image */}
              <div className="event-img-wrap card">
                <img src={imageUrl} alt={event.title}
                  className="w-full h-72 sm:h-96 object-cover"
                  onError={e => { e.target.src = `https://picsum.photos/seed/${event._id}/900/400`; }}
                />
              </div>

              {/* Event Info */}
              <div className="card p-6 sm:p-8">
                <div className="flex flex-wrap gap-3 items-center mb-4">
                  <span className={`badge ${catColor}`}><FiTag className="mr-1" />{event.category}</span>
                  {event.ticketPrice > 0 && (
                    <span className="badge bg-emerald-100 text-emerald-700">
                      <FiDollarSign className="mr-1" />₹{event.ticketPrice}/ticket
                    </span>
                  )}
                  {isFree && <span className="badge bg-emerald-100 text-emerald-700">Free Entry</span>}
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  {event.title}
                </h1>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <InfoItem icon={FiCalendar} color="text-blue-500" label="Date">
                    {format(new Date(event.date), 'EEEE, MMMM dd, yyyy')}
                  </InfoItem>
                  <InfoItem icon={FiClock} color="text-purple-500" label="Time">
                    {event.time}
                  </InfoItem>
                  <InfoItem icon={FiMapPin} color="text-red-500" label="Location">
                    {event.location}
                  </InfoItem>
                  <InfoItem icon={FiUsers} color="text-green-500" label="Seats Available">
                    {availableSeats} / {event.totalSeats || 100} remaining
                  </InfoItem>
                  <InfoItem icon={FiUser} color="text-orange-500" label="Organizer">
                    {event.organizerName}
                  </InfoItem>
                  <InfoItem icon={FiMail} color="text-cyan-500" label="Contact">
                    <a href={`mailto:${event.contactEmail}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {event.contactEmail}
                    </a>
                  </InfoItem>
                </div>

                <div>
                  <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white mb-3">About This Event</h2>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-4">

              {/* ── User: Book Tickets Card ── */}
              {isUser && (
                <div className="card p-6 sticky top-20">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-white mb-1">
                    {booked ? '🎉 Booking Confirmed!' : 'Book Tickets'}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">
                    {booked
                      ? 'Check your bookings page for the confirmation.'
                      : `${availableSeats} seats remaining · ${isFree ? 'Free entry' : `₹${event.ticketPrice}/ticket`}`}
                  </p>

                  {!booked && availableSeats > 0 && (
                    <>
                      {/* Ticket Counter */}
                      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl p-3 mb-4">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tickets</span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setTicketCount(c => Math.max(1, c - 1))}
                            className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 shadow border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors">
                            <FiMinus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-gray-900 dark:text-white w-4 text-center">{ticketCount}</span>
                          <button
                            onClick={() => setTicketCount(c => Math.min(Math.min(10, availableSeats), c + 1))}
                            className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 shadow border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors">
                            <FiPlus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {!isFree && (
                        <div className="flex items-center justify-between text-sm mb-4">
                          <span className="text-gray-500 dark:text-gray-400">Total</span>
                          <span className="font-bold text-gray-900 dark:text-white text-base">₹{totalPrice}</span>
                        </div>
                      )}

                      <button onClick={handleBooking} disabled={bookingLoading}
                        className="w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl btn-primary transition-all duration-200 disabled:opacity-50">
                        {bookingLoading
                          ? <><div className="w-5 h-5 spinner" /> Processing...</>
                          : <><FiShoppingCart /> {isFree ? 'Reserve Free Spot' : `Pay ₹${totalPrice}`}</>}
                      </button>
                    </>
                  )}

                  {booked && (
                    <Link href="/user/bookings"
                      className="w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl btn-primary">
                      <FiCheck /> View My Bookings
                    </Link>
                  )}

                  {availableSeats === 0 && !booked && (
                    <div className="text-center py-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                      Sold Out
                    </div>
                  )}

                  <button onClick={handleShare}
                    className="w-full flex items-center justify-center gap-2 mt-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium py-3 rounded-xl transition-all">
                    <FiShare2 /> Share Event
                  </button>
                </div>
              )}

              {/* ── Guest / not logged in ── */}
              {!isAuth && (
                <div className="card p-6 sticky top-20">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-white mb-2">
                    Secure Your Spot
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">
                    {event.rsvpCount || 0} people are already attending. Join them!
                  </p>
                  <Link href={`/login?redirect=/events/${id}`}
                    className="w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl btn-primary">
                    Login to Book
                  </Link>
                  <button onClick={handleShare}
                    className="w-full flex items-center justify-center gap-2 mt-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium py-3 rounded-xl transition-all">
                    <FiShare2 /> Share Event
                  </button>
                </div>
              )}

              {/* ── Organiser / Admin view ── */}
              {(isOrganiser || isAdmin) && (
                <div className="card p-6 sticky top-20">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-white mb-2">Event Status</h3>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-4
                    ${event.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      event.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                    {event.status === 'approved' ? '✅' : event.status === 'rejected' ? '❌' : '⏳'}
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    <p>{event.seatsBooked || 0} tickets booked out of {event.totalSeats || 100}</p>
                    {event.rejectionReason && (
                      <p className="text-red-500">Reason: {event.rejectionReason}</p>
                    )}
                  </div>
                  <button onClick={handleShare}
                    className="w-full flex items-center justify-center gap-2 mt-4 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium py-3 rounded-xl transition-all">
                    <FiShare2 /> Share Event
                  </button>
                </div>
              )}

              {/* Date Card */}
              <div className="card p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <FiCalendar className="text-blue-500" /> Event Schedule
                </h4>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center">
                  <div className="text-3xl font-heading font-bold text-blue-600 dark:text-blue-400">
                    {format(new Date(event.date), 'dd')}
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 font-semibold">
                    {format(new Date(event.date), 'MMMM yyyy')}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {event.time}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function InfoItem({ icon: Icon, color, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`mt-0.5 ${color}`}><Icon /></div>
      <div>
        <div className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">{label}</div>
        <div className="text-gray-800 dark:text-gray-200 text-sm font-medium mt-0.5">{children}</div>
      </div>
    </div>
  );
}
