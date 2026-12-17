// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// 3D Background Animation driven by BOTH Scroll & Mouse Move
const bg3dLayer = document.getElementById('bg3dLayer');

if (bg3dLayer) {
  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;

  function update3DBackground() {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    scrollProgress = window.scrollY / maxScroll;

    const scale = 1.08 + scrollProgress * 0.14;
    const rotateX = -mouseY * 6 + Math.sin(scrollProgress * Math.PI * 2) * 3.5;
    const rotateY = mouseX * 8 + Math.cos(scrollProgress * Math.PI * 2) * 4;
    const translateY = scrollProgress * -35;

    bg3dLayer.style.transform = `translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  window.addEventListener('scroll', update3DBackground, { passive: true });

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
    update3DBackground();
  });

  update3DBackground();
}

// Contact Form Feedback
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been recorded.');
    contactForm.reset();
  });
}