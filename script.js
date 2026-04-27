const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.nav-bar');
const guestForm = document.getElementById('guestPostForm');
const contactForm = document.getElementById('contactForm');

menuToggle?.addEventListener('click', () => {
  mainNav?.classList.toggle('open');
});

const smoothLinks = document.querySelectorAll('a[href^="#"]');
for (const link of smoothLinks) {
  link.addEventListener('click', (event) => {
    const target = event.currentTarget.getAttribute('href');
    if (target && target.startsWith('#')) {
      event.preventDefault();
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      mainNav?.classList.remove('open');
    }
  });
}

function showFormMessage(form, text) {
  const message = document.createElement('div');
  message.className = 'form-message';
  message.textContent = text;
  form.appendChild(message);
  setTimeout(() => message.remove(), 4000);
}

guestForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  showFormMessage(guestForm, 'Thank you! Your guest post request has been received.');
  guestForm.reset();
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  showFormMessage(contactForm, 'Thanks! We will contact you shortly.');
  contactForm.reset();
});
