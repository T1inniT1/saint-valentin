const phrases = [
    "Non", "Vzy toi", "Bon ok..t'es meilleure au foot",
    "Oublie pas que je suis le meilleur sur clash royale",
    "Je vais manquer à Tigrou..", "Promis je te fais passer avant Valorant"
];

const safePositions = [{top:'20%',left:'20%'}, {top:'70%',left:'70%'}, {top:'20%',left:'70%'}, {top:'70%',left:'20%'}];

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
let phraseIndex = 0;

yesBtn.addEventListener("click", () => { window.location.href = "souvenirs.html"; });

noBtn.addEventListener("mouseover", () => {
    if (noBtn.classList.contains("transformed")) return;
    noBtn.style.position = "fixed";
    const pos = safePositions[phraseIndex % safePositions.length];
    noBtn.style.top = pos.top; noBtn.style.left = pos.left;
    phraseIndex++;
    if (phraseIndex >= phrases.length) {
        noBtn.style.position = ""; noBtn.style.top = ""; noBtn.style.left = "";
        noBtn.innerText = "OUI ❤️"; noBtn.style.backgroundColor = "#28a745";
        noBtn.classList.add("transformed");
        noBtn.onclick = () => { window.location.href = "souvenirs.html"; };
    } else {
        noBtn.innerText = phrases[phraseIndex];
    }
});