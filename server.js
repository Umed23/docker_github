// server.js
const express = require('express');
const app = express();
const PORT = 8080;

app.get('/api', (req, res) => {
  res.json({ message: 'Hello from the containerized API!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});