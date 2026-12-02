// Day 1 Fitness - How-to cards: an original placard-style guide for each piece of equipment.
// Each card has a start -> finish diagram, numbered steps, muscles worked and a safety tip.
// The Workout tab will show these beside each exercise. Nothing here is copied from manufacturers.

// ===== Stick-figure diagrams =====
// Figures face right. Angles are in degrees:
//   t (torso): 0 = upright, positive leans forward, negative leans back (-90 = lying on your back, head to the left)
//   a (arm) and l (leg): [upper, lower], each measured from pointing straight down, positive swings forward
//   (90 = straight forward, 180 = straight up). f (foot): 0 = flat, positive = toes up.
// a2 / l2 are the far arm and leg (drawn lighter). Props can use joint names (S shoulder, E elbow,
// W wrist, P hip, K knee, A ankle, T toe, H head) or [joint, dx, dy] offsets.
const BONES = { torso: 30, neck: 9, upperArm: 15, forearm: 14, thigh: 20, shin: 20, foot: 7 };

function rad(d) { return (d * Math.PI) / 180; }
function limbEnd(from, len, angle) {
  return { x: from.x + len * Math.sin(rad(angle)), y: from.y + len * Math.cos(rad(angle)) };
}

function solvePose(p) {
  const J = {};
  J.P = { x: p.h[0], y: p.h[1] };
  const t = p.t || 0;
  J.S = { x: J.P.x + BONES.torso * Math.sin(rad(t)), y: J.P.y - BONES.torso * Math.cos(rad(t)) };
  J.H = { x: J.S.x + BONES.neck * Math.sin(rad(t)), y: J.S.y - BONES.neck * Math.cos(rad(t)) };
  const arm = (a) => { const E = limbEnd(J.S, BONES.upperArm, a[0]); return [E, limbEnd(E, BONES.forearm, a[1])]; };
  const leg = (l, f) => {
    const K = limbEnd(J.P, BONES.thigh, l[0]);
    const A = limbEnd(K, BONES.shin, l[1]);
    const T = { x: A.x + BONES.foot * Math.cos(rad(f || 0)), y: A.y - BONES.foot * Math.sin(rad(f || 0)) };
    return [K, A, T];
  };
  [J.E, J.W] = arm(p.a || [0, 0]);
  [J.K, J.A, J.T] = leg(p.l || [0, 0], p.f);
  if (p.a2) [J.E2, J.W2] = arm(p.a2);
  if (p.l2) [J.K2, J.A2, J.T2] = leg(p.l2, p.f2 ?? p.f);
  return J;
}

// A point can be [x, y], "W", or ["W", dx, dy]; an x or y can also be "W.x" / "W.y+3"
function point(spec, J) {
  if (typeof spec === "string") return J[spec];
  if (spec.length === 3 && typeof spec[0] === "string" && J[spec[0]]) {
    return { x: J[spec[0]].x + spec[1], y: J[spec[0]].y + spec[2] };
  }
  const coord = (v, axis) => {
    if (typeof v === "number") return v;
    const m = /^([A-Z]\d?)\.([xy])([+-]\d+(?:\.\d+)?)?$/.exec(v);
    return J[m[1]][m[2]] + (m[3] ? parseFloat(m[3]) : 0);
  };
  return { x: coord(spec[0], "x"), y: coord(spec[1], "y") };
}

const r1 = (n) => Math.round(n * 10) / 10;
const line = (a, b, cls) => `<line class="${cls}" x1="${r1(a.x)}" y1="${r1(a.y)}" x2="${r1(b.x)}" y2="${r1(b.y)}"/>`;

function drawProp(prop, J) {
  const [kind, ...args] = prop;
  const P = (s) => point(s, J);
  switch (kind) {
    case "line": return line(P(args[0]), P(args[1]), args[2] || "eq");
    case "light": return line(P(args[0]), P(args[1]), "eq-light");
    case "pad": { const a = P(args[0]), b = P(args[1]); return line(a, b, "pad-out") + line(a, b, "pad-in"); }
    case "cable": return line(P(args[0]), P(args[1]), "cable");
    case "circle": { const c = P(args[0]); return `<circle class="${args[2] || "eq-fill"}" cx="${r1(c.x)}" cy="${r1(c.y)}" r="${args[1]}"/>`; }
    case "handle": { const c = P(args[0]); return `<circle class="eq-solid" cx="${r1(c.x)}" cy="${r1(c.y)}" r="2.6"/>`; }
    case "db": { const c = P(args[0]); return `<circle class="eq-solid" cx="${r1(c.x)}" cy="${r1(c.y)}" r="4.2"/>`; }
    case "plate": { const c = P(args[0]); return `<circle class="eq-fill" cx="${r1(c.x)}" cy="${r1(c.y)}" r="${args[1] || 10}"/><circle class="eq-solid" cx="${r1(c.x)}" cy="${r1(c.y)}" r="2"/>`; }
    case "kb": { const c = P(args[0]); return `<path class="eq" d="M${r1(c.x - 3)} ${r1(c.y + 3)} V${r1(c.y)} H${r1(c.x + 3)} V${r1(c.y + 3)}"/><circle class="eq-solid" cx="${r1(c.x)}" cy="${r1(c.y + 8)}" r="5.5"/>`; }
    case "ball": { const c = P(args[0]); return `<circle class="eq-fill" cx="${r1(c.x)}" cy="${r1(c.y)}" r="${args[1] || 6}"/>`; }
    case "loop": { const c = P(args[0]); return `<ellipse class="band" cx="${r1(c.x)}" cy="${r1(c.y)}" rx="3" ry="5"/>`; }
    case "band": { // a band from the foot up to the hand, bowed slightly forward
      const a = P(args[0]), b = P(args[1]);
      return `<path class="band" d="M${r1(a.x)} ${r1(a.y)} Q${r1((a.x + b.x) / 2 + 6)} ${r1((a.y + b.y) / 2)} ${r1(b.x)} ${r1(b.y)}"/>`;
    }
    case "rope": { // jump rope: "up" swings over the head, "down" passes under the feet
      const w = J.W, top = J.H.y - 16, bottom = Math.max(J.A.y, J.T.y) + 6;
      const y = args[0] === "up" ? top : bottom;
      return `<path class="band" d="M${r1(w.x)} ${r1(w.y)} C${r1(w.x + 12)} ${r1(y)} ${r1(J.P.x - 26)} ${r1(y)} ${r1(J.P.x - 18)} ${r1(w.y)}"/>`;
    }
    case "path": return `<path class="${args[1] || "eq"}" d="${args[0]}"/>`;
    case "rect": return `<rect class="${args[4] || "eq-fill"}" x="${args[0]}" y="${args[1]}" width="${args[2]}" height="${args[3]}" rx="1.5"/>`;
    default: return "";
  }
}

