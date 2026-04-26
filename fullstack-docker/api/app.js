const express = require('express');
const mongoose = require('mongoose');
const app = express();

const PORT = process.env.PORT || 3000;

// koneksi mongodb dengan retry
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.log('❌ MongoDB gagal, retry 5 detik...');
    setTimeout(connectDB, 5000);
  }
}

connectDB();

app.get('/', (req, res) => {
  res.send('API Berhasil Diakses!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
