//======== Nombre: Alison Rivas=======================//
//======== Asignatura: Programacion =================//

// Este archivo contiene el codigo de Javascript del
// proyecto Cherry Play, que es un desarrollo web
// para una venta de accesorios y consolas de 
// videojuegos.

// primero vamos a darle movimiento al carousel 

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');

let currentSlide = 0;
let autoPlay;

// Verificar que existan los elementos del carrusel
if (carouselTrack && slides.length > 0 && prevButton && nextButton) {

    // Actualizar la posicion de las imagenes
    function updateCarousel() {
        const slideWidth = slides[0].getBoundingClientRect().width;

        carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    }

    // Pasar a la siguiente imagen
    function nextSlide() {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        updateCarousel();
    }

    // Regresar a la imagen anterior
    function previousSlide() {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        updateCarousel();
    }

    // Boton siguiente
    nextButton.addEventListener("click", () => {
        nextSlide();
        restartAutoPlay();
    });

    // Boton anterior
    prevButton.addEventListener("click", () => {
        previousSlide();
        restartAutoPlay();
    });

    // Movimiento automatico
    function startAutoPlay() {
        autoPlay = setInterval(nextSlide, 4000);
    }

    // Reiniciar movimiento automatico
    function restartAutoPlay() {
        clearInterval(autoPlay);
        startAutoPlay();
    }

    // Ajustar el carrusel cuando cambia el tamaño de pantalla
    window.addEventListener("resize", updateCarousel);

    // Iniciar carrusel
    updateCarousel();
    startAutoPlay();
}
