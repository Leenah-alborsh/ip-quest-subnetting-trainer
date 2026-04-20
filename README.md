# <div align="center">IP Quest</div>

<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Segoe+UI&weight=700&size=24&pause=1200&color=1F7A6B&center=true&vCenter=true&width=700&lines=Interactive+Subnetting+Learning+Platform;Learn+VLSM%2C+CIDR%2C+and+Subnetting+Visually;Built+with+React+%2B+Vite+%2B+Tailwind+CSS)](https://git.io/typing-svg)

</div>

<div align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-6-7C3AED?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer%20Motion-UI%20Animation-EC4899?style=for-the-badge&logo=framer&logoColor=white" />
</div>

<br />

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:DAF3EE,50:BEE7DD,100:F6E7B7&height=140&section=header&text=Learn%20Subnetting%20the%20Clear%20Way&fontSize=32&fontColor=1F3C37&animation=fadeIn" />
</div>

## Overview

**IP Quest** is an interactive educational web application designed to make **subnetting** easier to understand for students.

The project combines:

- a **Learning section** that explains core networking concepts such as `IP Address`, `Subnet Mask`, `CIDR`, and `VLSM`
- a **Training section** that gives students practical subnetting questions with direct feedback
- a **visual subnet explorer** that helps students understand ranges, usable hosts, reserved addresses, and subnet structure more clearly

The main goal of the project is to turn subnetting from a difficult theoretical topic into a **clear, visual, and hands-on learning experience**.

## Why This Project?

Many students find subnetting confusing because it mixes formulas, binary logic, address ranges, and multiple solving steps at once.

This project helps by:

- simplifying the explanation flow
- providing structured practice questions
- showing correct answers with short explanations
- presenting subnet details visually instead of leaving everything as raw theory

## Main Features

### 1. Learning Mode

- Explains the basics of subnetting in a simple step-by-step format
- Covers topics like:
  - `IP addressing`
  - `subnet masks`
  - `CIDR notation`
  - `host bits`
  - `VLSM allocation`
- Includes quick reference cards and worked examples

### 2. Training Mode

- Provides interactive subnetting tasks
- Focuses on practical VLSM-style allocation questions
- Students fill fields such as:
  - `Network ID`
  - `Unused addresses`
  - `Grand total unused addresses`
- After submission, the system shows:
  - whether the answer is correct
  - the correct answer
  - a short explanation beside each answer

### 3. Visualizer

- Displays subnet information in a more understandable format
- Helps students see:
  - full subnet range
  - usable IP range
  - reserved addresses
  - usable host count

### 4. Polished User Experience

- bilingual-friendly interface structure
- clean educational layout
- animated transitions
- loading state when generating a new training question

## Tech Stack

| Technology | Purpose |
|---|---|
| `React` | Building the interface |
| `Vite` | Fast development and production build |
| `Tailwind CSS` | Styling and responsive layout |
| `Framer Motion` | Animations and smoother UI transitions |

## Project Structure

```bash
src/
├── assets/            # Logos and static assets
├── components/        # Main UI components
├── data/              # Learning content
├── utils/             # Subnetting logic and translations
├── App.jsx            # Main application shell
├── index.css          # Global styling
└── main.jsx           # App entry point
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

## Educational Value

This project is not just a design interface. It is an educational tool intended to:

- support networking students
- improve understanding of subnetting logic
- make VLSM practice easier to follow
- reduce confusion by linking every answer to a clear explanation

## Future Improvements

- add more question types
- store student progress
- add difficulty levels
- support downloadable reports or summaries
- add teacher/demo mode

## Author

**Leenah Alborsh**

## License

This project was created for educational purposes.

<br />

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:F6E7B7,50:BEE7DD,100:DAF3EE&height=120&section=footer&animation=fadeIn" />
</div>
