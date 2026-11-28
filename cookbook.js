(() => {
  const { chapters, recipes } = cookbookData;
  const closed = document.getElementById("cookbook-closed");
  const reader = document.getElementById("cookbook-reader");
  const openButton = document.getElementById("cookbook-open");
  const closeButton = document.getElementById("cookbook-close");
  const contentsButton = document.getElementById("cookbook-contents-toggle");
  const contents = document.getElementById("cookbook-contents");
  const contentsList = document.getElementById("cookbook-contents-list");
  const tabs = document.getElementById("cookbook-tabs");
  const spread = document.getElementById("cookbook-spread");
  const previous = document.getElementById("cookbook-previous");
  const next = document.getElementById("cookbook-next");
  const position = document.getElementById("cookbook-position");
  const checkedIngredients = new Map();
  let current = 0;
  let pointerStart = null;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showContents(show) {
    contents.hidden = !show;
    contentsButton.setAttribute("aria-expanded", String(show));
  }

  function goTo(index) {
    if (index < 0 || index >= recipes.length || index === current) return;
    current = index;
    render();
  }

  chapters.forEach((chapter) => {
    const button = element("button", `cookbook-tab cookbook-tab-${chapter.id}`, chapter.title);
    button.type = "button";
    button.dataset.chapter = chapter.id;
    button.addEventListener("click", () => {
      const index = recipes.findIndex((recipe) => recipe.chapter === chapter.id);
      if (index !== -1) goTo(index);
      showContents(false);
    });
    tabs.append(button);

    const group = element("div", "cookbook-contents-group");
    group.append(element("h5", "", chapter.title));
    recipes.forEach((recipe, index) => {
      if (recipe.chapter !== chapter.id) return;
      const entry = element("button", "", recipe.title);
      entry.type = "button";
      entry.dataset.index = String(index);
      entry.addEventListener("click", () => {
        goTo(index);
        showContents(false);
        spread.focus();
      });
      group.append(entry);
    });
    contentsList.append(group);
  });

  function render() {
    const recipe = recipes[current];
    const chapter = chapters.find((item) => item.id === recipe.chapter);
    const left = element("article", "cookbook-page cookbook-photo-page");
    const right = element("article", "cookbook-page cookbook-ingredients-page");
    const figure = element("figure", "cookbook-photo");

    left.append(element("p", "cookbook-page-kicker", chapter.title));
    if (recipe.photo) {
      const image = element("img");
      image.src = recipe.photo;
      image.alt = recipe.photoAlt;
      image.draggable = false;
      figure.append(image);
    } else {
      figure.append(element("div", "cookbook-photo-missing", "A photo belongs here"));
    }
    left.append(figure);
    left.append(element("h4", "cookbook-recipe-title", recipe.title));
    left.append(element("span", "cookbook-page-number", String(current * 2 + 1).padStart(2, "0")));

    right.append(element("p", "cookbook-page-kicker", `${chapter.title} / Ingredients`));
    right.append(element("h4", "cookbook-recipe-heading", "Ingredients"));
    if (recipe.ingredients.length) {
      const list = element("ul", "cookbook-ingredients");
      const checked = checkedIngredients.get(recipe.id) || new Set();
      checkedIngredients.set(recipe.id, checked);
      recipe.ingredients.forEach((ingredient, index) => {
        const item = element("li");
        const label = element("label");
        const checkbox = element("input");
        checkbox.type = "checkbox";
        checkbox.checked = checked.has(index);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) checked.add(index);
          else checked.delete(index);
        });
        label.append(checkbox, element("span", "", ingredient));
        item.append(label);
        list.append(item);
      });
      right.append(list);
    } else {
      right.append(element("p", "cookbook-placeholder", "Ingredients have not been added yet."));
    }
    right.append(element("span", "cookbook-page-number", String(current * 2 + 2).padStart(2, "0")));
    spread.replaceChildren(left, right);
    previous.disabled = current === 0;
    next.disabled = current === recipes.length - 1;
    position.textContent = `${chapter.title} · ${current + 1} / ${recipes.length}`;
    tabs.querySelectorAll("button").forEach((button) => {
      if (button.dataset.chapter === recipe.chapter) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    contentsList.querySelectorAll("button").forEach((button) => {
      if (Number(button.dataset.index) === current) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  openButton.addEventListener("click", () => {
    closed.hidden = true;
    reader.hidden = false;
    render();
    spread.focus({ preventScroll: true });
  });
  closeButton.addEventListener("click", () => {
    showContents(false);
    reader.hidden = true;
    closed.hidden = false;
    openButton.focus({ preventScroll: true });
  });
  contentsButton.addEventListener("click", () => showContents(contents.hidden));
  previous.addEventListener("click", () => goTo(current - 1));
  next.addEventListener("click", () => goTo(current + 1));
  reader.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, textarea, select")) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  spread.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button, input, label, a")) return;
    pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    spread.setPointerCapture(event.pointerId);
  });
  spread.addEventListener("pointerup", (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(current + (dx < 0 ? 1 : -1));
  });
  spread.addEventListener("pointercancel", () => { pointerStart = null; });
})();
