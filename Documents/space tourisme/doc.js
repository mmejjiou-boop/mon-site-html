// --- MENU BURGER --- //
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// --- ANIMATION DU CERCLE EXPLORE --- //
const circle = document.getElementById("circle");

if (circle) {
  circle.addEventListener("click", function(e) {
    e.preventDefault();
    this.classList.add("fullscreen");

    // Redirection après l'animation (durée CSS)
    setTimeout(() => {
      window.location.href = "moon.html"; // ou la page cible
    }, 900); 
  });
}

// --- SLIDES DESTINATIONS --- //
const onglets = document.querySelectorAll(".destination-tabs li"); // Correction ici
const slides = document.querySelectorAll(".destination-slides .slide");

if (onglets.length && slides.length) {
  onglets.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      // Supprime la classe active de tous les onglets et slides
      onglets.forEach(t => t.classList.remove("active"));
      slides.forEach(s => s.classList.remove("active"));

      // Active l'onglet et la slide correspondante
      tab.classList.add("active");
      slides[index].classList.add("active");
    });
  });
}