const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const User = require('./models/User');
  const Event = require('./models/Event');

  // Upsert admin user
  const existing = await User.findOne({ email: 'admin@localvibe.com' });
  if (!existing) {
    const hashed = await bcrypt.hash('admin123', 12);
    await User.create({ name: 'LocalVibe Admin', email: 'admin@localvibe.com', password: hashed, role: 'admin' });
    console.log('✅ Admin user created: admin@localvibe.com / admin123');
  } else {
    await User.findOneAndUpdate({ email: 'admin@localvibe.com' }, { role: 'admin' });
    console.log('✅ Admin role updated for existing user');
  }

  // Approve all existing events
  const result = await Event.updateMany({}, { $set: { status: 'approved' } });
  console.log(`✅ ${result.modifiedCount} events set to approved`);

  await mongoose.disconnect();
  console.log('🎉 Done!');
}

seed().catch(e => { console.error(e); process.exit(1); });
