const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.send('Wecome to your Dockerized Express App!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});