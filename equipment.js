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

// Extra equipment the photo AI can recognize. These get added to the list if found.
// Includes the items taken off the starting checklist, so they can still be added.
const COMMERCIAL_EXTRAS = [
  { name: "Fixed-Weight Barbells", category: "Free Weights" },
  { name: "Preacher Curl Bench", category: "Benches & Racks" },
  { name: "Back Extension Bench", category: "Benches & Racks" },
  { name: "Tricep Extension Machine", category: "Upper Body Machines" },
  { name: "Rear Delt Machine", category: "Upper Body Machines" },
  { name: "Hack Squat Machine", category: "Lower Body Machines" },
  { name: "Hip Thrust / Glute Machine", category: "Lower Body Machines" },
  { name: "Air Bike", category: "Cardio" },
  { name: "Plyo Box", category: "Accessories & Functional" },
  { name: "Battle Ropes", category: "Accessories & Functional" },
  { name: "Suspension Trainer (TRX)", category: "Accessories & Functional" },
  { name: "Ab Roller", category: "Accessories & Functional" },
  { name: "Weight Sled", category: "Accessories & Functional" },
  { name: "Hex / Trap Bar", category: "Free Weights" },
  { name: "Dumbbell Rack", category: "Free Weights" },
  { name: "Weight Plate Tree", category: "Free Weights" },
  { name: "Landmine Attachment", category: "Benches & Racks" },
  { name: "Decline Bench", category: "Benches & Racks" },
  { name: "Glute Ham Developer", category: "Benches & Racks" },
  { name: "T-Bar Row Machine", category: "Upper Body Machines" },
  { name: "Seated Row Machine", category: "Upper Body Machines" },
  { name: "Ab Crunch Machine", category: "Upper Body Machines" },
  { name: "Torso Rotation Machine", category: "Upper Body Machines" },
  { name: "Belt Squat Machine", category: "Lower Body Machines" },
  { name: "Pendulum Squat Machine", category: "Lower Body Machines" },
  { name: "Spin Bike", category: "Cardio" },
  { name: "Recumbent Bike", category: "Cardio" },
  { name: "Ski Erg", category: "Cardio" },
  { name: "Punching Bag", category: "Accessories & Functional" },
  { name: "Gymnastic Rings", category: "Accessories & Functional" },
  { name: "Jump Rope", category: "Accessories & Functional" },
  { name: "Slam Ball", category: "Accessories & Functional" },
  { name: "Bosu Ball", category: "Accessories & Functional" },
  { name: "Agility Ladder", category: "Accessories & Functional" },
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

const HOME_EXTRAS = [
  { name: "Parallettes / Dip Bars", category: "Bands & Bodyweight" },
  { name: "Ab Roller", category: "Accessories" },
  { name: "Weight Vest", category: "Free Weights" },
  { name: "Sandbag", category: "Free Weights" },
  { name: "Hex / Trap Bar", category: "Free Weights" },
  { name: "Power Rack", category: "Benches & Racks" },
  { name: "Home Cable Machine", category: "Benches & Racks" },
  { name: "Smith Machine", category: "Benches & Racks" },
  { name: "Push-Up Handles", category: "Bands & Bodyweight" },
  { name: "Gymnastic Rings", category: "Bands & Bodyweight" },
  { name: "Yoga Blocks", category: "Bands & Bodyweight" },
  { name: "Elliptical", category: "Cardio" },
  { name: "Spin Bike", category: "Cardio" },
  { name: "Air Bike", category: "Cardio" },
  { name: "Punching Bag", category: "Accessories" },
  { name: "Slam Ball", category: "Accessories" },
  { name: "Bosu Ball", category: "Accessories" },
  { name: "Plyo Box", category: "Accessories" },
];

const GYM_TYPES = {
  commercial: {
    categories: COMMERCIAL_CATEGORIES,
    extras: COMMERCIAL_EXTRAS,
    place: "gym",
    stepLabel: "Step 2 · Commercial Gym",
    heading: "What equipment does your gym have?",
    subhead: "Most commercial gyms have the equipment below. Check everything <strong>your</strong> gym has.",
  },
  home: {
    categories: HOME_CATEGORIES,
    extras: HOME_EXTRAS,
    place: "home gym",
    stepLabel: "Step 2 · Home Gym",
    heading: "What equipment do you have at home?",
    subhead: "Here's equipment people often have at home. Check everything you own. No equipment? Pick <strong>Bodyweight Only</strong>. You can still get a great workout.",
  },
};

// Set by setGymType() when the user picks a gym type
let gymType = "commercial";
let CATEGORIES = COMMERCIAL_CATEGORIES;
let EXTRA_EQUIPMENT = COMMERCIAL_EXTRAS;

// Things that show up in gym photos but aren't equipment. If the AI picks one, we ignore it.
const NOT_EQUIPMENT = ["person", "empty room", "mirror", "locker", "wall", "floor"];

// Free image AI that runs in the browser: no account or API key needed
const AI_LIBRARY = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2";
const AI_MODEL = "Xenova/clip-vit-base-patch32";

const STORAGE_KEY = "day1-equipment";
const MAX_PHOTOS = 6;

const listEl = document.getElementById("equipment-list");
const countEl = document.getElementById("count");
const photoInput = document.getElementById("photo-input");
const cameraInput = document.getElementById("camera-input");
const photoActions = document.getElementById("photo-actions");
const dropzone = document.getElementById("upload-panel"); // drag photos onto the whole upload card
const thumbsEl = document.getElementById("thumbs");
const identifyBtn = document.getElementById("identify-btn");
const uploadStatus = document.getElementById("upload-status");
const confirmBtn = document.getElementById("confirm-btn");
const confirmStatus = document.getElementById("confirm-status");

// ===== Saved state: which items are checked + items added from photos (kept separately per gym type) =====
let state = { selected: [], added: [] };

function loadState() {
  state = { selected: [], added: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(`${STORAGE_KEY}-${gymType}`));
    if (saved && Array.isArray(saved.selected)) state = saved;
  } catch (e) {}
  if (!Array.isArray(state.added)) state.added = [];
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
  EXTRA_EQUIPMENT = config.extras;
  loadState();

  document.getElementById("equipment-step-label").textContent = config.stepLabel;
  document.getElementById("equipment-heading").textContent = config.heading;
  document.getElementById("equipment-subhead").innerHTML = config.subhead;

  photos.forEach((p) => URL.revokeObjectURL(p.url));
  photos = [];
  renderThumbs();
  uploadStatus.textContent = "";
  confirmStatus.textContent = "";
  addStatus.textContent = "";
  addInput.value = "";
  closeSuggestions();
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
  state.added.forEach((item) => items.push({ ...item, isNew: true }));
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
  if (item.isNew) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.source === "typed" ? "Added by you" : "From photo";
    label.appendChild(badge);
  }
  return label;
}

