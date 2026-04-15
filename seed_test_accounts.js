const mongoose = require('mongoose');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const User = require('./models/User');

  const accounts = [
    { name: 'LocalVibe Admin',  email: 'admin@localvibe.com',          password: 'admin123',     role: 'admin'     },
    { name: 'Test Organiser',   email: 'organiser_test@localvibe.com', password: 'organiser123', role: 'organiser' },
    { name: 'Test User',        email: 'user_test@localvibe.com',      password: 'user123',      role: 'user'      },
  ];

  for (const acc of accounts) {
    let user = await User.findOne({ email: acc.email });
    if (!user) {
      // Create new — pre-save hook will hash the password once
      user = new User({ name: acc.name, email: acc.email, password: acc.password, role: acc.role });
      await user.save();
      console.log(`✅ Created: ${acc.email} / ${acc.password} (${acc.role})`);
    } else {
      // Update existing — set password as plain text, mark modified so hook re-hashes
      user.password = acc.password;
      user.role = acc.role;
      await user.save();
      console.log(`🔄 Updated: ${acc.email} → role=${acc.role}, password reset`);
    }
  }

  await mongoose.disconnect();
  console.log('🎉 All test accounts ready!');
}

seed().catch(e => { console.error(e); process.exit(1); });
