const emoji = document.getElementById('emoji');
const EP = document.getElementById('EP');
emoji.addEventListener('click', (event) => {
    EP.textContent = parseInt(EP.textContent) + 1;
});