// A chip plus, for items added from photos or typed in, a remove button in case of a typo or wrong guess.
// Pictures pop up on mouse hover, keyboard focus, or press-and-hold on touch screens (if turned on).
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

  if (item.isNew) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "chip-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${item.name}`);
    remove.addEventListener("click", () => {
      state.added = state.added.filter((a) => a.name !== item.name);
      setSelected(item.name, false);
      render();
      addStatus.textContent = `Removed ${item.name}.`;
    });
    group.appendChild(remove);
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

// ===== Photo upload =====
let photos = []; // { file, url }
let maxPhotos = MAX_PHOTOS;

// Drag-and-drop only makes sense with a mouse, so only mention it there
function showPhotoLimit() {
  const canDrag = window.matchMedia("(pointer: fine)").matches;
  document.getElementById("photo-limit").textContent =
    `Up to ${maxPhotos} photos at a time.${canDrag ? " You can also drag photos onto this box." : ""}`;
}
showPhotoLimit();

function addPhotos(files) {
  const images = [...files].filter((f) => f.type.startsWith("image/"));
  const room = maxPhotos - photos.length;
  if (images.length > room) {
    uploadStatus.textContent = `You can upload up to ${maxPhotos} photos at a time.`;
  } else {
    uploadStatus.textContent = "";
  }
  images.slice(0, room).forEach((file) => photos.push({ file, url: URL.createObjectURL(file) }));
  renderThumbs();
}

