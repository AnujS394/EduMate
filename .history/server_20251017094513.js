const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

const API_KEY = process.env.BASE44_API_KEY; // store key in .env

app.get('/quizzes', async (req, res) => {
  const response = await fetch('https://app.base44.com/api/apps/68f154012a1bde74ec92874e/entities/Quiz', {
    headers: {
      'api_key': API_KEY,
      'Content-Type': 'application/json'
    }
  });
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
