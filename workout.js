// Day 1 Fitness - Workout tab: builds a beginner plan from the confirmed equipment.
// Rules (chosen with the project owner):
//   - About 1 hour per workout.
//   - Compound (multi-joint) lifts first, then isolation (single-joint) exercises.
//   - 3 sets each. Compound: rest 2-3 min. Isolation: rest 60-90 sec.
//   - Weighted sets: 6-10 reps. The weight should feel hard around rep 6-7; at 10+ reps, recommend more weight.
//   - The person picks 2, 3 or 4 days a week. 2-3 days: full body (Day A / Day B). 4 days: upper / lower.

const TYPES = {
  compound: { label: "Compound", sets: 3, rest: "2–3 min", restSeconds: 150, minutes: 10 },
  isolation: { label: "Isolation", sets: 3, rest: "60–90 sec", restSeconds: 75, minutes: 7 },
};
const WORKOUT_MINUTES = 60;
const REPS_UP = 10;  // this many reps or more: recommend more weight
const REPS_LOW = 6;  // fewer than this: the weight is a bit too heavy

// ===== Exercise library =====
// needs: groups of equipment; you need at least one item from EVERY group. [] = no equipment.
// card: the how-to card title in howto.js. weight: whether to show the weight log.
// assist: the weight helps you, so getting stronger means using less. timed: seconds instead of reps.
const EXERCISES = {
  "back-squat": { card: "Barbell Back Squat", type: "compound", needs: [["Squat / Power Rack", "Squat Rack"], ["Barbells", "Barbell"]], weight: true },
  "smith-squat": { card: "Smith Machine Squat", type: "compound", needs: [["Smith Machine"]], weight: true },
  "leg-press": { card: "Leg Press", type: "compound", needs: [["Leg Press"]], weight: true },
  "goblet-squat": { card: "Goblet Squat", type: "compound", needs: [["Kettlebells", "Dumbbells"]], weight: true },
  "bw-squat": { card: "Bodyweight Squat", type: "compound", needs: [], weight: false },
  "deadlift": { card: "Barbell Deadlift", type: "compound", needs: [["Barbells", "Barbell"]], weight: true },
  "lunge": { card: "Reverse Lunge", type: "compound", needs: [], weight: false },
  "db-bench": { card: "Dumbbell Bench Press", type: "compound", needs: [["Flat Bench", "Adjustable Bench"], ["Dumbbells"]], weight: true },
  "incline-press": { card: "Incline Dumbbell Press", type: "compound", needs: [["Adjustable Bench"], ["Dumbbells"]], weight: true },
  "chest-press": { card: "Machine Chest Press", type: "compound", needs: [["Chest Press Machine"]], weight: true },
  "cable-press": { card: "Standing Cable Chest Press", type: "compound", needs: [["Cable Crossover"]], weight: true },
  "push-up": { card: "Push-Up", type: "compound", needs: [], weight: false },
  "shoulder-press": { card: "Machine Shoulder Press", type: "compound", needs: [["Shoulder Press Machine"]], weight: true },
  "db-press": { card: "Dumbbell Shoulder Press", type: "compound", needs: [["Dumbbells"]], weight: true },
  "lat-pulldown": { card: "Lat Pulldown", type: "compound", needs: [["Lat Pulldown"]], weight: true },
  "cable-row": { card: "Seated Cable Row", type: "compound", needs: [["Seated Cable Row"]], weight: true },
  "pull-up": { card: "Pull-Up", type: "compound", needs: [["Pull-Up / Dip Station"]], weight: false },
  "glute-bridge": { card: "Glute Bridge", type: "isolation", needs: [], weight: false },
  "leg-extension": { card: "Leg Extension", type: "isolation", needs: [["Leg Extension Machine"]], weight: true },
  "hip-machine": { card: "Hip Abductor / Adductor", type: "isolation", needs: [["Hip Abductor / Adductor Machine"]], weight: true },
  "calf-raise": { card: "Standing Calf Raise", type: "isolation", needs: [["Calf Raise Machine"]], weight: true },
  "db-curl": { card: "Dumbbell Curl", type: "isolation", needs: [["Dumbbells"]], weight: true },
  "ez-curl": { card: "EZ Bar Curl", type: "isolation", needs: [["EZ Curl Bar"]], weight: true },
  "pushdown": { card: "Cable Tricep Pushdown", type: "isolation", needs: [["Cable Crossover"]], weight: true },
  "pec-deck": { card: "Pec Deck Fly", type: "isolation", needs: [["Pec Deck / Chest Fly Machine"]], weight: true },
  "front-raise": { card: "Plate Front Raise", type: "isolation", needs: [["Weight Plates"]], weight: true },
  "plank": { card: "Plank", type: "isolation", needs: [], weight: false, timed: true },
  "superman": { card: "Superman", type: "isolation", needs: [], weight: false },
};

