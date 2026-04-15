const mongoose = require('mongoose');
require('dotenv').config();

const Event = require('./models/Event');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/localvibe';

const events = [
  // ── College Events ──────────────────────────────────────────────────
  {
    title: 'Annual Tech Fest 2025',
    category: 'College Events',
    date: new Date('2025-05-15'),
    time: '10:00 AM',
    location: 'MIT Campus, Pune',
    description:
      'Join us for the biggest college tech festival of the year! Featuring hackathons, robotics competitions, coding challenges, and guest lectures from top industry leaders. Network with students from 50+ colleges across Maharashtra.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    organizerName: 'MIT Tech Club',
    contactEmail: 'techfest@mit.edu.in',
    rsvpCount: 342,
  },
  {
    title: 'Inter-College Debate Championship',
    category: 'College Events',
    date: new Date('2025-05-22'),
    time: '09:00 AM',
    location: 'Fergusson College, Pune',
    description:
      'A prestigious inter-college debate competition open to all undergraduate and postgraduate students. Topics will cover technology, politics, and social issues. Cash prizes worth ₹50,000 to be won. Register your team of 2 today!',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',
    organizerName: 'Fergusson Debate Society',
    contactEmail: 'debate@fergusson.edu',
    rsvpCount: 178,
  },
  {
    title: 'Startup Pitch Day – Campus Edition',
    category: 'College Events',
    date: new Date('2025-06-01'),
    time: '11:00 AM',
    location: 'Symbiosis Institute of Technology, Pune',
    description:
      'Present your startup idea to a panel of investors and industry mentors. Top 3 pitches win seed funding and incubation support. Open to all college students with an innovative idea and a dream.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
    organizerName: 'SIT Entrepreneurship Cell',
    contactEmail: 'ecell@sitpune.edu.in',
    rsvpCount: 95,
  },

  // ── Workshops ────────────────────────────────────────────────────────
  {
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Workshops',
    date: new Date('2025-05-10'),
    time: '09:30 AM',
    location: 'CoWork Hub, Koregaon Park, Pune',
    description:
      'A 2-day intensive workshop covering React, Node.js, MongoDB and deployment on AWS. Suitable for beginners and intermediate developers. All participants receive a certificate and access to recorded sessions.',
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800',
    organizerName: 'DevCircle Pune',
    contactEmail: 'hello@devcircle.in',
    rsvpCount: 64,
  },
  {
    title: 'UI/UX Design Masterclass',
    category: 'Workshops',
    date: new Date('2025-05-18'),
    time: '10:00 AM',
    location: 'The Design Studio, Baner, Pune',
    description:
      'Learn Figma, design thinking, user research techniques, and prototyping in this all-day masterclass. Industry designers from Swiggy and Razorpay will share real-world case studies. Limited to 30 seats.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800',
    organizerName: 'Pune Design Collective',
    contactEmail: 'workshops@punedesign.co',
    rsvpCount: 29,
  },
  {
    title: 'Photography & Lightroom Editing Workshop',
    category: 'Workshops',
    date: new Date('2025-05-25'),
    time: '11:00 AM',
    location: 'Osho Ashram Lawns, Koregaon Park, Pune',
    description:
      'Master the art of photography with a half-day outdoor shoot followed by a Lightroom editing session. Topics: composition, lighting, colour grading, and building a portfolio. Bring your DSLR or mirrorless camera.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    organizerName: 'Frame & Shutter Society',
    contactEmail: 'info@frameshutter.in',
    rsvpCount: 41,
  },

  // ── Cultural Events ──────────────────────────────────────────────────
  {
    title: 'Ganesh Utsav Cultural Night',
    category: 'Cultural Events',
    date: new Date('2025-09-05'),
    time: '06:00 PM',
    location: 'Shaniwar Wada, Pune',
    description:
      'A grand cultural evening celebrating Ganesh Chaturthi with classical dance performances, folk music, and a spectacular light show at the historic Shaniwar Wada fort. Free entry for all. Come dressed in traditional attire!',
    image: 'https://images.unsplash.com/photo-1601225998165-e6cfe845b3b7?w=800',
    organizerName: 'Pune Heritage Trust',
    contactEmail: 'events@puneheritage.org',
    rsvpCount: 1200,
  },
  {
    title: 'Street Food & Culture Festival',
    category: 'Cultural Events',
    date: new Date('2025-05-30'),
    time: '04:00 PM',
    location: 'FC Road, Pune',
    description:
      'Explore the vibrant street food culture of Pune with 60+ food stalls, live cooking demos by celebrity chefs, folk performances, and craft exhibitions. A celebration of Maharashtra\'s rich culinary and cultural heritage.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
    organizerName: 'Pune Food & Culture Committee',
    contactEmail: 'contact@punefoodfest.in',
    rsvpCount: 530,
  },
  {
    title: 'Classical Bharatanatyam Showcase',
    category: 'Cultural Events',
    date: new Date('2025-06-08'),
    time: '07:00 PM',
    location: 'Bal Gandharva Rang Mandir, Pune',
    description:
      'An evening of exquisite Bharatanatyam performances by students and faculty of the Nritya Kala Academy. Witness the beauty of classical Indian dance in one of Pune\'s most iconic theatres. Tickets ₹200 onwards.',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=800',
    organizerName: 'Nritya Kala Academy',
    contactEmail: 'nrityakala@gmail.com',
    rsvpCount: 210,
  },

  // ── Tech Meetups ─────────────────────────────────────────────────────
  {
    title: 'PuneTech – AI & Machine Learning Meetup',
    category: 'Tech Meetups',
    date: new Date('2025-05-17'),
    time: '10:00 AM',
    location: 'ThoughtWorks Office, Hinjewadi, Pune',
    description:
      'Monthly meetup for AI/ML enthusiasts featuring lightning talks, project demos, and panel discussions. This month\'s theme is "LLMs in Production" with speakers from Google, Microsoft, and local startups.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    organizerName: 'PuneTech Community',
    contactEmail: 'hello@punetech.com',
    rsvpCount: 187,
  },
  {
    title: 'Cloud Computing & DevOps Summit',
    category: 'Tech Meetups',
    date: new Date('2025-05-24'),
    time: '09:00 AM',
    location: 'Westin Hotel, Koregaon Park, Pune',
    description:
      'A full-day summit on cloud-native technologies, Kubernetes, CI/CD pipelines, and platform engineering. Featuring hands-on labs, vendor exhibitions, and networking with 500+ DevOps professionals.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    organizerName: 'CloudNative Pune',
    contactEmail: 'team@cloudnativepune.io',
    rsvpCount: 423,
  },
  {
    title: 'Women in Tech – Panel & Networking',
    category: 'Tech Meetups',
    date: new Date('2025-06-05'),
    time: '05:30 PM',
    location: 'Infosys BPO, Hinjewadi Phase 2, Pune',
    description:
      'An inspiring evening featuring women tech leaders from Infosys, Persistent Systems, and Accenture. Hear their journeys, get career advice, and connect with a community of 200+ women in STEM.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
    organizerName: 'Women Who Code – Pune',
    contactEmail: 'pune@womenwhocode.com',
    rsvpCount: 156,
  },

  // ── Art & Music ──────────────────────────────────────────────────────
  {
    title: 'Jazz Under the Stars',
    category: 'Art & Music',
    date: new Date('2025-05-20'),
    time: '07:30 PM',
    location: 'The Rooftop, JW Marriott, Senapati Bapat Road, Pune',
    description:
      'An enchanting outdoor jazz evening featuring the Pune Jazz Ensemble and guest musicians from Mumbai. Enjoy craft cocktails, gourmet bites, and the magic of live jazz under Pune\'s night sky. Limited tickets available.',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800',
    organizerName: 'Pune Jazz Society',
    contactEmail: 'tickets@punejazz.in',
    rsvpCount: 88,
  },
  {
    title: 'Urban Art Exhibition – "City Pulse"',
    category: 'Art & Music',
    date: new Date('2025-06-10'),
    time: '11:00 AM',
    location: 'Symbiosis Art Gallery, Viman Nagar, Pune',
    description:
      'A 5-day contemporary art exhibition showcasing works by 30 emerging Pune artists. Paintings, sculptures, digital art, and interactive installations exploring the theme of urban life and identity.',
    image: 'https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=800',
    organizerName: 'Pune Arts Foundation',
    contactEmail: 'gallery@punearts.org',
    rsvpCount: 312,
  },
  {
    title: 'Indie Music Night – Local Artists Showcase',
    category: 'Art & Music',
    date: new Date('2025-05-16'),
    time: '08:00 PM',
    location: 'Hard Rock Cafe, Koregaon Park, Pune',
    description:
      'A night dedicated to Pune\'s thriving indie music scene. Five local bands perform original compositions spanning indie rock, folk fusion, and electronic. Doors open at 7:30 PM. Entry ₹500, includes one drink.',
    image: 'https://images.unsplash.com/photo-1501386761578-eaa54b602e91?w=800',
    organizerName: 'Pune Indie Collective',
    contactEmail: 'bookings@puneindiecollective.com',
    rsvpCount: 203,
  },

  // ── Community Programs ───────────────────────────────────────────────
  {
    title: 'Clean Pune – City Cleanliness Drive',
    category: 'Community Programs',
    date: new Date('2025-05-11'),
    time: '07:00 AM',
    location: 'Aga Khan Palace, Pune',
    description:
      'Join hundreds of volunteers for a morning cleanliness drive around the Aga Khan Palace and surrounding areas. Gloves, bags, and refreshments provided. Let\'s make Pune cleaner, one street at a time!',
    image: 'https://images.unsplash.com/photo-1618681322059-a6c8fedb2948?w=800',
    organizerName: 'Swachh Pune Initiative',
    contactEmail: 'volunteer@swachhpune.org',
    rsvpCount: 445,
  },
  {
    title: 'Blood Donation Camp – Save a Life',
    category: 'Community Programs',
    date: new Date('2025-05-28'),
    time: '09:00 AM',
    location: 'Ruby Hall Clinic, Wanowrie, Pune',
    description:
      'Participate in our blood donation camp organised in collaboration with Ruby Hall Clinic. Every unit of blood can save up to 3 lives. Free health check-up and refreshments for all donors. Walk-ins welcome.',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800',
    organizerName: 'Rotary Club of Pune East',
    contactEmail: 'rotary@puneast.org',
    rsvpCount: 267,
  },
  {
    title: 'Free Legal Aid & Awareness Camp',
    category: 'Community Programs',
    date: new Date('2025-06-14'),
    time: '10:00 AM',
    location: 'Ambedkar Community Hall, Hadapsar, Pune',
    description:
      'Get free legal consultation from experienced advocates on topics including consumer rights, property disputes, women\'s rights, and labour law. Organised by the District Legal Services Authority, Pune.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
    organizerName: 'District Legal Services Authority',
    contactEmail: 'dlsa.pune@maharashtra.gov.in',
    rsvpCount: 98,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Remove only seeded events (no createdBy field) to avoid deleting real user events
    const deleted = await Event.deleteMany({ createdBy: { $exists: false } });
    console.log(`🗑️  Removed ${deleted.deletedCount} previously seeded events`);

    const inserted = await Event.insertMany(events);
    console.log(`🎉 Successfully seeded ${inserted.length} events across 6 categories:`);

    const categories = [...new Set(events.map((e) => e.category))];
    categories.forEach((cat) => {
      const count = events.filter((e) => e.category === cat).length;
      console.log(`   • ${cat}: ${count} events`);
    });

    console.log('\n✨ Database seeding complete!');
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

seed();
