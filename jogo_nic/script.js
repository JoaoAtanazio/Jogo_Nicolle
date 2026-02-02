const messages = [
    "Você tem certeza?",
    "tem certeza MESMO??",
    "100%????????",
    "Po amor, por favor...",
    "Pensa melhor sobre isso!",
    "Se você clicar denovo no não, Eu vou ficar muito triste...",
    "Vou ficar bem bem triste...",
    "bem bem bem bem bem bem bem triste...",
    "AAAAA TA, vou parar de falar...",
    "Brincadeira :P, só diz que sim por favor! ❤️"
];

let messageIndex = 0;
let currentCarouselSlide = 1;

// Carousel Functions
function changeSlide(n) {
    showSlide(currentCarouselSlide += n);
}

function currentSlide(n) {
    showSlide(currentCarouselSlide = n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) {
        currentCarouselSlide = 1;
    }
    if (n < 1) {
        currentCarouselSlide = slides.length;
    }
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[currentCarouselSlide - 1].classList.add('active');
    dots[currentCarouselSlide - 1].classList.add('active');
}

// Initialize carousel
showSlide(currentCarouselSlide);

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}