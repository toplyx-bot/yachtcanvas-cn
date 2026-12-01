const languageSwitch = document.querySelector(".lang-switch");
if (languageSwitch) {
  function keepSection() {
    languageSwitch.hash = window.location.hash;
  }

  keepSection();
  window.addEventListener("hashchange", keepSection);
}
