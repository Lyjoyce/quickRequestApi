console.log("JS chargé");

const form = document.getElementById("requestForm");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const typeInput = document.getElementById("type");
  const messageInput = document.getElementById("message");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const type = typeInput.value;
  const message = messageInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  feedback.textContent = "";

  if (!name) {
    feedback.textContent = "Le champ Nom est obligatoire.";
    feedback.style.color = "red";
    nameInput.focus();
    return;
  }
  if (!emailRegex.test(email)) {
    feedback.textContent = "Veuillez saisir une adresse email valide.";
    feedback.style.color = "red";
    emailInput.focus();
    return;
  }
  if (!type) {
    feedback.textContent = "Veuillez sélectionner un type de demande.";
    feedback.style.color = "red";
    typeInput.focus();
    return;
  }
  if (message && message.length < 10) {
    feedback.textContent = "Le message doit contenir au moins 10 caractères ou être laissé vide.";
    feedback.style.color = "red";
    messageInput.focus();
    return;
  }

  // POST vers le backend
  try {
    const response = await fetch("http://localhost:8080/v1/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, type, message })
    });

    if (response.ok) {
      feedback.textContent = "Votre demande a bien été envoyée.";
      feedback.style.color = "green";
      form.reset();
      nameInput.focus();
    } else {
      feedback.textContent = "Erreur lors de l'envoi de la demande.";
      feedback.style.color = "red";
    }
  } catch (error) {
    feedback.textContent = "Erreur réseau : impossible d'envoyer la demande.";
    feedback.style.color = "red";
  }
});
