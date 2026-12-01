const viewer = document.querySelector(".photo-viewer");
const largePhoto = viewer.querySelector("img");
const caption = viewer.querySelector(".viewer-caption");
let opener;
let openerPosition;

document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-photo]");
  if (!button) return;

  const figure = button.closest("figure");
  const description = figure?.querySelector("figcaption");
  const label = description?.innerText.trim().replace(/\s*\n\s*/g, " · ")
    || button.querySelector("img")?.alt || button.textContent.trim();
  const title = button.closest("article")?.querySelector("h3")?.textContent.trim();
  caption.textContent = title ? title + " · " + label : label;
  largePhoto.alt = button.querySelector("img")?.alt || label;
  largePhoto.src = button.dataset.photo;
  opener = button;
  const rect = button.getBoundingClientRect();
  openerPosition = (rect.top + rect.height / 2) / window.innerHeight;
  viewer.showModal();
});

viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.querySelector(".viewer-stage").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) viewer.close();
});
viewer.addEventListener("close", () => {
  if (viewer.open) return;
  largePhoto.removeAttribute("src");
  opener?.focus({preventScroll: true});
  if (opener && openerPosition >= 0 && openerPosition <= 1) {
    const rect = opener.getBoundingClientRect();
    const offset = rect.top + rect.height / 2 - openerPosition * window.innerHeight;
    window.scrollBy({top: offset, behavior: "instant"});
  }
});
