// Day 1 Fitness - Workout tab: builds a beginner plan from the confirmed equipment.
// Rules (chosen with the project owner):
//   - About 1 hour per workout.
//   - Compound (multi-joint) lifts first, then isolation (single-joint) exercises.
//   - Compound: 3 sets of 8-10 reps, rest 2-3 min. Isolation: 3 sets of 10-15 reps, rest 60-90 sec.
//   - The person picks 2, 3 or 4 days a week. 2-3 days: full body (Day A / Day B). 4 days: upper / lower.

const TYPES = {
  compound: { label: "Compound", sets: 3, reps: "8–10", rest: "2–3 min", restSeconds: 150, minutes: 10 },
  isolation: { label: "Isolation", sets: 3, reps: "10–15", rest: "60–90 sec", restSeconds: 75, minutes: 7 },
};
const WORKOUT_MINUTES = 60;

// ===== Exercise library =====
// needs: groups of equipment; you need at least one item from EVERY group. [] = no equipment.
// card: the how-to card title in howto.js. weight: whether to show the weight log.
const EXERCISES = {
  "back-squat": { card: "Barbell Back Squat", type: "compound", needs: [["Squat / Power Rack", "Squat Rack"], ["Barbells", "Barbell"]], weight: true },
  "smith-squat": { card: "Smith Machine Squat", type: "compound", needs: [["Smith Machine"]], weight: true },
  "leg-press": { card: "Leg Press", type: "compound", needs: [["Leg Press"]], weight: true },
  "goblet-squat": { card: "Goblet Squat", type: "compound", needs: [["Kettlebells", "Dumbbells", "Adjustable Dumbbells"]], weight: true },
  "med-ball-squat": { card: "Medicine Ball Squat to Press", type: "compound", needs: [["Medicine Balls", "Medicine Ball"]], weight: true },
  "banded-squat": { card: "Banded Squat", type: "compound", needs: [["Mini Loop Bands"]], weight: false },
  "ball-squat": { card: "Ball Wall Squat", type: "compound", needs: [["Stability Ball"]], weight: false },
  "bw-squat": { card: "Bodyweight Squat", type: "compound", needs: [], weight: false },
  "deadlift": { card: "Barbell Deadlift", type: "compound", needs: [["Barbells", "Barbell"]], weight: true },
  "step-up": { card: "Step-Up", type: "compound", needs: [["Sturdy Chair or Step"]], weight: false },
  "lunge": { card: "Reverse Lunge", type: "compound", needs: [], weight: false },
  "db-bench": { card: "Dumbbell Bench Press", type: "compound", needs: [["Flat Bench", "Adjustable Bench"], ["Dumbbells", "Adjustable Dumbbells"]], weight: true },
  "incline-press": { card: "Incline Dumbbell Press", type: "compound", needs: [["Adjustable Bench"], ["Dumbbells", "Adjustable Dumbbells"]], weight: true },
  "chest-press": { card: "Machine Chest Press", type: "compound", needs: [["Chest Press Machine"]], weight: true },
  "cable-press": { card: "Standing Cable Chest Press", type: "compound", needs: [["Functional Trainer", "Cable Crossover"]], weight: true },
  "push-up": { card: "Push-Up", type: "compound", needs: [], weight: false },
  "shoulder-press": { card: "Machine Shoulder Press", type: "compound", needs: [["Shoulder Press Machine"]], weight: true },
  "db-press": { card: "Dumbbell Shoulder Press", type: "compound", needs: [["Dumbbells", "Adjustable Dumbbells"]], weight: true },
  "lat-pulldown": { card: "Lat Pulldown", type: "compound", needs: [["Lat Pulldown"]], weight: true },
  "cable-row": { card: "Seated Cable Row", type: "compound", needs: [["Seated Cable Row"]], weight: true },
  "assisted-pullup": { card: "Assisted Pull-Up", type: "compound", needs: [["Assisted Pull-Up / Dip Machine"]], weight: true },
  "pull-up": { card: "Pull-Up", type: "compound", needs: [["Pull-Up / Dip Station", "Doorway Pull-Up Bar"]], weight: false },
  "trx-row": { card: "Suspension Trainer Row", type: "compound", needs: [["Suspension Trainer (TRX)"]], weight: false },
  "glute-bridge": { card: "Glute Bridge", type: "isolation", needs: [], weight: false },
  "leg-extension": { card: "Leg Extension", type: "isolation", needs: [["Leg Extension Machine"]], weight: true },
  "leg-curl": { card: "Seated Leg Curl", type: "isolation", needs: [["Leg Curl Machine"]], weight: true },
  "hip-machine": { card: "Hip Abductor / Adductor", type: "isolation", needs: [["Hip Abductor / Adductor Machine"]], weight: true },
  "calf-raise": { card: "Standing Calf Raise", type: "isolation", needs: [["Calf Raise Machine"]], weight: true },
  "db-curl": { card: "Dumbbell Curl", type: "isolation", needs: [["Dumbbells", "Adjustable Dumbbells"]], weight: true },
  "ez-curl": { card: "EZ Bar Curl", type: "isolation", needs: [["EZ Curl Bar"]], weight: true },
  "machine-curl": { card: "Machine Bicep Curl", type: "isolation", needs: [["Bicep Curl Machine"]], weight: true },
  "band-curl": { card: "Band Bicep Curl", type: "isolation", needs: [["Resistance Bands"]], weight: false },
  "pushdown": { card: "Cable Tricep Pushdown", type: "isolation", needs: [["Cable Crossover", "Functional Trainer"]], weight: true },
  "pec-deck": { card: "Pec Deck Fly", type: "isolation", needs: [["Pec Deck / Chest Fly Machine"]], weight: true },
  "front-raise": { card: "Plate Front Raise", type: "isolation", needs: [["Weight Plates"]], weight: true },
  "plank": { card: "Plank", type: "isolation", needs: [], weight: false },
  "superman": { card: "Superman", type: "isolation", needs: [], weight: false },
};

