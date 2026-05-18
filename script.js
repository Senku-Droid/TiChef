// Récupérer les recettes du fichier JSON
fetch('tichef.json')
    .then(response => response.json())
    .then(recettes => {
        // Afficher chaque recette
        recettes.forEach(recette => {
            afficherRecette(recette);
        });
    });

// Fonction pour afficher une recette
function afficherRecette(recette) {
    // Récupérer le conteneur
    const container = document.getElementById('recettes-container');

    // Créer la div de la recette
    const recetteDiv = document.createElement('div');
    recetteDiv.className = 'recette';

    // Créer l'image principale et les miniatures
    let htmlImages = '';
    
    // Image principale
    htmlImages += `
        <div class="recette-image">
            <img src="${recette.img[0]}" alt="${recette.nom}" class="recette-image-principale">
            <div class="recette-titre-image">${recette.nom}</div>
            <div class="recette-miniatures">
    `;

    // Miniatures
    for (let i = 1; i < recette.img.length; i++) {
        htmlImages += `<img src="${recette.img[i]}" alt="Image ${i}" class="recette-miniature">`;
    }

    htmlImages += `
            </div>
        </div>
    `;

    // Créer les ingrédients en HTML
    let htmlIngredients = '';
    recette.ingredients.forEach(ingredient => {
        htmlIngredients += `<li>${ingredient.quantite} ${ingredient.unite} ${ingredient.aliment}</li>`;
    });

    // Créer les étapes en HTML
    let htmlEtapes = '';
    recette.etapes.forEach(etape => {
        htmlEtapes += `<li>${etape.descEtape}</li>`;
    });

    // Créer le contenu
    const htmlContenu = `
        <div class="recette-contenu">
            <div class="recette-titre">
                <div>${recette.nom}</div>
                <div class="recette-boutons">
                    <button class="recette-bouton">❤️</button>
                    <button class="recette-bouton">⤴️</button>
                </div>
            </div>

            <div class="recette-meta">
                <span>🍽️ ${recette.portions} parts</span>
                <span>🔥 ${recette.tempPreparation}</span>
                <span>⏱️ ${recette.tempCuisson}</span>
            </div>

            <div class="recette-details">
                <div class="recette-colonne">
                    <h3>Details</h3>
                    <p class="recette-description">${recette.desc}</p>

                    <h3>Ingredients</h3>
                    <ul class="recette-ingredients">
                        ${htmlIngredients}
                    </ul>
                </div>

                <div class="recette-colonne">
                    <h3>Etapes</h3>
                    <ol class="recette-etapes">
                        ${htmlEtapes}
                    </ol>
                </div>
            </div>
        </div>
    `;

    // Ajouter le HTML à la div
    recetteDiv.innerHTML = htmlImages + htmlContenu;

    // Ajouter la recette au conteneur
    container.appendChild(recetteDiv);
}