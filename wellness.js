(() => {
  const workouts = [
    {
      day: "mon", label: "Monday", category: "Push Day", type: "strength",
      exercises: [
        ["Bench Press or Pushups", "barbell"],
        ["Chest Flys", "dumbbell"],
        ["Shoulder Press", "dumbbell"],
        ["Lateral Raises", "dumbbell"],
        ["Tricep Overhead Extensions", "dumbbell"],
        ["Tricep Cable Pulldowns", "cable"],
        ["Handstand", "balance"]
      ]
    },
    {
      day: "tue", label: "Tuesday", category: "Cardio", type: "running",
      exercises: [["3 Mile Run", "run"]]
    },
    {
      day: "wed", label: "Wednesday", category: "Leg Day", type: "strength",
      exercises: [
        ["Barbell Squats or Goblet Squats", "barbell"],
        ["Barbell RDLs", "barbell"],
        ["Hip Thrusts or Step Ups", "bodyweight"],
        ["Glute Cable Kickbacks", "cable"]
      ]
    },
    {
      day: "thu", label: "Thursday", category: "Cardio & Abs", type: "conditioning",
      exercises: [
        ["1 Mile Treadmill Jog", "run"],
        ["6 Treadmill Sprints", "stopwatch"],
        ["0.5 Miles Cooldown", "run"],
        ["In and Outs", "core"],
        ["Leg Raises", "core"],
        ["Sit Ups", "core"],
        ["Ab Wheel", "core"],
        ["V Ups", "core"]
      ]
    },
    {
      day: "fri", label: "Friday", category: "Pull Day", type: "strength",
      exercises: [
        ["Hammer Curls", "dumbbell"],
        ["Side Curls", "dumbbell"],
        ["EZ Bar Curls", "barbell"],
        ["EZ Bar Inverted Curls", "barbell"],
        ["Barbell Rows", "barbell"],
        ["Back Flys", "dumbbell"],
        ["Lat Pulldowns", "cable"],
        ["Pullups", "bodyweight"]
      ]
    },
    {
      day: "sat", label: "Saturday", category: "Active Rest Day", type: "active",
      exercises: [
        ["Pickleball", "pickleball"],
        ["Paddleboard", "paddleboard"],
        ["Hike!", "run"]
      ]
    }
  ];

  const iconShapes = {
    barbell: [
      ["path", { d: "M8 12v12m-5-9v6m5-3h32m-4-9v12m8-9v6M13 14h22m-22 8h22" }]
    ],
    dumbbell: [
      ["path", { d: "M12 12v12m-5-9v6m5-3h24m0-6v12m7-9v6m-31-9h7m17 0h7m-31 12h7m17 0h7" }]
    ],
    cable: [
      ["path", { d: "M9 29h30M14 29V9h20v20m-10-20v9m-4-4 4 4 4-4m-10 15h12" }]
    ],
    balance: [
      ["circle", { cx: "24", cy: "8", r: "4" }],
      ["path", { d: "m24 13-5 9 8 4 5-7m-13 2-7 9m15-3 6 8m-19 0h18" }]
    ],
    run: [
      ["circle", { cx: "35", cy: "8", r: "4" }],
      ["path", { d: "m31 14-7 8-8 2m8-2 8 5 9 1m-20-4-5 9m17-6-4 9m-16-2h10" }]
    ],
    stopwatch: [
      ["circle", { cx: "24", cy: "21", r: "14" }],
      ["path", { d: "M24 7V3m-5 0h10m-5 18 7-6m-18-9 3 3" }]
    ],
    core: [
      ["circle", { cx: "24", cy: "8", r: "4" }],
      ["path", { d: "M19 15h10l4 10-9 5-9-5 4-10Zm-4 10-7 7m24-7 7 7m-24 0 9 4 9-4" }]
    ],
    bodyweight: [
      ["circle", { cx: "24", cy: "7", r: "4" }],
      ["path", { d: "M24 12v13m0-9-10 7m10-7 10 7m-10 2-8 12m8-12 8 12" }]
    ],
    active: [
      ["path", { d: "M24 39S7 29 7 17c0-9 12-12 17-3 5-9 17-6 17 3 0 12-17 22-17 22Z" }],
      ["path", { d: "M7 43h34" }]
    ],
    pickleball: [
      ["path", { d: "M25 5c7 0 12 6 12 14 0 6-3 11-8 15l-5 10-6-3 6-11c-5-4-8-8-8-14 0-7 3-11 9-11Z" }],
      ["circle", { cx: "24", cy: "15", r: "1" }],
      ["circle", { cx: "30", cy: "20", r: "1" }],
      ["circle", { cx: "22", cy: "24", r: "1" }],
      ["circle", { cx: "11", cy: "36", r: "4" }]
    ],
    paddleboard: [
      ["path", { d: "m34 5-15 33m11-31 8 4-4 8-8-4ZM7 40c7-4 13 4 20 0s14 4 20 0" }],
      ["path", { d: "M12 34h25" }]
    ]
  };

  function makeIcon(type, className = "wellness-exercise-icon") {
    const namespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("viewBox", "0 0 48 48");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    iconShapes[type].forEach(([tag, attributes]) => {
      const shape = document.createElementNS(namespace, tag);
      Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
      svg.append(shape);
    });
    return svg;
  }

  const selector = document.getElementById("wellness-week-selector");
  const workoutCard = document.getElementById("wellness-workout-card");
  const dayButtons = [...selector.querySelectorAll("button[data-day]")];

  workouts.forEach((workout) => {
    const button = dayButtons.find((item) => item.dataset.day === workout.day);
    const iconType = workout.type === "strength" ? "dumbbell" : workout.type === "running" ? "run" : workout.type === "conditioning" ? "stopwatch" : "active";
    button.querySelector(".wellness-day-icon").append(makeIcon(iconType, "wellness-day-svg"));
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `${workout.label}: ${workout.category}`);
    button.addEventListener("click", () => selectWorkout(workout));
  });

  function selectWorkout(workout) {
    dayButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.day === workout.day));
    });

    const heading = document.createElement("div");
    heading.className = "wellness-workout-heading";
    const meta = document.createElement("div");
    meta.className = "wellness-workout-meta";
    meta.append(
      Object.assign(document.createElement("p"), { className: "wellness-eyebrow", textContent: workout.label }),
      Object.assign(document.createElement("h3"), { textContent: workout.category })
    );
    const category = document.createElement("span");
    category.className = `wellness-workout-type wellness-workout-type--${workout.type}`;
    category.textContent = workout.type === "active" ? "Recovery" : workout.type;
    heading.append(makeIcon(workout.type === "strength" ? "dumbbell" : workout.type === "running" ? "run" : workout.type === "conditioning" ? "stopwatch" : "active", "wellness-workout-category-icon"), meta, category);

    const list = document.createElement("ul");
    list.className = "wellness-exercise-list";
    workout.exercises.forEach(([name, icon]) => {
      const item = document.createElement("li");
      item.append(makeIcon(icon), Object.assign(document.createElement("span"), { textContent: name }));
      list.append(item);
    });
    workoutCard.replaceChildren(heading, list);
  }

  const today = new Date().getDay();
  const todayIndex = today === 0 ? 0 : today - 1;
  selectWorkout(workouts[Math.min(todayIndex, workouts.length - 1)]);

  const promptText = document.getElementById("gratitude-selected-prompt");
  const journal = document.getElementById("wellness-journal-note");
  document.querySelectorAll(".gratitude-prompt").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      document.querySelectorAll(".gratitude-prompt").forEach((other) => {
        other.setAttribute("aria-pressed", String(other === button));
      });
      promptText.textContent = button.textContent;
      journal.focus();
    });
  });
})();
