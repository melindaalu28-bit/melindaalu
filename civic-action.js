const deck = document.querySelector(".civic-deck-cards");
const photos = [...deck.querySelectorAll("figure")];
const photoCount = document.querySelector(".civic-photo-count");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let photoIndex = 0;
let drag;
let toss;

function showPhoto(index) {
  photos[photoIndex].classList.remove("is-current");
  photoIndex = (index + photos.length) % photos.length;
  photos[photoIndex].classList.add("is-current");
  photoCount.textContent = `${photoIndex + 1} of ${photos.length}`;
}

function tossPhoto(direction) {
  const card = photos[photoIndex];
  const releasePose = card.style.transform || "none";
  card.style.transform = "";

  if (!reducedMotion.matches) {
    card.classList.add("is-tossing");
    toss = card.animate([
      { transform: releasePose, opacity: 1 },
      { transform: `translate(${direction * 115}%, -35%) rotate(${direction * 28}deg)`, opacity: 0 },
    ], { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" });
    toss.finished.finally(() => {
      card.classList.remove("is-tossing");
      toss = undefined;
    });
  }

  showPhoto(photoIndex - direction);
}

deck.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0 || toss) return;

  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  deck.setPointerCapture(event.pointerId);
  deck.classList.add("is-dragging");
});

deck.addEventListener("pointermove", (event) => {
  if (event.pointerId !== drag?.id || reducedMotion.matches) return;

  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (Math.abs(dx) <= Math.abs(dy)) return;

  const rotation = Math.max(-18, Math.min(18, dx / 10));
  photos[photoIndex].style.transform = `translate(${dx}px, ${dy / 3}px) rotate(${rotation}deg)`;
});

deck.addEventListener("pointerup", (event) => {
  if (event.pointerId !== drag?.id) return;

  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag = undefined;
  deck.classList.remove("is-dragging");

  if (Math.abs(dx) >= 30 && Math.abs(dx) > Math.abs(dy)) {
    tossPhoto(Math.sign(dx));
  } else {
    photos[photoIndex].style.transform = "";
  }
});

deck.addEventListener("lostpointercapture", (event) => {
  if (event.pointerId !== drag?.id) return;
  drag = undefined;
  deck.classList.remove("is-dragging");
  photos[photoIndex].style.transform = "";
});

deck.addEventListener("dragstart", (event) => event.preventDefault());

deck.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  if (!drag && !toss) tossPhoto(event.key === "ArrowRight" ? -1 : 1);
});

showPhoto(0);
deck.classList.add("is-ready");

const ballotPreview = document.querySelector(".civic-ballot-preview");
const ballotScroll = ballotPreview.querySelector("summary");
let scrollDrag;
let suppressScrollClick = false;

ballotScroll.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressScrollClick = false;
  scrollDrag = { id: event.pointerId, y: event.clientY };
  ballotScroll.setPointerCapture(event.pointerId);
});

ballotScroll.addEventListener("pointerup", (event) => {
  if (event.pointerId !== scrollDrag?.id) return;
  const distance = event.clientY - scrollDrag.y;
  scrollDrag = undefined;
  if (Math.abs(distance) < 24) return;

  suppressScrollClick = true;
  if (distance > 0) ballotPreview.open = true;
});

ballotScroll.addEventListener("lostpointercapture", (event) => {
  if (event.pointerId === scrollDrag?.id) scrollDrag = undefined;
});

ballotScroll.addEventListener("click", (event) => {
  if (suppressScrollClick && event.detail > 0) event.preventDefault();
  suppressScrollClick = false;
});

const ballotPaper = ballotPreview.querySelector(".civic-paper");
const ballotHeadings = [...ballotPaper.querySelectorAll("h4")];

ballotPreview.addEventListener("toggle", () => {
  if (ballotPreview.open && document.activeElement === ballotScroll) {
    ballotHeadings[0].focus({ preventScroll: true });
  }
});

function fitBallotHeadings() {
  const fontSizes = ballotHeadings.map((heading) => {
    const text = heading.querySelector("span");
    const style = getComputedStyle(heading);
    const availableWidth = heading.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const textWidth = text.getBoundingClientRect().width;
    const fontSize = parseFloat(getComputedStyle(text).fontSize);
    return fontSize * availableWidth / textWidth;
  });

  const sharedSize = Math.min(...fontSizes);
  if (Number.isFinite(sharedSize) && sharedSize > 0) {
    ballotPaper.style.setProperty("--ballot-heading-size", `${sharedSize}px`);
  }
}

const ballotHeadingObserver = new ResizeObserver(fitBallotHeadings);
ballotHeadings.forEach((heading) => ballotHeadingObserver.observe(heading));
document.fonts.ready.then(fitBallotHeadings);

const voteForm = document.querySelector(".civic-vote-form");
const ballotBox = voteForm.querySelector("button");
const mockBallot = voteForm.querySelector(".civic-ballot");
const votedSticker = voteForm.querySelector(".civic-voted-sticker");
const voteStatus = voteForm.querySelector(".civic-status");
let ballotDrag;

