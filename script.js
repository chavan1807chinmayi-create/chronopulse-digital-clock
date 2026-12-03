let is24Hour = false;

const clockEl = document.getElementById("clock");
const ampmEl = document.getElementById("ampm");
const dateEl = document.getElementById("date");
const greetingEl = document.getElementById("greeting");
const secondBarEl = document.getElementById("second-bar");
const toggleBtn = document.getElementById("format-toggle");

function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function updateClock() {
  const now = new Date();
  const rawHours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
// Update dynamic greeting pill
  greetingEl.textContent = getGreeting(rawHours);

  // Format hours based on 12H or 24H mode
  let displayHours = rawHours;
  if (is24Hour) {
    ampmEl.style.display = "none";
  } else {
    ampmEl.style.display = "inline";
    ampmEl.textContent = rawHours >= 12 ? "PM" : "AM";
    displayHours = rawHours % 12 || 12;
  }

  const hh = String(displayHours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  clockEl.textContent = `${hh}:${mm}:${ss}`;

  // Update formatted full date
  const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  };
  dateEl.textContent = now.toLocaleDateString(undefined, dateOptions);

  // Update 60-second glowing progress bar
  const progressPercent = (seconds / 59) * 100;
  secondBarEl.style.width = `${progressPercent}%`;
}

// Toggle between 12-hour and 24-hour formats instantly
toggleBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;
   toggleBtn.textContent = is24Hour ? "Switch to 12H" : "Switch to 24H";
  updateClock();
});

// Initialize immediately, then tick every 1000ms
updateClock();
setInterval(updateClock, 1000);