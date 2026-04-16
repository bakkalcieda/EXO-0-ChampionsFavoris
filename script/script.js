// Liste pré-remplie
const favoris = ["Darius", "Ahri", "Thresh"];

// 1. Récupère les éléments du DOM
const input = document.querySelector(".inputChampion");
const btn = document.querySelector(".btnAjouter");
const message = document.querySelector(".message");
const listeFavoris = document.querySelector(".listeFavoris");

// 2. Fonction d'affichage
function afficherChampions() {
    listeFavoris.innerHTML = "";

    for (let i = 0; i < favoris.length; i++) {
        const li = document.createElement("li");
        li.textContent = favoris[i];
        listeFavoris.appendChild(li);
    }

    // 5. Affiche le nombre total de champions
    const total = document.createElement("p");
    total.classList.add("total");
    total.textContent = `Total de champions favoris : ${favoris.length}`;
    listeFavoris.appendChild(total);
}

// 3. Fonction pour ajouter un champion
function ajouterChampion() {
    const valeur = input.value.trim();

    if (valeur === "") {
        message.textContent = "⚠️ Veuillez entrer un nom de champion.";
        return;
    }

    // 4. Ajoute au tableau et met à jour l'affichage
    favoris.push(valeur);
    input.value = "";
    message.textContent = `✅ ${valeur} ajouté aux favoris !`;

    afficherChampions();
}

// Event listener sur le bouton
btn.addEventListener("click", ajouterChampion);

//  appuyer sur Entrée pour ajouter
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        ajouterChampion();
    }
});

// Affichage initial
afficherChampions();
