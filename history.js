// Day 1 Fitness - History tab: finished workouts and a progress chart per exercise.
// Signed in: saved to the person's account (Supabase table "workouts").
// Not signed in: saved on this device, and moved into the account when they sign up or log in.

const LOCAL_HISTORY_KEY = "day1-history";

function loadLocalHistory() {
  try { return JSON.parse(localStorage.getItem(LOCAL_HISTORY_KEY)) || []; } catch (e) { return []; }
}
function saveLocalHistory(list) {
  try { localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(list)); } catch (e) {}
}

const toRow = (e) => ({
  done_at: e.doneAt, gym_type: e.gymType, day_name: e.dayName,
  days_per_week: e.daysPerWeek, minutes: e.minutes, exercises: e.exercises,
});
const fromRow = (r) => ({
  id: r.id, doneAt: r.done_at, gymType: r.gym_type, dayName: r.day_name,
  daysPerWeek: r.days_per_week, minutes: r.minutes, exercises: r.exercises || [],
});

async function listWorkoutHistory() {
  if (currentUser) {
    const { data, error } = await sb.from("workouts").select("*").order("done_at", { ascending: false }).limit(500);
    if (error) throw error;
    return data.map(fromRow);
  }
  return loadLocalHistory().sort((a, b) => b.doneAt.localeCompare(a.doneAt));
}

async function addWorkoutHistory(entry) {
  if (currentUser) {
    const { error } = await sb.from("workouts").insert(toRow(entry));
    if (error) throw error;
    return "account";
  }
  const list = loadLocalHistory();
  list.push({ ...entry, id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
  saveLocalHistory(list);
  return "device";
}

async function removeWorkoutHistory(id) {
  if (currentUser && !String(id).startsWith("local-")) {
    const { error } = await sb.from("workouts").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  saveLocalHistory(loadLocalHistory().filter((e) => e.id !== id));
}

// Workouts done before signing up move into the account
async function migrateLocalHistory() {
  const local = loadLocalHistory();
  if (!local.length || !currentUser) return;
  const { error } = await sb.from("workouts").insert(local.map(toRow));
  if (!error) saveLocalHistory([]);
}

// ===== Render =====
const historyEl = document.getElementById("history-content");
let chartExercise = null;
let historyMessage = ""; // shown once after a workout is saved
let historyCache = [];

const fmtDate = (iso, opts = { month: "short", day: "numeric" }) => new Date(iso).toLocaleDateString(undefined, opts);
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function renderHistory() {
  historyEl.innerHTML = `<p class="muted center">Loading your history…</p>`;
  try {
    historyCache = await listWorkoutHistory();
  } catch (e) {
    historyEl.innerHTML = `<div class="empty-state"><h1 class="headline" tabindex="-1">Your history</h1>
      <p class="subhead">Couldn't load your history. Check your internet connection and try again.</p>
      <button type="button" class="btn" id="history-retry">Try again</button></div>`;
    document.getElementById("history-retry").addEventListener("click", renderHistory);
    return;
  }

  const list = historyCache;
  const saved = historyMessage ? `<p class="saved-note" role="status">✓ ${historyMessage}</p>` : "";
  historyMessage = "";
  const guestBanner = !currentUser && accountsAvailable
    ? `<div class="note" role="note"><p><strong>Saved on this device only.</strong> <a href="#account">Create a free account</a> to keep your history on any phone or computer.</p></div>`
    : "";

  const report = `<section class="panel report-panel" id="weekly-report" aria-labelledby="report-title"></section>`;

  if (!list.length) {
    historyEl.innerHTML = `
      <div class="page-intro"><span class="step">Progress</span><h1 class="headline" tabindex="-1">Your history</h1></div>
      ${guestBanner}
      ${bodyWeights(loadBody()).length ? report : ""}
      <div class="empty-state">
        <h2>No workouts yet</h2>
        <p class="subhead">When you finish a workout, tap <strong>Finish &amp; save workout</strong> at the bottom of the Workout tab. It will show up here.</p>
        <a class="btn" href="#workout">Go to your workout</a>
      </div>`;
    drawWeeklyReport(list);
    return;
  }

  // Summary numbers
  const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
  const thisWeek = list.filter((e) => new Date(e.doneAt).getTime() >= weekAgo).length;
  const totalSets = list.reduce((n, e) => n + e.exercises.reduce((m, x) => m + (x.setsDone || 0), 0), 0);

  // Exercises that have a logged weight, for the chart picker
  const charted = new Map();
  [...list].reverse().forEach((e) => e.exercises.forEach((x) => {
    if (x.weight > 0) {
      if (!charted.has(x.id)) charted.set(x.id, { name: x.name, points: [] });
      charted.get(x.id).points.push({ date: e.doneAt, weight: x.weight });
    }
  }));
  if (!charted.has(chartExercise)) chartExercise = [...charted.keys()].sort((a, b) => charted.get(b).points.length - charted.get(a).points.length)[0] || null;

  historyEl.innerHTML = `
    <div class="page-intro"><span class="step">Progress</span><h1 class="headline" tabindex="-1">Your history</h1></div>
    ${saved}
    ${guestBanner}
    ${report}
    <div class="stat-row">
      <div class="stat"><span class="stat-num">${list.length}</span><span class="stat-label">workouts done</span></div>
      <div class="stat"><span class="stat-num">${thisWeek}</span><span class="stat-label">in the last 7 days</span></div>
      <div class="stat"><span class="stat-num">${totalSets}</span><span class="stat-label">sets completed</span></div>
    </div>

    <section class="panel chart-panel" aria-labelledby="chart-title">
      <div class="chart-head">
        <h2 id="chart-title">Lifting progress</h2>
        ${charted.size ? `<label class="chart-pick"><span class="visually-hidden">Exercise</span>
          <select id="chart-exercise">${[...charted].map(([id, c]) => `<option value="${id}" ${id === chartExercise ? "selected" : ""}>${escH(c.name)}</option>`).join("")}</select></label>` : ""}
      </div>
      <div id="chart-area"></div>
    </section>

    <section class="history-list-section" aria-labelledby="past-title">
      <h2 id="past-title">Past workouts</h2>
      <ol class="history-list">${list.map(historyItem).join("")}</ol>
    </section>`;

  drawWeeklyReport(list);

  const area = document.getElementById("chart-area");
  const draw = () => drawProgressChart(area, chartExercise ? charted.get(chartExercise) : null);
  draw();
  document.getElementById("chart-exercise")?.addEventListener("change", (e) => { chartExercise = e.target.value; draw(); });

  historyEl.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", async () => {
    if (b.dataset.confirm !== "yes") {
      b.dataset.confirm = "yes";
      b.textContent = "Tap again to delete";
      return;
    }
    b.disabled = true;
    try { await removeWorkoutHistory(b.dataset.remove); } catch (e) {}
    renderHistory();
  }));
}