// ===== Movement slots: what each day trains, best choice first =====
const SLOTS = {
  squat: ["back-squat", "smith-squat", "leg-press", "goblet-squat", "bw-squat"],
  squatAlt: ["leg-press", "goblet-squat", "smith-squat", "back-squat", "bw-squat"],
  hinge: ["deadlift", "glute-bridge"],
  singleLeg: ["lunge"],
  push: ["db-bench", "chest-press", "cable-press", "incline-press", "push-up"],
  pushAlt: ["incline-press", "chest-press", "db-bench", "cable-press", "push-up"],
  press: ["shoulder-press", "db-press"],
  row: ["cable-row", "lat-pulldown", "pull-up", "superman"],
  pulldown: ["lat-pulldown", "pull-up", "cable-row", "superman"],
  legIso: ["leg-extension", "glute-bridge"],
  hamIso: ["glute-bridge"],
  quadIso: ["leg-extension"],
  hipIso: ["hip-machine", "glute-bridge"],
  calves: ["calf-raise"],
  biceps: ["db-curl", "ez-curl"],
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
// The workout types people can pick. The days of the week cycle through each type's workouts.
const WORKOUT_TYPES = {
  full: { label: "Full body", desc: "Whole body each day (A / B)", cycle: ["fullA", "fullB"] },
  split: { label: "Upper / Lower", desc: "Alternate upper and lower days", cycle: ["upperA", "lowerA", "upperB", "lowerB"] },
  upper: { label: "Upper body only", desc: "Chest, back, shoulders, arms (A / B)", cycle: ["upperA", "upperB"] },
  lower: { label: "Lower body only", desc: "Legs, glutes, core (A / B)", cycle: ["lowerA", "lowerB"] },
};

// ===== Pounds and kilograms (weights are saved in lb; kg is shown alongside) =====
const LB_TO_KG = 0.45359237;
const lbToKg = (lb) => Math.round(lb * LB_TO_KG * 10) / 10;
const kgText = (lb) => (lb > 0 ? `${lbToKg(lb)} kg` : "");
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

function buildWeek(daysPerWeek, equipmentNames, workoutType = "full") {
  const owned = new Set(equipmentNames.map(eqKey));
  const cycle = WORKOUT_TYPES[workoutType].cycle;
  return Array.from({ length: daysPerWeek }, (_, i) => buildDay(cycle[i % cycle.length], owned));
}

// ===== Saved settings (this browser only, plus the account if signed in) =====
// last: the best set of the last saved workout, { exerciseId: { lb, reps } }
// days: 1-7, focus: a WORKOUT_TYPES key, weights: last weight used for each set, { exerciseId: [set1, set2, set3] } in lb
const W_KEY = "day1-workout";
let wPrefs = { days: 3, day: 0, focus: null, weights: {}, last: {} };
try { wPrefs = { ...wPrefs, ...JSON.parse(localStorage.getItem(W_KEY) || "{}") }; } catch (e) {}
normalizeWorkoutPrefs();

// Also used after loading settings from an account
function normalizeWorkoutPrefs() {
  wPrefs.days = Math.min(7, Math.max(1, Math.round(Number(wPrefs.days)) || 3));
  // Older versions had no workout type: 4 days meant the upper/lower split
  if (!WORKOUT_TYPES[wPrefs.focus]) wPrefs.focus = wPrefs.days === 4 ? "split" : "full";
  if (!wPrefs.weights || typeof wPrefs.weights !== "object") wPrefs.weights = {};
  if (!wPrefs.last || typeof wPrefs.last !== "object") wPrefs.last = {};
  // Older versions saved one weight per exercise; now there's one per set
  Object.entries(wPrefs.weights).forEach(([id, w]) => {
    if (!Array.isArray(w)) wPrefs.weights[id] = [w, w, w].map((n) => Number(n) || 0);
  });
}

function saveWorkoutPrefs() {
  try { localStorage.setItem(W_KEY, JSON.stringify(wPrefs)); } catch (e) {}
  if (typeof queueSettingsSync === "function") queueSettingsSync(); // copy to the account, if signed in
}


// ===== The workout in progress: ticked sets, weights and reps, per workout day =====
// Saved on every change, so refreshing or closing the app doesn't lose it.
// Forgotten 12 hours after the last change, so an old workout doesn't show up as today's.
const PROGRESS_KEY = "day1-progress";
const PROGRESS_HOURS = 12;
const setsDone = {};
const sessionWeights = {};
const sessionReps = {};
try {
  const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY));
  if (saved && Date.now() - saved.at < PROGRESS_HOURS * 3600 * 1000) {
    Object.entries(saved.sets).forEach(([key, sets]) => { setsDone[key] = new Set(sets); });
    Object.assign(sessionWeights, saved.weights);
    Object.assign(sessionReps, saved.reps);
  }
} catch (e) {}

