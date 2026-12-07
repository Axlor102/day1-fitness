// Day 1 Fitness - Step 2: equipment checklist + photo identification (commercial or home gym)

// ===== Equipment most commercial gyms have =====
// Kept to 4-6 beginner-friendly basics per section (chosen 2026-11-30)
const COMMERCIAL_CATEGORIES = [
  { name: "Free Weights", items: [
    "Dumbbells", "Barbells", "Weight Plates", "Kettlebells", "EZ Curl Bar",
  ]},
  { name: "Benches & Racks", items: [
    "Flat Bench", "Adjustable Bench", "Squat / Power Rack", "Smith Machine", "Pull-Up / Dip Station",
  ]},
  { name: "Cable Machines", items: [
    "Cable Crossover", "Lat Pulldown", "Seated Cable Row", "Functional Trainer",
  ]},
  { name: "Upper Body Machines", items: [
    "Chest Press Machine", "Shoulder Press Machine", "Pec Deck / Chest Fly Machine",
    "Assisted Pull-Up / Dip Machine", "Bicep Curl Machine",
  ]},
  { name: "Lower Body Machines", items: [
    "Leg Press", "Leg Extension Machine", "Leg Curl Machine",
    "Hip Abductor / Adductor Machine", "Calf Raise Machine",
  ]},
  { name: "Cardio", items: [
    "Treadmill", "Stationary Bike", "Elliptical", "Rowing Machine", "Stair Climber",
  ]},
  { name: "Accessories & Functional", items: [
    "Exercise Mats", "Resistance Bands", "Stability Ball", "Foam Roller", "Medicine Balls",
  ]},
];

// ===== Equipment common in home gyms (a shorter list) =====
const HOME_CATEGORIES = [
  { name: "Free Weights", items: [
    "Dumbbells", "Adjustable Dumbbells", "Kettlebells", "Barbell", "Weight Plates",
  ]},
  { name: "Benches & Racks", items: [
    "Adjustable Bench", "Flat Bench", "Squat Rack", "Doorway Pull-Up Bar",
  ]},
  { name: "Bands & Bodyweight", items: [
    "Bodyweight Only (No Equipment)", "Resistance Bands", "Mini Loop Bands",
    "Exercise Mat", "Suspension Trainer (TRX)",
  ]},
  { name: "Cardio", items: [
    "Treadmill", "Stationary Bike", "Rowing Machine", "Jump Rope",
  ]},
  { name: "Accessories", items: [
    "Stability Ball", "Foam Roller", "Medicine Ball", "Sturdy Chair or Step",
  ]},
];

const GYM_TYPES = {
  commercial: {
    categories: COMMERCIAL_CATEGORIES,
    place: "gym",
    stepLabel: "Step 2 · Commercial Gym",
    heading: "What equipment does your gym have?",
    subhead: "Most commercial gyms have the equipment below. Check everything <strong>your</strong> gym has.",
  },
  home: {
    categories: HOME_CATEGORIES,
    place: "home gym",
    stepLabel: "Step 2 · Home Gym",
    heading: "What equipment do you have at home?",
    subhead: "Here's equipment people often have at home. Check everything you own. No equipment? Pick <strong>Bodyweight Only</strong>. You can still get a great workout.",
  },
};

// Set by setGymType() when the user picks a gym type
let gymType = "commercial";
let CATEGORIES = COMMERCIAL_CATEGORIES;

const STORAGE_KEY = "day1-equipment";

const listEl = document.getElementById("equipment-list");
const countEl = document.getElementById("count");
const confirmBtn = document.getElementById("confirm-btn");
const confirmStatus = document.getElementById("confirm-status");

// ===== Saved state: which items are checked (kept separately per gym type) =====
let state = { selected: [], added: [] };

function loadState() {
  state = { selected: [], added: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(`${STORAGE_KEY}-${gymType}`));
    if (saved && Array.isArray(saved.selected)) state = saved;
  } catch (e) {}
  // Equipment can no longer be added by photo or by typing; only the checklist items are used
  state.added = [];
  // Drop checkmarks for items no longer on the list (e.g. ones removed from the starting checklist)
  const onList = new Set(allItems().map((i) => i.name));
  state.selected = state.selected.filter((name) => onList.has(name));
}