function historyItem(e) {
  const sets = e.exercises.reduce((n, x) => n + (x.setsDone || 0), 0);
  const total = e.exercises.reduce((n, x) => n + (x.setsTotal || 0), 0);
  return `<li class="history-item">
    <div class="history-top">
      <div>
        <p class="history-date">${fmtDate(e.doneAt, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</p>
        <h3>${escH(e.dayName)}</h3>
        <p class="muted small">${e.gymType === "home" ? "Home gym" : "Commercial gym"} · ${sets} of ${total} sets</p>
      </div>
      <button type="button" class="link-btn" data-remove="${escH(e.id)}">Delete</button>
    </div>
    <ul class="history-exercises">
      ${e.exercises.map((x) => `<li><span>${escH(x.name)}</span><span class="muted">${x.setsDone}/${x.setsTotal} sets${setWeightsText(x)}</span></li>`).join("")}
    </ul>
  </li>`;
}

// "45 lb × 12, 50 lb × 8 (20.4–22.7 kg)" for the sets that were done.
// Older saved workouts have weights without reps, or one weight for the whole exercise.
function setWeightsText(x) {
  const sets = Array.isArray(x.sets) ? x.sets.filter((s) => s.done) : x.weight > 0 ? [{ weight: x.weight }] : [];
  const weights = sets.map((s) => s.weight).filter((w) => w > 0);
  if (!weights.length) {
    const reps = sets.map((s) => s.reps).filter((r) => r > 0);
    return reps.length ? ` · ${reps.join(", ")} ${x.timed ? "sec" : "reps"}` : "";
  }
  const lo = Math.min(...weights), hi = Math.max(...weights);
  const kg = lo === hi ? `${lbToKg(lo)} kg` : `${lbToKg(lo)}–${lbToKg(hi)} kg`;
  return ` · ${sets.map((s) => `${s.weight} lb${s.reps > 0 ? ` × ${s.reps}` : ""}`).join(", ")} (${kg})`;
}

