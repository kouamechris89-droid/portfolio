// Empêche le navigateur de rouvrir la page à la position de scroll précédente
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

// Année dynamique dans le footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => navbar.classList.remove("open"));
});

// Formulaire de contact
// NOTE : il n'y a pas de serveur ici. Ce script valide le formulaire et
// ouvre le client mail de l'utilisateur avec les informations pré-remplies.
// Pour un envoi automatique, reliez ce formulaire à un service comme
// Formspree, EmailJS ou votre propre backend.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Veuillez remplir tous les champs.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = "Merci d'entrer une adresse email valide.";
    return;
  }

  const subject = encodeURIComponent(`Message de ${name} via le portfolio`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:contact@exemple.com?subject=${subject}&body=${body}`;

  formStatus.textContent = "Ouverture de votre messagerie...";
  contactForm.reset();
});

// Rejoue l'animation d'entrée à chaque arrivée sur la page
// (premier chargement, retour arrière, etc.)
function playReveal() {
  const delays = { "reveal-1": 150, "reveal-2": 450, "reveal-3": 750 };
  const targets = document.querySelectorAll(".reveal, .container");

  targets.forEach((el) => {
    el.classList.remove("is-visible");
  });

  // force le navigateur à "relire" l'état avant de relancer la transition
  void document.body.offsetWidth;

  targets.forEach((el) => {
    const delayClass = Object.keys(delays).find((c) => el.classList.contains(c));
    const delay = delayClass ? delays[delayClass] : 0; // le .container démarre à 0ms
    setTimeout(() => el.classList.add("is-visible"), delay);
  });
}

window.addEventListener("pageshow", playReveal);
