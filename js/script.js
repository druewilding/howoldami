const resultElement = document.getElementById("result");
const yearsElement = document.getElementById("years");
const monthsElement = document.getElementById("months");
const weeksElement = document.getElementById("weeks");
const daysElement = document.getElementById("days");

const previousAge = {
  years: "",
  months: "",
  weeks: "",
  days: "",
};

const form = document.getElementById("form");
const dobInput = document.getElementById("dob");
const whenLink = document.getElementById("mode-when");

let dob = null;

dobInput.max = new Date().toLocaleDateString("sv");

// Fill the form from the address, so a link can open straight to the answer
const params = new URLSearchParams(window.location.search);
if (parseDate(params.get("dob"))) dobInput.value = params.get("dob");

showAge();
setInterval(() => {
  if (dob) updateAge(dob);
}, 1000);

form.addEventListener("input", showAge);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  showAge();
});

function showAge() {
  const date = parseDate(dobInput.value);
  dob = date && date <= new Date() ? date : null;

  whenLink.search = dob ? `?dob=${dobInput.value}` : "";
  history.replaceState(null, "", dob ? `?dob=${dobInput.value}` : location.pathname);
  resultElement.hidden = !dob;
  if (!dob) return;

  // Flip every digit for a new date
  for (const unit in previousAge) previousAge[unit] = "";
  updateAge(dob);
}

// "1990-05-17" as midnight where you are, not midnight UTC
function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  if (!match) return null;
  const date = new Date(match[1], match[2] - 1, match[3]);
  return isNaN(date) ? null : date;
}

function updateAge(dob) {
  const now = new Date();
  const ageBreakdown = calculateAgeBreakdown(dob, now);

  // Update each age unit with decimal precision
  updateAgeUnit(yearsElement, ageBreakdown.years.toFixed(7), previousAge.years);
  updateAgeUnit(monthsElement, ageBreakdown.months.toFixed(5), previousAge.months);
  updateAgeUnit(weeksElement, ageBreakdown.weeks.toFixed(4), previousAge.weeks);
  updateAgeUnit(daysElement, ageBreakdown.days.toFixed(3), previousAge.days);

  // Update previous values
  previousAge.years = ageBreakdown.years.toFixed(7);
  previousAge.months = ageBreakdown.months.toFixed(5);
  previousAge.weeks = ageBreakdown.weeks.toFixed(4);
  previousAge.days = ageBreakdown.days.toFixed(3);
}

function updateAgeUnit(element, currentValue, previousValue) {
  element.innerHTML = ""; // Clear previous content

  // Split the value into individual digits
  const digits = currentValue.split("");
  const pointIndex = currentValue.indexOf(".");
  digits.forEach((digit, index) => {
    const span = document.createElement("span");
    span.className = "digit";
    if (isNaN(digit)) {
      span.classList.add("point");
    } else {
      span.classList.add("card");
      if (index < pointIndex) {
        span.classList.add("whole");
      }
    }
    span.textContent = digit;

    // Apply flip animation only if the digit has changed
    if (previousValue[index] !== digit) {
      const randomDuration = (Math.random() * (0.5 - 0.05) + 0.05).toFixed(2) + "s";
      span.style.animationDuration = randomDuration;
      span.classList.add("slide");
    }

    element.appendChild(span);
  });
}

function calculateAgeBreakdown(dob, now) {
  // Calculate years using the original accurate method
  const dobYear = dob.getFullYear();
  const dobMonth = dob.getMonth();
  const dobDay = dob.getDate();
  const nowYear = now.getFullYear();

  const age = nowYear - dobYear;
  const yearFraction = (now - new Date(nowYear, dobMonth, dobDay)) / (1000 * 60 * 60 * 24 * 365.25);
  const totalYears = age + yearFraction;

  // Calculate other units based on total milliseconds for consistency
  const totalMilliseconds = now - dob;
  const totalDays = totalMilliseconds / (1000 * 60 * 60 * 24);
  const totalWeeks = totalDays / 7;
  const totalMonths = totalDays / 30.44; // Average days per month

  return {
    years: totalYears,
    months: totalMonths,
    weeks: totalWeeks,
    days: totalDays,
  };
}
