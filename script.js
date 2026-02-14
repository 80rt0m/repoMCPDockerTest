// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.textContent;
    mobileMenuBtn.textContent = icon === 'menu' ? 'close' : 'menu';
});

// Load More Gallery Items
const loadMoreBtn = document.getElementById('load-more-btn');
const hiddenItems = document.querySelectorAll('.gallery-item.hidden');

loadMoreBtn.addEventListener('click', () => {
    hiddenItems.forEach(item => {
        item.classList.remove('hidden');
        item.classList.add('animate-fade-in-up'); // Add animation for smooth reveal
    });
    loadMoreBtn.style.display = 'none'; // Hide button after loading
});

// Image Comparison Slider
const slider = document.getElementById('transformation');
const handle = document.getElementById('slider-handle');
const button = document.getElementById('slider-button');
let isDown = false;

if (slider && handle && button) {
    slider.addEventListener('mousedown', (e) => isDown = true);
    window.addEventListener('mouseup', () => isDown = false);
    slider.addEventListener('touchstart', () => isDown = true);
    window.addEventListener('touchend', () => isDown = false);

    const moveSlider = (x) => {
        const sliderRect = slider.getBoundingClientRect();
        let position = ((x - sliderRect.left) / sliderRect.width) * 100;

        if (position < 0) position = 0;
        if (position > 100) position = 100;

        handle.style.width = `${position}%`;
        button.style.left = `${position}%`;
    };

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        moveSlider(e.clientX);
    });
    
    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        moveSlider(e.touches[0].clientX);
    });

     // Allow click to jump
    slider.addEventListener('click', (e) => {
        moveSlider(e.clientX);
    });
}