function drawFigure(J) {
  let s = "";
  if (J.E2) s += line(J.S, J.E2, "fig-far") + line(J.E2, J.W2, "fig-far");
  if (J.K2) s += line(J.P, J.K2, "fig-far") + line(J.K2, J.A2, "fig-far") + line(J.A2, J.T2, "fig-far");
  s += line(J.P, J.S, "fig fig-torso");
  // Near leg and arm get a thin outline in the background color so they stay visible over the body
  const leg = (c) => line(J.P, J.K, c) + line(J.K, J.A, c) + line(J.A, J.T, c);
  const arm = (c) => line(J.S, J.E, c) + line(J.E, J.W, c);
  s += leg("fig-halo") + leg("fig");
  s += arm("fig-halo") + arm("fig");
  s += `<circle class="fig-head" cx="${r1(J.H.x)}" cy="${r1(J.H.y)}" r="6.5"/>`;
  return s;
}

// One panel (start or finish) as an SVG string
function drawPanel(pose, card) {
  if (typeof pose === "string") return pose; // hand-drawn panel (front views)
  const J = solvePose(pose);
  const props = [...(card.props || []), ...(pose.props || [])];
  const back = props.filter((p) => !p.front).map((p) => drawProp(p, J)).join("");
  const front = props.filter((p) => p.front).map((p) => drawProp(p, J)).join("");
  const floor = card.noFloor ? "" : `<line class="floor" x1="4" y1="94" x2="116" y2="94"/>`;
  return floor + back + drawFigure(J) + front;
}

// Mark a prop to draw in front of the figure
const front = (p) => Object.assign(p, { front: true });

// ===== Shared poses =====
const STAND = { h: [60, 52], t: 0, a: [10, 4], l: [0, 0] }; // arms hang slightly forward so they show
const stand = (extra) => ({ ...STAND, ...extra });
const SEAT = (x, extra) => ({ h: [x, 72], t: 0, a: [0, 0], l: [90, 0], ...extra }); // seated, thighs level

const seatPads = (x) => [["pad", [x - 8, 76], [x + 12, 76]], ["pad", [x - 6, 74], [x - 6, 38]], ["light", [x + 2, 79], [x + 2, 94]]];

const GOBLET_SQUAT_BOTTOM = { h: [44, 70], t: 30, a: [20, 150], l: [80, -10] };
const BACK_SQUAT_TOP = stand({ a: [-35, 150] });
const BACK_SQUAT_BOTTOM = { h: [42, 72], t: 40, a: [-10, 160], l: [85, -5] };
const HANG = { h: [60, 67], t: 0, a: [178, 178], l: [10, -75] };
const PULLED_UP = { h: [60, 39], t: 0, a: [20, 200], l: [10, -75] };
const CURL_DOWN = stand();
const CURL_UP = stand({ a: [0, 155] });

// Front-view panels for the hip abductor machine (drawn by hand)
function hipMachinePanel(apart) {
  const k = apart ? 18 : 4;   // how far each knee is from the middle
  const kneeL = 60 - k, kneeR = 60 + k;
  return `<line class="floor" x1="4" y1="94" x2="116" y2="94"/>
    <line class="pad-out" x1="40" y1="62" x2="80" y2="62"/><line class="pad-in" x1="40" y1="62" x2="80" y2="62"/>
    <line class="eq-light" x1="60" y1="66" x2="60" y2="94"/>
    <line class="pad-out" x1="${kneeL - 5}" y1="64" x2="${kneeL - 5}" y2="74"/><line class="pad-in" x1="${kneeL - 5}" y1="64" x2="${kneeL - 5}" y2="74"/>
    <line class="pad-out" x1="${kneeR + 5}" y1="64" x2="${kneeR + 5}" y2="74"/><line class="pad-in" x1="${kneeR + 5}" y1="64" x2="${kneeR + 5}" y2="74"/>
    <line class="fig" x1="60" y1="57" x2="60" y2="26"/>
    <line class="fig" x1="49" y1="26" x2="71" y2="26"/>
    <line class="fig" x1="49" y1="26" x2="44" y2="44"/><line class="fig" x1="44" y1="44" x2="44" y2="58"/>
    <line class="fig" x1="71" y1="26" x2="76" y2="44"/><line class="fig" x1="76" y1="44" x2="76" y2="58"/>
    <circle class="eq-solid" cx="44" cy="59" r="2.6"/><circle class="eq-solid" cx="76" cy="59" r="2.6"/>
    <line class="fig" x1="53" y1="58" x2="67" y2="58"/>
    <line class="fig" x1="53" y1="58" x2="${kneeL}" y2="69"/><line class="fig" x1="${kneeL}" y1="69" x2="${kneeL + (apart ? 6 : 0)}" y2="90"/>
    <line class="fig" x1="67" y1="58" x2="${kneeR}" y2="69"/><line class="fig" x1="${kneeR}" y1="69" x2="${kneeR - (apart ? 6 : 0)}" y2="90"/>
    <circle class="fig-head" cx="60" cy="15" r="6.5"/>`;
}