function save() {
  try { localStorage.setItem(`${STORAGE_KEY}-${gymType}`, JSON.stringify(state)); } catch (e) {}
  if (typeof queueSettingsSync === "function") queueSettingsSync(); // copy to the account, if signed in
}

// Called from script.js whenever the gym type is picked (or loaded on startup)
function setGymType(type) {
  const config = GYM_TYPES[type];
  if (!config) return;
  gymType = type;
  CATEGORIES = config.categories;
  loadState();

  document.getElementById("equipment-step-label").textContent = config.stepLabel;
  document.getElementById("equipment-heading").textContent = config.heading;
  document.getElementById("equipment-subhead").innerHTML = config.subhead;

  confirmStatus.textContent = "";
  render();
}

// Used by the Workout tab
function getEquipmentSummary() {
  return { gymType, selected: [...state.selected], confirmed: !!state.confirmed };
}

// "Squat / Power Rack" and "squat power rack" count as the same item
const normalize = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

function allItems() {
  const items = [];
  CATEGORIES.forEach((cat) => cat.items.forEach((name) => items.push({ name, category: cat.name })));
  return items;
}

// ===== Render the checklist =====
function render() {
  listEl.innerHTML = "";
  const items = allItems();

  CATEGORIES.forEach((cat, index) => {
    const catItems = items.filter((i) => i.category === cat.name);
    const group = document.createElement("div");
    group.className = "category";
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", `cat-${index}`);

    const header = document.createElement("div");
    header.className = "category-header";
    const heading = document.createElement("h3");
    heading.id = `cat-${index}`;
    heading.textContent = cat.name;
    header.appendChild(heading);
    group.appendChild(header);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "link-btn category-toggle";
    const allOn = catItems.every((i) => state.selected.includes(i.name));
    toggle.textContent = allOn ? "Clear section" : "Select section";
    toggle.setAttribute("aria-label", `${allOn ? "Clear" : "Select"} all ${cat.name}`);
    toggle.addEventListener("click", () => {
      catItems.forEach((i) => setSelected(i.name, !allOn));
      render();
    });
    header.appendChild(toggle);

    const chips = document.createElement("div");
    chips.className = "chips";
    catItems.forEach((item) => chips.appendChild(makeChipGroup(item)));
    group.appendChild(chips);

    listEl.appendChild(group);
  });

  updateCount();
}

function makeChip(item) {
  const label = document.createElement("label");
  label.className = "chip";

  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = state.selected.includes(item.name);
  input.addEventListener("change", () => {
    setSelected(item.name, input.checked);
    updateCount();
  });

  const text = document.createElement("span");
  text.textContent = item.name;

  label.append(input, text);
  return label;
}

// A chip plus its picture button. Pictures pop up on mouse hover, keyboard focus, or press-and-hold on touch screens (if turned on).
function makeChipGroup(item) {
  const group = document.createElement("span");
  group.className = "chip-group";
  const chip = makeChip(item);
  group.appendChild(chip);

  const photo = photoFor(item.name);
  if (photo) {
    chip.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && picturesOn) showPreview(item.name, photo, chip);
    });
    chip.addEventListener("pointerleave", (e) => {
      // Short delay so the mouse can move onto the picture to click "See in guide"
      if (e.pointerType === "mouse" && previewAnchor === chip) hidePreviewSoon();
    });
    const box = chip.querySelector("input");
    box.addEventListener("focus", () => {
      // Only for keyboard users: focus that comes from a tap or click shouldn't pop up the picture
      if (picturesOn && box.matches(":focus-visible") && Date.now() - lastPointerDown > 600) {
        showPreview(item.name, photo, chip);
      }
    });
    box.addEventListener("blur", () => { if (previewAnchor === chip && !previewSticky) hidePreview(); });
    addLongPress(chip, () => showPreview(item.name, photo, chip, { sticky: true }));

    // Picture button: one click shows the photo, a second click hides it (works even with "Show pictures" off)
    const pic = document.createElement("button");
    pic.type = "button";
    pic.className = "chip-pic";
    pic.setAttribute("aria-label", `Show a photo of ${item.name}`);
    pic.setAttribute("aria-expanded", "false");
    pic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 3 3 3-3 5 5"/></svg>';
    pic.addEventListener("click", () => {
      if (previewAnchor === pic) hidePreview();
      else showPreview(item.name, photo, pic, { sticky: true });
    });
    group.appendChild(pic);
  }

  return group;
}

