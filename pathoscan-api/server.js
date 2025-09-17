const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load data from JSON file
const dataPath = path.join(__dirname, 'symptoms-diseases.json');
const rawData = fs.readFileSync(dataPath);
const data = JSON.parse(rawData);
const { diseases, symptoms } = data;

app.get('/', (req, res) => {
  res.send('PathoScan API is running!');
});

// API endpoint to get all symptoms
app.get('/api/symptoms', (req, res) => {
  res.json(symptoms);
});

// API endpoint to match symptoms to diseases
app.post('/api/match', (req, res) => {
  let selectedSymptoms = req.body.symptoms;

  // Support both array of strings and array of objects
  let selectedSymptomIds = [];
  let severityMap = {};
  if (selectedSymptoms.length > 0 && typeof selectedSymptoms[0] === 'object') {
    selectedSymptomIds = selectedSymptoms.map(s => s.id);
    selectedSymptoms.forEach(s => { severityMap[s.id] = s.severity; });
  } else {
    selectedSymptomIds = selectedSymptoms;
  }

  if (!selectedSymptomIds || selectedSymptomIds.length === 0) {
    return res.status(400).json({ error: 'Please select at least one symptom.' });
  }

  const matchedDiseases = diseases.map(disease => {
    const matchedSymptoms = disease.symptoms.filter(symptomId => selectedSymptomIds.includes(symptomId));
    let confidence = (matchedSymptoms.length / disease.symptoms.length) * 100;

    // Adjust confidence by severity if provided
    if (Object.keys(severityMap).length > 0) {
      matchedSymptoms.forEach(symptomId => {
        const severity = severityMap[symptomId];
        if (severity === 'severe') confidence += 20;
        else if (severity === 'mild') confidence -= 10;
        // moderate: no change
      });
      confidence = Math.min(100, Math.max(0, confidence));
    }

    return {
      ...disease,
      matchedSymptoms,
      confidence: parseFloat(confidence.toFixed(2))
    };
  }).filter(disease => disease.matchedSymptoms.length > 0);

  // Sort by confidence level in descending order
  matchedDiseases.sort((a, b) => b.confidence - a.confidence);

  res.json(matchedDiseases);
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
}); 