// backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Answer = require('./models/Answer');

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/resonance_db';
mongoose.connect(mongoUri)
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

app.get('/', (req, res) => {
  res.send('Hello from the Resonance backend!');
});

app.post('/api/answers', async (req, res) => {
  const { question, answer } = req.body;
  
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required.' });
  }

  try {
    const newAnswer = new Answer({
      questionText: question,
      answerText: answer,
    });

    await newAnswer.save();
    console.log('Received and saved new answer:', { question, answer });

    res.status(201).json({ message: 'Answer received and saved successfully!' });
  } catch (error) {
    console.error('Error saving answer:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});