// ===== The cards =====
// equipment: which equipment names (from the checklists) use this card
const HOWTO_CARDS = [
  {
    equipment: ["Dumbbells"], title: "Dumbbell Curl",
    start: CURL_DOWN, end: CURL_UP, props: [front(["db", "W"])],
    steps: [
      "Stand tall, feet hip-width apart, with a dumbbell in each hand, palms facing forward.",
      "Keep your elbows tucked in at your sides.",
      "Curl the weights up toward your shoulders.",
      "Lower them slowly until your arms are straight.",
    ],
    works: ["Biceps", "Forearms"],
    tip: "Don't swing your body. If you have to swing, the weight is too heavy.",
  },
  {
    equipment: ["Adjustable Dumbbells"], title: "Dumbbell Shoulder Press",
    start: stand({ a: [20, 180] }), end: stand({ a: [178, 178] }), props: [front(["db", "W"])],
    steps: [
      "Set both dumbbells to the same weight with the dial or pins, and check that they're locked.",
      "Stand tall with the dumbbells at your shoulders, palms facing forward.",
      "Press them straight up until your arms are straight overhead.",
      "Lower slowly back to your shoulders.",
    ],
    works: ["Shoulders", "Triceps"],
    tip: "Tighten your stomach so your lower back doesn't arch.",
  },
  {
    equipment: ["Barbells", "Barbell"], title: "Barbell Deadlift",
    start: { h: [44, 66], t: 62, a: [-12, -12], l: [72, -12] },
    end: { h: [59, 52], t: 0, a: [0, 0], l: [0, 0] },
    props: [["plate", "W", 12]],
    steps: [
      "Stand with feet hip-width apart and the bar over the middle of your feet.",
      "Push your hips back and bend your knees to grip the bar just outside your legs.",
      "Flatten your back, tighten your stomach, and push the floor away to stand up tall.",
      "Lower the bar by pushing your hips back, keeping it close to your legs.",
    ],
    works: ["Glutes", "Hamstrings", "Back"],
    tip: "Keep your back flat the whole time. Learn the movement with just the bar first.",
  },
  {
    equipment: ["Weight Plates"], title: "Plate Front Raise",
    start: stand({ a: [8, 8] }), end: stand({ a: [90, 90] }), props: [front(["plate", "W", 9])],
    steps: [
      "Hold a light plate with both hands on the sides, at 3 and 9 o'clock.",
      "Stand tall with a slight bend in your knees.",
      "Raise the plate in front of you to shoulder height, arms nearly straight.",
      "Lower it slowly.",
    ],
    works: ["Front of shoulders"],
    tip: "Start light. A 5 or 10 lb plate is plenty.",
  },
  {
    equipment: ["Kettlebells"], title: "Goblet Squat",
    start: stand({ a: [0, 130] }), end: GOBLET_SQUAT_BOTTOM, props: [front(["kb", "W"])],
    steps: [
      "Hold a kettlebell by the handle (or one dumbbell by its end) at your chest, elbows pointing down.",
      "Stand with feet a little wider than your hips, toes turned slightly out.",
      "Sit your hips down and back until your thighs are about level with the floor.",
      "Push through your whole foot to stand back up.",
    ],
    works: ["Quads", "Glutes", "Core"],
    tip: "Keep your chest up and your knees pointing the same way as your toes.",
  },
  {
    equipment: ["EZ Curl Bar"], title: "EZ Bar Curl",
    start: CURL_DOWN, end: CURL_UP, props: [front(["plate", "W", 7])],
    steps: [
      "Hold the bar on the angled grips with palms facing up, hands about shoulder-width apart.",
      "Stand tall with your elbows at your sides.",
      "Curl the bar up toward your shoulders.",
      "Lower it slowly until your arms are straight.",
    ],
    works: ["Biceps", "Forearms"],
    tip: "The angled grips are easier on your wrists than a straight bar.",
  },
  {
    equipment: ["Flat Bench"], title: "Dumbbell Bench Press",
    start: { h: [72, 67], t: -90, a: [30, 180], l: [70, 0] },
    end: { h: [72, 67], t: -90, a: [180, 180], l: [70, 0] },
    props: [["pad", [22, 71.5], [80, 71.5]], ["light", [30, 75], [30, 94]], ["light", [74, 75], [74, 94]], front(["db", "W"])],
    steps: [
      "Sit on the end of the bench with the dumbbells on your thighs, then lie back and bring them to your chest.",
      "Plant your feet flat on the floor.",
      "Press the weights straight up over your chest until your arms are straight.",
      "Lower them slowly until your elbows are just below the bench.",
    ],
    works: ["Chest", "Shoulders", "Triceps"],
    tip: "Keep your back and head on the bench the whole time.",
  },
  {
    equipment: ["Adjustable Bench"], title: "Incline Dumbbell Press",
    start: { h: [62, 70], t: -30, a: [-15, 170], l: [80, 0] },
    end: { h: [62, 70], t: -30, a: [176, 176], l: [80, 0] },
    props: [["pad", [56, 74], [39, 42]], ["pad", [54, 75], [72, 75]], ["light", [62, 78], [62, 94]], front(["db", "W"])],
    steps: [
      "Set the back of the bench to a low incline, about 30 degrees.",
      "Sit back with a dumbbell at each shoulder and your feet flat on the floor.",
      "Press the weights up until your arms are straight above your shoulders.",
      "Lower them slowly back to your shoulders.",
    ],
    works: ["Upper chest", "Shoulders", "Triceps"],
    tip: "A low incline works more chest. A steep one turns it into a shoulder press.",
  },
  {
    equipment: ["Squat / Power Rack", "Squat Rack"], title: "Barbell Back Squat",
    start: BACK_SQUAT_TOP, end: BACK_SQUAT_BOTTOM,
    props: [["light", [26, 6], [26, 94]], ["light", [96, 6], [96, 94]],
      ["line", [26, 60], [34, 60]], ["line", [88, 60], [96, 60]], front(["plate", ["S", -3, -1], 12])],
    steps: [
      "Set the safety bars just below where the bar will be at the bottom of your squat.",
      "Step under the bar so it rests on your upper back, not your neck. Lift it off and take two steps back.",
      "Sit your hips down and back until your thighs are about level with the floor.",
      "Push up through your whole foot to stand.",
    ],
    works: ["Quads", "Glutes", "Core"],
    tip: "Always squat inside the rack with the safety bars set. Learn with just the bar first.",
  },
  {
    equipment: ["Smith Machine"], title: "Smith Machine Squat",
    start: BACK_SQUAT_TOP, end: BACK_SQUAT_BOTTOM,
    props: [["light", ["S.x-3", 4], ["S.x-3", 94]], front(["plate", ["S", -3, -1], 12])],
    steps: [
      "Set the bar at shoulder height and the safety stops just below your squat depth.",
      "Step under, rest the bar on your upper back, and twist the bar to unhook it.",
      "Squat down until your thighs are about level with the floor, then stand back up.",
      "Twist the bar to hook it back on when you're done.",
    ],
    works: ["Quads", "Glutes"],
    tip: "The bar moves on rails, which makes it a good way to learn the squat.",
  },
  {
    equipment: ["Pull-Up / Dip Station", "Doorway Pull-Up Bar"], title: "Pull-Up",
    start: HANG, end: PULLED_UP, noFloor: true, viewBox: "0 -14 120 114",
    props: [["line", [40, 8], [82, 8]], front(["handle", "W"])],
    steps: [
      "Grab the bar with palms facing away, hands a little wider than your shoulders.",
      "Hang with straight arms and your feet off the floor.",
      "Pull your chest toward the bar until your chin passes it.",
      "Lower yourself slowly to a full hang.",
    ],
    works: ["Back", "Biceps"],
    tip: "Can't do one yet? Practice hanging, or use the assisted pull-up machine or a resistance band.",
  },
  {
    equipment: ["Assisted Pull-Up / Dip Machine"], title: "Assisted Pull-Up",
    start: { h: [60, 67], t: 0, a: [178, 178], l: [0, -90] },
    end: { h: [60, 39], t: 0, a: [20, 200], l: [0, -90] },
    noFloor: true, viewBox: "0 -14 120 114",
    props: [["line", [40, 8], [82, 8]], ["light", [98, -10], [98, 100]], ["pad", ["K", -18, 4], ["K", 4, 4]], front(["handle", "W"])],
    steps: [
      "Set the pin in the weight stack. More weight gives you more help.",
      "Kneel on the pad and grab the handles above you, palms facing away.",
      "Pull yourself up until your chin is over the handles.",
      "Lower slowly until your arms are straight.",
    ],
    works: ["Back", "Biceps"],
    tip: "As you get stronger, lower the assist weight a little at a time.",
  },
  {
    equipment: ["Cable Crossover"], title: "Cable Tricep Pushdown",
    start: stand({ h: [56, 52], t: 8, a: [5, 150] }), end: stand({ h: [56, 52], t: 8, a: [5, 5] }),
    props: [["light", [86, 2], [86, 94]], ["circle", [82, 6], 3], ["cable", "W", [82, 6]], front(["handle", "W"])],
    steps: [
      "Attach a rope or short bar to the top pulley and grab it with both hands.",
      "Stand close, lean forward slightly, and keep your elbows tight against your sides.",
      "Push the handle down until your arms are straight.",
      "Let it rise slowly back to about chest height.",
    ],
    works: ["Triceps"],
    tip: "Only your forearms should move. Keep your elbows still.",
  },
  {
    equipment: ["Functional Trainer"], title: "Standing Cable Chest Press",
    start: { h: [62, 52], t: 10, a: [-50, 90], l: [12, 0], l2: [-14, 0] },
    end: { h: [62, 52], t: 10, a: [88, 88], l: [12, 0], l2: [-14, 0] },
    props: [["light", [12, 2], [12, 94]], ["circle", [16, 30], 3], ["cable", "W", [16, 30]], front(["handle", "W"])],
    steps: [
      "Set both pulleys to chest height and grab a handle in each hand.",
      "Face away from the machine with one foot in front of the other.",
      "Press the handles forward until your arms are straight.",
      "Return slowly until your hands are beside your chest.",
    ],
    works: ["Chest", "Shoulders", "Triceps"],
    tip: "Keep your stomach tight so the cables don't pull you backward.",
  },
  {
    equipment: ["Lat Pulldown"], title: "Lat Pulldown",
    start: SEAT(55, { t: -12, a: [178, 178] }), end: SEAT(55, { t: -12, a: [15, 165] }),
    props: [["pad", [46, 76], [66, 76]], ["light", [56, 79], [56, 94]], ["circle", ["K", -3, -6], 4],
      ["cable", "W", ["W.x", -2]], front(["line", ["W", -9, 0], ["W", 9, 0]])],
    steps: [
      "Adjust the thigh pad so your legs are locked in snugly.",
      "Grab the bar a little wider than your shoulders and sit down.",
      "Pull the bar down to your upper chest, squeezing your shoulder blades together.",
      "Let the bar rise slowly until your arms are straight.",
    ],
    works: ["Upper back (lats)", "Biceps"],
    tip: "Pull to the front of your chest, never behind your neck.",
  },
  {
    equipment: ["Seated Cable Row"], title: "Seated Cable Row",
    start: { h: [36, 72], t: 8, a: [88, 88], l: [75, 100] },
    end: { h: [36, 72], t: -5, a: [-35, 92], l: [75, 100] },
    props: [["pad", [22, 76], [56, 76]], ["light", [38, 79], [38, 94]], ["line", ["A", 3, -9], ["A", 3, 7]],
      ["circle", [108, 60], 3], ["cable", "W", [108, 60]], front(["handle", "W"])],
    steps: [
      "Sit with your feet on the footplates and your knees slightly bent.",
      "Grab the handle and sit up tall with your arms straight.",
      "Pull the handle to your stomach, squeezing your shoulder blades together.",
      "Let your arms straighten slowly without rounding your back.",
    ],
    works: ["Middle back", "Biceps"],
    tip: "Keep your body still. Don't rock back and forth to move the weight.",
  },
  {
    equipment: ["Chest Press Machine"], title: "Machine Chest Press",
    start: SEAT(40, { a: [-40, 90] }), end: SEAT(40, { a: [90, 90] }),
    props: [...seatPads(40), front(["handle", "W"])],
    steps: [
      "Adjust the seat so the handles line up with the middle of your chest.",
      "Sit with your back flat against the pad and grab the handles.",
      "Push the handles forward until your arms are straight but not locked.",
      "Bring them back slowly until your hands are beside your chest.",
    ],
    works: ["Chest", "Shoulders", "Triceps"],
    tip: "Breathe out as you push and in as you come back.",
  },
  {
    equipment: ["Shoulder Press Machine"], title: "Machine Shoulder Press",
    start: SEAT(40, { a: [25, 175] }), end: SEAT(40, { a: [176, 176] }),
    props: [...seatPads(40), front(["handle", "W"])],
    steps: [
      "Adjust the seat so the handles start at about shoulder height.",
      "Sit with your back against the pad and grab the handles.",
      "Press straight up until your arms are almost straight.",
      "Lower slowly back to shoulder height.",
    ],
    works: ["Shoulders", "Triceps"],
    tip: "Keep your back against the pad. Don't arch to push more weight.",
  },
  {
    equipment: ["Pec Deck / Chest Fly Machine"], title: "Pec Deck Fly",
    start: SEAT(40, { a: [-80, 180] }), end: SEAT(40, { a: [80, 180] }),
    props: [...seatPads(40), front(["pad", "E", ["E", 0, -12]])],
    steps: [
      "Adjust the seat so your elbows are at about shoulder height.",
      "Sit with your back flat and place your forearms or hands on the pads.",
      "Squeeze your arms together in front of your chest.",
      "Open your arms slowly until you feel a light stretch across your chest.",
    ],
    works: ["Chest"],
    tip: "Don't let your arms go further back than your body, to protect your shoulders.",
  },
  {
    equipment: ["Bicep Curl Machine"], title: "Machine Bicep Curl",
    start: SEAT(36, { t: 15, a: [55, 60] }), end: SEAT(36, { t: 15, a: [55, 175] }),
    props: [["pad", [28, 76], [48, 76]], ["light", [38, 79], [38, 94]], ["pad", ["S", 3, 7], ["E", 2, 6]], front(["handle", "W"])],
    steps: [
      "Adjust the seat so your armpits rest on the top of the pad.",
      "Rest the backs of your arms on the pad and grab the handles.",
      "Curl the handles up toward your shoulders.",
      "Lower slowly until your arms are almost straight.",
    ],
    works: ["Biceps"],
    tip: "Keep your upper arms on the pad the whole time.",
  },
  {
    equipment: ["Leg Press"], title: "Leg Press",
    start: { h: [40, 64], t: -50, a: [30, 60], l: [150, 60] },
    end: { h: [40, 64], t: -50, a: [30, 60], l: [112, 112] },
    props: [["light", [60, 74], [108, 46]], ["pad", [36, 70], [13, 51]], ["pad", [34, 70], [50, 70]],
      ["light", [42, 73], [42, 94]], ["line", ["A", 1, -11], ["A", 7, 9]]],
    steps: [
      "Sit with your back and hips flat against the seat.",
      "Place your feet hip-width apart in the middle of the footplate.",
      "Release the safety handles and lower the plate until your knees are bent about 90 degrees.",
      "Push the plate back up without locking your knees.",
    ],
    works: ["Quads", "Glutes", "Hamstrings"],
    tip: "Don't let your lower back lift off the seat at the bottom.",
  },
  {
    equipment: ["Leg Extension Machine"], title: "Leg Extension",
    start: SEAT(40, { t: -5, a: [15, 40] }), end: SEAT(40, { t: -5, a: [15, 40], l: [90, 85] }),
    props: [...seatPads(40), ["line", "K", ["A", 1, 3]], ["circle", ["A", 1, 3], 3.5]],
    steps: [
      "Adjust the back pad so your knees line up with the machine's pivot point.",
      "Hook your ankles under the pad and hold the side handles.",
      "Straighten your legs until they're almost fully extended.",
      "Lower slowly back to the start.",
    ],
    works: ["Quads"],
    tip: "Move slowly and don't kick the weight up.",
  },
  {
    equipment: ["Leg Curl Machine"], title: "Seated Leg Curl",
    start: SEAT(40, { t: -5, a: [15, 40], l: [90, 88] }), end: SEAT(40, { t: -5, a: [15, 40], l: [90, -5] }),
    props: [...seatPads(40), ["circle", ["K", -4, -6], 4], ["line", "K", ["A", 0, 5]], ["circle", ["A", 0, 5], 3.5]],
    steps: [
      "Adjust the back pad so your knees line up with the pivot point.",
      "Rest your lower calves on top of the pad and lower the thigh pad onto your legs.",
      "Bend your knees to pull the pad down and back under you.",
      "Let your legs straighten slowly.",
    ],
    works: ["Hamstrings"],
    tip: "Keep your hips down on the seat as you curl.",
  },
  {
    equipment: ["Hip Abductor / Adductor Machine"], title: "Hip Abductor / Adductor",
    start: hipMachinePanel(false), end: hipMachinePanel(true),
    steps: [
      "Set the pads on the outside of your knees to push out (abductor), or on the inside to squeeze in (adductor).",
      "Sit back with your feet on the footrests and hold the handles.",
      "Press your knees apart (or together) in a slow, controlled motion.",
      "Return slowly without letting the weights slam.",
    ],
    works: ["Outer hips and glutes (abductor)", "Inner thighs (adductor)"],
    tip: "Start with a small range of motion and go slowly.",
  },
  {
    equipment: ["Calf Raise Machine"], title: "Standing Calf Raise",
    start: { h: [60, 46], t: 0, a: [-20, 160], l: [0, 0], f: 25 },
    end: { h: [60, 38], t: 0, a: [-20, 160], l: [0, 0], f: -45 },
    props: [["rect", 63, 85, 22, 9], ["light", [40, 2], [40, 94]], front(["pad", ["S", -6, -3], ["S", 6, -3]])],
    steps: [
      "Set the shoulder pads so you have to bend your knees slightly to get under them.",
      "Stand with the balls of your feet on the step and your heels hanging off.",
      "Rise up onto your toes as high as you can.",
      "Lower your heels slowly below the step for a stretch.",
    ],
    works: ["Calves"],
    tip: "Pause for a second at the top and bottom instead of bouncing.",
  },
  {
    equipment: ["Treadmill"], title: "Treadmill Walk",
    start: { h: [56, 52], t: 4, a: [-20, -10], a2: [20, 40], l: [18, -2], l2: [-18, -14], f: 10, f2: -20 },
    end: { h: [56, 52], t: 4, a: [20, 40], a2: [-20, -10], l: [-18, -14], l2: [18, -2], f: -20, f2: 10 },
    props: [["pad", [18, 93], [100, 93]], ["line", [96, 93], [100, 44]], ["line", [100, 44], [84, 42]]],
    steps: [
      "Clip the safety key to your clothes and stand on the side rails.",
      "Start the belt at a slow walking speed, then step on.",
      "Walk tall in the middle of the belt. Raise the speed or incline a little at a time.",
      "To finish, slow down to an easy walk for a few minutes before stopping.",
    ],
    works: ["Heart and lungs", "Legs"],
    tip: "Try not to hold the handrails. Use them only for balance.",
  },
  {
    equipment: ["Stationary Bike"], title: "Stationary Bike",
    start: { h: [44, 56], t: 20, a: [60, 100], l: [65, 20], l2: [40, -10] },
    end: { h: [44, 56], t: 20, a: [60, 100], l: [40, -10], l2: [65, 20] },
    props: [["pad", [38, 59], [50, 59]], ["line", [44, 61], [58, 92]], ["line", [58, 92], [82, 52]], ["line", [82, 52], ["W.x", "W.y"]],
      ["circle", [61, 87], 9, "eq"], ["circle", [88, 82], 10, "eq-light-fill"], front(["handle", "W"])],
    steps: [
      "Adjust the seat so your knee is only slightly bent when the pedal is at the bottom.",
      "Strap your feet into the pedals.",
      "Pedal at a steady pace you could hold a conversation at.",
      "Add resistance a little at a time.",
    ],
    works: ["Heart and lungs", "Legs"],
    tip: "Start with 10 to 15 minutes and build up from there.",
  },
  {
    equipment: ["Elliptical"], title: "Elliptical",
    start: { h: [56, 48], t: 0, a: [30, 100], a2: [-10, 80], l: [15, -5], l2: [-10, 0] },
    end: { h: [56, 48], t: 0, a: [-10, 80], a2: [30, 100], l: [-10, 0], l2: [15, -5] },
    props: [["light", [16, 92], [104, 92]], ["line", ["A", -6, 2], ["A", 8, 2]], ["line", "W", ["W", 4, 40]], front(["handle", "W"])],
    steps: [
      "Hold the moving handles and step onto the pedals one foot at a time.",
      "Push the pedals forward in a smooth, running-like motion.",
      "Push and pull the handles to work your arms too.",
      "Keep your feet flat on the pedals and stand up tall.",
    ],
    works: ["Heart and lungs", "Legs", "Arms"],
    tip: "It's low-impact, so it's easy on your knees and joints.",
  },
  {
    equipment: ["Rowing Machine"], title: "Rowing Machine",
    start: { h: [58, 81], t: 25, a: [75, 80], l: [150, 45] },
    end: { h: [42, 81], t: -20, a: [-35, 85], l: [88, 92] },
    props: [["line", [8, 86], [112, 86]], ["light", [12, 86], [12, 94]], ["light", [104, 86], [104, 94]], ["line", [86, 70], [88, 86]],
      ["circle", [104, 72], 9, "eq-light-fill"], ["cable", "W", [100, 70]], ["pad", ["P", -6, 3], ["P", 6, 3]], front(["handle", "W"])],
    steps: [
      "Strap your feet in and grab the handle with your arms straight and knees bent.",
      "Push with your legs first, then lean back slightly, then pull the handle to your lower chest.",
      "Reverse it: arms forward, lean forward, then bend your knees to slide back.",
      "Keep a smooth rhythm: legs, back, arms, then arms, back, legs.",
    ],
    works: ["Legs", "Back", "Arms", "Heart and lungs"],
    tip: "Most of the power comes from your legs, not your arms.",
  },
  {
    equipment: ["Stair Climber"], title: "Stair Climber",
    start: { h: [56, 50], t: 8, a: [30, 70], l: [55, -35], l2: [-5, -15] },
    end: { h: [62, 36], t: 8, a: [30, 70], l: [0, 0], l2: [30, -30] },
    props: [["path", "M10 94 V87 H54 V76 H80 V65 H108 V94"], ["line", [92, 65], [96, 24]]],
    steps: [
      "Hold the side rails lightly and step on.",
      "Start at a slow speed and take full steps, pressing through your whole foot.",
      "Stand up tall instead of leaning on the rails.",
      "Slow down for a few minutes before you step off.",
    ],
    works: ["Glutes", "Legs", "Heart and lungs"],
    tip: "If you have to lean hard on the rails, lower the speed.",
  },
  {
    equipment: ["Exercise Mats", "Exercise Mat"], title: "Glute Bridge",
    start: { h: [64, 88], t: -90, a: [85, 90], l: [130, 12] },
    end: { h: [64, 76], t: -113, a: [70, 90], l: [102, 6] },
    props: [["pad", [12, 94], [108, 94]]],
    steps: [
      "Lie on your back on the mat with knees bent and feet flat, hip-width apart.",
      "Rest your arms by your sides, palms down.",
      "Squeeze your glutes and lift your hips until your body is a straight line from shoulders to knees.",
      "Hold for a second, then lower slowly.",
    ],
    works: ["Glutes", "Hamstrings", "Core"],
    tip: "Push through your heels and don't over-arch your lower back.",
  },
  {
    equipment: ["Resistance Bands"], title: "Band Bicep Curl",
    start: CURL_DOWN, end: CURL_UP, props: [front(["band", ["A", 4, 2], "W"])],
    steps: [
      "Stand on the middle of the band with your feet hip-width apart.",
      "Hold an end in each hand, palms facing forward, arms straight.",
      "Curl your hands up toward your shoulders, keeping your elbows at your sides.",
      "Lower slowly against the band's pull.",
    ],
    works: ["Biceps"],
    tip: "Stand with your feet wider, or hold the band shorter, to make it harder.",
  },
  {
    equipment: ["Mini Loop Bands"], title: "Banded Squat",
    start: stand({ a: [85, 85] }), end: { ...GOBLET_SQUAT_BOTTOM, a: [55, 55] },
    props: [front(["loop", ["K", 0, -3]])],
    steps: [
      "Place the loop band just above your knees.",
      "Stand with feet a little wider than your hips and arms out in front.",
      "Sit your hips down and back while pushing your knees out against the band.",
      "Stand back up, keeping tension on the band.",
    ],
    works: ["Glutes", "Quads", "Outer hips"],
    tip: "Don't let your knees cave inward.",
  },
  {
    equipment: ["Stability Ball"], title: "Ball Wall Squat",
    start: { h: [50, 54], t: 0, a: [85, 85], l: [25, 25] },
    end: { h: [50, 72], t: 0, a: [85, 85], l: [90, 0] },
    props: [["light", [22, 2], [22, 94]], ["ball", ["P", -14, -12], 14]],
    steps: [
      "Place the ball between your lower back and a wall.",
      "Walk your feet out a little in front of you, hip-width apart.",
      "Bend your knees and roll down the ball until your thighs are about level with the floor.",
      "Push through your heels to roll back up.",
    ],
    works: ["Quads", "Glutes"],
    tip: "Keep your knees over your ankles, not past your toes.",
  },
  {
    equipment: ["Foam Roller"], title: "Upper Back Foam Roll",
    start: { h: [66, 84], t: -70, a: [200, 330], l: [125, 15], props: [["ball", [56, 86], 8]] },
    end: { h: [66, 84], t: -70, a: [200, 330], l: [125, 15], props: [["ball", [44, 86], 8]] },
    steps: [
      "Sit on the floor with the roller behind you, then lie back so it's under your mid-back.",
      "Support your head with your hands.",
      "Lift your hips slightly and use your legs to roll slowly up toward your shoulders.",
      "Roll back down to your mid-back. Keep going for 30 to 60 seconds.",
    ],
    works: ["Upper back (loosens tight muscles)"],
    tip: "Stay off your lower back and neck.",
  },
  {
    equipment: ["Medicine Balls", "Medicine Ball"], title: "Medicine Ball Squat to Press",
    start: GOBLET_SQUAT_BOTTOM, end: stand({ a: [176, 176] }), props: [front(["ball", ["W", 2, -2], 6])],
    steps: [
      "Hold the ball at your chest with both hands, feet shoulder-width apart.",
      "Squat down until your thighs are about level with the floor.",
      "Stand up and press the ball straight overhead in one smooth motion.",
      "Bring the ball back to your chest and repeat.",
    ],
    works: ["Legs", "Glutes", "Shoulders", "Core"],
    tip: "Pick a light ball, 4 to 8 lb, to start.",
  },
  {
    equipment: ["Jump Rope"], title: "Jump Rope",
    start: stand({ a: [20, 60], props: [["rope", "up"]] }),
    end: stand({ h: [60, 47], a: [20, 60], f: -30, props: [["rope", "down"]] }),
    steps: [
      "Hold a handle in each hand with the rope behind your heels.",
      "Keep your elbows close to your sides and turn the rope with your wrists.",
      "Jump just high enough for the rope to pass under your feet, landing softly on the balls of your feet.",
      "Start with 20 to 30 seconds at a time, then rest.",
    ],
    works: ["Heart and lungs", "Calves", "Coordination"],
    tip: "Small jumps are easier and last longer than big ones.",
  },
  {
    equipment: ["Sturdy Chair or Step"], title: "Step-Up",
    start: { h: [52, 52], t: 4, a: [5, 10], l: [60, -10], l2: [-5, 5] },
    end: { h: [66, 42], t: 2, a: [5, 10], l: [0, 0], l2: [10, -30] },
    props: [["rect", 60, 83, 32, 11]],
    steps: [
      "Stand facing a sturdy step or chair that won't slide.",
      "Place one whole foot on top.",
      "Push through that foot to stand up on the step, then bring the other foot up.",
      "Step back down one foot at a time, then switch legs.",
    ],
    works: ["Quads", "Glutes", "Balance"],
    tip: "Start with a low step, and hold onto something nearby for balance if you need to.",
  },
  {
    equipment: ["Suspension Trainer (TRX)"], title: "Suspension Trainer Row",
    start: { h: [57, 59], t: -35, a: [117, 117], l: [35, 35] },
    end: { h: [66, 54], t: -20, a: [-60, 95], l: [20, 20] },
    props: [["circle", [108, 4], 2.5, "eq-solid"], ["cable", "W", [108, 4]], front(["handle", "W"])],
    steps: [
      "Face the anchor and hold a handle in each hand, arms straight.",
      "Walk your feet forward and lean back, keeping your body in a straight line.",
      "Pull your chest up to your hands, squeezing your shoulder blades together.",
      "Lower slowly until your arms are straight.",
    ],
    works: ["Back", "Biceps", "Core"],
    tip: "The more upright you stand, the easier it gets.",
  },
];

