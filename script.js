const emoji = document.getElementById('emoji');
const EPDisplay = document.getElementById('EP');
const EpSDisplay = document.getElementById('EpS');
const SE1btn = document.getElementById('SE1btn');

let EP = 0;
let EpS = 0;

function updateEP() {
    EPDisplay.textContent = `${EP.toFixed(1)} EP`;
}

function updateEpS() {
    EpSDisplay.textContent = `${EpS.toFixed(1)} EpS`;
}

emoji.addEventListener('click', () => {
    EP += 1;
    updateEP();

    // Restart the animation so every click gets its own bounce.
    emoji.classList.remove('is-clicked');
    void emoji.offsetWidth;
    emoji.classList.add('is-clicked');
});

SE1btn.addEventListener('click', () => {
    EpS = Math.round((EpS + 0.1) * 10) / 10;
    updateEpS();
});

// Earn EP automatically according to the current EpS.
window.setInterval(() => {
    EP += EpS;
    updateEP();
}, 1000);

updateEP();
updateEpS();