function renderThumbs() {
  thumbsEl.innerHTML = "";
  photos.forEach((photo, index) => {
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = photo.url;
    img.alt = `Photo ${index + 1}: ${photo.file.name}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "thumb-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove photo ${index + 1}`);
    remove.addEventListener("click", () => {
      URL.revokeObjectURL(photo.url);
      photos.splice(index, 1);
      renderThumbs();
    });
    li.append(img, remove);
    thumbsEl.appendChild(li);
  });
  identifyBtn.hidden = photos.length === 0;
}

[photoInput, cameraInput].forEach((input) =>
  input.addEventListener("change", () => {
    addPhotos(input.files);
    input.value = "";
  }));

["dragenter", "dragover"].forEach((type) =>
  dropzone.addEventListener(type, (e) => { e.preventDefault(); dropzone.classList.add("dragging"); }));
dropzone.addEventListener("dragleave", (e) => {
  if (!dropzone.contains(e.relatedTarget)) dropzone.classList.remove("dragging");
});
dropzone.addEventListener("drop", () => dropzone.classList.remove("dragging"));
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  addPhotos(e.dataTransfer.files);
});

// ===== Which AI identifies photos =====
// On the shared claude.ai link, Claude identifies photos using the visitor's own (free) Claude account.
// Running locally, a free open-source model runs right in the browser instead.
const onClaudePage = !!window.claude?.use;
let claudeAI = null;

if (onClaudePage) {
  document.getElementById("ai-note").textContent =
    "Free with a Claude account (sign in at claude.ai). Your photos are sent to Claude to identify the equipment.";
  window.claude.use("sample").then(async (sample) => {
    if (!sample) {
      document.getElementById("ai-note").textContent =
        "Photo identification needs you to be signed in to Claude (a free account works). You can still check items by hand below.";
      photoActions.hidden = true;
      document.getElementById("photo-limit").hidden = true;
      return;
    }
    const limits = await sample.limits().catch(() => null);
    if (!limits?.images) {
      document.getElementById("ai-note").textContent = "Photo identification isn't available here. You can still check items by hand below.";
      photoActions.hidden = true;
      document.getElementById("photo-limit").hidden = true;
      return;
    }
    claudeAI = sample;
    maxPhotos = Math.min(MAX_PHOTOS, limits.images.maxCount);
    showPhotoLimit();
  });
}

const CLAUDE_ERRORS = {
  not_granted: "Claude wasn't allowed to look at your photos. You can still check items by hand.",
  rate_limited: "Too many requests right now. Please wait a minute and try again.",
  session_expired: "Please sign in to Claude again, then try again.",
  image_rejected: "One of the photos couldn't be read. Try a different JPEG or PNG photo.",
  refused: "Claude couldn't process these photos. Try different ones.",
};

async function identifyWithClaude(candidates) {
  uploadStatus.textContent = "Claude is looking at your photos... this can take up to a minute.";
  const categories = CATEGORIES.map((c) => c.name);
  const prompt = `These photos were taken in a ${GYM_TYPES[gymType].place} by a beginner who is building a list of the equipment they can use.
Identify every piece of exercise equipment that is clearly visible. Skip anything that isn't exercise equipment.

The user's checklist already contains these items:
${candidates.map((c) => c.name).join("\n")}

If something you see matches an item on the checklist, use the checklist's exact name.
Otherwise give it a short, common name in Title Case that a beginner would recognize.
List each piece of equipment once. Give each one a category from this list: ${categories.join(", ")}.

Reply with only JSON like {"equipment": [{"name": "Leg Press", "category": "Lower Body Machines"}]}.
Use {"equipment": []} if you see no equipment.`;

  const data = await claudeAI.json(prompt, { images: photos.map((p) => p.file) });
  return (Array.isArray(data?.equipment) ? data.equipment : [])
    .filter((e) => typeof e?.name === "string" && e.name.trim())
    .map((e) => ({ name: e.name.trim().slice(0, 60), category: String(e.category || "") }));
}

// ===== Free in-browser AI (CLIP) =====
// CLIP compares a photo against a list of names and scores how well each one fits.
let classifier = null;

