const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 159;
// The sequence images are named 000.jpg to 158.jpg
const currentFrame = index => (
    `./SaveVid.Net_AQNRXUKISiFQbfXSJAi39aATwBu2tdGeza4TEzNw4J9Sj9yJHhtMsDp4S33VLtgVxsqjcRZAjmJxJQqkisfc3BVX_000/SaveVid.Net_AQNRXUKISiFQbfXSJAi39aATwBu2tdGeza4TEzNw4J9Sj9yJHhtMsDp4S33VLtgVxsqjcRZAjmJxJQqkisfc3BVX_${index.toString().padStart(3, '0')}.jpg`
);

const images = [];
let loadedImages = 0;

for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
        loadedImages++;
        // Draw the first image as soon as it loads
        if (loadedImages === 1 && i === 0) {
            drawImageCentered(images[0]);
        } else if (loadedImages === 1) {
            // If first loaded is not index 0, draw it anyway untill 0 loads
            drawImageCentered(img);
        }

        // Attempt to ensure 0 is drawn when it finally loads if we missed it
        if (i === 0) {
            requestAnimationFrame(() => drawImageCentered(images[0]));
        }
    }
    images.push(img);
}

function drawImageCentered(img) {
    if (!img || !img.width) return;
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
    } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}


// Handle scroll interactions
const heroText = document.getElementById('hero-text');
const navbar = document.getElementById('navbar');
const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const container = document.querySelector('.canvas-container');
    // scrollableHeight is 400vh in pixels (total 500vh - 100vh viewport)
    const scrollableHeight = container.offsetHeight - window.innerHeight;

    // Navbar blur effect
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Calculate scroll fraction for the sequence
    let scrollFraction = scrollTop / scrollableHeight;

    if (scrollFraction <= 1.05) {
        if (scrollFraction > 1) scrollFraction = 1;
        if (scrollFraction < 0) scrollFraction = 0;

        const frameIndex = Math.floor(scrollFraction * (frameCount - 1));

        requestAnimationFrame(() => drawImageCentered(images[frameIndex]));

        // Fade out text faster as you scroll down
        const opacity = Math.max(0, 1 - (scrollFraction * 3));
        heroText.style.opacity = opacity;
        heroText.style.transform = `translateY(calc(-50% + ${scrollTop * 0.4}px))`;

        if (scrollIndicator) {
            scrollIndicator.style.opacity = opacity;
        }
    }
});

// Re-draw on resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const scrollTop = document.documentElement.scrollTop;
    const container = document.querySelector('.canvas-container');
    const scrollableHeight = container.offsetHeight - window.innerHeight;

    let scrollFraction = scrollTop / scrollableHeight;
    if (scrollFraction > 1) scrollFraction = 1;
    if (scrollFraction < 0) scrollFraction = 0;

    const frameIndex = Math.floor(scrollFraction * (frameCount - 1));
    requestAnimationFrame(() => drawImageCentered(images[frameIndex]));
});

// Animations on scroll removed by request
