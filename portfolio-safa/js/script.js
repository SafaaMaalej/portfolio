// Ce fichier regroupe les actions JavaScript du portfolio.

// 1. Changer le thème clair ou sombre
var boutonTheme = document.getElementById("btn-theme");
var theme = localStorage.getItem("theme") || "light";


function afficherTheme() {
  document.documentElement.setAttribute("data-bs-theme", theme);

  if (boutonTheme) {
    if (theme === "dark") {
      boutonTheme.innerHTML = '<i class="bi bi-sun"></i>';
    } else {
      boutonTheme.innerHTML = '<i class="bi bi-moon-stars"></i>';
    }
  }
}

afficherTheme();

if (boutonTheme) {
  boutonTheme.addEventListener("click", function () {
    if (theme === "light") {
      theme = "dark";
    } else {
      theme = "light";
    }

    localStorage.setItem("theme", theme);
    afficherTheme();
  });
}

// 2. Bouton « retour en haut » et apparition des cartes
var boutonHaut = document.getElementById("retour-haut");
var cartes = document.querySelectorAll(".carte:not(.question)");

function mettreAJourDefilement() {
  if (boutonHaut) {
    if (window.scrollY > 300) {
      boutonHaut.style.display = "block";
    } else {
      boutonHaut.style.display = "none";
    }
  }

  cartes.forEach(function (carte) {
    var position = carte.getBoundingClientRect().top;

    if (position < window.innerHeight - 40) {
      carte.classList.remove("cache");
    }
  });
}

cartes.forEach(function (carte) {
  if (carte.getBoundingClientRect().top > window.innerHeight) {
    carte.classList.add("cache", "apparait");
  }
});

window.addEventListener("scroll", mettreAJourDefilement);
mettreAJourDefilement();

if (boutonHaut) {
  boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 3. Faire défiler les métiers affichés sur la page d'accueil
var texteAnime = document.getElementById("texte-anime");
var metiers = ["Développeuse Web", "Développeuse Mobile", "Étudiante Ingénieure"];
var indexMetier = 0;

if (texteAnime && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(function () {
    indexMetier = indexMetier + 1;

    if (indexMetier === metiers.length) {
      indexMetier = 0;
    }

    texteAnime.textContent = metiers[indexMetier];
  }, 2200);
}

// 4. Animer les nombres de la page d'accueil
document.querySelectorAll(".compteur").forEach(function (compteur) {
  var objectif = Number(compteur.dataset.valeur);
  var nombre = 0;
  compteur.textContent = nombre;

  var minuteur = setInterval(function () {
    nombre = nombre + 1;
    compteur.textContent = nombre;

    if (nombre >= objectif) {
      clearInterval(minuteur);
    }
  }, 300);
});

// 5. Filtrer les compétences par catégorie
var boutonsFiltre = document.querySelectorAll("[data-filtre]");

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    var categorieChoisie = bouton.dataset.filtre;
    var competences = document.querySelectorAll(".competence");

    competences.forEach(function (competence) {
      var categorie = competence.dataset.categorie;
      var afficher = categorieChoisie === "tout" || categorie === categorieChoisie;
      competence.classList.toggle("d-none", !afficher);

      var carte = competence.querySelector(".carte");
      if (carte) {
        carte.classList.remove("cache");
      }
    });

    boutonsFiltre.forEach(function (autreBouton) {
      autreBouton.classList.remove("active");
    });
    bouton.classList.add("active");
  });
});

// Afficher les niveaux qualitatifs renseignés dans le HTML
document.querySelectorAll(".competence").forEach(function (competence) {
  var niveau = competence.dataset.niveau;
  var texteNiveau = competence.querySelector(".texte-niveau");

  if (niveau && texteNiveau) {
    texteNiveau.textContent = "Niveau : " + niveau;
  }
});
// 6. Quiz : bonnes réponses et explications
var quiz = document.getElementById("quiz");

