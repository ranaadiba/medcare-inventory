// test-connection.js
const mongoose = require('mongoose');

console.log("🔌 Attempting to connect to MongoDB...");

mongoose.connect('mongodb://localhost:27017/medcare_inventory', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB connection established');
  mongoose.connection.close();
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

