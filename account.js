// Day 1 Fitness - accounts (Supabase): log in, sign up, password reset, and syncing
// equipment + settings to the signed-in person's account. Accounts are optional:
// without one, everything is saved on this device only.

const CFG = window.DAY1_CONFIG || {};
// Accounts need the Supabase keys, and don't work inside the claude.ai preview (it blocks outside connections)
const accountsAvailable = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase && !window.claude);
const sb = accountsAvailable
  ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
      auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

let currentUser = null;
let recoveryMode = false;   // arrived from a "reset your password" email
let syncState = "idle";     // idle | syncing | saved | error
let applyingRemote = false; // don't send settings back while loading them

const accountScreen = document.getElementById("account-content");
const accountBtn = document.getElementById("account-btn");

function displayName(user) {
  return user?.user_metadata?.display_name || user?.email?.split("@")[0] || "";
}

// ===== Header button =====
function updateAccountButton() {
  const label = accountBtn.querySelector(".account-label");
  const avatar = accountBtn.querySelector(".account-avatar");
  if (currentUser) {
    const name = displayName(currentUser);
    avatar.textContent = name.charAt(0).toUpperCase() || "?";
    label.textContent = name;
    accountBtn.setAttribute("aria-label", `Your account (${name})`);
  } else {
    avatar.textContent = "";
    label.textContent = "Log in";
    accountBtn.setAttribute("aria-label", "Log in or sign up");
  }
  accountBtn.classList.toggle("signed-in", !!currentUser);
}

// ===== Sign-in state =====
if (sb) {
  sb.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user || null;
    updateAccountButton();
    if (event === "PASSWORD_RECOVERY") {
      recoveryMode = true;
      location.hash = "#account";
    }
    // Supabase asks that other calls wait until after this callback returns
    if (event === "SIGNED_IN" || event === "INITIAL_SESSION") setTimeout(() => currentUser && onSignedIn(), 0);
    if (event === "SIGNED_OUT") setTimeout(refreshViews, 0);
    if (currentTab() === "account") setTimeout(renderAccount, 0);
  });
  // Remove the one-time ?code=... from email links once Supabase has used it
  if (new URLSearchParams(location.search).has("code")) {
    setTimeout(() => history.replaceState(null, "", location.pathname + location.hash), 1500);
  }
}
updateAccountButton();

let signedInOnce = null;
async function onSignedIn() {
  if (signedInOnce === currentUser.id) return; // already loaded for this person
  signedInOnce = currentUser.id;
  moveGuestBody();
  await migrateLocalHistory();
  await loadSettings();
  refreshViews();
}

// Re-draw whatever is on screen with the latest data
function refreshViews() {
  if (typeof gymChoice !== "undefined" && gymChoice) setGymType(gymChoice);
  const tab = currentTab();
  if (tab === "workout") renderWorkout();
  if (tab === "history") renderHistory();
  if (tab === "account") renderAccount();
}

// ===== Settings sync (equipment lists, days per week, logged weights, gym type) =====
function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function localSettings() {
  return {
    // The workout type, height and body weights ride along in the equipment column so the database doesn't need a new column
    equipment: { commercial: readJSON("day1-equipment-commercial"), home: readJSON("day1-equipment-home"), workoutType: wPrefs.focus, lastLifts: wPrefs.last, body: loadBody() },
    days_per_week: wPrefs.days,
    weights: wPrefs.weights,
    gym_type: typeof gymChoice !== "undefined" ? gymChoice : null,
  };
}

// Remembers (even across a refresh) that this person has changes not yet saved to their account
const UNSYNCED_KEY = "day1-unsynced";
const hasUnsynced = () => readJSON(UNSYNCED_KEY)?.user === currentUser?.id;

async function loadSettings() {
  const { data, error } = await sb.from("user_settings").select("*").eq("user_id", currentUser.id).maybeSingle();
  if (error) { syncState = "error"; return; }
  // New account, or changes made just before a refresh: save what's on this device
  if (!data || hasUnsynced()) { await pushSettings(); return; }
  applyingRemote = true;
  if (data.equipment?.commercial) writeJSON("day1-equipment-commercial", data.equipment.commercial);
  if (data.equipment?.home) writeJSON("day1-equipment-home", data.equipment.home);
  if (data.days_per_week) wPrefs.days = data.days_per_week;
  if (data.weights) wPrefs.weights = data.weights;
  if (data.equipment?.lastLifts) wPrefs.last = data.equipment.lastLifts;
  if (data.equipment?.workoutType) wPrefs.focus = data.equipment.workoutType;
  normalizeWorkoutPrefs();
  saveWorkoutPrefs();
  applyingRemote = false;
  syncState = "saved";
  // Height and body weights are combined, never replaced; send back anything the account was missing
  const merged = mergeBody(loadBody(), data.equipment?.body);
  storeBody(merged);
  if (JSON.stringify(merged) !== JSON.stringify(mergeBody(data.equipment?.body, null))) queueSettingsSync();
}

