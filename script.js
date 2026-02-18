// ===== Smooth scrolling for navigation links =====
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== Highlight active navigation link on scroll =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== Add active class style (optional) =====
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: #ff0000;
    border-bottom: 2px solid #ff0000;
  }
`;
document.head.appendChild(style);

// ===== Ensure Instagram link opens in new tab (already done in HTML) =====
// Nothing extra needed

// ===== Optional: Add a simple console greeting =====
console.log('🔥 Kali Linux Red Edition — Welcome, hacker!');