async function loadClassifier() {
  if (classifier) return classifier;
  const { pipeline } = await import(AI_LIBRARY);
  const files = {};
  classifier = await pipeline("zero-shot-image-classification", AI_MODEL, {
    progress_callback: (p) => {
      if (p.status !== "progress" || !p.total) return;
      files[p.file] = p;
      const loaded = Object.values(files).reduce((sum, f) => sum + f.loaded, 0);
      const total = Object.values(files).reduce((sum, f) => sum + f.total, 0);
      uploadStatus.textContent =
        `Downloading the free AI model (first time only): ${Math.round((loaded / total) * 100)}%`;
    },
  });
  return classifier;
}

// Returns the 1-2 best matching equipment names for one photo
async function identifyPhoto(ai, url, candidates) {
  const labels = [...candidates.map((c) => c.name), ...NOT_EQUIPMENT];
  const results = await ai(url, labels, { hypothesis_template: `a photo of a {} in a ${GYM_TYPES[gymType].place}` });
  const top = results[0];
  if (NOT_EQUIPMENT.includes(top.label) || top.score < 0.1) return [];

  // Keep a close second guess too, since photos often show more than one thing
  return results
    .slice(0, 2)
    .filter((r, i) => i === 0 || (r.score >= 0.25 && !NOT_EQUIPMENT.includes(r.label)))
    .map((r) => candidates.find((c) => c.name === r.label));
}

identifyBtn.addEventListener("click", async () => {
  identifyBtn.disabled = true;
  uploadStatus.textContent = "Starting the AI...";

  const listed = allItems();
  const listedNames = new Set(listed.map((i) => normalize(i.name)));
  const candidates = [...listed, ...EXTRA_EQUIPMENT.filter((e) => !listedNames.has(normalize(e.name)))];

  if (onClaudePage) {
    try {
      if (!claudeAI) throw { code: "not_ready" };
      applyResults(await identifyWithClaude(candidates));
    } catch (err) {
      uploadStatus.textContent = CLAUDE_ERRORS[err?.code] || "Couldn't identify equipment. Please try again.";
    } finally {
      identifyBtn.disabled = false;
    }
    return;
  }

  try {
    const ai = await loadClassifier();
    const found = new Map();
    for (let i = 0; i < photos.length; i++) {
      uploadStatus.textContent = `Looking at photo ${i + 1} of ${photos.length}...`;
      const matches = await identifyPhoto(ai, photos[i].url, candidates);
      matches.forEach((m) => found.set(m.name, m));
    }
    applyResults([...found.values()]);
  } catch (err) {
    console.error(err);
    uploadStatus.textContent = navigator.onLine === false
      ? "You're offline. Photo identification needs internet the first time; you can still check items by hand."
      : "Couldn't identify equipment. Check your internet connection and try again.";
  } finally {
    identifyBtn.disabled = false;
  }
});

function applyResults(found) {
  if (found.length === 0) {
    uploadStatus.textContent = "No gym equipment was recognized in those photos. Try a clearer or closer shot.";
    return;
  }

  const existing = new Map(allItems().map((i) => [normalize(i.name), i.name]));
  const validCategories = CATEGORIES.map((c) => c.name);
  let matched = 0;
  const addedNames = [];

  found.forEach(({ name, category }) => {
    const match = existing.get(normalize(name));
    if (match) {
      if (!state.selected.includes(match)) setSelected(match, true);
      matched++;
    } else {
      const cat = validCategories.includes(category) ? category : validCategories[validCategories.length - 1];
      state.added.push({ name, category: cat, source: "photo" });
      existing.set(normalize(name), name);
      setSelected(name, true);
      addedNames.push(name);
    }
  });

  save();
  render();

  let msg = `Found ${found.length} item${found.length === 1 ? "" : "s"}. `;
  if (matched) msg += `${matched} already on the list ${matched === 1 ? "is" : "are"} now checked. `;
  if (addedNames.length) msg += `Added: ${addedNames.join(", ")}. `;
  uploadStatus.textContent = msg + "Please double-check the list below.";

  photos.forEach((p) => URL.revokeObjectURL(p.url));
  photos = [];
  renderThumbs();
}

