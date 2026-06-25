// Welcome interactive scripts for Work2
document.addEventListener('DOMContentLoaded', () => {
    console.log('Work2 project template initialized successfully!');

    // Mouse click visual ripple effect
    document.body.addEventListener('click', (e) => {
        // Don't trigger if clicking interactive elements inside cards (though currently none)
        createRipple(e.pageX, e.pageY);
    });
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.classList.add('click-ripple');
    
    // Position the ripple center at click coordinates
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    // Randomize hue for visual variety (neon purples, cyans, pinks)
    const hues = [280, 190, 320]; // Purple, Cyan, Pink
    const randomHue = hues[Math.floor(Math.random() * hues.length)];
    ripple.style.setProperty('--ripple-color', `hsl(${randomHue}, 100%, 65%)`);
    
    document.body.appendChild(ripple);
    
    // Remove ripple once animation finishes
    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
}