function saveProgress() {
  const sets = Object.fromEntries(Object.entries(setsDone).map(([key, done]) => [key, [...done]]));
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({ at: Date.now(), sets, weights: sessionWeights, reps: sessionReps }));
  } catch (e) {}
}

// ===== Weight recommendations =====
const targetText = (ex) => (ex.timed ? "20–40 sec" : ex.weight ? `${REPS_LOW}–${REPS_UP} reps` : "up to 15 reps");

// The weight to try next after a set, or null to stay at the same weight
function suggestWeight(id, lb, reps) {
  const ex = EXERCISES[id];
  if (!ex.weight || !(lb > 0) || !(reps > 0) || (reps >= REPS_LOW && reps < REPS_UP)) return null;
  const step = lb >= 100 ? 10 : 5;
  const next = round1((reps >= REPS_UP) !== !!ex.assist ? lb + step : lb - step);
  return next > 0 ? next : null;
}

// Shown under the sets after one is done
function liftTip(id, lb, reps, isLastSet) {
  const next = suggestWeight(id, lb, reps);
  if (!next) return "";
  const when = isLastSet ? "next time" : "on your next set";
  const why = reps >= REPS_UP
    ? `${reps} reps, great work! Time to make it harder.`
    : `That was a bit too heavy. Aim for at least ${REPS_LOW} reps.`;
  return `${why} Try ${weightText(next)} ${when}.`;
}

// Shown above the sets, from the last saved workout
function lastTimeText(id) {
  const lb = Number(wPrefs.last[id]?.lb), reps = Number(wPrefs.last[id]?.reps);
  if (!(lb > 0) || !(reps > 0)) return "";
  const next = suggestWeight(id, lb, reps);
  return `Last time: ${round1(lb)} lb × ${reps}. ${next ? `<strong>Try ${weightText(next)} today.</strong>` : `Stay at this weight until you reach ${REPS_UP} reps.`}`;
}

// ===== Render =====
const planEl = document.getElementById("workout-plan");
let currentWeek = [];