// ===== No-equipment cards (used by the Workout tab; not listed in the Guide) =====
HOWTO_CARDS.push(
  {
    equipment: [], title: "Bodyweight Squat",
    start: stand({ a: [85, 85] }), end: { ...GOBLET_SQUAT_BOTTOM, a: [55, 55] },
    steps: [
      "Stand with feet a little wider than your hips, toes turned slightly out.",
      "Reach your arms out in front of you for balance.",
      "Sit your hips down and back until your thighs are about level with the floor.",
      "Push through your whole foot to stand back up.",
    ],
    works: ["Quads", "Glutes"],
    tip: "Go only as low as you can while keeping your heels on the floor.",
  },
  {
    equipment: [], title: "Push-Up",
    start: { h: [52, 75], t: 70, a: [0, 0], l: [-70, -70], f: -60 },
    end: { h: [61, 84], t: 80, a: [-80, 20], l: [-80, -80], f: -60 },
    steps: [
      "Place your hands on the floor a little wider than your shoulders.",
      "Step your feet back so your body is a straight line from head to heels.",
      "Bend your elbows to lower your chest toward the floor.",
      "Push back up until your arms are straight.",
    ],
    works: ["Chest", "Shoulders", "Triceps", "Core"],
    tip: "Too hard? Do them with your knees on the floor, or with your hands on a bench.",
  },
  {
    equipment: [], title: "Reverse Lunge",
    start: stand({ a: [10, 4] }), end: { h: [52, 72], t: 0, a: [10, 4], l: [90, 0], l2: [-15, -90], f2: -60 },
    steps: [
      "Stand tall with your feet hip-width apart.",
      "Take a big step backward with one foot.",
      "Bend both knees until your back knee almost touches the floor.",
      "Push through your front foot to step back up, then switch legs.",
    ],
    works: ["Quads", "Glutes", "Balance"],
    tip: "Keep your front knee over your ankle and your chest up.",
  },
  {
    equipment: [], title: "Plank",
    start: { h: [50, 88], t: 70, a: [0, 90], l: [-78, -90], f: 0 },
    end: { h: [49, 83], t: 78, a: [0, 90], l: [-78, -78], f: -30 },
    steps: [
      "Kneel and place your forearms on the floor, elbows under your shoulders.",
      "Step your feet back one at a time.",
      "Hold your body in a straight line from head to heels, stomach tight.",
      "Hold for 20 to 40 seconds per set.",
    ],
    works: ["Core", "Shoulders"],
    tip: "Don't let your hips sag or pike up. Hold it on your knees if you need to.",
  },
  {
    equipment: [], title: "Superman",
    start: { h: [64, 88], t: -90, a: [-90, -90], l: [90, 90] },
    end: { h: [64, 88], t: -82, a: [-102, -102], l: [98, 98] },
    steps: [
      "Lie face down with your arms stretched out in front of you.",
      "Keep your neck relaxed and look at the floor.",
      "Lift your arms, chest and legs a few inches off the floor.",
      "Hold for 2 seconds, then lower slowly.",
    ],
    works: ["Lower back", "Glutes", "Upper back"],
    tip: "Lift slowly and keep it small. It's about control, not height.",
  },
);

