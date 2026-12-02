// Day 1 Fitness - Guide tab: the equipment on the commercial and home checklists, A to Z, with pictures.
// The checklist hover pictures come from the same entries, so both always match.

// Plural and singular names count as one item ("Barbells" and "Barbell")
const guideKey = (name) => normalize(name).replace(/s$/, "");

// Every equipment name the app knows (for looking up pictures of typed-in or photo-found items)
function allKnownNames() {
  const names = [];
  Object.values(GYM_TYPES).forEach((type) => {
    type.categories.forEach((c) => names.push(...c.items));
    type.extras.forEach((e) => names.push(e.name));
  });
  MORE_SUGGESTIONS.forEach((e) => names.push(e.name));
  names.push(...Object.keys(PHOTO_FOR));
  return names;
}

// Only the equipment on the commercial and home checklists (what the Guide page shows)
function checklistNames() {
  const names = [];
  Object.values(GYM_TYPES).forEach((type) => type.categories.forEach((c) => names.push(...c.items)));
  return names;
}

function buildEntries(names) {
  const byKey = new Map();
  names.forEach((name) => {
    if (name.startsWith("Bodyweight Only")) return; // not a piece of equipment
    const key = guideKey(name);
    const existing = byKey.get(key);
    // Keep the shorter (singular) name when two versions exist
    if (!existing || name.length < existing.name.length) {
      const photoKey = PHOTO_BY_NAME.get(normalize(name)) || existing?.photoKey;
      byKey.set(key, { name, key, photoKey });
    } else if (!existing.photoKey) {
      existing.photoKey = PHOTO_BY_NAME.get(normalize(name));
    }
  });

  return [...byKey.values()]
    .map((e) => ({ ...e, photo: e.photoKey && typeof PHOTOS !== "undefined" ? PHOTOS[e.photoKey] : null }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const GUIDE_ENTRIES = buildEntries(checklistNames());
const GUIDE_KEYS = new Set(GUIDE_ENTRIES.map((e) => e.key));
const PHOTO_ENTRIES = new Map(buildEntries(allKnownNames()).map((e) => [e.key, e]));

// Used by the checklist: the picture entry for a name (typed or AI-found names match loosely)
function guideEntryFor(name) {
  return PHOTO_ENTRIES.get(guideKey(name)) || null;
}

// Whether the Guide page lists this item (so "See in guide" has somewhere to go)
function isInGuide(name) {
  return GUIDE_KEYS.has(guideKey(name));
}

const guideCardId = (entry) => `guide-${entry.key}`;

// ===== Render the Guide page =====
function renderGuide() {
  const lettersEl = document.getElementById("guide-letters");
  const listEl = document.getElementById("guide-list");
  const withPhotos = GUIDE_ENTRIES.filter((e) => e.photo).length;
  document.getElementById("guide-count").textContent =
    `${GUIDE_ENTRIES.length} pieces of equipment, ${withPhotos} with photos.`;

  // Group by first letter
  const groups = new Map();
  GUIDE_ENTRIES.forEach((entry) => {
    const letter = entry.name[0].toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(entry);
  });

  groups.forEach((entries, letter) => {
    // Jump-to-letter button (buttons, not links, so the tab address stays #guide)
    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "letter-jump";
    jump.textContent = letter;
    jump.setAttribute("aria-label", `Jump to ${letter}`);
    jump.addEventListener("click", () => {
      const heading = document.getElementById(`guide-letter-${letter}`);
      heading.scrollIntoView({ behavior: smoothScroll(), block: "start" });
      heading.focus({ preventScroll: true });
    });
    lettersEl.appendChild(jump);

    const section = document.createElement("section");
    section.className = "guide-group";
    section.setAttribute("aria-labelledby", `guide-letter-${letter}`);

    const heading = document.createElement("h2");
    heading.className = "guide-letter";
    heading.id = `guide-letter-${letter}`;
    heading.tabIndex = -1;
    heading.textContent = letter;

    const grid = document.createElement("ul");
    grid.className = "guide-grid";
    entries.forEach((entry) => grid.appendChild(makeGuideCard(entry)));

    section.append(heading, grid);
    listEl.appendChild(section);
  });
}

function makeGuideCard(entry) {
  const li = document.createElement("li");
  li.className = "guide-card";
  li.id = guideCardId(entry);
  li.tabIndex = -1;

  const name = document.createElement("h3");
  name.textContent = entry.name;
  li.appendChild(name);

  if (entry.photo) {
    const img = document.createElement("img");
    img.src = entry.photo.file;
    img.alt = `Photo of ${entry.name}`;
    img.loading = "lazy";
    img.decoding = "async";
    const credit = document.createElement("p");
    credit.className = "guide-credit";
    credit.textContent = `Photo: ${entry.photo.artist || "Wikimedia Commons"} · ${entry.photo.license}`;
    li.append(img, credit);
  } else {
    const empty = document.createElement("div");
    empty.className = "guide-no-photo";
    empty.textContent = "Photo coming soon";
    li.appendChild(empty);
  }
  return li;
}

function smoothScroll() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

// Called by script.js after the Guide tab opens from a "See in guide" link
function highlightGuideItem(name) {
  const entry = isInGuide(name) && guideEntryFor(name);
  const card = entry && document.getElementById(guideCardId(entry));
  if (!card) return false;
  card.scrollIntoView({ block: "center" });
  card.focus({ preventScroll: true });
  card.classList.remove("flash");
  void card.offsetWidth; // restart the highlight animation
  card.classList.add("flash");
  return true;
}

renderGuide();