if (quiz) {
  // Le numéro de réponse commence à 0 : 0 = première réponse, 1 = deuxième...
  var corrections = [
    { bonneReponse: 1, explication: "<!DOCTYPE html> déclare un document HTML5." },
    { bonneReponse: 2, explication: "<nav> est la balise sémantique des liens de navigation." },
    { bonneReponse: 0, explication: "alt fournit un texte de remplacement, utile aux lecteurs d'écran." },
    { bonneReponse: 3, explication: 'type="email" vérifie le format de l’adresse dans le navigateur.' },
    { bonneReponse: 1, explication: "color modifie la couleur du texte." },
    { bonneReponse: 0, explication: "# cible l'élément qui porte cet identifiant." },
    { bonneReponse: 2, explication: "display: flex active le modèle Flexbox." },
    { bonneReponse: 3, explication: "padding est l'espace entre le contenu et la bordure." },
    { bonneReponse: 1, explication: "const déclare une variable qu'on ne peut pas réaffecter." },
    { bonneReponse: 2, explication: "getElementById retourne l'élément qui a l'identifiant demandé." },
    { bonneReponse: 0, explication: "=== compare la valeur et le type." },
    { bonneReponse: 3, explication: "addEventListener associe une fonction à un événement." },
    { bonneReponse: 2, explication: "La grille Bootstrap est divisée en 12 colonnes." },
    { bonneReponse: 0, explication: "col-md-6 occupe la moitié de la largeur à partir de 768 px." },
    { bonneReponse: 1, explication: "btn btn-primary crée un bouton de la couleur principale." }
  ];

  var questions = quiz.querySelectorAll(".question");
  var nombreQuestions = questions.length;

  // Mettre à jour le nombre de réponses choisies
  quiz.addEventListener("change", function () {
    var reponsesChoisies = quiz.querySelectorAll("input:checked").length;
    document.getElementById("nb-repondues").textContent = reponsesChoisies;
    document.getElementById("barre").style.width =
      (reponsesChoisies / nombreQuestions * 100) + "%";
  });

  // Vérifier les réponses quand le formulaire est envoyé
  quiz.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    var alerte = document.getElementById("alerte");
    var questionsSansReponse = [];

    questions.forEach(function (question, index) {
      if (!question.querySelector("input:checked")) {
        questionsSansReponse.push(index + 1);
      }
    });

    if (questionsSansReponse.length > 0) {
      alerte.textContent = "Veuillez répondre aux questions : " +
        questionsSansReponse.join(", ") + ".";
      alerte.classList.remove("d-none");
      alerte.scrollIntoView({ block: "center" });
      return;
    }

    alerte.classList.add("d-none");
    var score = 0;

    questions.forEach(function (question, index) {
      var correction = corrections[index];
      var reponseChoisie = Number(question.querySelector("input:checked").value);
      var reponses = question.querySelectorAll(".reponse");
      var bonneReponse = correction.bonneReponse;

      reponses[bonneReponse].classList.add("vrai");

      if (reponseChoisie === bonneReponse) {
        score = score + 1;
        question.classList.add("bonne");
      } else {
        question.classList.add("mauvaise");
        reponses[reponseChoisie].classList.add("faux");
      }

      var explication = question.querySelector(".explication");
      explication.textContent = "Bonne réponse : " +
        reponses[bonneReponse].textContent.trim() + " — " + correction.explication;
      explication.classList.remove("d-none");

      question.querySelectorAll("input").forEach(function (reponse) {
        reponse.disabled = true;
      });
    });

    var noteSur20 = score / nombreQuestions * 20;
    var message = "Il faut encore réviser !";

    if (noteSur20 >= 16) {
      message = "Excellent travail !";
    } else if (noteSur20 >= 14) {
      message = "Très bien !";
    } else if (noteSur20 >= 10) {
      message = "Bon résultat !";
    }

    var resultat = document.getElementById("resultat");
    resultat.innerHTML = "<h2>" + message + "</h2><p class='mb-0'>Note : " +
      score + " / " + nombreQuestions + ", soit " + noteSur20.toFixed(2) +
      " / 20 (" + Math.round(score / nombreQuestions * 100) + " % de réussite).</p>";
    resultat.classList.remove("d-none");
    document.getElementById("valider").disabled = true;
    resultat.scrollIntoView({ block: "center" });
  });

  // Remettre le quiz à zéro
  quiz.addEventListener("reset", function () {
    questions.forEach(function (question) {
      question.classList.remove("bonne", "mauvaise");

      question.querySelectorAll(".reponse").forEach(function (reponse) {
        reponse.classList.remove("vrai", "faux");
      });

      question.querySelectorAll("input").forEach(function (reponse) {
        reponse.disabled = false;
      });

      question.querySelector(".explication").classList.add("d-none");
    });

    document.getElementById("alerte").classList.add("d-none");
    document.getElementById("resultat").classList.add("d-none");
    document.getElementById("valider").disabled = false;
    document.getElementById("nb-repondues").textContent = "0";
    document.getElementById("barre").style.width = "0%";
    window.scrollTo(0, 0);
  });
}

// 7. Formulaire de contact
var formulaireContact = document.getElementById("contact");

if (formulaireContact) {
  // Ajouter ici l'adresse Formspree pour recevoir les messages en ligne.
  var adresseFormspree = "";

  formulaireContact.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    var formulaireValide = true;
    var champs = formulaireContact.querySelectorAll("input, textarea");

    champs.forEach(function (champ) {
      champ.value = champ.value.trim();
      var champValide = champ.checkValidity();

      if (champ.type === "email") {
        champValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champ.value);
      }

      champ.classList.toggle("is-invalid", !champValide);

      if (!champValide) {
        formulaireValide = false;
      }
    });

    var etat = document.getElementById("etat");
    etat.classList.add("d-none");

    if (!formulaireValide) {
      return;
    }

    if (adresseFormspree) {
      formulaireContact.action = adresseFormspree;
      formulaireContact.method = "POST";
      formulaireContact.submit();
      return;
    }

    var champsFormulaire = formulaireContact.elements;
    var message = champsFormulaire.message.value + "\n\n" +
      champsFormulaire.prenom.value + " " + champsFormulaire.nom.value + "\n" +
      champsFormulaire.email.value;

    window.location.href = "mailto:safaamaalej@gmail.com?subject=" +
      encodeURIComponent(champsFormulaire.sujet.value) +
      "&body=" + encodeURIComponent(message);

    etat.textContent = "Votre application e-mail devrait s'ouvrir. " +
      "Cliquez sur « Envoyer » dans cette application pour transmettre le message. " +
      "Sinon, écrivez à safaamaalej@gmail.com.";
    etat.classList.remove("d-none");
  });

  formulaireContact.addEventListener("reset", function () {
    formulaireContact.querySelectorAll(".is-invalid").forEach(function (champ) {
      champ.classList.remove("is-invalid");
    });
    document.getElementById("etat").classList.add("d-none");
  });
}
