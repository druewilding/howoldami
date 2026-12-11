const form = document.getElementById("form");
const dobInput = document.getElementById("dob");
const numberInput = document.getElementById("n");
const unitSelect = document.getElementById("unit");
const resultElement = document.getElementById("result");
const leadElement = document.getElementById("lead");
const dateElement = document.getElementById("date");
const distanceElement = document.getElementById("distance");
const howLink = document.getElementById("mode-how");

const DAY = 1000 * 60 * 60 * 24;
const UNITS = ["years", "months", "weeks", "days"];

// "Wednesday 21 July 2027", without the comma some browsers put after the day
const weekdayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
const list = new Intl.ListFormat("en-GB");

dobInput.max = isoDate(today());

// Fill the form from the address, so an answer can be shared
const params = new URLSearchParams(window.location.search);
if (parseDate(params.get("dob"))) dobInput.value = params.get("dob");
if (params.get("n")) numberInput.value = params.get("n");
if (UNITS.includes(params.get("unit"))) unitSelect.value = params.get("unit");

update();

form.addEventListener("input", update);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  update();
});

function update() {
  const dob = parseDate(dobInput.value);
  const n = Number(numberInput.value);
  const unit = unitSelect.value;

  howLink.href = dob ? `../?dob=${dobInput.value}` : "../";

  if (!dob || !Number.isInteger(n) || n < 1) {
    resultElement.hidden = true;
    history.replaceState(null, "", dob ? `?dob=${dobInput.value}` : location.pathname);
    return;
  }

  history.replaceState(null, "", `?${new URLSearchParams({ dob: dobInput.value, n, unit })}`);
  resultElement.hidden = false;

  const target = addToDate(dob, n, unit);
  const age = `${n.toLocaleString("en-GB")} ${n === 1 ? unit.slice(0, -1) : unit} old`;

  if (isNaN(target) || target.getFullYear() > 9999) {
    leadElement.textContent = `you'll be ${age}`;
    dateElement.textContent = "a very long time from now";
    distanceElement.textContent = "too far away for any calendar";
    return;
  }

  const days = Math.round((target - today()) / DAY);
  dateElement.textContent = `${weekdayFormat.format(target)} ${dateFormat.format(target)}`;

  if (days === 0) {
    leadElement.textContent = `you're ${age} today!`;
    distanceElement.textContent = "happy day 🎉";
  } else if (days > 0) {
    leadElement.textContent = `you'll be ${age} on`;
    distanceElement.textContent = `that's in ${describe(today(), target)}`;
  } else {
    leadElement.textContent = `you were ${age} on`;
    distanceElement.textContent = `that was ${describe(target, today())} ago`;
  }
}

// Whole years and months go by the calendar, so 1 year after 17 May is the
// next 17 May. A day that a month doesn't have becomes its last day, so a
// month after 31 January is 28 (or 29) February.
function addToDate(date, n, unit) {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();

  switch (unit) {
    case "years":
      return addMonths(date, n * 12);
    case "months":
      return addMonths(date, n);
    case "weeks":
      return new Date(y, m, d + n * 7);
    default:
      return new Date(y, m, d + n);
  }
}

function addMonths(date, months) {
  const first = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  first.setDate(Math.min(date.getDate(), lastDay));
  return first;
}

// "2 years, 3 months and 4 days"
function describe(from, to) {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth();
  if (addMonths(from, months) > to) months--;
  const days = Math.round((to - addMonths(from, months)) / DAY);

  const parts = [
    [Math.floor(months / 12), "year"],
    [months % 12, "month"],
    [days, "day"],
  ]
    .filter(([count]) => count > 0)
    .map(([count, word]) => `${count.toLocaleString("en-GB")} ${word}${count === 1 ? "" : "s"}`);

  return list.format(parts);
}

function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  if (!match) return null;
  const date = new Date(match[1], match[2] - 1, match[3]);
  return isNaN(date) ? null : date;
}

function today() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isoDate(date) {
  return date.toLocaleDateString("sv");
}
