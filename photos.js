// Equipment photos from Wikimedia Commons (generated; credits are shown on the site)
const PHOTOS = {
  "dumbbells": {
    "file": "images/dumbbells.jpg",
    "title": "File:Gym Dumbbells For Working Out (193383405).jpeg",
    "artist": "Sterling",
    "license": "CC BY 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Gym_Dumbbells_For_Working_Out_(193383405).jpeg"
  },
  "barbell": {
    "file": "images/barbell.jpg",
    "title": "File:Olympic barbell.jpg",
    "artist": "Tomáš Pilík",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Olympic_barbell.jpg"
  },
  "ez-bar": {
    "file": "images/ez-bar.jpg",
    "title": "File:Military press ez-bar 25022008.jpg",
    "artist": "Richardkiwi",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Military_press_ez-bar_25022008.jpg"
  },
  "plates": {
    "file": "images/plates.jpg",
    "title": "File:Gewichtschijf.jpg",
    "artist": "Richardkiwi at Dutch Wikipedia (Original text: Richardkiwi)",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Gewichtschijf.jpg"
  },
  "kettlebell": {
    "file": "images/kettlebell.jpg",
    "title": "File:Kettlebell truebalance romeike.jpg",
    "artist": "Detlef Romeike",
    "license": "CC BY-SA 2.5",
    "page": "https://commons.wikimedia.org/wiki/File:Kettlebell_truebalance_romeike.jpg"
  },
  "flat-bench": {
    "file": "images/flat-bench.jpg",
    "title": "File:Flat-bench-cable-flys-1.png",
    "artist": "Everkinetic",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Flat-bench-cable-flys-1.png"
  },
  "adjustable-bench": {
    "file": "images/adjustable-bench.jpg",
    "title": "File:Weight benche 15761311874.jpg",
    "artist": "Lusokapevy",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Weight_benche_15761311874.jpg"
  },
  "power-rack": {
    "file": "images/power-rack.jpg",
    "title": "File:Powerrack.jpg",
    "artist": "Matus",
    "license": "CC BY 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Powerrack.jpg"
  },
  "smith": {
    "file": "images/smith.jpg",
    "title": "File:Smith-machine-shrugs-1.png",
    "artist": "Everkinetic",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Smith-machine-shrugs-1.png"
  },
  "dip-station": {
    "file": "images/dip-station.jpg",
    "title": "File:Captains chair.jpg",
    "artist": "Tpikonen",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Captains_chair.jpg"
  },
  "cable-crossover": {
    "file": "images/cable-crossover.jpg",
    "title": "File:Chest flies with cable machine - cable crossover flies.jpg",
    "artist": "Nenad Stojkovic",
    "license": "CC BY 2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Chest_flies_with_cable_machine_-_cable_crossover_flies.jpg"
  },
  "lat-pulldown": {
    "file": "images/lat-pulldown.jpg",
    "title": "File:Diverging Lat Pulldown Machine.jpg",
    "artist": "Teddyhtsai",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Diverging_Lat_Pulldown_Machine.jpg"
  },
  "cable-row": {
    "file": "images/cable-row.jpg",
    "title": "File:Woman using a seated cable row machine at the gym.jpg",
    "artist": "Miguel Angel Omaña Rojas",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Woman_using_a_seated_cable_row_machine_at_the_gym.jpg"
  },
  "chest-press": {
    "file": "images/chest-press.jpg",
    "title": "File:Chest Incline.jpg",
    "artist": "Aliva Sahoo",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Chest_Incline.jpg"
  },
  "pec-deck": {
    "file": "images/pec-deck.jpg",
    "title": "File:Lee Priest Sam's Fitness Pec Fly.jpg",
    "artist": "Sam's Fitness - Gym Equipment",
    "license": "CC BY 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Lee_Priest_Sam%27s_Fitness_Pec_Fly.jpg"
  },
  "shoulder-press-machine": {
    "file": "images/shoulder-press-machine.jpg",
    "title": "File:ShoulderPressMachineExercise.JPG",
    "artist": "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:ShoulderPressMachineExercise.JPG"
  },
  "leg-press": {
    "file": "images/leg-press.jpg",
    "title": "File:Leg press (cropped, flipped).jpg",
    "artist": "The original uploader was SlimVirgin at English Wikipedia.",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Leg_press_(cropped,_flipped).jpg"
  },
  "leg-extension": {
    "file": "images/leg-extension.jpg",
    "title": "File:LegExtensionMachineExercise.JPG",
    "artist": "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:LegExtensionMachineExercise.JPG"
  },
  "hip-abductor": {
    "file": "images/hip-abductor.jpg",
    "title": "File:Hip abductor machine.jpg",
    "artist": "Teemeah",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Hip_abductor_machine.jpg"
  },
  "calf-raise": {
    "file": "images/calf-raise.jpg",
    "title": "File:SeatedCalfRaiseMachineExercise.JPG",
    "artist": "George Stepanek",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:SeatedCalfRaiseMachineExercise.JPG"
  }
};
