# OBS Availability Monitoring System

A real-time web application that monitors the availability and responsiveness of an Ankara Haci Bayram Veli University Student Information System (OBS), especially during course registration periods.

## Features

- Periodic health checks (every 30 seconds)
- Response time analysis (Up / Slow / Down)
- Historical uptime visualization (last 1 hour)
- Intelligent warning system:
  - Warns users when the system is unstable
- Simple and clean frontend dashboard

## 🛠 Tech Stack

- Node.js
- Express.js
- Axios
- Chart.js
- HTML / CSS / JavaScript

## 📊 Status Logic

| Status | Condition |
|------|----------|
| Up | Response < 3s |
| Slow | Response ≥ 3s |
| Down | No response / timeout |

## ⚠️ Smart Warning Rule

Displays **“Do not attempt course registration now”** when:
- The system is currently slow or down
- OR at least 2 outages occurred in the last 10 minutes

## Run Locally

```bash
npm install
node server.js
