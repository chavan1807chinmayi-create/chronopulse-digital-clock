# chronopulse-digital-clock
ChronoPulse is a responsive, real-time digital clock built with HTML5, CSS3, and Vanilla JavaScript featuring a 12H/24H format toggle, dynamic time-of-day greetings, and a live 60-second progress bar.

# ChronoPulse — Interactive Digital Clock

**ChronoPulse** is a modern, responsive real-time digital clock web application built using **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6)**. It displays live system hours, minutes, and seconds with instant 12-hour/24-hour format switching, dynamic time-of-day greetings, and a glowing 60-second visual progress bar.

---

## Live Demo
- **Live Website:** `https://<your-username>.github.io/chronopulse-digital-clock/` *(Enable GitHub Pages in Settings → Pages to activate)*

---

## Project Objective & Description
The goal of this project is to demonstrate how JavaScript interacts with the browser's Document Object Model (DOM) to render and update real-time system data without refreshing the webpage. By combining JavaScript's `Date` object and `setInterval()` timing function with modern CSS3 Flexbox and glassmorphism styling, ChronoPulse delivers a clean, distraction-free timekeeping interface across desktop, tablet, and mobile devices.

---

## Key Features
- **Real-Time Clock Engine:** Continuously fetches and displays accurate local hours, minutes, and seconds every `1000ms` (`1 second`) with leading-zero formatting (`09:05:04`).
- **12-Hour / 24-Hour Mode Toggle:** Switch seamlessly between 12-hour format (with automatic `AM`/`PM` badge) and 24-hour military format with a single click.
- **Dynamic Greeting Pill:** Automatically updates the greeting (`Good Morning`, `Good Afternoon`, or `Good Evening`) based on the current hour of the day.
- **60-Second Visual Progress Bar:** A smooth gradient progress bar along the bottom of the card fills in real time as each minute progresses.
- **Full Date Display:** Shows the complete weekday, month, day, and year formatted cleanly via `toLocaleDateString()`.
- **Responsive Glassmorphism UI:** Adapts smoothly to mobile, tablet, and laptop screens with high-contrast monospace digits to prevent layout jitter.

## Technologies Used

| Technology | Role in Project |
| :--- | :--- |
| **HTML5** | Semantic page structure (`<main>`, `<span>`, `<p>`, `<button>`) and accessibility attributes |
| **CSS3** | Flexbox centering, glassmorphism card styling (`backdrop-filter`), responsive layout, and smooth transitions |
| **JavaScript (ES6)** | `Date` object, `setInterval()`, DOM manipulation (`textContent`), and `addEventListener()` interactivity |

## Project Structure
```text
chronopulse-digital-clock/
├── index.html      # Main HTML5 structure and UI elements
├── style.css       # Glassmorphism styling, layout, and animations
├── script.js       # Real-time clock logic, 12H/24H toggle, and progress bar
└── README.md       # Project documentation
```
## Screenshots
*(Upload screenshots to a `screenshots/` folder in your repo and update the paths below)*

- **12-Hour Mode:** `![12-Hour Mode Preview](screenshots/clock-12h.png)`
- <img width="692" height="422" alt="image" src="https://github.com/user-attachments/assets/61361944-4fc6-4981-8808-1fff4ea54ccd" />

- **24-Hour Mode:** `![24-Hour Mode Preview](screenshots/clock-24h.png)`
- <img width="672" height="408" alt="image" src="https://github.com/user-attachments/assets/4483880f-4ecc-4247-80f4-699a83f075f9" />

## How to Run Locally
1. **Clone the repository:**
   ```bash
   git clone https://github.com<your-username>/chronopulse-digital-clock.git
   ```
2. **Navigate to the project folder:**
   ```bash
   cd chronopulse-digital-clock
   ```
3. **Open in browser:**
   Double-click `index.html` or open it with VS Code **Live Server**.

   ## Key Learning Outcomes
- Working with JavaScript's built-in `Date` object to extract and format hours, minutes, seconds, and calendar dates.
- Using `setInterval()` alongside an initial function call to prevent a 1-second startup delay.
- Managing UI state (`is24Hour`) and handling user click events with `addEventListener()`.
- Structuring clean, modular front-end code separated into HTML, CSS, and JavaScript files.
## Author
- **Name:** Chinmayi Milind Chavan
- **GitHub:** [@chavan1807chinmayi](https://github.comchavan1807chinmayi)
