const increaseEl = document.querySelector(".btn--increas");
const decreaseEL = document.querySelector(".btn--decrease");
const reset = document.querySelector(".cunter-btn");
const titleEL = document.querySelector(".cunter-value");
const cunterEL = document.querySelector(".conter");
const header = document.querySelector(".h1");

// value increase and kybord button
function increasElement() {
  const corent = titleEL.textContent;
  const corentValueNumber = +corent;
  let corentValue = corentValueNumber + 1;
  if (corentValue >= 10) {
    corentValue = 10;
    cunterEL.classList.add("conter-mode");
    header.textContent = "max number";
  }
  titleEL.textContent = corentValue;
}
function decreaseElement() {
  const corent = titleEL.textContent;
  const corentValueNumber = +corent;
  let corentValue = corentValueNumber - 1;
  if (corentValue < 0) {
    corentValue = 0;
  }
  titleEL.textContent = corentValue;
  cunterEL.classList.remove("conter-mode");
  header.textContent = "ziafat cunter";
}
function resetDo() {
  titleEL.textContent = 0;
  cunterEL.classList.remove("conter-mode");
  header.textContent = "ziafat cunter";
}
increaseEl.addEventListener("click", increasElement);
document.addEventListener("keydown", increasElement);
// ---- decrease button negativ-----
decreaseEL.addEventListener("click", decreaseElement);
// =--reset button--=
reset.addEventListener("click", resetDo);