// ===== Movement slots: what each day trains, best choice first =====
const SLOTS = {
  squat: ["back-squat", "smith-squat", "leg-press", "goblet-squat", "med-ball-squat", "banded-squat", "ball-squat", "bw-squat"],
  squatAlt: ["leg-press", "goblet-squat", "smith-squat", "back-squat", "med-ball-squat", "banded-squat", "ball-squat", "bw-squat"],
  hinge: ["deadlift", "glute-bridge"],
  singleLeg: ["step-up", "lunge"],
  push: ["db-bench", "chest-press", "cable-press", "incline-press", "push-up"],
  pushAlt: ["incline-press", "chest-press", "db-bench", "cable-press", "push-up"],
  press: ["shoulder-press", "db-press"],
  row: ["cable-row", "trx-row", "lat-pulldown", "assisted-pullup", "pull-up", "superman"],
  pulldown: ["lat-pulldown", "assisted-pullup", "pull-up", "trx-row", "cable-row", "superman"],
  legIso: ["leg-extension", "leg-curl", "glute-bridge"],
  hamIso: ["leg-curl", "glute-bridge"],
  quadIso: ["leg-extension"],
  hipIso: ["hip-machine", "glute-bridge"],
  calves: ["calf-raise"],
  biceps: ["db-curl", "ez-curl", "machine-curl", "band-curl"],
  triceps: ["pushdown"],
  chestIso: ["pec-deck"],
  shoulderIso: ["front-raise"],
  core: ["plank"],
  back: ["superman"],
};

const DAY_TEMPLATES = {
  // extra: what to add if the person is short on equipment and there is time left (same body area only)
  fullA: { name: "Full Body A", compound: ["squat", "push", "row"], isolation: ["legIso", "biceps", "triceps", "core"],
    extra: { compound: ["singleLeg", "press", "pulldown"], isolation: ["back", "calves", "shoulderIso", "hipIso"] } },
  fullB: { name: "Full Body B", compound: ["hinge", "press", "pulldown"], isolation: ["hamIso", "chestIso", "biceps", "core"],
    extra: { compound: ["squat", "singleLeg", "push", "row"], isolation: ["back", "calves", "triceps", "legIso"] } },
  upperA: { name: "Upper Body A", compound: ["push", "row", "press"], isolation: ["chestIso", "biceps", "triceps", "core"],
    extra: { compound: ["pulldown"], isolation: ["shoulderIso", "back"] } },
  upperB: { name: "Upper Body B", compound: ["pulldown", "pushAlt", "press"], isolation: ["shoulderIso", "biceps", "triceps", "back"],
    extra: { compound: ["row"], isolation: ["chestIso", "core"] } },
  lowerA: { name: "Lower Body A", compound: ["squat", "hinge", "singleLeg"], isolation: ["quadIso", "hamIso", "calves", "core"],
    extra: { compound: [], isolation: ["hipIso", "legIso", "back"] } },
  lowerB: { name: "Lower Body B", compound: ["squatAlt", "singleLeg", "hinge"], isolation: ["hipIso", "hamIso", "calves", "core"],
    extra: { compound: [], isolation: ["quadIso", "legIso", "back"] } },
};
const WEEK_PLANS = {
  2: ["fullA", "fullB"],
  3: ["fullA", "fullB", "fullA"],
  4: ["upperA", "lowerA", "upperB", "lowerB"],
};
// If the equipment for a compound slot is missing, try these instead
const FALLBACK = {
  hinge: ["singleLeg", "squat"],
  squatAlt: ["squat"],
  pushAlt: ["push"],
  press: ["push"],
  pulldown: ["row"],
  row: ["pulldown"],
};
// Slots that train the same movement count as one (so a day never gets two squats)
const SLOT_GROUP = { squatAlt: "squat", pushAlt: "push" };
const groupOf = (slot) => SLOT_GROUP[slot] || slot;

