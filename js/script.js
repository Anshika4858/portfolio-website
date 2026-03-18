// Initialize AOS animations
AOS.init({
  duration: 1000,
  once: true,
});

// Typed text animation
const typedText = document.getElementById('typed-text');
const typedStrings = [
  'Data Analyst',
  'ML Enthusiast',
  'Python Developer',
  'Data Visualization Specialist',
];
let typedIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = typedStrings[typedIndex];
  if (!deleting) {
    typedText.textContent = current.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      typedIndex = (typedIndex + 1) % typedStrings.length;
    }
  }

  setTimeout(typeLoop, deleting ? 80 : 120);
}

if (typedText) typeLoop();

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Scroll progress bar
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (!progressBar) return;
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = (scrollTop / docHeight) * 100;
  progressBar.style.width = `${percent}%`;
});

// Animate progress bars on scroll
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-fill');
  bars.forEach((bar) => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const value = bar.getAttribute('data-progress');
      bar.style.setProperty('--progress', `${value}%`);
    }
  });
}

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Custom cursor
const cursor = document.createElement('div');
cursor.className = 'cursor';
document.body.appendChild(cursor);

document.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX - 10}px`;
  cursor.style.top = `${event.clientY - 10}px`;
});

document.addEventListener('mousedown', () => cursor.classList.add('active'));
document.addEventListener('mouseup', () => cursor.classList.remove('active'));

// Contact form placeholder handling
const contactForm = document.querySelector('#contact-form, .contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! Your message has been received.');
    contactForm.reset();
  });
}

// Particle effect initialization (if available)
if (window.particlesJS) {
  particlesJS('particles-js', {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: '#d97706' },
      shape: { type: 'circle' },
      opacity: { value: 0.5 },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: '#d97706', opacity: 0.4, width: 1 },
      move: { enable: true, speed: 3, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick: { enable: true, mode: 'push' },
      },
      modes: {
        repulse: { distance: 180, duration: 0.4 },
        push: { particles_nb: 4 },
      },
    },
    retina_detect: true,
  });
}
