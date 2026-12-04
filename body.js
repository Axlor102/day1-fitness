// Day 1 Fitness - height and body weight (optional, entered on the Workout tab)
// and the weekly report shown at the top of the History tab.
// Saved in inches and pounds; cm and kg are shown alongside.

// ===== Saving =====
// { height: { in, at }, log: { "2026-12-04": { lb, at } } }   (a value of 0 means it was removed)
// Each signed-in person has their own copy on the device, separate from the guest copy.
const bodyKey = () => (currentUser ? `day1-body-${currentUser.id}` : "day1-body");

// Combine two copies (this device and the account): for each day, the most recent entry wins
function mergeBody(a, b) {
  const newest = (x, y) => (!x ? y : !y ? x : (y.at || 0) > (x.at || 0) ? y : x);
  const height = newest(a?.height, b?.height);
  const log = {};
  [...new Set([...Object.keys(a?.log || {}), ...Object.keys(b?.log || {})])].sort().forEach((date) => {
    const entry = newest(a?.log?.[date], b?.log?.[date]);
    log[date] = { lb: Number(entry.lb) || 0, at: Number(entry.at) || 0 };
  });
  return { height: height ? { in: Number(height.in) || 0, at: Number(height.at) || 0 } : null, log };
}

const loadBody = () => mergeBody(readJSON(bodyKey()), null);
const storeBody = (body) => writeJSON(bodyKey(), body);

// Entries made before logging in move into the account
function moveGuestBody() {
  const guest = readJSON("day1-body");
  if (!guest || !currentUser) return;
  storeBody(mergeBody(loadBody(), guest));
  try { localStorage.removeItem("day1-body"); } catch (e) {}
}

// Marks everything as removed, so other devices remove it too
function clearBody() {
  const at = Date.now();
  const log = Object.fromEntries(Object.keys(loadBody().log).map((date) => [date, { lb: 0, at }]));
  storeBody({ height: { in: 0, at }, log });
}

// Body weights, oldest first: [{ date, lb }]
const bodyWeights = (body) =>
  Object.entries(body.log).filter(([, e]) => e.lb > 0).map(([date, e]) => ({ date, lb: e.lb })).sort((a, b) => a.date.localeCompare(b.date));

// ===== Formatting =====
const round1 = (n) => Math.round(n * 10) / 10;
const cmText = (inches) => `${Math.round(inches * 2.54)} cm`;
const heightText = (inches) => `${Math.floor(inches / 12)} ft ${round1(inches % 12)} in (${cmText(inches)})`;
const weightText = (lb) => `${round1(lb)} lb (${kgText(lb)})`;
const localDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dayLabel = (day) => fmtDate(`${day}T12:00`);

// ===== Height & weight box on the Workout tab =====
let bodyOpen = false;

function bodySummary(body) {
  const last = bodyWeights(body).pop();
  const parts = [];
  if (body.height?.in > 0) parts.push(heightText(body.height.in));
  if (last) parts.push(weightText(last.lb));
  return parts.join(" · ") || "Optional. Adds your body weight to your weekly report.";
}

function bodyPanel() {
  const body = loadBody();
  const inches = body.height?.in || 0;
  const today = body.log[localDay(new Date())]?.lb || 0;
  const last = bodyWeights(body).pop();
  return `<details class="panel body-panel" id="body-panel" ${bodyOpen ? "open" : ""}>
    <summary><span class="body-title">Your height &amp; weight</span><span class="muted small" id="body-summary">${bodySummary(body)}</span></summary>
    <form id="body-form" novalidate>
      <div class="body-field" role="group" aria-label="Height">
        <span class="body-label">Height</span>
        <span class="body-inputs">
          <input type="number" inputmode="numeric" min="3" max="8" id="body-ft" aria-label="Feet" value="${inches ? Math.floor(inches / 12) : ""}"> ft
          <input type="number" inputmode="decimal" min="0" max="11.9" step="any" id="body-in" aria-label="Inches" value="${inches ? round1(inches % 12) : ""}"> in
        </span>
        <span class="body-metric" id="body-cm"></span>
      </div>
      <div class="body-field" role="group" aria-label="Weight today">
        <span class="body-label">Weight today</span>
        <span class="body-inputs">
          <input type="number" inputmode="decimal" min="50" max="1000" step="any" id="body-lb" class="wide" aria-label="Pounds"
                 value="${today || ""}" placeholder="${last ? round1(last.lb) : ""}"> lb
        </span>
        <span class="body-metric" id="body-kg"></span>
      </div>
      <button type="submit" class="btn btn-small">Save</button>
      <p class="status" id="body-status" role="status"></p>
    </form>
  </details>`;
}

