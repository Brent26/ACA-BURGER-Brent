# 🍔 ACA Burger — Brent26

A React + TypeScript burger builder web app built as part of the ACA Engineering Residency Programme 2026.

---

## What It Does

- Displays a visual burger stack built from individual React components
- Allows users to toggle ingredients on and off (Lettuce, Tomato, Meat)
- Styled with Tailwind CSS for a retro diner aesthetic

---

## Tech Stack

- React 
- TypeScript
- Tailwind CSS
- Vite
- Fontsource (Bangers)

---

## Component Structure

```
App
 └── Burger Stack
      ├── TopBread
      ├── Tomato
      ├── Meat
      ├── Lettuce
      └── BaseBread
```

Each ingredient is its own component. Visibility is controlled via `useState` in `App`.

---

## Running Locally

```bash
npm install
npm run dev
```

---

## Naming Conventions

Following clean code principles from the Udemy Clean Code course:

- **Components** — PascalCase: `TopBread`, `BaseBread`, `Lettuce`
- **State variables** — camelCase, descriptive: `hasLettuce`, `hasMeat`, `hasTomato`
- **State setters** — prefixed with `set`: `setHasLettuce`, `setHasMeat`
- **Props** — camelCase, reflect what they carry: `label`
- **Functions** — verb-first, describe the action: `toggleIngredient`, `handleClick`
- **Booleans** — prefixed with `has`, `is`, or `should`: `hasLettuce`, `isVisible`
- **Avoid** — single letter variables, vague names like `data`, `temp`, or `x`

---

## Author

Brent Tshekane — [@Brent26](https://github.com/Brent26)  
ACA Engineering Residency 2026