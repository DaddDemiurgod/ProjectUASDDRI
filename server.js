const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const playlistRoutes = require('./routes/playlistRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Gunakan route di path /playlists
app.use('/playlists', playlistRoutes);

app.get('/', (req, res) => {
  res.send('🎵 Music Playlist API is running!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});