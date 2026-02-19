// --- 1. Advanced Typing Animation ---
const textArray = ["Web Developer", "Networking Enthusiast", "Problem Solver"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Typing configuration
const typingSpeed = 100; 
const deletingSpeed = 50; 
const delayBetweenWords = 1500; 

function type() {
  const currentText = textArray[textIndex];
  const typingElement = document.getElementById("typing");

  if (isDeleting) {
    // Remove a character
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    // Add a character
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  // Determine typing speed based on action
  let speed = isDeleting ? deletingSpeed : typingSpeed;

  // If word is complete, pause then start deleting
  if (!isDeleting && charIndex === currentText.length) {
    speed = delayBetweenWords; 
    isDeleting = true;
  } 
  // If word is fully deleted, move to the next word
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length; 
    speed = 500; // Small pause before typing next word
  }

  setTimeout(type, speed);
}

// Start typing animation slightly after load
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(type, 800);
});

// --- 2. Mobile Hamburger Menu ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  
  // Toggle icon between bars and 'X'
  const icon = mobileMenu.querySelector('i');
  if (navLinks.classList.contains('active')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links li a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenu.querySelector('i').classList.remove('fa-times');
    mobileMenu.querySelector('i').classList.add('fa-bars');
  });
});

// --- 3. Scroll Reveal Animations ---
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15 // Trigger when 15% of the element is visible in the viewport
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-section');
      observer.unobserve(entry.target); // Stop observing once revealed
    }
  });
}, observerOptions);

// Select all elements with the hidden-section class and observe them
const hiddenElements = document.querySelectorAll('.hidden-section');
hiddenElements.forEach(el => observer.observe(el));