// ===== Type in equipment, with suggestions as you type =====
// More equipment names to suggest, on top of everything in both gym lists
const MORE_SUGGESTIONS = [
  { name: "Ankle Weights", category: "Free Weights" },
  { name: "Wrist Weights", category: "Free Weights" },
  { name: "Bumper Plates", category: "Free Weights" },
  { name: "Fractional Plates", category: "Free Weights" },
  { name: "Steel Mace", category: "Free Weights" },
  { name: "Clubbells", category: "Free Weights" },
  { name: "Pull-Up Bar", category: "Benches & Racks" },
  { name: "Hip Thrust Bench", category: "Benches & Racks" },
  { name: "Nordic Curl Bench", category: "Benches & Racks" },
  { name: "Weightlifting Platform", category: "Benches & Racks" },
  { name: "Wall-Mounted Rack", category: "Benches & Racks" },
  { name: "Cable Machine", category: "Cable Machines" },
  { name: "Cable Attachments", category: "Cable Machines" },
  { name: "Tricep Rope", category: "Cable Machines" },
  { name: "Ankle Strap Attachment", category: "Cable Machines" },
  { name: "Seated Calf Raise Machine", category: "Lower Body Machines" },
  { name: "Reverse Hyper Machine", category: "Lower Body Machines" },
  { name: "Walking Pad", category: "Cardio" },
  { name: "Mini Stepper", category: "Cardio" },
  { name: "Vertical Climber", category: "Cardio" },
  { name: "Curved Treadmill", category: "Cardio" },
  { name: "Dip Belt", category: "Accessories & Functional" },
  { name: "Lifting Belt", category: "Accessories & Functional" },
  { name: "Lifting Straps", category: "Accessories & Functional" },
  { name: "Grip Trainer", category: "Accessories & Functional" },
  { name: "Balance Board", category: "Accessories & Functional" },
  { name: "Yoga Mat", category: "Accessories & Functional" },
  { name: "Agility Cones", category: "Accessories & Functional" },
  { name: "Climbing Rope", category: "Accessories & Functional" },
  { name: "Massage Gun", category: "Accessories & Functional" },
];

// Where an item from the other gym's list goes in this gym's categories
const CATEGORY_MAP = {
  commercial: {
    "Bands & Bodyweight": "Accessories & Functional",
    "Accessories": "Accessories & Functional",
  },
  home: {
    "Cable Machines": "Benches & Racks",
    "Upper Body Machines": "Benches & Racks",
    "Lower Body Machines": "Benches & Racks",
    "Accessories & Functional": "Accessories",
  },
};

const addInput = document.getElementById("add-input");
const addBtn = document.getElementById("add-btn");
const suggestionsEl = document.getElementById("add-suggestions");
const addStatus = document.getElementById("add-status");

let typed = "";        // exactly what the user typed (without the auto-filled part)
let suggestions = [];
let activeIndex = -1;  // suggestion highlighted with the arrow keys

// Every equipment name we know, with the category it belongs in for this gym type
function vocabulary() {
  const categoryNames = CATEGORIES.map((c) => c.name);
  const fallback = categoryNames[categoryNames.length - 1];
  const fit = (cat) => (categoryNames.includes(cat) ? cat : CATEGORY_MAP[gymType][cat] || fallback);

  const words = new Map();
  const add = (name, category) => {
    if (gymType === "commercial" && name.startsWith("Bodyweight Only")) return;
    if (!words.has(normalize(name))) words.set(normalize(name), { name, category: fit(category) });
  };
  allItems().forEach((i) => add(i.name, i.category)); // this list first, so its names win
  Object.values(GYM_TYPES).forEach((type) => {
    type.categories.forEach((c) => c.items.forEach((name) => add(name, c.name)));
    type.extras.forEach((e) => add(e.name, e.category));
  });
  MORE_SUGGESTIONS.forEach((e) => add(e.name, e.category));
  return [...words.values()];
}

// Best matches first: names that start with the text, then a word that starts with it, then anywhere
function findSuggestions(text) {
  const q = text.trim().toLowerCase();
  if (!q) return [];
  const listed = new Set(allItems().map((i) => normalize(i.name)));
  return vocabulary()
    .map((w) => {
      const name = w.name.toLowerCase();
      const rank = name.startsWith(q) ? 0
        : name.split(/[\s/()-]+/).some((word) => word.startsWith(q)) ? 1
        : name.includes(q) ? 2 : -1;
      return { ...w, rank, listed: listed.has(normalize(w.name)) };
    })
    .filter((w) => w.rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.name.length - b.name.length)
    .slice(0, 6);
}