// ===== Build the plan =====
const eqKey = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/s$/, "");

function canDo(id, owned) {
  return EXERCISES[id].needs.every((group) => group.some((name) => owned.has(eqKey(name))));
}

function buildDay(templateId, owned) {
  const template = DAY_TEMPLATES[templateId];
  const used = new Set();       // exercises already in this day
  const usedSlots = new Set();  // muscle groups already trained (so there aren't two bicep exercises)
  const exercises = [];
  let minutes = 0;

  // The first exercise in a slot that the person has equipment for and that fits the type
  const pick = (slot, type) =>
    SLOTS[slot].find((id) => !used.has(id) && EXERCISES[id].type === type && canDo(id, owned));

  const add = (slot, type, { fallback = true } = {}) => {
    if (minutes + TYPES[type].minutes > WORKOUT_MINUTES) return false;
    const slots = [slot, ...(fallback ? FALLBACK[slot] || [] : [])];
    for (const s of slots) {
      if (usedSlots.has(groupOf(s))) continue;
      const id = pick(s, type);
      if (!id) continue;
      used.add(id);
      usedSlots.add(groupOf(s));
      exercises.push(id);
      minutes += TYPES[type].minutes;
      return true;
    }
    return false;
  };

  template.compound.forEach((slot) => add(slot, "compound"));
  template.isolation.forEach((slot) => add(slot, "isolation"));

  // Short on equipment? Fill the leftover time (without repeating a muscle group)
  template.extra.compound.forEach((slot) => {
    if (minutes <= WORKOUT_MINUTES - 15) add(slot, "compound", { fallback: false });
  });
  template.extra.isolation.forEach((slot) => add(slot, "isolation", { fallback: false }));

  // Compound lifts always come first
  exercises.sort((a, b) => (EXERCISES[a].type === "compound" ? 0 : 1) - (EXERCISES[b].type === "compound" ? 0 : 1));
  return { templateId, name: template.name, exercises, minutes };
}

function buildWeek(daysPerWeek, equipmentNames) {
  const owned = new Set(equipmentNames.map(eqKey));
  return WEEK_PLANS[daysPerWeek].map((templateId) => buildDay(templateId, owned));
}

// ===== Saved settings (this browser only) =====
const W_KEY = "day1-workout";
let wPrefs = { days: 3, day: 0, weights: {} };
try { wPrefs = { ...wPrefs, ...JSON.parse(localStorage.getItem(W_KEY) || "{}") }; } catch (e) {}
function saveWorkoutPrefs() {
  try { localStorage.setItem(W_KEY, JSON.stringify(wPrefs)); } catch (e) {}
  if (typeof queueSettingsSync === "function") queueSettingsSync(); // copy to the account, if signed in
}

let finishMessage = ""; // shown after a workout is saved

// Which sets are ticked, per day, for this visit
const setsDone = {};

// ===== Render =====
const planEl = document.getElementById("workout-plan");
let currentWeek = [];