// ===== Equipment photos =====
// Which photo (in photos.js) shows each item. Close variants share a photo.
const PHOTO_FOR = {
  "Dumbbells": "dumbbells", "Dumbbell Rack": "dumbbells", "Adjustable Dumbbells": "adj-dumbbells",
  "Barbells": "barbell", "Barbell": "barbell", "EZ Curl Bar": "ez-bar",
  "Weight Plates": "plates", "Fractional Plates": "plates", "Bumper Plates": "bumper-plates",
  "Weight Plate Tree": "plate-tree", "Kettlebells": "kettlebell", "Fixed-Weight Barbells": "fixed-barbells",
  "Hex / Trap Bar": "trap-bar",
  "Flat Bench": "flat-bench", "Adjustable Bench": "adjustable-bench", "Decline Bench": "decline-bench",
  "Squat / Power Rack": "power-rack", "Squat Rack": "power-rack", "Power Rack": "power-rack",
  "Wall-Mounted Rack": "power-rack", "Smith Machine": "smith", "Pull-Up / Dip Station": "dip-station",
  "Doorway Pull-Up Bar": "pullup-bar", "Pull-Up Bar": "pullup-bar", "Preacher Curl Bench": "preacher",
  "Back Extension Bench": "back-extension", "Glute Ham Developer": "ghd", "Nordic Curl Bench": "ghd",
  "Landmine Attachment": "landmine", "Weightlifting Platform": "platform",
  "Cable Crossover": "cable-crossover", "Cable Machine": "cable-crossover",
  "Functional Trainer": "functional-trainer", "Home Cable Machine": "functional-trainer",
  "Lat Pulldown": "lat-pulldown", "Seated Cable Row": "cable-row", "Seated Row Machine": "cable-row",
  "Cable Attachments": "cable-attachments", "Tricep Rope": "cable-attachments", "Ankle Strap Attachment": "cable-attachments",
  "Chest Press Machine": "chest-press", "Pec Deck / Chest Fly Machine": "pec-deck", "Rear Delt Machine": "pec-deck",
  "Shoulder Press Machine": "shoulder-press-machine", "Assisted Pull-Up / Dip Machine": "assisted-pullup",
  "Bicep Curl Machine": "bicep-curl-machine", "Tricep Extension Machine": "tricep-machine",
  "T-Bar Row Machine": "t-bar-row", "Ab Crunch Machine": "ab-crunch", "Torso Rotation Machine": "torso-rotation",
  "Leg Press": "leg-press", "Leg Extension Machine": "leg-extension", "Leg Curl Machine": "leg-curl",
  "Hack Squat Machine": "hack-squat", "Belt Squat Machine": "belt-squat",
  "Hip Abductor / Adductor Machine": "hip-abductor", "Calf Raise Machine": "calf-raise",
  "Seated Calf Raise Machine": "calf-raise", "Hip Thrust / Glute Machine": "glute-machine", "Hip Thrust Bench": "glute-machine",
  "Treadmill": "treadmill", "Stationary Bike": "exercise-bike", "Spin Bike": "spin-bike", "Recumbent Bike": "recumbent",
  "Elliptical": "elliptical", "Rowing Machine": "rower", "Stair Climber": "stair-climber", "Mini Stepper": "mini-stepper",
  "Air Bike": "air-bike", "Ski Erg": "ski-erg", "Vertical Climber": "vertical-climber",
  "Resistance Bands": "bands", "Mini Loop Bands": "mini-bands", "Medicine Balls": "medicine-ball",
  "Medicine Ball": "medicine-ball", "Slam Ball": "medicine-ball", "Stability Ball": "stability-ball", "Bosu Ball": "bosu",
  "Foam Roller": "foam-roller", "Plyo Box": "plyo-box", "Battle Ropes": "battle-ropes",
  "Suspension Trainer (TRX)": "trx", "Ab Roller": "ab-roller", "Exercise Mats": "mat", "Exercise Mat": "mat",
  "Yoga Mat": "mat", "Yoga Blocks": "yoga-blocks", "Weight Sled": "sled", "Punching Bag": "punching-bag",
  "Gymnastic Rings": "rings", "Jump Rope": "jump-rope", "Agility Ladder": "agility-ladder", "Agility Cones": "cones",
  "Parallettes / Dip Bars": "parallettes", "Push-Up Handles": "pushup-handles",
  "Bodyweight Only (No Equipment)": "bodyweight", "Sturdy Chair or Step": "step", "Weight Vest": "weight-vest",
  "Sandbag": "sandbag", "Ankle Weights": "ankle-weights", "Steel Mace": "mace", "Clubbells": "clubbell",
  "Dip Belt": "dip-belt", "Lifting Belt": "lifting-belt", "Lifting Straps": "lifting-straps", "Grip Trainer": "grip",
  "Balance Board": "balance-board", "Climbing Rope": "climbing-rope", "Massage Gun": "massage-gun",
};
const PHOTO_BY_NAME = new Map(Object.entries(PHOTO_FOR).map(([name, key]) => [normalize(name), key]));