// ===== Lookup and rendering =====
const howtoKey = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/s$/, "");
const HOWTO_BY_EQUIPMENT = new Map();
HOWTO_CARDS.forEach((card) => card.equipment.forEach((name) => HOWTO_BY_EQUIPMENT.set(howtoKey(name), card)));
const HOWTO_BY_TITLE = new Map(HOWTO_CARDS.map((card) => [card.title, card]));

// The how-to card for a piece of equipment, or null
function howtoFor(name) {
  return HOWTO_BY_EQUIPMENT.get(howtoKey(name)) || null;
}

function panelSvg(pose, card, label) {
  return `<figure class="howto-panel">
    <svg viewBox="${card.viewBox || "0 0 120 100"}" role="img" aria-label="${label}: ${card.title}">${drawPanel(pose, card)}</svg>
    <figcaption>${label}</figcaption>
  </figure>`;
}

// Builds a how-to card element for a piece of equipment (or a card object)
function renderHowTo(nameOrCard) {
  const card = typeof nameOrCard === "string" ? howtoFor(nameOrCard) : nameOrCard;
  if (!card) return null;
  const el = document.createElement("article");
  el.className = "howto-card";
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  el.innerHTML = `
    <header class="howto-head">
      <h3>${esc(card.title)}</h3>
      <p class="howto-equipment">${card.equipment.length ? card.equipment.map(esc).join(" · ") : "No equipment needed"}</p>
    </header>
    <div class="howto-diagram">
      ${panelSvg(card.start, card, "Start")}
      <svg class="howto-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>
      ${panelSvg(card.end, card, "Finish")}
    </div>
    <ol class="howto-steps">${card.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    <p class="howto-works"><span>Works</span> ${card.works.map((w) => `<span class="howto-chip">${esc(w)}</span>`).join("")}</p>
    <p class="howto-tip"><strong>Tip:</strong> ${esc(card.tip)}</p>`;
  return el;
}
