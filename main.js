const header = document.getElementById("header");
const about = document.getElementById("about");
const mainSection = document.getElementById("main");
const swiminfo = document.getElementById("swiminfo");
const photos = document.getElementById("photos");
const endinfo = document.getElementById("endinfo");


window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const headerHeight = header.offsetHeight;
  const aboutHeight = about.offsetHeight;
  const mainHeight = mainSection.offsetHeight;
  const swiminfoHeight = swiminfo.offsetHeight;
  const endinfoHeight = endinfo.offsetHeight;

  // HEADER fades OUT
  let headerProgress = Math.min(scrollY / headerHeight, 1);
  header.style.opacity = 1 - headerProgress;
  header.style.filter = `blur(${headerProgress * 6}px)`;

  // ABOUT fades IN
  let aboutStart = headerHeight * 0.25;
  let aboutEnd = headerHeight * 0.75;
  let aboutProgress = Math.min(Math.max((scrollY - aboutStart) / (aboutEnd - aboutStart), 0), 1);
  about.style.opacity = aboutProgress;
  about.style.filter = `blur(${(1 - aboutProgress) * 8}px)`;

  // MAIN fades IN
  let mainStart = headerHeight + aboutHeight * 0.25;
  let mainEnd = headerHeight + aboutHeight * 0.75;
  let mainProgress = Math.min(Math.max((scrollY - mainStart) / (mainEnd - mainStart), 0), 1);
  mainSection.style.opacity = mainProgress;
  mainSection.style.filter = `blur(${(1 - mainProgress) * 8}px)`;

  // SWIMINFO fades IN
  let swiminfoStart = headerHeight + aboutHeight + mainHeight * 0.25;
  let swiminfoEnd = headerHeight + aboutHeight + mainHeight * 0.75;
  let swiminfoProgress = Math.min(Math.max((scrollY - swiminfoStart) / (swiminfoEnd - swiminfoStart), 0), 1);
  swiminfo.style.opacity = swiminfoProgress;
  swiminfo.style.filter = `blur(${(1 - swiminfoProgress) * 8}px)`;

    // PHOTOS fades IN
  let photosStart = headerHeight + aboutHeight + mainHeight + swiminfoHeight * 0.25;
  let photosEnd = headerHeight + aboutHeight + mainHeight + swiminfoHeight * 0.75;
  let photosProgress = Math.min(Math.max((scrollY - photosStart) / (photosEnd - photosStart), 0), 1);
  photos.style.opacity = photosProgress;
  photos.style.filter = `blur(${(1 - photosProgress) * 8}px)`;

  // ENDINFO fades IN
  let endinfoStart = headerHeight + aboutHeight + mainHeight + swiminfoHeight + photos.offsetHeight * 0.25;
  let endinfoEnd = headerHeight + aboutHeight + mainHeight + swiminfoHeight + photos.offsetHeight * 0.75;
  let endinfoProgress = Math.min(Math.max((scrollY - endinfoStart) / (endinfoEnd - endinfoStart), 0), 1);
  endinfo.style.opacity = endinfoProgress;
  endinfo.style.filter = `blur(${(1 - endinfoProgress) * 8}px)`;
});

function openSidebar() {
  document.getElementById("mySidebar").style.left = "0";
  document.getElementById("overlay").classList.add("active");
}

function closeSidebar() {
  document.getElementById("mySidebar").style.left = "-250px";
  document.getElementById("overlay").classList.remove("active");
}

function toggleMenu() {
  document.getElementById("fullscreenMenu").classList.toggle("active");
  document.getElementById("hamburger").classList.toggle("active");
}

const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownLinks = document.querySelector(".dropdown-links");

dropdownBtn.addEventListener("click", () => {
  dropdownLinks.classList.toggle("active");
});

const dropdownBtn2 = document.querySelector(".dropdown-btn2");
const dropdownLinks2 = document.querySelector(".dropdown-links2");

dropdownBtn2.addEventListener("click", () => {
  dropdownLinks2.classList.toggle("active");
});

// ===== NEW SIMPLE SLIDER =====
function initSlider() {
  const images = document.querySelectorAll('.slider-container img');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const counter = document.querySelector('.slide-counter');
  const dotsContainer = document.querySelector('.slider-dots');
  
  let currentSlide = 0;
  const totalSlides = images.length;

  // Create dots
  images.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.dot');

  function updateSlider() {
    // Hide all images
    images.forEach(img => img.classList.remove('active'));
    // Show current image
    images[currentSlide].classList.add('active');
    
    // Update counter
    counter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    
    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlider();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  // Event listeners
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });

  // Auto-advance (optional - remove if you don't want it)
  // setInterval(nextSlide, 5000);

  // Initialize
  updateSlider();
}

// Initialize slider when page loads
document.addEventListener('DOMContentLoaded', initSlider);
// ===== END NEW SLIDER =====

