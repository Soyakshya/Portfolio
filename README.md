# Simple Quiz (HTML/CSS/JS)

A lightweight multiple-choice quiz app built with only HTML, CSS, and vanilla JavaScript.

## How to run

- Open `index.html` in your browser.

## How to customize

- Questions are defined in `script.js` in the `questions` array. Each item has a `question` string and an `answers` array with `{ text, correct }` entries.
- To add or edit questions, modify the `questions` array. Ensure exactly one answer has `correct: true`.

## Features

- Clean, modern UI with clear feedback for correct/incorrect selections.
- Progress indicator (e.g., `Question 2 of 5`).
- Score display at the end with a Restart button.

## Files

- `index.html` – Page structure and buttons.
- `styles.css` – Visual styling.
- `script.js` – Quiz logic and interactions.
