const poemSegments = document.querySelectorAll('.poem-segment');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const bgMusic = document.getElementById('bg-music');

let currentSegment = 0;

prevBtn.addEventListener('click', () => {
     poemSegments[currentSegment].classList.remove('active');
    currentSegment = (currentSegment - 1 + poemSegments.length) % poemSegments.length;
    poemSegments[currentSegment].classList.add('active');
    document.querySelector('.poem-slider').scrollTop = 0;
});

nextBtn.addEventListener('click', () => {
   
    poemSegments[currentSegment].classList.remove('active');
    currentSegment = (currentSegment + 1) % poemSegments.length;
    poemSegments[currentSegment].classList.add('active');
    document.querySelector('.poem-slider').scrollTop = 0;
});



bgMusic.play();


// Swipe functionality (optional)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].clientX;
    if (touchEndX < touchStartX) {
        nextBtn.click();
    } else if (touchEndX > touchStartX) {
        prevBtn.click();
    }
});

