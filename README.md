# 🎉 New Year Party Games App 🎉

A fun, interactive React application built for a New Year’s Eve gathering.
It includes a quiz game, leaderboard with live scoring, random player/question picker, timer, karaoke list, awards, and mini-games — all designed to be used with a projector and a group of friends.

---

## ✨ Features

### 📝 Quiz Game
- 6 difficulty categories: **White, Yellow, Green, Blue, Red, Black**
- Each category contains 20 questions
- Questions open in a modal with:
  - Big readable text (projector-friendly)
  - Button to reveal the answer
- Random question picker

### 🏆 Leaderboard
- Up to **12 players**
- Editable names and points
- Points do **not auto-sort** (prevents mistakes during live play)
- Manual **Sort Leaderboard** button
- Data persists using **localStorage**
  - Safe on refresh
  - Safe when navigating between pages

### 🎲 Random Panel
- Pick a **random player**
- Pick a **random question**
- Adjustable **timer**
  - Start / Pause / Reset
  - Custom time input

### 🎮 Mini Games
- Activity Game (board game – no cards required)
- Chopstick Racer (up to 4 players)
- Karaoke (multiple song lists)
- Awards page (click number → reveal award)

---

## 🛠 Tech Stack

- **React**
- **React Router**
- Plain **CSS** (no frameworks)
- **localStorage** for persistence

---

## 🚀 Getting Started

### 1️⃣ Install dependencies
```bash
npm install
npm start
