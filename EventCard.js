import Link from 'next/link';
import { format } from 'date-fns';
import { FiCalendar, FiMapPin, FiUsers, FiArrowRight } from 'react-icons/fi';

const CATEGORY_COLORS = {
  'College Events': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Workshops': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'Cultural Events': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Tech Meetups': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  'Art & Music': 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  'Community Programs': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function EventCard({ event }) {
  const imageUrl = event.image
    ? (event.image.startsWith('http') ? event.image : `${API_URL}${event.image}`)
    : `https://picsum.photos/seed/${event._id}/400/250`;

  const colorClass = CATEGORY_COLORS[event.category] || 'bg-gray-100 text-gray-700';

  return (
    <div className="card group flex flex-col h-full hover:scale-[1.01] transition-transform duration-300">
      {/* Image */}
      <div className="event-img-wrap relative h-48 bg-gray-200 dark:bg-gray-800">
        <img
          src={imageUrl}
          alt={event.title}
          className="w-full h-full object-cover"
          onError={e => { e.target.src = `https://picsum.photos/seed/${event._id || 'event'}/400/250`; }}
        />
        <div className="absolute top-3 left-3">
          <span className={`badge ${colorClass} shadow-sm`}>{event.category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-lg mb-3 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {event.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FiCalendar className="text-blue-500 shrink-0" />
            <span>{format(new Date(event.date), 'MMM dd, yyyy')} • {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FiMapPin className="text-orange-500 shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FiUsers className="text-green-500 shrink-0" />
            <span>{event.rsvpCount || 0} attending</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-5 flex-1">
          {event.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <Link href={`/events/${event._id}`}
            className="flex-1 btn-outline text-center text-sm py-2 px-3">
            View Details
          </Link>
          <Link href={`/events/${event._id}`}
            className="flex-1 btn-primary text-center text-sm py-2 px-3 flex items-center justify-center gap-1">
            RSVP <FiArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </div>
  );
}
