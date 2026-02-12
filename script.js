// State
let currentScene = 1;
const totalScenes = 6;

// Audio
const bgMusic = document.getElementById('bg-music');
let isMusicPlaying = false;

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        document.querySelector('.music-control i').classList.remove('fa-volume-up');
        document.querySelector('.music-control i').classList.add('fa-volume-mute');
    } else {
        bgMusic.play();
        isMusicPlaying = true;
        document.querySelector('.music-control i').classList.remove('fa-volume-mute');
        document.querySelector('.music-control i').classList.add('fa-volume-up');
    }
}

// Scene Navigation
function nextScene() {
    // Hide current scene
    const currentEl = document.getElementById(`scene-${currentScene}`);
    
    // GSAP Animation out
    gsap.to(currentEl, {
        duration: 0.5,
        opacity: 0,
        y: -50,
        onComplete: () => {
            currentEl.classList.remove('active');
            currentScene++;
            
            if (currentScene > totalScenes) return; // End of flow

            const nextEl = document.getElementById(`scene-${currentScene}`);
            nextEl.classList.add('active');
            
            // GSAP Animation in
            gsap.fromTo(nextEl, {
                opacity: 0,
                y: 50
            }, {
                duration: 0.8,
                opacity: 1,
                y: 0,
                ease: "power2.out"
            });
        }
    });
}

// Scene 2: Storm Interaction
function clearStorm() {
    const stormContainer = document.querySelector('.storm-container');
    const msg = document.getElementById('msg-2');
    
    gsap.to(stormContainer, {
        duration: 1,
        opacity: 0,
        scale: 0.8,
        onComplete: () => {
            stormContainer.style.display = 'none';
            msg.classList.remove('hidden');
            msg.classList.add('show');
        }
    });
}

// Scene 3: Heart Interaction
let heartClicks = 0;
function beatHeart() {
    heartClicks++;
    const heart = document.querySelector('.main-heart');
    
    // Scale animation on each click
    gsap.to(heart, {
        scale: 1.3,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });

    if (heartClicks >= 3) {
        heart.classList.add('beating');
        const msg = document.getElementById('msg-3');
        const container = document.querySelector('.heart-container p');
        
        gsap.to(container, {opacity: 0});
        
        setTimeout(() => {
            msg.classList.remove('hidden');
            msg.classList.add('show');
        }, 500);
    }
}

// Scene 4: Carousel
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    // Show next button only on last slide
    if (index === slides.length - 1) {
        document.getElementById('btn-scene-4').classList.remove('hidden');
        document.getElementById('btn-scene-4').classList.add('show');
        document.querySelector('.carousel-controls').style.display = 'none'; // Optional: hide arrows
    }
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

// Scene 5: Checklist
let checkedCount = 0;
const totalChecks = 3;

function toggleCheck(element) {
    if (element.classList.contains('checked')) return; // Already checked

    element.classList.add('checked');
    checkedCount++;
    
    // Simple shake animation for fun
    gsap.from(element, {
        x: -5,
        duration: 0.1,
        repeat: 3,
        yoyo: true
    });

    if (checkedCount === totalChecks) {
        const msg = document.getElementById('msg-5');
        setTimeout(() => {
            msg.classList.remove('hidden');
            msg.classList.add('show');
        }, 800);
    }
}