const letterForm = document.querySelector(".civic-letter-form");
const mailbox = letterForm.querySelector(".civic-mailbox");
const letter = document.querySelector("#civic-letter");
const recipient = document.querySelector("#civic-recipient");
const capitol = letterForm.querySelector(".civic-capitol");
const mailboxSection = letterForm.closest(".civic-mail");

function sizeMailboxPole() {
  const poleHeight = mailboxSection.getBoundingClientRect().bottom - mailbox.getBoundingClientRect().bottom;
  mailbox.style.setProperty("--mailbox-pole-height", `${Math.max(0, poleHeight)}px`);
}

const mailboxPoleObserver = new ResizeObserver(sizeMailboxPole);
mailboxPoleObserver.observe(mailboxSection);
mailboxPoleObserver.observe(mailbox);
sizeMailboxPole();

function requireText(field, message) {
  field.setCustomValidity(field.value.trim() ? "" : message);
  return field.reportValidity();
}

function enablePracticeDrop(form, button, onSubmit, onEdit = () => {}) {
  const insert = form.querySelector(".civic-insert");
  let drag;

  function isOverButton(event) {
    const { left, right, top, bottom } = button.getBoundingClientRect();
    return event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom;
  }

  function resetDrag() {
    drag = undefined;
    insert.classList.remove("is-dragging");
    insert.style.transform = "";
    button.classList.remove("is-drop-target");
  }

  insert.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || button.disabled) return;

    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    insert.setPointerCapture(event.pointerId);
    insert.classList.add("is-dragging");
    insert.focus({ preventScroll: true });
    event.preventDefault();
  });

  insert.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;

    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    insert.style.transform = `translate(${dx}px, ${dy}px) rotate(-9deg)`;
    button.classList.toggle("is-drop-target", isOverButton(event));
  });

  insert.addEventListener("pointerup", (event) => {
    if (event.pointerId !== drag?.id) return;

    const dropped = isOverButton(event);
    resetDrag();
    if (dropped) form.requestSubmit(button);
  });

  insert.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId === drag?.id) resetDrag();
  });

  insert.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    form.requestSubmit(button);
  });

  button.disabled = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit();
  });
  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    button.classList.remove("is-deposited");
    onEdit();
  });
}

function isOverBallotBox(event) {
  const { left, right, top, bottom } = ballotBox.getBoundingClientRect();
  return event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom;
}

function resetBallotDrag() {
  ballotDrag = undefined;
  mockBallot.classList.remove("is-dragging");
  mockBallot.style.transform = "";
  ballotBox.classList.remove("is-drop-target");
}

mockBallot.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest("label")) return;

  ballotDrag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  mockBallot.setPointerCapture(event.pointerId);
  mockBallot.classList.add("is-dragging");
});

mockBallot.addEventListener("pointermove", (event) => {
  if (event.pointerId !== ballotDrag?.id) return;

  mockBallot.style.transform = `translate(${event.clientX - ballotDrag.x}px, ${event.clientY - ballotDrag.y}px)`;
  ballotBox.classList.toggle("is-drop-target", isOverBallotBox(event));
});

mockBallot.addEventListener("pointerup", (event) => {
  if (event.pointerId !== ballotDrag?.id) return;

  resetBallotDrag();
  if (isOverBallotBox(event)) voteForm.requestSubmit(ballotBox);
});

mockBallot.addEventListener("lostpointercapture", (event) => {
  if (event.pointerId === ballotDrag?.id) resetBallotDrag();
});

ballotBox.disabled = false;
voteForm.addEventListener("input", () => {
  voteStatus.textContent = "";
});
voteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (mockBallot.hidden) return;

  const count = new FormData(voteForm).getAll("priority").length;
  if (!count) {
    voteStatus.textContent = "Check at least one issue before dropping your ballot.";
    return;
  }

  mockBallot.hidden = true;
  votedSticker.hidden = false;
  ballotBox.classList.add("is-deposited");
  ballotBox.disabled = true;
  voteStatus.textContent = "Way to Go!";
  voteStatus.focus({ preventScroll: true });
});

enablePracticeDrop(letterForm, mailbox, () => {
  if (!requireText(recipient, "Enter your representative’s name.")) return;
  if (!requireText(letter, "Write a message to your representative.")) return;
  mailbox.classList.add("is-deposited");
  capitol.hidden = false;
  capitol.focus({ preventScroll: true });
}, () => {
  capitol.hidden = true;
});

const copyButton = document.querySelector(".civic-copy");
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  if (!requireText(letter, "Write a letter before copying it.")) return;
  try {
    await navigator.clipboard.writeText(letter.value.trim());
  } catch (error) {
    letter.focus();
    letter.select();
    console.error("Could not copy the letter; selected it for manual copying.", error);
  }
});
