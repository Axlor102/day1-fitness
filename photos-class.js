// TEMPORARY: equipment images used for the Info Sys 180 class presentation.
// They were found with a Google search and belong to their owners (credited below where known);
// they are NOT free-licensed like the photos in photos.js.
//
// TO REMOVE THEM after the class: delete this file, the images/class folder, the
// <script src="photos-class.js"> line in index.html, and the "photos-class.js" / "images/class/..."
// lines in sw.js. The free Wikimedia Commons photos in photos.js come back automatically.
const CLASS_PHOTO_NOTE = "used for a class presentation";
const CLASS_PHOTOS = {
  "calf-raise": { file: "images/class/calf-raise.jpg", artist: "Strength Level", page: "https://strengthlevel.com/" },
  "hip-abductor": { file: "images/class/hip-abductor.jpg", artist: "Life Fitness", page: "https://www.lifefitness.com/" },
  "pec-deck": { file: "images/class/pec-deck.jpg", artist: "Strength Level", page: "https://strengthlevel.com/" },
  "chest-press": { file: "images/class/chest-press.jpg", artist: "TRUE Fitness", page: "https://truefitness.com/" },
  "cable-row": { file: "images/class/cable-row.jpg", artist: "Strength Level", page: "https://strengthlevel.com/" },
  "lat-pulldown": { file: "images/class/lat-pulldown.jpg", artist: "", page: "" },
  "cable-crossover": { file: "images/class/cable-crossover.jpg", artist: "", page: "" },
  "dip-station": { file: "images/class/dip-station.jpg", artist: "", page: "" },
  "smith": { file: "images/class/smith.jpg", artist: "", page: "" },
  "adjustable-bench": { file: "images/class/adjustable-bench.jpg", artist: "", page: "" },
  "flat-bench": { file: "images/class/flat-bench.jpg", artist: "CAP Barbell", page: "https://www.capbarbell.com/" },
};
Object.entries(CLASS_PHOTOS).forEach(([key, photo]) => {
  PHOTOS[key] = {
    file: photo.file,
    title: key,
    artist: photo.artist || "Owner unknown (found with Google search)",
    license: CLASS_PHOTO_NOTE,
    page: photo.page,
  };
});