function wireBodyPanel() {
  const $ = (id) => document.getElementById(id);
  const panel = $("body-panel"), ft = $("body-ft"), inch = $("body-in"), lb = $("body-lb");
  const heightIn = () => (Number(ft.value) || 0) * 12 + (Number(inch.value) || 0);
  const showMetric = () => {
    $("body-cm").textContent = ft.value && heightIn() > 0 ? `= ${cmText(heightIn())}` : "";
    $("body-kg").textContent = Number(lb.value) > 0 ? `= ${kgText(Number(lb.value))}` : "";
  };
  showMetric();
  panel.addEventListener("toggle", () => { bodyOpen = panel.open; });
  [ft, inch, lb].forEach((input) => input.addEventListener("input", () => {
    $("body-status").textContent = "";
    showMetric();
  }));

  $("body-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const say = (text) => { $("body-status").textContent = text; };
    const body = loadBody();
    const today = localDay(new Date());
    const height = heightIn(), weight = Number(lb.value) || 0;
    const hasHeight = ft.value !== "" || inch.value !== "";

    if (!hasHeight && lb.value === "" && !(body.height?.in > 0) && !body.log[today]?.lb) return say("Enter your height or weight first.");
    if (hasHeight && (!Number.isInteger(Number(ft.value)) || Number(ft.value) < 3 || Number(ft.value) > 8 || Number(inch.value) < 0 || Number(inch.value) >= 12)) {
      return say("Check your height: use 3 to 8 feet, and inches from 0 to 11.");
    }
    if (lb.value !== "" && (weight < 50 || weight > 1000)) return say("Check your weight: it should be between 50 and 1000 lb.");

    const at = Date.now();
    if (height !== (body.height?.in || 0)) body.height = { in: height, at };
    if (weight !== (body.log[today]?.lb || 0)) body.log[today] = { lb: weight, at };
    storeBody(body);
    queueSettingsSync(); // copy to the account, if signed in
    $("body-summary").textContent = bodySummary(body);
    say("Saved. You'll see it in your weekly report on the History tab.");
    document.activeElement?.blur?.(); // close the phone keyboard
  });
}

// ===== Weekly report on the History tab =====
let reportWeeksBack = 0; // 0 = this week

// Sunday to Saturday
function reportWeek(weeksBack) {
  const now = new Date();
  const day = (offset) => localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - weeksBack * 7 + offset));
  return { start: day(0), end: day(6) };
}

// Weight x reps for every finished set. Workouts saved before reps were tracked use an estimate.
const REPS_ESTIMATE = { compound: 8, isolation: 10 };
function weightLifted(workouts) {
  let lb = 0, estimated = false;
  workouts.forEach((entry) => entry.exercises.forEach((x) => {
    if (x.id === "assisted-pullup") return; // that weight is help, not weight lifted
    const sets = Array.isArray(x.sets) ? x.sets.filter((s) => s.done) : Array(x.setsDone || 0).fill({ weight: x.weight });
    sets.forEach((s) => {
      if (!(s.weight > 0)) return;
      if (!(s.reps > 0)) estimated = true;
      lb += s.weight * (s.reps || REPS_ESTIMATE[x.type] || 8);
    });
  }));
  return { lb: Math.round(lb), estimated };
}

function bodyWeightLine(weights, week) {
  const i = weights.findLastIndex((w) => w.date >= week.start && w.date <= week.end);
  if (i < 0) return `Not entered this week. <a href="#workout">Add it on the Workout tab</a>`;
  const now = weights[i], before = weights[i - 1];
  if (!before) return `<strong>${weightText(now.lb)}</strong>, your first entry`;
  const change = round1(now.lb - before.lb);
  const text = change === 0 ? "no change" : `${change > 0 ? "up" : "down"} ${weightText(Math.abs(change))}`;
  return `<strong>${weightText(now.lb)}</strong>, ${text} since ${dayLabel(before.date)}`;
}

function drawWeeklyReport(list) {
  const el = document.getElementById("weekly-report");
  if (!el) return;
  const body = loadBody();
  const weights = bodyWeights(body);
  const week = reportWeek(reportWeeksBack);
  const days = list.map((e) => localDay(new Date(e.doneAt)));
  const workouts = list.filter((e, i) => days[i] >= week.start && days[i] <= week.end);
  const sets = workouts.reduce((n, e) => n + e.exercises.reduce((m, x) => m + (x.setsDone || 0), 0), 0);
  const { lb: lifted, estimated } = weightLifted(workouts);
  const earliest = [...days, ...weights.map((w) => w.date)].sort()[0];

  el.innerHTML = `
    <div class="report-head">
      <div>
        <h2 id="report-title">Weekly report</h2>
        <p class="muted" aria-live="polite">${reportWeeksBack === 0 ? "This week, " : ""}${dayLabel(week.start)} – ${dayLabel(week.end)}</p>
      </div>
      <div class="report-nav">
        <button type="button" data-step="1" aria-label="Earlier week" ${earliest && earliest < week.start ? "" : "disabled"}>‹</button>
        <button type="button" data-step="-1" aria-label="Later week" ${reportWeeksBack > 0 ? "" : "disabled"}>›</button>
      </div>
    </div>
    <dl class="report-list">
      <div><dt>Workouts</dt><dd><strong>${workouts.length}</strong></dd></div>
      <div><dt>Sets completed</dt><dd><strong>${sets}</strong></dd></div>
      <div><dt>Weight lifted${estimated ? "*" : ""}</dt><dd>${lifted > 0 ? `<strong>${estimated ? "about " : ""}${lifted.toLocaleString()} lb</strong> (${Math.round(lifted * LB_TO_KG).toLocaleString()} kg)` : "<strong>0 lb</strong>"}</dd></div>
      <div><dt>Body weight</dt><dd>${bodyWeightLine(weights, week)}</dd></div>
      ${body.height?.in > 0 ? `<div><dt>Height</dt><dd>${heightText(body.height.in)}</dd></div>` : ""}
    </dl>
    <p class="muted small">${estimated ? "*Some workouts were saved before reps were tracked, so this is an estimate." : "Weight lifted is the weight × reps of every finished set."}</p>`;

  el.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => {
    reportWeeksBack = Math.max(0, reportWeeksBack + Number(b.dataset.step));
    drawWeeklyReport(list);
    const same = el.querySelector(`[data-step="${b.dataset.step}"]`);
    (same.disabled ? el.querySelector("[data-step]:not(:disabled)") : same)?.focus();
  }));
}
