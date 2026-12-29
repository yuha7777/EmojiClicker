const emoji = document.getElementById('emoji');
const score = document.getElementById('score');

let count = 0;

function addScore() {
    count += 1;
    score.textContent = `スコア: ${count}`;
}

emoji.addEventListener('click', addScore);
emoji.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        addScore();
    }
});