// The photo for an item comes from its Guide entry (guide.js), so the checklist
// and the Guide page always show the same picture. Matched loosely so typed or AI-found names still find it.
function photoFor(name) {
  return guideEntryFor(name)?.photo || null;
}

const previewEl = document.getElementById("photo-preview");
const previewImg = document.getElementById("preview-img");
let previewAnchor = null;   // the item the preview is showing for
let previewSticky = false;  // opened by press-and-hold: stays open until closed

// ===== "Show pictures" switch (saved per browser, on by default) =====
const PICTURES_KEY = "day1-show-pictures";
const picturesToggle = document.getElementById("pictures-toggle");
let picturesOn = true;
try { picturesOn = localStorage.getItem(PICTURES_KEY) !== "off"; } catch (e) {}
picturesToggle.checked = picturesOn;
document.getElementById("pictures-hint").textContent =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches ? "on hover" : "on press and hold";
picturesToggle.addEventListener("change", () => {
  picturesOn = picturesToggle.checked;
  try { localStorage.setItem(PICTURES_KEY, picturesOn ? "on" : "off"); } catch (e) {}
  if (!picturesOn) hidePreview();
});

// ===== Press and hold (touch screens) =====
const HOLD_MS = 500;
let lastPointerDown = 0;
document.addEventListener("pointerdown", () => { lastPointerDown = Date.now(); }, true);
document.addEventListener("click", () => { lastPointerDown = Date.now(); }, true);
let suppressClick = null; // the chip whose next tap should not toggle its checkbox

function addLongPress(chip, onHold) {
  let timer = null;
  let startX = 0;
  let startY = 0;
  const cancel = () => { clearTimeout(timer); timer = null; };

  chip.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || !picturesOn) return;
    startX = e.clientX;
    startY = e.clientY;
    cancel();
    timer = setTimeout(() => {
      timer = null;
      suppressClick = chip; // releasing the finger shouldn't also check the box
      navigator.vibrate?.(15);
      onHold();
    }, HOLD_MS);
  });
  chip.addEventListener("pointermove", (e) => {
    // Scrolling the list cancels the hold
    if (timer && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) cancel();
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((type) => chip.addEventListener(type, cancel));
  chip.addEventListener("click", (e) => {
    if (suppressClick === chip) {
      e.preventDefault();
      suppressClick = null;
    }
  });
  // Stop the phone's own long-press menu from appearing on top of the picture
  chip.addEventListener("contextmenu", (e) => {
    if (previewAnchor === chip || timer) e.preventDefault();
  });
}

// On phones the picture slides up from the bottom instead of floating next to the item
const sheetQuery = window.matchMedia("(max-width: 640px)");

let hideTimer = null;
function hidePreviewSoon() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hidePreview, 200);
}
previewEl.addEventListener("pointerenter", () => clearTimeout(hideTimer));
previewEl.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse" && !previewSticky) hidePreviewSoon();
});

