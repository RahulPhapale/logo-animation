window.addEventListener('DOMContentLoaded', () => {
    const logo = document.getElementById('logo-animate');
    const logoName = document.getElementById('logo-name');
    if (logo) {
        setTimeout(() => {
            logoName.style.display = 'block';
        }, 2500); // Show name after 2 seconds
    }
});