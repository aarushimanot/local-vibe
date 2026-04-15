import Link from 'next/link';
import { FiMapPin, FiMail, FiTwitter, FiInstagram, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <FiMapPin className="text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">LocalVibe</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Discover and connect with local events in your community. From college workshops to cultural programs — find your vibe.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[FiTwitter, FiInstagram, FiGithub, FiLinkedin].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-xl bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-200 hover:scale-110">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/events', label: 'Browse Events' },
                { href: '/events/submit', label: 'Submit Event' },
                { href: '/login', label: 'Login' },
                { href: '/register', label: 'Register' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              {['College Events', 'Workshops', 'Cultural Events', 'Tech Meetups', 'Art & Music', 'Community Programs'].map(cat => (
                <li key={cat}>
                  <Link href={`/events?category=${encodeURIComponent(cat)}`} className="hover:text-blue-400 transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} LocalVibe. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <FiMail className="text-xs" />
            <span>contact@localvibe.app</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