async function pushSettings() {
  const user = currentUser;
  if (!user) return;
  syncState = "syncing";
  const pending = readJSON(UNSYNCED_KEY)?.at;
  // Pick up body weights saved from another device first, so this save can't erase them
  const latest = await sb.from("user_settings").select("equipment").eq("user_id", user.id).maybeSingle();
  if (currentUser?.id !== user.id) return; // logged out meanwhile
  if (latest.error) {
    syncState = "error";
    if (currentTab() === "account") renderAccount();
    return;
  }
  storeBody(mergeBody(loadBody(), latest.data?.equipment?.body));
  const { error } = await sb.from("user_settings").upsert({
    user_id: user.id, ...localSettings(), updated_at: new Date().toISOString(),
  });
  syncState = error ? "error" : "saved";
  // All saved, unless something else changed in the meantime
  if (!error && readJSON(UNSYNCED_KEY)?.at === pending) {
    try { localStorage.removeItem(UNSYNCED_KEY); } catch (e) {}
  }
  if (currentTab() === "account") renderAccount();
}

// Called by equipment.js and workout.js whenever something is saved
let syncTimer = null;
function queueSettingsSync() {
  if (!currentUser || applyingRemote) return;
  writeJSON(UNSYNCED_KEY, { user: currentUser.id, at: `${Date.now()}-${Math.random()}` });
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushSettings, 1500);
}

// ===== Account screen =====
const AUTH_ERRORS = {
  "Invalid login credentials": "That email and password don't match. Check them and try again.",
  "Email not confirmed": "Please confirm your email first. Check your inbox for the link.",
  "User already registered": "There's already an account with that email. Try logging in instead.",
};
const friendlyError = (error) =>
  AUTH_ERRORS[error?.message] || error?.message || "Something went wrong. Check your internet connection and try again.";

let accountView = "login"; // login | signup
let accountMessage = "";
let confirmDelete = false;

