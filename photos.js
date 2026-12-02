// Equipment photos from Wikimedia Commons (generated; credits are shown on the site)
const PHOTOS = {
    "dumbbells":  {
                      "file":  "images/dumbbells.jpg",
                      "title":  "File:Gym Dumbbells For Working Out (193383405).jpeg",
                      "artist":  "Sterling",
                      "license":  "CC BY 3.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Gym_Dumbbells_For_Working_Out_(193383405).jpeg"
                  },
    "adj-dumbbells":  {
                          "file":  "images/adj-dumbbells.jpg",
                          "title":  "File:TwoDumbbells.JPG",
                          "artist":  "",
                          "license":  "CC BY-SA 3.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:TwoDumbbells.JPG"
                      },
    "barbell":  {
                    "file":  "images/barbell.jpg",
                    "title":  "File:Olympic barbell.jpg",
                    "artist":  "Tomáš Pilík",
                    "license":  "CC BY-SA 3.0",
                    "page":  "https://commons.wikimedia.org/wiki/File:Olympic_barbell.jpg"
                },
    "ez-bar":  {
                   "file":  "images/ez-bar.jpg",
                   "title":  "File:Military press ez-bar 25022008.jpg",
                   "artist":  "Richardkiwi",
                   "license":  "CC BY-SA 4.0",
                   "page":  "https://commons.wikimedia.org/wiki/File:Military_press_ez-bar_25022008.jpg"
               },
    "plates":  {
                   "file":  "images/plates.jpg",
                   "title":  "File:Gewichtschijf.jpg",
                   "artist":  "Richardkiwi at Dutch Wikipedia (Original text: Richardkiwi)",
                   "license":  "Public domain",
                   "page":  "https://commons.wikimedia.org/wiki/File:Gewichtschijf.jpg"
               },
    "bumper-plates":  {
                          "file":  "images/bumper-plates.jpg",
                          "title":  "File:Custom weight lifting plates for Huskie Football.jpg",
                          "artist":  "Snakewilson",
                          "license":  "CC BY-SA 3.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Custom_weight_lifting_plates_for_Huskie_Football.jpg"
                      },
    "plate-tree":  {
                       "file":  "images/plate-tree.jpg",
                       "title":  "File:Weight plates.jpg",
                       "artist":  "Cobragym1",
                       "license":  "CC BY-SA 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Weight_plates.jpg"
                   },
    "kettlebell":  {
                       "file":  "images/kettlebell.jpg",
                       "title":  "File:Kettlebell truebalance romeike.jpg",
                       "artist":  "Detlef Romeike",
                       "license":  "CC BY-SA 2.5",
                       "page":  "https://commons.wikimedia.org/wiki/File:Kettlebell_truebalance_romeike.jpg"
                   },
    "trap-bar":  {
                     "file":  "images/trap-bar.jpg",
                     "title":  "File:WODECO-DEADLIFT-BAR-4-1200x675.jpg",
                     "artist":  "Mertdemir89",
                     "license":  "CC BY-SA 4.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:WODECO-DEADLIFT-BAR-4-1200x675.jpg"
                 },
    "flat-bench":  {
                       "file":  "images/flat-bench.jpg",
                       "title":  "File:Flat-bench-cable-flys-1.png",
                       "artist":  "Everkinetic",
                       "license":  "CC BY-SA 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Flat-bench-cable-flys-1.png"
                   },
    "adjustable-bench":  {
                             "file":  "images/adjustable-bench.jpg",
                             "title":  "File:Weight benche 15761311874.jpg",
                             "artist":  "Lusokapevy",
                             "license":  "CC BY-SA 4.0",
                             "page":  "https://commons.wikimedia.org/wiki/File:Weight_benche_15761311874.jpg"
                         },
    "decline-bench":  {
                          "file":  "images/decline-bench.jpg",
                          "title":  "File:Decline-bench-press-1.png",
                          "artist":  "Everkinetic",
                          "license":  "CC BY-SA 3.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Decline-bench-press-1.png"
                      },
    "power-rack":  {
                       "file":  "images/power-rack.jpg",
                       "title":  "File:Powerrack.jpg",
                       "artist":  "Matus",
                       "license":  "CC BY 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Powerrack.jpg"
                   },
    "smith":  {
                  "file":  "images/smith.jpg",
                  "title":  "File:Smith-machine-shrugs-1.png",
                  "artist":  "Everkinetic",
                  "license":  "CC BY-SA 3.0",
                  "page":  "https://commons.wikimedia.org/wiki/File:Smith-machine-shrugs-1.png"
              },
    "dip-station":  {
                        "file":  "images/dip-station.jpg",
                        "title":  "File:Captains chair.jpg",
                        "artist":  "Tpikonen",
                        "license":  "CC BY-SA 4.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Captains_chair.jpg"
                    },
    "pullup-bar":  {
                       "file":  "images/pullup-bar.jpg",
                       "title":  "File:Gymnastics rings hung from a doorway pull-up bar 02.jpg",
                       "artist":  "Buidhe",
                       "license":  "CC BY-SA 4.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Gymnastics_rings_hung_from_a_doorway_pull-up_bar_02.jpg"
                   },
    "preacher":  {
                     "file":  "images/preacher.jpg",
                     "title":  "File:PreacherBenchBicepsCurl.JPG",
                     "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                     "license":  "CC BY-SA 3.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:PreacherBenchBicepsCurl.JPG"
                 },
    "back-extension":  {
                           "file":  "images/back-extension.jpg",
                           "title":  "File:Hyper bench.jpg",
                           "artist":  "Teemeah",
                           "license":  "CC BY-SA 4.0",
                           "page":  "https://commons.wikimedia.org/wiki/File:Hyper_bench.jpg"
                       },
    "ghd":  {
                "file":  "images/ghd.jpg",
                "title":  "File:Glute ham raise.jpg",
                "artist":  "Iron Tool",
                "license":  "CC BY-SA 4.0",
                "page":  "https://commons.wikimedia.org/wiki/File:Glute_ham_raise.jpg"
            },
    "landmine":  {
                     "file":  "images/landmine.jpg",
                     "title":  "File:Landmine Bent-Over Rows.jpg",
                     "artist":  "Eric Astrauskas, www.PTinTO.com",
                     "license":  "CC BY 2.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:Landmine_Bent-Over_Rows.jpg"
                 },
    "cable-crossover":  {
                            "file":  "images/cable-crossover.jpg",
                            "title":  "File:Chest flies with cable machine - cable crossover flies.jpg",
                            "artist":  "Nenad Stojkovic",
                            "license":  "CC BY 2.0",
                            "page":  "https://commons.wikimedia.org/wiki/File:Chest_flies_with_cable_machine_-_cable_crossover_flies.jpg"
                        },
    "lat-pulldown":  {
                         "file":  "images/lat-pulldown.jpg",
                         "title":  "File:Diverging Lat Pulldown Machine.jpg",
                         "artist":  "Teddyhtsai",
                         "license":  "CC0",
                         "page":  "https://commons.wikimedia.org/wiki/File:Diverging_Lat_Pulldown_Machine.jpg"
                     },
    "cable-row":  {
                      "file":  "images/cable-row.jpg",
                      "title":  "File:Woman using a seated cable row machine at the gym.jpg",
                      "artist":  "Miguel Angel Omaña Rojas",
                      "license":  "CC0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Woman_using_a_seated_cable_row_machine_at_the_gym.jpg"
                  },
    "functional-trainer":  {
                               "file":  "images/functional-trainer.jpg",
                               "title":  "File:Functional Trainer Exercise Machine at Gym.jpg",
                               "artist":  "KeepActive Australia from Melbourne, VIC, Australia",
                               "license":  "CC BY-SA 4.0",
                               "page":  "https://commons.wikimedia.org/wiki/File:Functional_Trainer_Exercise_Machine_at_Gym.jpg"
                           },
    "chest-press":  {
                        "file":  "images/chest-press.jpg",
                        "title":  "File:Chest Incline.jpg",
                        "artist":  "Aliva Sahoo",
                        "license":  "CC BY-SA 4.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Chest_Incline.jpg"
                    },
    "pec-deck":  {
                     "file":  "images/pec-deck.jpg",
                     "title":  "File:Lee Priest Sam\u0027s Fitness Pec Fly.jpg",
                     "artist":  "Sam\u0027s Fitness - Gym Equipment",
                     "license":  "CC BY 3.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:Lee_Priest_Sam%27s_Fitness_Pec_Fly.jpg"
                 },
    "shoulder-press-machine":  {
                                   "file":  "images/shoulder-press-machine.jpg",
                                   "title":  "File:ShoulderPressMachineExercise.JPG",
                                   "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                                   "license":  "CC BY-SA 3.0",
                                   "page":  "https://commons.wikimedia.org/wiki/File:ShoulderPressMachineExercise.JPG"
                               },
    "bicep-curl-machine":  {
                               "file":  "images/bicep-curl-machine.jpg",
                               "title":  "File:Bicep curl machine.jpg",
                               "artist":  "Aliva Sahoo",
                               "license":  "CC BY-SA 4.0",
                               "page":  "https://commons.wikimedia.org/wiki/File:Bicep_curl_machine.jpg"
                           },
    "t-bar-row":  {
                      "file":  "images/t-bar-row.jpg",
                      "title":  "File:T-bar-row-2.png",
                      "artist":  "Everkinetic",
                      "license":  "CC BY-SA 3.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:T-bar-row-2.png"
                  },
    "ab-crunch":  {
                      "file":  "images/ab-crunch.jpg",
                      "title":  "File:JTF Pumping Iron DVIDS204608.jpg",
                      "artist":  "Sgt. Carmen Steinbach",
                      "license":  "Public domain",
                      "page":  "https://commons.wikimedia.org/wiki/File:JTF_Pumping_Iron_DVIDS204608.jpg"
                  },
    "leg-press":  {
                      "file":  "images/leg-press.jpg",
                      "title":  "File:Leg press (cropped, flipped).jpg",
                      "artist":  "The original uploader was SlimVirgin at English Wikipedia.",
                      "license":  "CC BY-SA 3.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Leg_press_(cropped,_flipped).jpg"
                  },
    "leg-extension":  {
                          "file":  "images/leg-extension.jpg",
                          "title":  "File:LegExtensionMachineExercise.JPG",
                          "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                          "license":  "CC BY-SA 3.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:LegExtensionMachineExercise.JPG"
                      },
    "leg-curl":  {
                     "file":  "images/leg-curl.jpg",
                     "title":  "File:LyingLegCurlMachineExercise.JPG",
                     "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                     "license":  "CC BY-SA 3.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:LyingLegCurlMachineExercise.JPG"
                 },
    "hack-squat":  {
                       "file":  "images/hack-squat.jpg",
                       "title":  "File:HackSquatMachineExercise.JPG",
                       "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                       "license":  "CC BY-SA 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:HackSquatMachineExercise.JPG"
                   },
    "hip-abductor":  {
                         "file":  "images/hip-abductor.jpg",
                         "title":  "File:Hip abductor machine.jpg",
                         "artist":  "Teemeah",
                         "license":  "CC BY-SA 4.0",
                         "page":  "https://commons.wikimedia.org/wiki/File:Hip_abductor_machine.jpg"
                     },
    "calf-raise":  {
                       "file":  "images/calf-raise.jpg",
                       "title":  "File:SeatedCalfRaiseMachineExercise.JPG",
                       "artist":  "George Stepanek",
                       "license":  "CC BY-SA 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:SeatedCalfRaiseMachineExercise.JPG"
                   },
    "treadmill":  {
                      "file":  "images/treadmill.jpg",
                      "title":  "File:Treadmill from Viking Sport, front.jpg",
                      "artist":  "W.carter",
                      "license":  "CC BY 4.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Treadmill_from_Viking_Sport,_front.jpg"
                  },
    "exercise-bike":  {
                          "file":  "images/exercise-bike.jpg",
                          "title":  "File:Fahrrad-Ergometer 01 KMJ.jpg",
                          "artist":  "photo taken by KMJ",
                          "license":  "CC BY-SA 3.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Fahrrad-Ergometer_01_KMJ.jpg"
                      },
    "spin-bike":  {
                      "file":  "images/spin-bike.jpg",
                      "title":  "File:Yellow Exercise bike1.jpg",
                      "artist":  "CNEcija12345",
                      "license":  "CC BY-SA 4.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Yellow_Exercise_bike1.jpg"
                  },
    "elliptical":  {
                       "file":  "images/elliptical.jpg",
                       "title":  "File:Elliptical machine.jpg",
                       "artist":  "No machine-readable author provided. Cpetro45 assumed (based on copyright cla...",
                       "license":  "CC BY-SA 3.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Elliptical_machine.jpg"
                   },
    "rower":  {
                  "file":  "images/rower.jpg",
                  "title":  "File:RowPerfect Indoor Rower.JPG",
                  "artist":  "",
                  "license":  "Public domain",
                  "page":  "https://commons.wikimedia.org/wiki/File:RowPerfect_Indoor_Rower.JPG"
              },
    "ski-erg":  {
                    "file":  "images/ski-erg.jpg",
                    "title":  "File:Third Annual Guardian Arena- Day 2 (9467317).jpg",
                    "artist":  "U.S. Space Force photo by Gwendolyn Kurzen",
                    "license":  "Public domain",
                    "page":  "https://commons.wikimedia.org/wiki/File:Third_Annual_Guardian_Arena-_Day_2_(9467317).jpg"
                },
    "bands":  {
                  "file":  "images/bands.jpg",
                  "title":  "File:Woman exercising with resistance band in a gym setting.jpg",
                  "artist":  "Shixart1985",
                  "license":  "CC BY 2.0",
                  "page":  "https://commons.wikimedia.org/wiki/File:Woman_exercising_with_resistance_band_in_a_gym_setting.jpg"
              },
    "medicine-ball":  {
                          "file":  "images/medicine-ball.jpg",
                          "title":  "File:Medicine Ball 2 2017-01-13.jpg",
                          "artist":  "FASTILY",
                          "license":  "CC BY-SA 4.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Medicine_Ball_2_2017-01-13.jpg"
                      },
    "stability-ball":  {
                           "file":  "images/stability-ball.jpg",
                           "title":  "File:Stability ball squats outdoors 2.jpg",
                           "artist":  "PTPioneer",
                           "license":  "CC BY 2.0",
                           "page":  "https://commons.wikimedia.org/wiki/File:Stability_ball_squats_outdoors_2.jpg"
                       },
    "foam-roller":  {
                        "file":  "images/foam-roller.jpg",
                        "title":  "File:Wałek do masażu3.jpg",
                        "artist":  "Aleksander Durkiewicz",
                        "license":  "CC BY-SA 4.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Wa%C5%82ek_do_masa%C5%BCu3.jpg"
                    },
    "battle-ropes":  {
                         "file":  "images/battle-ropes.jpg",
                         "title":  "File:170331-N-ZY039-015 (33869515046).jpg",
                         "artist":  "National Museum of the U.S. Navy",
                         "license":  "Public domain",
                         "page":  "https://commons.wikimedia.org/wiki/File:170331-N-ZY039-015_(33869515046).jpg"
                     },
    "trx":  {
                "file":  "images/trx.jpg",
                "title":  "File:Fire personnel aboard Marine Corps Logistics Base Barstow, Calif., engage in various types of workouts, but lately, they have taken \u0027hanging out at the gym\u0027 to a whole new level with TRX suspension training 150525-M-ZT482-282.jpg",
                "artist":  "Carlos Guerra",
                "license":  "Public domain",
                "page":  "https://commons.wikimedia.org/wiki/File:Fire_personnel_aboard_Marine_Corps_Logistics_Base_Barstow,_Calif.,_engage_in_various_types_of_workouts,_but_lately,_they_have_taken_%27hanging_out_at_the_gym%27_to_a_whole_new_level_with_TRX_suspension_training_150525-M-ZT482-282.jpg"
            },
    "ab-roller":  {
                      "file":  "images/ab-roller.jpg",
                      "title":  "File:2026-05-13 AB Roller HS-W145AM schwarz-grau HOF8956 RAW-Export.png",
                      "artist":  "PantheraLeo1359531",
                      "license":  "CC BY-SA 4.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:2026-05-13_AB_Roller_HS-W145AM_schwarz-grau_HOF8956_RAW-Export.png"
                  },
    "mat":  {
                "file":  "images/mat.jpg",
                "title":  "File:Yoga mat and water bottle in a living room.jpg",
                "artist":  "Femivaco",
                "license":  "CC BY 4.0",
                "page":  "https://commons.wikimedia.org/wiki/File:Yoga_mat_and_water_bottle_in_a_living_room.jpg"
            },
    "yoga-blocks":  {
                        "file":  "images/yoga-blocks.jpg",
                        "title":  "File:Cork yoga blocks.jpg",
                        "artist":  "Ian Alexander",
                        "license":  "CC BY-SA 4.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Cork_yoga_blocks.jpg"
                    },
    "punching-bag":  {
                         "file":  "images/punching-bag.jpg",
                         "title":  "File:Punching Bag.jpg",
                         "artist":  "Aditya Oberai",
                         "license":  "CC BY-SA 4.0",
                         "page":  "https://commons.wikimedia.org/wiki/File:Punching_Bag.jpg"
                     },
    "rings":  {
                  "file":  "images/rings.jpg",
                  "title":  "File:Rings (176019659).jpeg",
                  "artist":  "Jakub",
                  "license":  "CC BY-SA 3.0",
                  "page":  "https://commons.wikimedia.org/wiki/File:Rings_(176019659).jpeg"
              },
    "jump-rope":  {
                      "file":  "images/jump-rope.jpg",
                      "title":  "File:Ghanaian kid (skipping rope) 02.jpg",
                      "artist":  "Pambelle12",
                      "license":  "CC BY-SA 4.0",
                      "page":  "https://commons.wikimedia.org/wiki/File:Ghanaian_kid_(skipping_rope)_02.jpg"
                  },
    "agility-ladder":  {
                           "file":  "images/agility-ladder.jpg",
                           "title":  "File:Agility drill reinforces total-body control (9834715).jpg",
                           "artist":  "U.S. Army photo by Sgt. Deziree Keay",
                           "license":  "Public domain",
                           "page":  "https://commons.wikimedia.org/wiki/File:Agility_drill_reinforces_total-body_control_(9834715).jpg"
                       },
    "cones":  {
                  "file":  "images/cones.jpg",
                  "title":  "File:Soldiers attend soccer clinic held by professional players at Pabradė Training Area (9796129).jpg",
                  "artist":  "U.S. Army photo by Sgt. Nicodemus Taylor",
                  "license":  "Public domain",
                  "page":  "https://commons.wikimedia.org/wiki/File:Soldiers_attend_soccer_clinic_held_by_professional_players_at_Pabrad%C4%97_Training_Area_(9796129).jpg"
              },
    "parallettes":  {
                        "file":  "images/parallettes.jpg",
                        "title":  "File:Girl doing push-ups from the side.jpg",
                        "artist":  "PTPioneer",
                        "license":  "CC BY 2.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Girl_doing_push-ups_from_the_side.jpg"
                    },
    "pushup-handles":  {
                           "file":  "images/pushup-handles.jpg",
                           "title":  "File:Push Up Bars-01.jpg",
                           "artist":  "Priwo",
                           "license":  "Public domain",
                           "page":  "https://commons.wikimedia.org/wiki/File:Push_Up_Bars-01.jpg"
                       },
    "step":  {
                 "file":  "images/step.jpg",
                 "title":  "File:Step platform.jpg",
                 "artist":  "Corn cheese",
                 "license":  "CC BY-SA 4.0",
                 "page":  "https://commons.wikimedia.org/wiki/File:Step_platform.jpg"
             },
    "weight-vest":  {
                        "file":  "images/weight-vest.jpg",
                        "title":  "File:Plate loaded weight vest.jpg",
                        "artist":  "Wannabeman1",
                        "license":  "CC BY-SA 4.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Plate_loaded_weight_vest.jpg"
                    },
    "sandbag":  {
                    "file":  "images/sandbag.jpg",
                    "title":  "File:Sandbag competition.jpg",
                    "artist":  "Sgt. Steve Lopez (Michelet-密是力 (talk) for cropped version)",
                    "license":  "Public domain",
                    "page":  "https://commons.wikimedia.org/wiki/File:Sandbag_competition.jpg"
                },
    "ankle-weights":  {
                          "file":  "images/ankle-weights.jpg",
                          "title":  "File:Ankle weights.png",
                          "artist":  "Tiia Monto",
                          "license":  "CC BY-SA 4.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Ankle_weights.png"
                      },
    "clubbell":  {
                     "file":  "images/clubbell.jpg",
                     "title":  "File:Indian Clubs выпускаемые в Москве.jpg",
                     "artist":  "Igor1167",
                     "license":  "CC BY-SA 4.0",
                     "page":  "https://commons.wikimedia.org/wiki/File:Indian_Clubs_%D0%B2%D1%8B%D0%BF%D1%83%D1%81%D0%BA%D0%B0%D0%B5%D0%BC%D1%8B%D0%B5_%D0%B2_%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B5.jpg"
                 },
    "lifting-belt":  {
                         "file":  "images/lifting-belt.jpg",
                         "title":  "File:LiftingBelt.JPG",
                         "artist":  "",
                         "license":  "CC BY-SA 3.0",
                         "page":  "https://commons.wikimedia.org/wiki/File:LiftingBelt.JPG"
                     },
    "grip":  {
                 "file":  "images/grip.jpg",
                 "title":  "File:Hand muscles Fitness.JPG",
                 "artist":  "Chenspec",
                 "license":  "CC BY-SA 3.0",
                 "page":  "https://commons.wikimedia.org/wiki/File:Hand_muscles_Fitness.JPG"
             },
    "balance-board":  {
                          "file":  "images/balance-board.jpg",
                          "title":  "File:Flyboard original Balance Board.jpg",
                          "artist":  "Ivana Sanpaolo",
                          "license":  "CC BY-SA 4.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Flyboard_original_Balance_Board.jpg"
                      },
    "climbing-rope":  {
                          "file":  "images/climbing-rope.jpg",
                          "title":  "File:Rope climb in CrossFit workout DSC2538.jpg",
                          "artist":  "Kiet Le (photos · photo sets)",
                          "license":  "CC BY 2.0",
                          "page":  "https://commons.wikimedia.org/wiki/File:Rope_climb_in_CrossFit_workout_DSC2538.jpg"
                      },
    "massage-gun":  {
                        "file":  "images/massage-gun.jpg",
                        "title":  "File:Theragun (51818229810).jpg",
                        "artist":  "ajay_suresh",
                        "license":  "CC BY 2.0",
                        "page":  "https://commons.wikimedia.org/wiki/File:Theragun_(51818229810).jpg"
                    },
    "air-bike":  {
                     "file":  "images/air-bike.jpg",
                     "title":  "File:Bear Down DM, UofA Community Partnership Day (7396647).jpg",
                     "artist":  "U.S. Air Force photo by Staff Sgt. Alex Miller",
                     "license":  "Public domain",
                     "page":  "https://commons.wikimedia.org/wiki/File:Bear_Down_DM,_UofA_Community_Partnership_Day_(7396647).jpg"
                 },
    "tricep-machine":  {
                           "file":  "images/tricep-machine.jpg",
                           "title":  "File:CableMachinePushdown.JPG",
                           "artist":  "No machine-readable author provided. GeorgeStepanek assumed (based on copyrig...",
                           "license":  "CC BY-SA 3.0",
                           "page":  "https://commons.wikimedia.org/wiki/File:CableMachinePushdown.JPG"
                       },
    "bodyweight":  {
                       "file":  "images/bodyweight.jpg",
                       "title":  "File:Girl doing push-ups on a rock.jpg",
                       "artist":  "PTPioneer",
                       "license":  "CC BY 2.0",
                       "page":  "https://commons.wikimedia.org/wiki/File:Girl_doing_push-ups_on_a_rock.jpg"
                   }
};