// "See in guide": script.js opens the Guide tab and scrolls to this item
document.getElementById("preview-guide").addEventListener("click", (e) => {
  pendingGuideItem = e.currentTarget.dataset.item;
  hidePreview();
});
let pendingGuideItem = null;

function showPreview(name, photo, anchor, { sticky = false } = {}) {
  clearTimeout(hideTimer);
  hidePreview();
  previewAnchor = anchor;
  previewSticky = sticky;
  if (anchor.classList.contains("chip-pic")) anchor.setAttribute("aria-expanded", "true");
  previewImg.src = photo.file;
  previewImg.alt = `Photo of ${name}`;
  document.getElementById("preview-name").textContent = name;
  setPhotoCredit(document.getElementById("preview-credit"), photo);
  document.getElementById("preview-guide").dataset.item = name;
  document.getElementById("preview-guide").hidden = !isInGuide(name);

  const asSheet = sheetQuery.matches && sticky;
  previewEl.classList.toggle("as-sheet", asSheet);
  previewEl.hidden = false;
  if (asSheet) {
    previewEl.style.top = "";
    previewEl.style.left = "";
    return;
  }

  // Place it below the item (or above if there's no room), kept inside the screen
  const rect = anchor.getBoundingClientRect();
  const box = previewEl.getBoundingClientRect();
  let top = rect.bottom + 8;
  if (top + box.height > window.innerHeight && rect.top - box.height - 8 > 0) top = rect.top - box.height - 8;
  const left = Math.min(Math.max(16, rect.left), window.innerWidth - box.width - 16);
  previewEl.style.top = `${top + window.scrollY}px`;
  previewEl.style.left = `${left + window.scrollX}px`;
}

// Photo credit line: "Photo: Artist · CC BY-SA 4.0", linked to the photo's Wikimedia Commons page
// (the Creative Commons licenses require crediting the photographer)
function setPhotoCredit(el, photo) {
  el.textContent = "";
  const link = document.createElement("a");
  link.href = photo.page;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = `Photo: ${photo.artist || "Wikimedia Commons"} · ${photo.license}`;
  el.appendChild(link);
}

function hidePreview() {
  clearTimeout(hideTimer);
  const anchor = previewAnchor;
  const wasSheet = previewEl.classList.contains("as-sheet") && !previewEl.hidden;
  previewAnchor = null;
  previewSticky = false;
  previewEl.hidden = true;
  if (anchor?.classList.contains("chip-pic")) anchor.setAttribute("aria-expanded", "false");
  // Closing with the X: put focus back where the picture was opened from
  if (wasSheet && previewEl.contains(document.activeElement)) {
    (anchor?.matches("button") ? anchor : anchor?.querySelector("input"))?.focus();
  }
}

document.getElementById("preview-close").addEventListener("click", hidePreview);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hidePreview(); });
// A tap anywhere outside the press-and-hold picture closes it
document.addEventListener("pointerdown", (e) => {
  // (a tap on the picture button that opened it is handled by that button, so it can close it)
  if (previewSticky && !previewEl.contains(e.target) && !previewAnchor?.contains?.(e.target)) hidePreview();
});
// Phones fire resize when the address bar hides while scrolling, so only close on a real width change
let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth !== lastWidth) hidePreview();
  lastWidth = window.innerWidth;
});


function setSelected(name, on) {
  state.selected = state.selected.filter((n) => n !== name);
  if (on) state.selected.push(name);
  save();
}

function updateCount() {
  countEl.innerHTML = `<strong>${state.selected.length}</strong> of ${allItems().length} selected`;
}

document.getElementById("select-all").addEventListener("click", () => {
  state.selected = allItems().map((i) => i.name);
  save();
  render();
});
document.getElementById("clear-all").addEventListener("click", () => {
  state.selected = [];
  save();
  render();
});

// ===== Confirm =====
confirmBtn.addEventListener("click", () => {
  if (state.selected.length === 0) {
    confirmStatus.textContent = "Please select at least one piece of equipment.";
    return;
  }
  confirmStatus.textContent = "";
  state.confirmed = true;
  save();
  location.hash = "#workout"; // script.js shows the Workout tab
});