function renderAccount() {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (!accountsAvailable) {
    accountScreen.innerHTML = `
      <div class="empty-state">
        <h1 class="headline" tabindex="-1">Accounts</h1>
        <p class="subhead">${window.claude
          ? "Accounts work on the public Day 1 Fitness website. In this preview, your progress is saved on this device."
          : "Accounts aren't switched on for this copy of the app yet, so your progress is saved on this device."}</p>
        <a class="btn" href="#history">See your history</a>
      </div>`;
    return;
  }

  if (recoveryMode && currentUser) {
    accountScreen.innerHTML = `
      <div class="page-intro"><h1 class="headline" tabindex="-1">Set a new password</h1></div>
      <form class="panel auth-form" id="new-password-form">
        <label for="new-password">New password</label>
        <input id="new-password" type="password" autocomplete="new-password" minlength="8" required>
        <p class="muted small">At least 8 characters.</p>
        <button type="submit" class="btn btn-block">Save new password</button>
        <p class="status" role="status">${esc(accountMessage)}</p>
      </form>`;
    document.getElementById("new-password-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const { error } = await sb.auth.updateUser({ password: document.getElementById("new-password").value });
      accountMessage = error ? friendlyError(error) : "Your password has been changed.";
      if (!error) recoveryMode = false;
      renderAccount();
    });
    return;
  }

  if (currentUser) {
    const syncText = { syncing: "Saving…", saved: "Everything is saved to your account.", error: "Couldn't reach the server. Your changes will save next time you're online.", idle: "Your history and settings are saved to your account." }[syncState];
    accountScreen.innerHTML = `
      <div class="page-intro">
        <span class="account-avatar big" aria-hidden="true">${esc(displayName(currentUser).charAt(0).toUpperCase())}</span>
        <h1 class="headline" tabindex="-1">${esc(displayName(currentUser))}</h1>
        <p class="subhead">${esc(currentUser.email)}</p>
      </div>
      <section class="panel account-panel">
        <p class="sync-line"><span class="sync-dot ${syncState}"></span>${syncText}</p>
        <p class="muted">Your workout history, equipment lists, days per week and logged weights follow you to any phone or computer you log in on.</p>
        <div class="account-actions">
          <a class="btn" href="#history">See your history</a>
          <button type="button" class="btn btn-outline" id="sign-out">Log out</button>
        </div>
      </section>
      <section class="panel account-panel danger">
        <h2>Delete my workout history</h2>
        <p class="muted">Removes every saved workout, your height and your body weights from your account. This can't be undone.</p>
        ${confirmDelete
          ? `<div class="account-actions"><button type="button" class="btn btn-danger" id="delete-yes">Yes, delete everything</button>
             <button type="button" class="btn btn-outline" id="delete-no">Cancel</button></div>`
          : `<button type="button" class="btn btn-outline" id="delete-history">Delete history…</button>`}
        <p class="status" role="status">${esc(accountMessage)}</p>
      </section>`;
    document.getElementById("sign-out").addEventListener("click", async () => {
      await sb.auth.signOut();
      signedInOnce = null;
      accountMessage = "";
      renderAccount();
    });
    document.getElementById("delete-history")?.addEventListener("click", () => { confirmDelete = true; accountMessage = ""; renderAccount(); });
    document.getElementById("delete-no")?.addEventListener("click", () => { confirmDelete = false; renderAccount(); });
    document.getElementById("delete-yes")?.addEventListener("click", async () => {
      const { error } = await sb.from("workouts").delete().eq("user_id", currentUser.id);
      if (!error) { clearBody(); await pushSettings(); }
      confirmDelete = false;
      accountMessage = error ? friendlyError(error) : "Your workout history was deleted.";
      renderAccount();
    });
    return;
  }

  const login = accountView === "login";
  accountScreen.innerHTML = `
    <div class="page-intro">
      <h1 class="headline" tabindex="-1">${login ? "Welcome back" : "Create your account"}</h1>
      <p class="subhead">${login ? "Log in to see your history on any device." : "Save your workouts and progress, and pick up on any phone or computer."}</p>
    </div>
    <div class="segmented auth-switch" role="tablist" aria-label="Log in or sign up">
      <button type="button" role="tab" aria-selected="${login}" data-view="login">Log in</button>
      <button type="button" role="tab" aria-selected="${!login}" data-view="signup">Sign up</button>
    </div>
    <form class="panel auth-form" id="auth-form" novalidate>
      ${login ? "" : `
        <label for="auth-name">Name</label>
        <input id="auth-name" type="text" autocomplete="nickname" maxlength="40" required placeholder="What should we call you?">`}
      <label for="auth-email">Email</label>
      <input id="auth-email" type="email" autocomplete="email" inputmode="email" required>
      <label for="auth-password">Password</label>
      <input id="auth-password" type="password" autocomplete="${login ? "current-password" : "new-password"}" minlength="8" required>
      ${login ? `<button type="button" class="link-btn forgot" id="forgot">Forgot password?</button>` : `<p class="muted small">At least 8 characters.</p>`}
      <button type="submit" class="btn btn-block" id="auth-submit">${login ? "Log in" : "Create account"}</button>
      <p class="status" role="status" id="auth-status">${esc(accountMessage)}</p>
      ${login ? "" : `<p class="muted small">We store your email, name, workout data, and your height and weight if you enter them, so you can log in from any device. You can delete your history any time.</p>`}
    </form>
    <p class="muted center small">No account? You can still use everything. Your progress is saved on this device.</p>`;

  accountScreen.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
    accountView = b.dataset.view;
    accountMessage = "";
    renderAccount();
  }));

  const status = document.getElementById("auth-status");
  const say = (text) => { accountMessage = text; status.textContent = text; };

  document.getElementById("forgot")?.addEventListener("click", async () => {
    const email = document.getElementById("auth-email").value.trim();
    if (!email) return say("Type your email above first, then tap Forgot password again.");
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    say(error ? friendlyError(error) : "If that email has an account, a reset link is on its way. Open it on this device.");
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    const name = document.getElementById("auth-name")?.value.trim();
    if (!login && !name) return say("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return say("Please enter a valid email address.");
    if (password.length < 8) return say("Your password needs at least 8 characters.");

    const submit = document.getElementById("auth-submit");
    submit.disabled = true;
    say(login ? "Logging in…" : "Creating your account…");
    const result = login
      ? await sb.auth.signInWithPassword({ email, password })
      : await sb.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: location.origin + location.pathname } });
    submit.disabled = false;

    if (result.error) return say(friendlyError(result.error));
    if (!login && !result.data.session) {
      accountView = "login";
      accountMessage = "Almost done! Check your email and tap the confirmation link, then log in here.";
      return renderAccount();
    }
    accountMessage = "";
    location.hash = "#history";
  });
}