function renderWorkoutPlan(equipmentNames, place) {
  currentWeek = buildWeek(wPrefs.days, equipmentNames);
  if (wPrefs.day >= currentWeek.length) wPrefs.day = 0;
  const day = currentWeek[wPrefs.day];

  const compound = day.exercises.filter((id) => EXERCISES[id].type === "compound");
  const isolation = day.exercises.filter((id) => EXERCISES[id].type === "isolation");
  const totalSets = day.exercises.length * 3;
  const doneKey = `${wPrefs.days}-${wPrefs.day}`;
  const done = (setsDone[doneKey] ||= new Set());

  planEl.innerHTML = `
    <div class="page-intro">
      <span class="step">Step 3 · ${place === "home" ? "Home Gym" : "Commercial Gym"}</span>
      <h1 class="headline" id="workout-heading" tabindex="-1">Your workout</h1>
      <p class="subhead">Built from the ${equipmentNames.length} pieces of equipment you confirmed.</p>
    </div>

    <div class="plan-controls">
      <div class="segmented" role="radiogroup" aria-label="Workouts per week">
        <span class="segmented-label">Days a week</span>
        ${[2, 3, 4].map((n) => `<button type="button" role="radio" aria-checked="${n === wPrefs.days}" data-days="${n}">${n}</button>`).join("")}
      </div>
      <div class="day-tabs" role="tablist" aria-label="Workout days">
        ${currentWeek.map((d, i) => `<button type="button" role="tab" aria-selected="${i === wPrefs.day}" data-day="${i}">
          <span class="day-num">Day ${i + 1}</span><span class="day-name">${d.name}</span></button>`).join("")}
      </div>
    </div>

    <div class="plan-summary">
      <div><strong>${day.name}</strong> · about ${day.minutes} min · ${day.exercises.length} exercises</div>
      <div class="progress" aria-label="Sets done">
        <div class="progress-bar"><span style="width:${totalSets ? (done.size / totalSets) * 100 : 0}%"></span></div>
        <span class="progress-text" id="progress-text">${done.size} of ${totalSets} sets done</span>
      </div>
      ${day.minutes < 45 ? `<p class="plan-note">This day is shorter because some exercises need equipment you don't have.${wPrefs.days === 4 ? " Try 2 or 3 days a week of full-body workouts for a fuller hour." : ""}</p>` : ""}
    </div>

    ${section("Compound lifts", "Big moves that use several muscles. Do these first while you're fresh.", compound, 0, done)}
    ${section("Isolation exercises", "Smaller moves that focus on one muscle.", isolation, compound.length, done)}

    <div class="plan-footer">
      <button type="button" class="btn btn-block" id="finish-workout">Finish &amp; save workout</button>
      <p class="status" id="finish-status" role="status">${finishMessage}</p>
      <button type="button" class="btn btn-outline" id="reset-sets">Start this workout over</button>
      <p class="muted small">New to lifting? Start light: pick a weight you could lift a few more times than the reps listed. Add a little weight when all 3 sets feel easy.</p>
    </div>`;

  wireWorkout(equipmentNames, place);
}

function section(title, blurb, ids, offset, done) {
  if (!ids.length) return "";
  const type = TYPES[EXERCISES[ids[0]].type];
  return `<section class="plan-section" aria-label="${title}">
    <div class="plan-section-head">
      <h2>${title}</h2>
      <span class="rest-pill">Rest ${type.rest}</span>
    </div>
    <p class="muted">${blurb}</p>
    <ol class="exercise-list" start="${offset + 1}">
      ${ids.map((id, i) => exerciseCard(id, offset + i, done)).join("")}
    </ol>
  </section>`;
}

function exerciseCard(id, index, done) {
  const ex = EXERCISES[id];
  const type = TYPES[ex.type];
  const sets = Array.from({ length: type.sets }, (_, s) => {
    const key = `${id}:${s}`;
    return `<button type="button" class="set-btn" aria-pressed="${done.has(key)}" data-set="${key}" data-rest="${type.restSeconds}">Set ${s + 1}</button>`;
  }).join("");
  const weight = ex.weight ? `
    <label class="weight-log">
      <span>Weight used</span>
      <input type="number" inputmode="decimal" min="0" max="2000" step="any" id="weight-${id}" data-weight="${id}"
             value="${wPrefs.weights[id] ?? ""}" placeholder="0">
      <span class="muted">lb</span>
    </label>` : `<p class="muted small">Bodyweight: no weight to log.</p>`;

  return `<li class="exercise-card">
    <div class="exercise-head">
      <span class="exercise-num" aria-hidden="true">${index + 1}</span>
      <div>
        <h3>${ex.card}</h3>
        <p class="exercise-meta"><span class="type-tag type-${ex.type}">${type.label}</span> ${type.sets} sets × ${type.reps} reps · rest ${type.rest}</p>
      </div>
    </div>
    <div class="set-row" role="group" aria-label="Sets for ${ex.card}">${sets}</div>
    ${weight}
    <details class="howto-details" data-card="${ex.card}">
      <summary>How to do it</summary>
    </details>
  </li>`;
}

function wireWorkout(equipmentNames, place) {
  const rerender = () => renderWorkoutPlan(equipmentNames, place);

  planEl.querySelectorAll("[data-days]").forEach((b) => b.addEventListener("click", () => {
    wPrefs.days = Number(b.dataset.days);
    wPrefs.day = 0;
    saveWorkoutPrefs();
    rerender();
  }));
  planEl.querySelectorAll("[data-day]").forEach((b) => b.addEventListener("click", () => {
    wPrefs.day = Number(b.dataset.day);
    saveWorkoutPrefs();
    stopRest();
    rerender();
  }));

  const doneKey = `${wPrefs.days}-${wPrefs.day}`;
  const done = setsDone[doneKey];
  const totalSets = planEl.querySelectorAll(".set-btn").length;
  const updateProgress = () => {
    planEl.querySelector(".progress-bar span").style.width = `${totalSets ? (done.size / totalSets) * 100 : 0}%`;
    document.getElementById("progress-text").textContent =
      done.size === totalSets && totalSets ? "Workout complete. Nice work!" : `${done.size} of ${totalSets} sets done`;
  };
  updateProgress();

  planEl.querySelectorAll(".set-btn").forEach((b) => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    if (on) done.add(b.dataset.set); else done.delete(b.dataset.set);
    if (finishMessage) { finishMessage = ""; document.getElementById("finish-status").textContent = ""; }
    updateProgress();
    if (on && done.size < totalSets) startRest(Number(b.dataset.rest));
    else stopRest();
  }));

  planEl.querySelectorAll("[data-weight]").forEach((input) => input.addEventListener("change", () => {
    const value = input.value.trim();
    if (value === "") delete wPrefs.weights[input.dataset.weight];
    else wPrefs.weights[input.dataset.weight] = Math.max(0, Math.min(2000, Number(value) || 0));
    saveWorkoutPrefs();
  }));

  // Build each how-to card only when it's opened
  planEl.querySelectorAll(".howto-details").forEach((d) => d.addEventListener("toggle", () => {
    if (d.open && !d.querySelector(".howto-card")) {
      const card = HOWTO_BY_TITLE.get(d.dataset.card);
      if (card) d.appendChild(renderHowTo(card));
    }
  }));

  document.getElementById("reset-sets").addEventListener("click", () => {
    done.clear();
    finishMessage = "";
    stopRest();
    rerender();
  });

  // Save this workout to the History tab (the account if signed in, otherwise this device)
  document.getElementById("finish-workout").addEventListener("click", async (e) => {
    const status = document.getElementById("finish-status");
    if (done.size === 0) {
      status.textContent = "Tick off at least one set before saving.";
      return;
    }
    const day = currentWeek[wPrefs.day];
    const entry = {
      doneAt: new Date().toISOString(),
      gymType: place,
      dayName: day.name,
      daysPerWeek: wPrefs.days,
      minutes: day.minutes,
      exercises: day.exercises.map((id) => ({
        id,
        name: EXERCISES[id].card,
        type: EXERCISES[id].type,
        setsDone: [...done].filter((k) => k.startsWith(`${id}:`)).length,
        setsTotal: TYPES[EXERCISES[id].type].sets,
        weight: EXERCISES[id].weight ? Number(wPrefs.weights[id]) || 0 : 0,
      })),
    };
    e.currentTarget.disabled = true;
    status.textContent = "Saving…";
    try {
      const where = await addWorkoutHistory(entry);
      done.clear();
      stopRest();
      finishMessage = where === "account"
        ? `Saved to your account. <a href="#history">See your history</a>`
        : `Saved on this device. <a href="#history">See your history</a>`;
      rerender();
    } catch (err) {
      e.currentTarget.disabled = false;
      status.textContent = "Couldn't save. Check your internet connection and try again.";
    }
  });
}

// ===== Rest timer =====
const timerEl = document.getElementById("rest-timer");
const timerTime = document.getElementById("rest-time");
const timerLabel = document.getElementById("rest-label");
let restEnd = 0;
let restTick = null;

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function startRest(seconds) {
  restEnd = Date.now() + seconds * 1000;
  timerEl.hidden = false;
  timerEl.classList.remove("done");
  timerLabel.textContent = "Rest";
  clearInterval(restTick);
  restTick = setInterval(tickRest, 250);
  tickRest();
}

function tickRest() {
  const left = (restEnd - Date.now()) / 1000;
  timerTime.textContent = formatTime(left);
  if (left <= 0) {
    clearInterval(restTick);
    timerEl.classList.add("done");
    timerLabel.textContent = "Rest's over. Next set!";
    timerTime.textContent = "0:00";
    navigator.vibrate?.([200, 100, 200]);
  }
}

function stopRest() {
  clearInterval(restTick);
  timerEl.hidden = true;
}

document.getElementById("rest-minus").addEventListener("click", () => {
  restEnd = Math.max(Date.now(), restEnd - 15000);
  tickRest();
});
document.getElementById("rest-plus").addEventListener("click", () => {
  if (timerEl.classList.contains("done")) startRest(15);
  else { restEnd += 15000; tickRest(); }
});
document.getElementById("rest-skip").addEventListener("click", stopRest);
