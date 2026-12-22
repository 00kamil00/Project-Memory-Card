# 🎮 Memory Card

A clean, interactive Pokémon Memory Card game built with React and Vite. Test your memory by clicking each card only once—every click shuffles the board!

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://project-memory-card-nine.vercel.app/)
[![The Odin Project](https://img.shields.io/badge/THE_ODIN_PROJECT-REACT_COURSE-CE973E?style=for-the-badge&logo=theodinproject&logoColor=white)](https://www.theodinproject.com/)

## 🕹️ How to Play

1. Click on any Pokémon card to earn a point.
2. After each click, the cards shuffle into a new random order.
3. Try to click all 12 cards without repeating a single one.
4. Clicking the same card twice resets your current score to **0**, while your **Best Score** is saved.

## ✨ Features

- **Dynamic Data Fetching:** Loads 12 Pokémon (names, IDs, and sprites) asynchronously from the [PokéAPI](https://pokeapi.co/) using `useEffect`, `fetch`, and `Promise.all`.
- **Score Tracking:** Tracks both current score and best score in a dedicated scoreboard header.
- **Interactive UI:** Smooth hover and active states with CSS transitions, transforms, and box shadows.
- **Responsive Grid Layout:** Clean 4×3 card grid built with CSS Grid and a navy-and-gray color theme.

## 🛠️ Tech Stack

- **React** (`useState`, `useEffect`)
- **Vite**
- **CSS3** (CSS Grid, Flexbox, transitions, shadows)
- **PokéAPI**

## 📂 Project Structure

```text
src/
├── components/
│   ├── Board.jsx    # Renders the grid of cards
│   └── Card.jsx     # Individual Pokémon card component
├── App.jsx          # Game state, API fetching, and scoreboard logic
└── App.css          # Layout, theme, and card animations
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/00kamil00/Project-Memory-Card.git](https://github.com/00kamil00/Project-Memory-Card.git)
   ```
2. Navigate into the project folder:
   ```bash
   cd Project-Memory-Card
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📚 What I Learned

- Fetching and combining data from multiple nested API endpoints using `async/await` and `Promise.all`.
- Managing game state (`cards`, `score`, `bestScore`) and side effects with React hooks.
- Structuring a React app into reusable components (`App`, `Board`, `Card`) with clean CSS class naming.
- Deploying a React/Vite project with Vercel.

## 🙌 Credits

- Card data and sprites provided by [PokéAPI](https://pokeapi.co/).
- Inspired by [The Odin Project](https://www.theodinproject.com/) Memory Card assignment.