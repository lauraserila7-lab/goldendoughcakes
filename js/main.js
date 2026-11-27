const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll('.faq-q').forEach((button) => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-q').forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      other.nextElementSibling.classList.remove('open');
    });
    if (!expanded) {
      button.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

const inquiryForm = document.getElementById('inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(inquiryForm);
    const labels = {
      name: 'Name', phone: 'Phone/WhatsApp', email: 'Email', date: 'Event date',
      flavor: 'Flavor', size: 'Size', method: 'Method', location: 'Location', details: 'Cake details'
    };
    const message = ['Hello Golden Dough Cakes, I would like to inquire about a cake:', '']
      .concat(Object.keys(labels)
        .filter((key) => data.get(key))
        .map((key) => `${labels[key]}: ${data.get(key)}`))
      .join('\n');
    const status = document.getElementById('form-status');
    status.textContent = 'Opening WhatsApp with your inquiry. Please press send to complete your request.';
    window.open(`https://wa.me/254713031771?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
}
