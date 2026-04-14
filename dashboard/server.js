const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;

// paths
const summaryPath = path.join(__dirname, '../allure-results/summary.json');
const healPath = path.join(__dirname, '../allure-results/healing-stats.json');

// serve static UI
app.use(express.static(path.join(__dirname, 'public')));

// API → summary
app.get('/api/summary', (req, res) => {
  if (!fs.existsSync(summaryPath)) {
    return res.json({ passed: 0, failed: 0, healed: 0 });
  }
  res.json(JSON.parse(fs.readFileSync(summaryPath)));
});

// API → healing stats
app.get('/api/healing', (req, res) => {
  if (!fs.existsSync(healPath)) return res.json({});
  res.json(JSON.parse(fs.readFileSync(healPath)));
});

app.listen(PORT, () => {
  console.log(`🚀 Dashboard running: http://localhost:${PORT}`);
});