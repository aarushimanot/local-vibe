import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getFeaturedEvents } from '../utils/api';
import EventCard from '../components/EventCard';
import {
  FiArrowRight, FiCalendar, FiCode, FiMusic, FiUsers,
  FiBookOpen, FiStar, FiGlobe, FiSearch
} from 'react-icons/fi';

const CATEGORIES = [
  { name: 'College Events', icon: FiBookOpen, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { name: 'Workshops', icon: FiStar, color: 'from-green-500 to-emerald-600', bg: 'bg-green-50 dark:bg-green-900/20' },
  { name: 'Cultural Events', icon: FiGlobe, color: 'from-purple-500 to-violet-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  { name: 'Tech Meetups', icon: FiCode, color: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
  { name: 'Art & Music', icon: FiMusic, color: 'from-pink-500 to-rose-500', bg: 'bg-pink-50 dark:bg-pink-900/20' },
  { name: 'Community Programs', icon: FiUsers, color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
];

export default function Home() {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedEvents()
      .then(res => setFeaturedEvents(res.data.events || []))
      .catch(() => setFeaturedEvents([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Head>
        <title>LocalVibe – Discover Local Events</title>
        <meta name="description" content="Find and join events in your local community" />
      </Head>

      {/* Hero */}
      <section className="hero-gradient min-h-[92vh] flex items-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-56 h-56 rounded-full bg-purple-400/10 blur-3xl" />
        <div className="absolute top-40 left-1/3 w-40 h-40 rounded-full bg-blue-300/10 blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Events happening near you</span>
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Discover Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
                Local Vibe
              </span>
            </h1>

            <p className="text-white/75 text-lg sm:text-xl mb-10 leading-relaxed">
              From college fests to community meetups — find events that spark your passion, connect with people, and make memories.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/events" className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-[0.98]">
                <FiSearch /> Explore Events
              </Link>
              <Link href="/events/submit" className="flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-[0.98]">
                <FiCalendar /> Submit Event <FiArrowRight />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12">
              {[
                { num: '500+', label: 'Events Listed' },
                { num: '12K+', label: 'Community Members' },
                { num: '50+', label: 'Cities' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-3xl font-heading font-bold text-white">{stat.num}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Browse by Category</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Find events that match your interests — whether you're into tech, culture, music, or learning.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.name} href={`/events?category=${encodeURIComponent(cat.name)}`}>
                  <div className={`category-card ${cat.bg}`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-3 shadow-md`}>
                      <Icon className="text-white text-xl" />
                    </div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-tight">{cat.name}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="section-title mb-2">Featured Events</h2>
              <p className="text-gray-500 dark:text-gray-400">Upcoming events you won't want to miss</p>
            </div>
            <Link href="/events" className="hidden sm:flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:gap-2 transition-all text-sm">
              View all <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-48 bg-gray-200 dark:bg-gray-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
                    <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredEvents.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No events yet</h3>
              <p className="text-gray-500 mb-6">Be the first to submit an event!</p>
              <Link href="/events/submit" className="btn-primary">Submit Event</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map(event => (
                <div key={event._id} className="animate-slide-up">
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          )}

          {featuredEvents.length > 0 && (
            <div className="text-center mt-10">
              <Link href="/events" className="btn-outline inline-flex items-center gap-2">
                See All Events <FiArrowRight />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Have an Event to Share?
          </h2>
          <p className="text-white/75 mb-8 text-lg">
            Submit your event and reach thousands of people in your community.
          </p>
          <Link href="/events/submit" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:scale-105">
            <FiCalendar /> Submit Your Event
          </Link>
        </div>
      </section>
    </>
  );
}