// ===== Progress chart: one line, heaviest set per workout for one exercise =====
function drawProgressChart(area, series) {
  if (!series || series.points.length < 2) {
    area.innerHTML = `<p class="muted chart-empty">${series
      ? `Log a weight for ${escH(series.name)} in one more workout to see your progress line.`
      : "Type the weight you used in the Workout tab, then finish and save. Your progress shows up here after two workouts."}</p>`;
    return;
  }

  const pts = series.points;
  const W = Math.max(280, area.clientWidth || 600), H = 220;
  const m = { top: 18, right: 58, bottom: 28, left: 40 };
  const weights = pts.map((p) => p.weight);
  let lo = Math.min(...weights), hi = Math.max(...weights);
  if (lo === hi) { lo -= 10; hi += 10; }
  const step = niceStep((hi - lo) / 4);
  lo = Math.max(0, Math.floor(lo / step) * step);
  hi = Math.ceil(hi / step) * step;
  const t0 = new Date(pts[0].date).getTime(), t1 = new Date(pts[pts.length - 1].date).getTime();
  const x = (d) => m.left + ((new Date(d).getTime() - t0) / Math.max(1, t1 - t0)) * (W - m.left - m.right);
  const y = (v) => m.top + (1 - (v - lo) / (hi - lo)) * (H - m.top - m.bottom);

  const ticks = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(v);
  const grid = ticks.map((v) => `<line class="ch-grid" x1="${m.left}" x2="${W - m.right}" y1="${y(v)}" y2="${y(v)}"/>
    <text class="ch-tick" x="${m.left - 8}" y="${y(v) + 4}" text-anchor="end">${+v.toFixed(1)}</text>`).join("");
  const path = pts.map((p, i) => `${i ? "L" : "M"}${x(p.date).toFixed(1)} ${y(p.weight).toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];
  const dots = pts.map((p) => `<circle class="ch-dot" cx="${x(p.date)}" cy="${y(p.weight)}" r="4"/>`).join("");

  area.innerHTML = `
    <div class="chart-wrap">
      <svg class="progress-chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"
           aria-label="${escH(series.name)}: weight went from ${pts[0].weight} lb to ${last.weight} lb over ${pts.length} workouts">
        ${grid}
        <line class="ch-axis" x1="${m.left}" x2="${W - m.right}" y1="${H - m.bottom}" y2="${H - m.bottom}"/>
        <text class="ch-tick" x="${m.left}" y="${H - 8}">${fmtDate(pts[0].date)}</text>
        <text class="ch-tick" x="${W - m.right}" y="${H - 8}" text-anchor="end">${fmtDate(last.date)}</text>
        <path class="ch-line" d="${path}"/>
        ${dots}
        <text class="ch-end" x="${x(last.date) + 8}" y="${y(last.weight) + 4}">${last.weight} lb</text>
        <text class="ch-end-kg" x="${x(last.date) + 8}" y="${y(last.weight) + 17}">${lbToKg(last.weight)} kg</text>
        <line class="ch-cross" id="ch-cross" y1="${m.top}" y2="${H - m.bottom}" visibility="hidden"/>
        <circle class="ch-dot ch-hover" id="ch-hover" r="6" visibility="hidden"/>
        <rect class="ch-hit" x="${m.left}" y="0" width="${W - m.left - m.right}" height="${H}"/>
      </svg>
      <div class="ch-tip" id="ch-tip" hidden></div>
    </div>
    <p class="muted small">${escH(series.name)} · heaviest set each workout, in lb. ${last.weight > pts[0].weight ? `Up ${+(last.weight - pts[0].weight).toFixed(1)} lb (${lbToKg(last.weight - pts[0].weight)} kg) since your first logged workout.` : ""}</p>
    <details class="chart-table">
      <summary>Show as a table</summary>
      <table><thead><tr><th>Date</th><th>Weight (lb)</th><th>Weight (kg)</th></tr></thead>
      <tbody>${pts.map((p) => `<tr><td>${fmtDate(p.date, { month: "short", day: "numeric", year: "numeric" })}</td><td>${p.weight}</td><td>${lbToKg(p.weight)}</td></tr>`).join("")}</tbody></table>
    </details>`;

  // Hover / tap: show the nearest workout's weight
  const svg = area.querySelector("svg");
  const tip = document.getElementById("ch-tip");
  const cross = document.getElementById("ch-cross");
  const hover = document.getElementById("ch-hover");
  const show = (ev) => {
    const box = svg.getBoundingClientRect();
    const px = ((ev.clientX - box.left) / box.width) * W;
    const p = pts.reduce((best, q) => (Math.abs(x(q.date) - px) < Math.abs(x(best.date) - px) ? q : best));
    cross.setAttribute("x1", x(p.date)); cross.setAttribute("x2", x(p.date));
    hover.setAttribute("cx", x(p.date)); hover.setAttribute("cy", y(p.weight));
    cross.setAttribute("visibility", "visible"); hover.setAttribute("visibility", "visible");
    tip.hidden = false;
    tip.innerHTML = `<strong>${p.weight} lb · ${lbToKg(p.weight)} kg</strong><span>${fmtDate(p.date, { weekday: "short", month: "short", day: "numeric" })}</span>`;
    const left = (x(p.date) / W) * box.width;
    tip.style.left = `${Math.min(Math.max(left, 50), box.width - 50)}px`;
    tip.style.top = `${(y(p.weight) / H) * box.height}px`;
  };
  const hide = () => { tip.hidden = true; cross.setAttribute("visibility", "hidden"); hover.setAttribute("visibility", "hidden"); };
  svg.addEventListener("pointermove", show);
  svg.addEventListener("pointerdown", show);
  svg.addEventListener("pointerleave", hide);
}

function niceStep(raw) {
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-9)));
  const n = raw / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pow;
}

// Redraw the chart at the new width when the screen is rotated or resized
let chartResize = null;
let chartWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth === chartWidth) return; // phones fire resize when the address bar hides
  chartWidth = window.innerWidth;
  clearTimeout(chartResize);
  chartResize = setTimeout(() => {
    const area = document.getElementById("chart-area");
    if (area && !document.getElementById("screen-history").hidden && historyCache.length) renderHistory();
  }, 300);
});
