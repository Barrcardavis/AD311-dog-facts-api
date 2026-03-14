import express from 'express';
import dogFacts from './dog_facts.js';

const app = express();
const PORT = 3000;

app.get('/facts', (req, res) => {
  const number = parseInt(req.query.number);

  // If no number parameter was provided at all
  if (req.query.number === undefined) {
    return res.json({
      facts: dogFacts,
      success: true
    });
  }

  // Validate number
  if (isNaN(number) || number <= 0 || number > dogFacts.length) {
    return res.status(400).json({
      success: false,
      error: 'Invalid number parameter'
    });
  }

  // Return the requested number of facts
  return res.json({
    facts: dogFacts.slice(0, number),
    success: true
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 