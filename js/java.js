// =========================
// MOBILE NAV TOGGLE
// =========================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// =========================
// LIGHTBOX IMAGE VIEWER
// =========================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox-close");

document.querySelectorAll(".zoom-img").forEach((img) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    resetZoom();
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
  resetZoom();
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
    resetZoom();
  }
});

// =========================
// IMAGE NAVIGATION (NEXT / PREV)
// =========================
const zoomImages = Array.from(document.querySelectorAll(".zoom-img"));
let currentIndex = 0;

zoomImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = zoomImages[currentIndex].src;
    resetZoom();
  });
});

document.getElementById("lightboxNext").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % zoomImages.length;
  lightboxImg.src = zoomImages[currentIndex].src;
  resetZoom();
});

document.getElementById("lightboxPrev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + zoomImages.length) % zoomImages.length;
  lightboxImg.src = zoomImages[currentIndex].src;
  resetZoom();
});

// =========================
// ADVANCED ZOOM + DRAG + MIDDLE MOUSE GRAB
// =========================
let scale = 1;
let isDragging = false;
let startX, startY;
let translateX = 0;
let translateY = 0;

// Zoom toward cursor
lightboxImg.addEventListener("wheel", (e) => {
  e.preventDefault();

  const rect = lightboxImg.getBoundingClientRect();
  const offsetX = e.clientX - rect.left;
  const offsetY = e.clientY - rect.top;

  const zoomFactor = 0.1;

  if (e.deltaY < 0) {
    scale += zoomFactor;
  } else {
    scale -= zoomFactor;
  }

  scale = Math.min(Math.max(1, scale), 4);

  translateX -= (offsetX - translateX) * zoomFactor * (e.deltaY < 0 ? 1 : -1);
  translateY -= (offsetY - translateY) * zoomFactor * (e.deltaY < 0 ? 1 : -1);

  updateTransform();
});

// Drag with left or middle mouse
lightboxImg.addEventListener("mousedown", (e) => {
  if (scale <= 1 && e.button !== 1) return;

  // Left mouse (0) or Middle mouse (1)
  if (e.button === 0 || e.button === 1) {
    e.preventDefault();
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
  }
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  translateX = e.clientX - startX;
  translateY = e.clientY - startY;

  updateTransform();
});

window.addEventListener("mouseup", (e) => {
  if (e.button === 0 || e.button === 1) {
    isDragging = false;
  }
});

// Reset zoom
function resetZoom() {
  scale = 1;
  translateX = 0;
  translateY = 0;
  updateTransform();
}

function updateTransform() {
  lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
}
