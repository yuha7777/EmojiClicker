const emoji = document.getElementById('emoji');
const EP = document.getElementById('EP');

emoji.addEventListener('click', () => {
    const currentPoints = Number.parseInt(EP.textContent, 10) || 0;
    EP.textContent = String(currentPoints + 1);

    // Restart the animation so every click gets its own bounce.
    emoji.classList.remove('is-clicked');
    void emoji.offsetWidth;
    emoji.classList.add('is-clicked');
});