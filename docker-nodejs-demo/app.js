const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
 res.json({
  message: 'Halo dari Docker Container!',
  hostname: require('os').hostname(),
  timestamp: new Date().toISOString()
 });
});
app.listen(PORT, () => {
 console.log(`Server berjalan di port ${PORT}`);
});

