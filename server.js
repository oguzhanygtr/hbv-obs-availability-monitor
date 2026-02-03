const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

// ⚠️ KENDİ ÜNİVERSİTENİN OBS ADRESİNİ YAZ
const OBS_URL = "https://obs.hacibayram.edu.tr";

const CHECK_INTERVAL = 30 * 1000; // 30 saniye
const HISTORY_LIMIT = 60 * 60 * 1000; // 1 saat

let history = [];
// { status: "up" | "slow" | "down", time, timestamp }

app.use(express.static("public"));

async function checkOBS() {
  const start = Date.now();
  let record;

  try {
    await axios.get(OBS_URL, { timeout: 5000 });
    const duration = Date.now() - start;

    record = {
      status: duration > 3000 ? "slow" : "up",
      time: duration,
      timestamp: Date.now()
    };
  } catch {
    record = {
      status: "down",
      time: null,
      timestamp: Date.now()
    };
  }

  history.push(record);

  history = history.filter(
    r => r.timestamp > Date.now() - HISTORY_LIMIT
  );

  console.log(record);
}

setInterval(checkOBS, CHECK_INTERVAL);
checkOBS();

app.get("/history", (req, res) => {
  res.json(history);
});

app.listen(PORT, () => {
  console.log(`🚀 http://localhost:${PORT}`);
});