function renderSuggestions() {
  suggestionsEl.innerHTML = "";
  if (suggestions.length === 0) return closeSuggestions();

  const q = typed.trim().toLowerCase();
  suggestions.forEach((s, i) => {
    const li = document.createElement("li");
    li.id = `suggestion-${i}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === activeIndex ? "true" : "false");

    // Bold the part that matches what was typed
    const name = document.createElement("span");
    const at = s.name.toLowerCase().indexOf(q);
    if (at >= 0) {
      const mark = document.createElement("mark");
      mark.textContent = s.name.slice(at, at + q.length);
      name.append(s.name.slice(0, at), mark, s.name.slice(at + q.length));
    } else {
      name.textContent = s.name;
    }

    const tag = document.createElement("span");
    tag.className = "suggestion-tag";
    tag.textContent = s.listed ? "On your list" : s.category;

    li.append(name, tag);
    // mousedown (not click) so the input doesn't lose focus first
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      addEquipment(s.name);
    });
    suggestionsEl.appendChild(li);
  });

  suggestionsEl.hidden = false;
  addInput.setAttribute("aria-expanded", "true");
  if (activeIndex >= 0) addInput.setAttribute("aria-activedescendant", `suggestion-${activeIndex}`);
  else addInput.removeAttribute("aria-activedescendant");
}

function closeSuggestions() {
  suggestions = [];
  activeIndex = -1;
  suggestionsEl.hidden = true;
  addInput.setAttribute("aria-expanded", "false");
  addInput.removeAttribute("aria-activedescendant");
}

addInput.addEventListener("input", (e) => {
  typed = addInput.value;
  suggestions = findSuggestions(typed);
  activeIndex = -1;
  renderSuggestions();

  // Auto-fill the rest of the best match, selected so the next keystroke replaces it
  const top = suggestions[0];
  const deleting = e.inputType && e.inputType.startsWith("delete");
  const atEnd = addInput.selectionStart === typed.length;
  if (!deleting && atEnd && top && typed.trim() && top.name.toLowerCase().startsWith(typed.toLowerCase())) {
    addInput.value = typed + top.name.slice(typed.length);
    addInput.setSelectionRange(typed.length, addInput.value.length);
  }
});

addInput.addEventListener("keydown", (e) => {
  if ((e.key === "ArrowDown" || e.key === "ArrowUp") && suggestions.length) {
    e.preventDefault();
    const step = e.key === "ArrowDown" ? 1 : -1;
    activeIndex = (activeIndex + step + suggestions.length) % suggestions.length;
    addInput.value = suggestions[activeIndex].name;
    renderSuggestions();
  } else if (e.key === "Enter") {
    e.preventDefault();
    addEquipment(addInput.value);
  } else if (e.key === "Escape" && !suggestionsEl.hidden) {
    e.preventDefault();
    addInput.value = typed;
    closeSuggestions();
  }
});

addInput.addEventListener("blur", closeSuggestions);
addBtn.addEventListener("click", () => addEquipment(addInput.value));

// "weight vest" -> "Weight Vest" (leaves names the user capitalized alone)
function titleCase(text) {
  if (text !== text.toLowerCase()) return text;
  return text.replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

function addEquipment(raw) {
  const text = raw.trim().replace(/\s+/g, " ").slice(0, 60);
  if (!normalize(text)) {
    addStatus.textContent = "Type the name of a piece of equipment first.";
    return;
  }

  const key = normalize(text);
  const onList = allItems().find((i) => normalize(i.name) === key);
  if (onList) {
    setSelected(onList.name, true);
    addStatus.textContent = `${onList.name} is already on your list, so we checked it for you.`;
  } else {
    const known = vocabulary().find((w) => normalize(w.name) === key);
    const name = known ? known.name : titleCase(text);
    const category = known ? known.category : CATEGORIES[CATEGORIES.length - 1].name;
    state.added.push({ name, category, source: "typed" });
    setSelected(name, true);
    addStatus.textContent = `Added ${name} under ${category}.`;
  }

  render();
  addInput.value = "";
  typed = "";
  closeSuggestions();
  // On phones, keep the keyboard closed after adding so the list is visible
  if (!sheetQuery.matches) addInput.focus();
}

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
