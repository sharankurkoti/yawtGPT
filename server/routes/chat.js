const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/', async (req, res) => {
  const { messages } = req.body;

  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid input: messages must be an array.' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4', // or 'gpt-4o', 'gpt-3.5-turbo'
      messages: messages,
    });

    const message = response.choices[0].message;
    res.json({ message });
  } catch (error) {
    console.error('OpenAI Error:', error);
    res.status(500).json({
      error: 'Failed to fetch response from OpenAI.',
      details: error.message || 'Unknown error',
    });
  }
});

module.exports = router;