const dayKey = () => `${gymChoice}-${wPrefs.focus}-${wPrefs.days}-${wPrefs.day}`;

function renderWorkoutPlan(equipmentNames, place) {
  currentWeek = buildWeek(wPrefs.days, equipmentNames, wPrefs.focus);
  if (wPrefs.day >= currentWeek.length) wPrefs.day = 0;
  const day = currentWeek[wPrefs.day];

  const compound = day.exercises.filter((id) => EXERCISES[id].type === "compound");
  const isolation = day.exercises.filter((id) => EXERCISES[id].type === "isolation");
  const totalSets = day.exercises.length * 3;
  const done = (setsDone[dayKey()] ||= new Set());
  // If the equipment changed, drop ticks for exercises that are no longer in this workout
  done.forEach((set) => { if (!day.exercises.includes(set.split(":")[0])) done.delete(set); });
  const weights = (sessionWeights[dayKey()] ||= {});
  const reps = (sessionReps[dayKey()] ||= {});
  // Each weighted exercise starts empty: the weight must be typed in for every set.
  // Last time's weight is shown as a grey hint in the box.
  day.exercises.forEach((id) => {
    if (EXERCISES[id].weight && !weights[id]) weights[id] = [0, 0, 0];
    if (!reps[id]) reps[id] = [0, 0, 0];
  });

  const notes = [];
  if (day.minutes < 45) notes.push("This day is shorter because some exercises need equipment you don't have.");
  if (wPrefs.days >= 5) notes.push("That's a lot of days for a beginner. Your muscles get stronger on rest days, so 2 to 4 days a week is a great place to start.");

  planEl.innerHTML = `
    <div class="page-intro">
      <span class="step">Step 3 · ${place === "home" ? "Home Gym" : "Commercial Gym"}</span>
      <h1 class="headline" id="workout-heading" tabindex="-1">Your workout</h1>
      <p class="subhead">Built from the ${equipmentNames.length} pieces of equipment you confirmed.</p>
    </div>

    ${bodyPanel()}

    <div class="plan-controls">
      <div class="plan-control">
        <span class="control-label" id="type-label">Workout type</span>
        <div class="type-grid" role="radiogroup" aria-labelledby="type-label">
          ${Object.entries(WORKOUT_TYPES).map(([key, t]) => `
            <button type="button" role="radio" aria-checked="${key === wPrefs.focus}" data-focus="${key}">
              <span class="type-name">${t.label}</span><span class="type-desc">${t.desc}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="plan-control">
        <span class="control-label" id="days-label">Days a week</span>
        <div class="day-count" role="radiogroup" aria-labelledby="days-label">
          ${[1, 2, 3, 4, 5, 6, 7].map((n) => `<button type="button" role="radio" aria-checked="${n === wPrefs.days}" data-days="${n}" aria-label="${n} day${n === 1 ? "" : "s"} a week">${n}</button>`).join("")}
        </div>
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
      ${notes.map((n) => `<p class="plan-note">${n}</p>`).join("")}
    </div>

    <div class="note start-light" id="start-tip" role="note" ${startTipHidden() ? "hidden" : ""}>
      <svg class="note-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><rect x="11" y="10" width="2" height="7" rx="1" class="note-icon-mark"/><circle cx="12" cy="7" r="1.3" class="note-icon-mark"/></svg>
      <p><strong>Start light to stay safe.</strong> In your first workouts, use a light weight so you can learn each movement and find the weight range that's right for you. This helps you avoid injuries. Once you know your target range, a weight that feels hard around rep 6 or 7 with good form is your goal. Then, increase the weight a little from set to set to increase your strength.</p>
      <button type="button" class="tip-hide" id="start-tip-hide" aria-label="Hide this safety tip">Hide</button>
    </div>
    <button type="button" class="link-btn tip-show" id="start-tip-show" ${startTipHidden() ? "" : "hidden"}>Show safety tip</button>

    ${section("Compound lifts", "Big moves that use several muscles. Do these first while you're fresh.", compound, 0, done, weights, reps)}
    ${section("Isolation exercises", "Smaller moves that focus on one muscle.", isolation, compound.length, done, weights, reps)}

    <div class="plan-footer">
      <button type="button" class="btn btn-block" id="finish-workout">Finish &amp; save workout</button>
      <p class="status" id="finish-status" role="status"></p>
      <button type="button" class="btn btn-outline" id="reset-sets">Start this workout over</button>
      <p class="muted small">When you reach 10 reps, the app will suggest a heavier weight. Weights are in pounds (lb); the kilogram (kg) amount is shown next to each one.</p>
    </div>`;

  wireBodyPanel();
  wireWorkout(equipmentNames, place);
}

// The "start light" tip stays open until the person hides it (remembered on this device)
const START_TIP_KEY = "day1-hide-start-tip";
function startTipHidden() {
  try { return localStorage.getItem(START_TIP_KEY) === "1"; } catch (e) { return false; }
}
function setStartTipHidden(hide) {
  try { hide ? localStorage.setItem(START_TIP_KEY, "1") : localStorage.removeItem(START_TIP_KEY); } catch (e) {}
  document.getElementById("start-tip").hidden = hide;
  document.getElementById("start-tip-show").hidden = !hide;
  document.getElementById(hide ? "start-tip-show" : "start-tip-hide").focus();
}

function section(title, blurb, ids, offset, done, weights, reps) {
  if (!ids.length) return "";
  const type = TYPES[EXERCISES[ids[0]].type];
  return `<section class="plan-section" aria-label="${title}">
    <div class="plan-section-head">
      <h2>${title}</h2>
      <span class="rest-pill">Rest ${type.rest}</span>
    </div>
    <p class="muted">${blurb}</p>
    <ol class="exercise-list" start="${offset + 1}">
      ${ids.map((id, i) => exerciseCard(id, offset + i, done, weights, reps)).join("")}
    </ol>
  </section>`;
}

function exerciseCard(id, index, done, weights, reps) {
  const ex = EXERCISES[id];
  const type = TYPES[ex.type];
  const sets = Array.from({ length: type.sets }, (_, s) => {
    const key = `${id}:${s}`;
    const w = ex.weight ? weights[id][s] : 0;
    const last = suggestWeight(id, Number(wPrefs.last[id]?.lb), Number(wPrefs.last[id]?.reps)) || (wPrefs.weights[id] || [])[s] || 0;
    const unit = ex.timed ? "seconds" : "reps";
    const weightPart = ex.weight
      ? `<span class="set-weight">
           <input type="number" inputmode="decimal" min="0" max="2000" step="any" id="w-${id}-${s}"
                  data-ex="${id}" data-s="${s}" value="${w > 0 ? w : ""}" placeholder="${last > 0 ? last : "0"}"
                  aria-label="Set ${s + 1} weight in pounds${last > 0 ? `, suggested ${last}` : ""}">
           <span class="set-unit">lb <span class="kg" id="kg-${id}-${s}">${w > 0 ? `= ${kgText(w)}` : ""}</span></span>
         </span>`
      : `<span class="set-bw">Bodyweight</span>`;
    return `<div class="set-line">
      <span class="set-label">Set ${s + 1}</span>
      ${weightPart}
      <span class="set-reps">
        <input type="number" inputmode="numeric" min="1" max="600" step="1" id="r-${id}-${s}" data-ex="${id}" data-s="${s}"
               value="${reps[id][s] || ""}" placeholder="0" aria-label="Set ${s + 1} ${unit}">
        <span class="set-unit">${unit}</span>
      </span>
      <button type="button" class="set-btn" aria-pressed="${done.has(key)}" data-set="${key}" data-ex="${id}" data-s="${s}"
              data-rest="${type.restSeconds}" aria-label="Set ${s + 1} done">Done</button>
    </div>`;
  }).join("");

  return `<li class="exercise-card" data-exercise="${id}" tabindex="-1">
    <div class="exercise-head">
      <span class="exercise-num" aria-hidden="true">${index + 1}</span>
      <div>
        <h3>${ex.card}</h3>
        <p class="exercise-meta"><span class="type-tag type-${ex.type}">${type.label}</span> ${type.sets} sets × ${targetText(ex)} · rest ${type.rest}</p>
      </div>
    </div>
    ${lastTimeText(id) ? `<p class="last-time">${lastTimeText(id)}</p>` : ""}
    <div class="set-list" role="group" aria-label="Sets for ${ex.card}">${sets}</div>
    <p class="set-error" id="err-${id}" role="alert"></p>
    <p class="set-tip" id="tip-${id}" role="status"></p>
    <details class="howto-details" data-card="${ex.card}">
      <summary>How to do it</summary>
    </details>
  </li>`;
}

function wireWorkout(equipmentNames, place) {
  const rerender = () => renderWorkoutPlan(equipmentNames, place);

  document.getElementById("start-tip-hide").addEventListener("click", () => setStartTipHidden(true));
  document.getElementById("start-tip-show").addEventListener("click", () => setStartTipHidden(false));

  planEl.querySelectorAll("[data-focus]").forEach((b) => b.addEventListener("click", () => {
    wPrefs.focus = b.dataset.focus;
    wPrefs.day = 0;
    saveWorkoutPrefs();
    stopRest();
    rerender();
  }));
  planEl.querySelectorAll("[data-days]").forEach((b) => b.addEventListener("click", () => {
    wPrefs.days = Number(b.dataset.days);
    wPrefs.day = 0;
    saveWorkoutPrefs();
    stopRest();
    rerender();
  }));
  planEl.querySelectorAll("[data-day]").forEach((b) => b.addEventListener("click", () => {
    wPrefs.day = Number(b.dataset.day);
    saveWorkoutPrefs();
    stopRest();
    rerender();
  }));

  const done = setsDone[dayKey()];
  const weights = sessionWeights[dayKey()];
  const reps = sessionReps[dayKey()];
  const totalSets = planEl.querySelectorAll(".set-btn").length;
  const updateProgress = () => {
    planEl.querySelectorAll(".exercise-card").forEach((card) => card.classList.toggle("complete", isCardComplete(card)));
    planEl.querySelector(".progress-bar span").style.width = `${totalSets ? (done.size / totalSets) * 100 : 0}%`;
    document.getElementById("progress-text").textContent =
      done.size === totalSets && totalSets ? "Workout complete. Nice work!" : `${done.size} of ${totalSets} sets done`;
  };
  updateProgress();

  // Recommend a weight from the most recent finished set of an exercise
  const updateTip = (id) => {
    const s = [2, 1, 0].find((n) => done.has(`${id}:${n}`));
    const tip = document.getElementById(`tip-${id}`);
    if (s === undefined || !EXERCISES[id].weight) { tip.textContent = ""; return; }
    tip.textContent = liftTip(id, weights[id][s], reps[id][s], s === 2);
    const hint = suggestWeight(id, weights[id][s], reps[id][s]) || weights[id][s];
    for (let n = s + 1; n < 3; n++) document.getElementById(`w-${id}-${n}`).placeholder = hint; // hint only; still has to be typed
  };
  planEl.querySelectorAll(".exercise-card").forEach((card) => updateTip(card.dataset.exercise));

  // Clearing the weight or reps of a finished set un-ticks it
  const untickSet = (id, s) => {
    if (!done.delete(`${id}:${s}`)) return;
    planEl.querySelector(`[data-set="${id}:${s}"]`).setAttribute("aria-pressed", "false");
    updateProgress();
  };

  planEl.querySelectorAll(".set-reps input").forEach((input) => input.addEventListener("input", () => {
    const id = input.dataset.ex, s = Number(input.dataset.s);
    const value = Math.floor(Number(input.value)) || 0;
    reps[id][s] = value > 0 && value <= 600 ? value : 0;
    document.getElementById(`err-${id}`).textContent = "";
    if (!reps[id][s]) untickSet(id, s);
    updateTip(id);
    saveProgress();
  }));

  // Typing a weight: show kg, remember it for next time, and hint it in the next sets' boxes
  planEl.querySelectorAll(".set-weight input").forEach((input) => input.addEventListener("input", () => {
    const id = input.dataset.ex, s = Number(input.dataset.s);
    const value = Math.max(0, Math.min(2000, Number(input.value) || 0));
    weights[id][s] = value;
    document.getElementById(`kg-${id}-${s}`).textContent = value > 0 ? `= ${kgText(value)}` : "";
    document.getElementById(`err-${id}`).textContent = "";
    for (let n = s + 1; n < weights[id].length; n++) {
      const next = document.getElementById(`w-${id}-${n}`);
      if (next && !next.value && value > 0) next.placeholder = String(value); // hint only; still has to be typed
    }
    if (!(value > 0)) untickSet(id, s);
    if (done.has(`${id}:${s}`)) updateTip(id);
    saveProgress();
    if (value > 0) {
      wPrefs.weights[id] = [...(wPrefs.weights[id] || [0, 0, 0])];
      wPrefs.weights[id][s] = value;
      saveWorkoutPrefs();
    }
  }));

  planEl.querySelectorAll(".set-btn").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.ex, s = Number(b.dataset.s);
    const on = b.getAttribute("aria-pressed") !== "true";
    if (on) {
      const noWeight = EXERCISES[id].weight && !(weights[id][s] > 0);
      const noReps = !(reps[id][s] > 0);
      if (noWeight || noReps) {
        const count = EXERCISES[id].timed ? "seconds" : "reps";
        const missing = [noWeight && "weight", noReps && count].filter(Boolean).join(" and ");
        document.getElementById(`err-${id}`).textContent = `Enter the ${missing} for set ${s + 1} before marking it done.`;
        document.getElementById(`${noWeight ? "w" : "r"}-${id}-${s}`).focus();
        return;
      }
      document.getElementById(`err-${id}`).textContent = "";
    }
    b.setAttribute("aria-pressed", String(on));
    if (on) done.add(b.dataset.set); else done.delete(b.dataset.set);
    document.getElementById("finish-status").textContent = "";
    updateProgress();
    updateTip(id);
    if (on && done.size < totalSets) {
      startRest(Number(b.dataset.rest));
      // All sets of this exercise done: move on once the rest is over (or skipped)
      if (isCardComplete(b.closest(".exercise-card"))) advanceFrom = id;
    } else {
      stopRest();
      if (on) goToNextExercise(id); // everything is done: go to "Finish & save workout"
    }
    saveProgress();
    saveRest();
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
    delete sessionWeights[dayKey()];
    delete sessionReps[dayKey()];
    saveProgress();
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
      exercises: day.exercises.map((id) => {
        const ex = EXERCISES[id];
        const sets = Array.from({ length: TYPES[ex.type].sets }, (_, s) => ({
          done: done.has(`${id}:${s}`),
          weight: ex.weight ? weights[id][s] || 0 : 0,
          reps: reps[id][s] || 0, // seconds for timed exercises
        }));
        const doneWeights = sets.filter((x) => x.done).map((x) => x.weight);
        return {
          id,
          name: ex.card,
          type: ex.type,
          setsDone: doneWeights.length,
          setsTotal: sets.length,
          timed: !!ex.timed,
          sets,
          weight: doneWeights.length ? Math.max(...doneWeights) : 0, // heaviest set, used for the progress chart
        };
      }),
    };
    e.currentTarget.disabled = true;
    status.textContent = "Saving…";
    try {
      const where = await addWorkoutHistory(entry);
      // Remember the best set of each exercise for next time's recommendation
      entry.exercises.forEach((x) => {
        const sets = x.sets.filter((s) => s.done && s.weight > 0);
        if (!sets.length) return;
        const lb = Math[EXERCISES[x.id].assist ? "min" : "max"](...sets.map((s) => s.weight));
        wPrefs.last[x.id] = { lb, reps: Math.max(...sets.filter((s) => s.weight === lb).map((s) => s.reps)) };
      });
      saveWorkoutPrefs();
      done.clear();
      delete sessionWeights[dayKey()];
    delete sessionReps[dayKey()];
    saveProgress();
      stopRest();
      historyMessage = where === "account" ? "Workout saved to your account. Nice work!" : "Workout saved on this device. Nice work!";
      reportWeeksBack = 0; // open the report on this week
      rerender();
      if (currentTab() === "workout") location.hash = "#history"; // show the overview
    } catch (err) {
      e.currentTarget.disabled = false;
      status.textContent = "Couldn't save. Check your internet connection and try again.";
    }
  });
}

// ===== Moving on to the next exercise =====
let advanceFrom = null; // the exercise just completed, waiting for its rest to end

const isCardComplete = (card) =>
  [...card.querySelectorAll(".set-btn")].every((b) => b.getAttribute("aria-pressed") === "true");

// Scroll to the next unfinished exercise below, or back up to the first unfinished one.
// When every exercise is finished, go to the "Finish & save workout" button.
function goToNextExercise(id) {
  if (currentTab() !== "workout") return;
  // Already typing a weight for another exercise? Don't pull the screen away
  const typingIn = document.activeElement?.closest?.(".set-line input")?.dataset.ex;
  if (typingIn && typingIn !== id) return;

  const cards = [...planEl.querySelectorAll(".exercise-card")];
  const from = cards.findIndex((card) => card.dataset.exercise === id);
  if (from < 0) return;
  const next = [...cards.slice(from + 1), ...cards.slice(0, from)].find((card) => !isCardComplete(card));
  if (next) {
    next.focus({ preventScroll: true });
    next.scrollIntoView({ behavior: smoothScroll(), block: "start" });
  } else {
    document.getElementById("finish-workout").scrollIntoView({ behavior: smoothScroll(), block: "center" });
  }
}

// The rest ended or was skipped
function restFinished() {
  const id = advanceFrom;
  advanceFrom = null;
  if (id) goToNextExercise(id);
}

// ===== Rest timer =====
// Saved too, so a refresh keeps counting down
const REST_KEY = "day1-rest";
function saveRest() {
  try {
    if (timerEl.hidden) localStorage.removeItem(REST_KEY);
    else localStorage.setItem(REST_KEY, JSON.stringify({ end: restEnd, from: advanceFrom }));
  } catch (e) {}
}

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
  advanceFrom = null;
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
    restFinished();
  }
}

function stopRest() {
  advanceFrom = null;
  clearInterval(restTick);
  timerEl.hidden = true;
  saveRest();
}

document.getElementById("rest-minus").addEventListener("click", () => {
  restEnd = Math.max(Date.now(), restEnd - 15000);
  saveRest();
  tickRest();
});
document.getElementById("rest-plus").addEventListener("click", () => {
  if (timerEl.classList.contains("done")) startRest(15);
  else { restEnd += 15000; tickRest(); }
  saveRest();
});
document.getElementById("rest-skip").addEventListener("click", () => {
  const id = advanceFrom;
  stopRest();
  if (id) goToNextExercise(id);
});

// Carry on a rest that was running before a refresh
try {
  const rest = JSON.parse(localStorage.getItem(REST_KEY));
  if (rest?.end > Date.now()) {
    startRest((rest.end - Date.now()) / 1000);
    advanceFrom = rest.from;
  }
} catch (e) {}
