const carousel = document.querySelector("#carousel");
const track = document.querySelector("#track");
const slides = document.querySelectorAll(".carousel-slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector("#dots");

let currentIndex = 0;
let startX = 0;
let isDragging = false;

// Crear dots
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function goToSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  updateCarousel();
}

// Botones
nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));

// Touch swipe
carousel.addEventListener(
  "touchstart",
  (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  },
  { passive: true },
);

carousel.addEventListener(
  "touchmove",
  (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;

    // Solo deslizamos visualmente (feedback)
    track.style.transition = "none";
    track.style.transform = `translateX(${-currentIndex * 100 - diff / 3}%)`;
  },
  { passive: true },
);

carousel.addEventListener(
  "touchend",
  (e) => {
    if (!isDragging) return;
    isDragging = false;

    const diff = startX - e.changedTouches[0].clientX;

    track.style.transition = "transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)";

    if (Math.abs(diff) > 60) {
      // umbral de swipe
      if (diff > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    } else {
      updateCarousel(); // volver a posición
    }
  },
  { passive: true },
);

// Opcional: auto-play (descomenta si lo quieres)
/*
  setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 5000);
  */
