const configPhotos = {
    others: [
        "medias/biscuits.jpeg", 
        "medias/cheveux.jpeg", 
        "medias/nous.JPG", 
        "medias/gobelins.png", 
        "medias/nounours.png"
    ]
};

const cardGrid = document.getElementById("cardGrid");
const futureCardGrid = document.getElementById("futureCardGrid");
const finalBtn = document.getElementById("finalBtn");

const allPhotos = [...configPhotos.others];

// Création des cartes souvenirs actuelles (sans son)
allPhotos.forEach((photoUrl) => {
    const cardItem = document.createElement("div");
    cardItem.classList.add("card-item");

    cardItem.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back">
                <img src="${photoUrl}">
            </div>
        </div>
    `;

    cardItem.addEventListener("click", () => {
        // Le retournement se fait maintenant en silence
        cardItem.classList.toggle("flipped");
    });

    cardGrid.appendChild(cardItem);
});

// Création des cartes "Prochainement"
const numberOfFutureCards = 3; 
for (let i = 0; i < numberOfFutureCards; i++) {
    const futureCardItem = document.createElement("div");
    futureCardItem.classList.add("card-item", "future");
    
    futureCardItem.innerHTML = `
        <div class="card-inner">
            <div class="card-front">Prochainement...</div>
            <div class="card-back" style="background-color: #eee;">
                <p style="color: #666; font-size: 0.8rem; padding: 10px;">En attente de nouvelles photos !</p>
            </div>
        </div>
    `;
    futureCardGrid.appendChild(futureCardItem);
}

// Action du bouton final : redirection vers l'index
if (finalBtn) {
    finalBtn.onclick = () => {
        window.location.href = "index.html";
    };
}

function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("falling-heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }, 300);
}