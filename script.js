// Day 1 Fitness - app shell: tabs, gym choice, and installing as an app

const form = document.getElementById("gym-form");
const homeAction = document.getElementById("home-action");

const GYM_CHOICES = ["commercial", "home"];
const TABS = ["home", "equipment", "workout", "history", "guide", "account"];
const TAB_TITLES = { home: "Home", equipment: "Equipment", workout: "Workout", history: "History", guide: "Equipment Guide", account: "Account" };

// New visitors start with nothing selected. Once someone picks a gym, it's kept until they change it.
const CHOICE_KEY = "day1-gym-choice";
let gymChoice = null;
try { gymChoice = localStorage.getItem(CHOICE_KEY); } catch (e) {}
if (!GYM_CHOICES.includes(gymChoice)) gymChoice = null;

// ===== Tabs =====
// Each tab has its own address (#home, #equipment, #workout), so the phone's back button works
function currentTab() {
  const tab = location.hash.slice(1);
  return TABS.includes(tab) ? tab : "home";
}

function showTab(tab, { focus = true } = {}) {
  TABS.forEach((name) => {
    document.getElementById(`screen-${name}`).hidden = name !== tab;
  });
  document.querySelectorAll(".tab").forEach((link) => {
    if (link.dataset.tab === tab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = tab === "home" ? "Day 1 Fitness" : `${TAB_TITLES[tab]} · Day 1 Fitness`;
  document.body.dataset.tab = tab; // the rest timer only shows on the Workout tab
  hidePreview();

  if (tab === "equipment") {
    document.getElementById("equipment-empty").hidden = !!gymChoice;
    document.getElementById("equipment-content").hidden = !gymChoice;
  }
  if (tab === "workout") renderWorkout();
  if (tab === "history") renderHistory();
  if (tab === "account") renderAccount();
  document.getElementById("account-btn").classList.toggle("active", tab === "account");

  window.scrollTo(0, 0);

  // Arrived from a picture's "See in guide" link: jump to that item
  if (tab === "guide" && pendingGuideItem) {
    const item = pendingGuideItem;
    pendingGuideItem = null;
    if (highlightGuideItem(item)) return;
  }

  if (focus) {
    // Move focus to the visible heading so screen readers announce the new screen
    const heading = [...document.querySelectorAll(`#screen-${tab} .headline`)].find((h) => h.offsetParent);
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => showTab(currentTab()));

// ===== Home: gym choice =====
form.addEventListener("change", (event) => {
  if (!GYM_CHOICES.includes(event.target.value)) return;
  gymChoice = event.target.value;
  try { localStorage.setItem(CHOICE_KEY, gymChoice); } catch (e) {}
  setGymType(gymChoice);
  queueSettingsSync();
  homeAction.hidden = false;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (gymChoice) location.hash = "#equipment";
});

// ===== Workout tab (the routine itself comes in the next step) =====
function renderWorkout() {
  const empty = document.getElementById("workout-empty");
  const plan = document.getElementById("workout-plan");
  const summary = document.getElementById("workout-summary");
  const action = document.getElementById("workout-action");
  const showEmpty = (text, label, href) => {
    summary.textContent = text;
    action.textContent = label;
    action.href = href;
    empty.hidden = false;
    plan.hidden = true;
    plan.innerHTML = "";
  };

  if (!gymChoice) return showEmpty("Start by choosing where you'll train.", "Choose a gym type", "#home");

  const { selected, confirmed } = getEquipmentSummary();
  if (!confirmed || selected.length === 0) {
    return showEmpty("Confirm your equipment first, then we'll build a routine around it.", "Go to equipment", "#equipment");
  }

  empty.hidden = true;
  plan.hidden = false;
  renderWorkoutPlan(selected, gymChoice);
}

// ===== Start up =====
// Show the saved gym choice, or nothing for a new visitor
form.reset();
if (gymChoice) {
  form.querySelector(`input[value="${gymChoice}"]`).checked = true;
  homeAction.hidden = false;
  setGymType(gymChoice);
}
showTab(currentTab(), { focus: false });

// ===== Installable app: works offline once loaded =====
// Skipped on the claude.ai link, which can't install service workers
if ("serviceWorker" in navigator && !window.claude && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
  // When a new version takes over, reload once so the page and its files all match
  if (navigator.serviceWorker.controller) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
  }
}
