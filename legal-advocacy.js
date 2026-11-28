const stagePositions = {
  1: { x: 183, y: 528, name: "Behind the counsel table" },
  2: { x: 412, y: 460, name: "Prepare to persuade" },
  3: { x: 480, y: 265, name: "Step into the well" }
};

const courtroom = document.querySelector(".courtroom-experience");

if (courtroom) {
  const scene = courtroom.querySelector(".courtroom-scene");
  const attorney = courtroom.querySelector("#courtroom-attorney");
  const stageButtons = [...courtroom.querySelectorAll("[data-stage-button]")];
  const stageCards = [...courtroom.querySelectorAll("[data-stage-card]")];
  const markers = [...courtroom.querySelectorAll(".courtroom-marker")];
  let currentStage = 1;
  let dragging = false;

  function setStage(stage, position = stagePositions[stage]) {
    currentStage = stage;
    attorney.setAttribute("transform", `translate(${position.x} ${position.y})`);
    attorney.setAttribute(
      "aria-label",
      `Melinda, illustrated as an attorney. At ${stagePositions[stage].name}. Drag along the dotted line to explore the courtroom.`
    );
    stageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.stageButton) === stage));
    });
    stageCards.forEach((card) => {
      card.hidden = Number(card.dataset.stageCard) !== stage;
    });
    markers.forEach((marker) => {
      marker.classList.toggle("is-active", Number(marker.dataset.stage) === stage);
    });
  }

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => setStage(Number(button.dataset.stageButton)));
  });

  markers.forEach((marker) => {
    marker.addEventListener("click", () => setStage(Number(marker.dataset.stage)));
    marker.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setStage(Number(marker.dataset.stage));
      }
    });
  });

  function pointInScene(event) {
    const point = scene.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(scene.getScreenCTM().inverse());
  }

  attorney.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    dragging = true;
    attorney.classList.add("is-dragging");
    attorney.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  attorney.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const point = pointInScene(event);
    const x = Math.max(75, Math.min(885, point.x));
    const y = Math.max(90, Math.min(535, point.y));
    attorney.setAttribute("transform", `translate(${x} ${y})`);
  });

  function finishDrag(event) {
    if (!dragging) return;
    dragging = false;
    attorney.classList.remove("is-dragging");
    if (attorney.hasPointerCapture(event.pointerId)) {
      attorney.releasePointerCapture(event.pointerId);
    }

    const point = pointInScene(event);
    const nearestStage = Object.entries(stagePositions).reduce((nearest, [stage, position]) => {
      const distance = Math.hypot(point.x - position.x, point.y - position.y);
      return distance < nearest.distance ? { stage: Number(stage), distance } : nearest;
    }, { stage: currentStage, distance: Number.POSITIVE_INFINITY });
    setStage(nearestStage.stage);
  }

  attorney.addEventListener("pointerup", finishDrag);
  attorney.addEventListener("pointercancel", finishDrag);

  attorney.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setStage(Math.min(3, currentStage + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setStage(Math.max(1, currentStage - 1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setStage(currentStage === 3 ? 1 : currentStage + 1);
    } else if (/^[123]$/.test(event.key)) {
      setStage(Number(event.key));
    }
  });

  setStage(1);
}
