// Bouton mode sombre : même fonctionnement sur les trois pages
const bouton = document.querySelector("#bouton-theme");

function changerTheme() {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    bouton.textContent = "Mode clair";
  } else {
    bouton.textContent = "Mode sombre";
  }
}

bouton.addEventListener("click", changerTheme);
