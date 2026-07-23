const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let visibleImages = [...images];

// Open Lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    visibleImages = [...document.querySelectorAll(".gallery img:not([style*='display: none'])")];
    currentIndex = visibleImages.indexOf(img);
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex].src;
});

// Previous
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex].src;
});

// Filter Function
function filterImages(category) {
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}