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
      flavor: 'Flavour', size: 'Size', method: 'Method', location: 'Location', details: 'Cake details'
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

const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

if (toggle && nav) {
  const closeNav = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
      closeNav();
    }
  });
}

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.primary-nav a').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

const mainLandmark = document.querySelector('main');
if (mainLandmark && !document.querySelector('.skip-link')) {
  if (!mainLandmark.id) mainLandmark.id = 'main';
  const skipLink = document.createElement('a');
  skipLink.className = 'skip-link';
  skipLink.href = '#main';
  skipLink.textContent = 'Skip to content';
  document.body.prepend(skipLink);
}

if (!document.querySelector('.whatsapp-fab')) {
  const fab = document.createElement('a');
  fab.className = 'whatsapp-fab';
  fab.href = `https://wa.me/254713031771?text=${encodeURIComponent('Hello Golden Dough Cakes, I would like to ask about a cake.')}`;
  fab.target = '_blank';
  fab.rel = 'noopener';
  fab.setAttribute('aria-label', 'Chat with Golden Dough Cakes on WhatsApp');
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  document.body.appendChild(fab);
}

const reviewForm = document.getElementById('review-form');
if (reviewForm) {
  reviewForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(reviewForm);
    const lines = [
      'Hello Golden Dough Cakes, I would like to leave a review:',
      '',
      `Name: ${data.get('name')}`,
      `Rating: ${data.get('rating')}/5`,
    ];
    if (data.get('cake')) lines.push(`Ordered: ${data.get('cake')}`);
    lines.push(`Review: ${data.get('review')}`);
    const status = document.getElementById('review-status');
    status.textContent = 'Opening WhatsApp with your review. Please press send to complete it.';
    window.open(`https://wa.me/254713031771?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}

const lightboxImages = Array.from(document.querySelectorAll('.flavor-img img, .gallery-item img, .photo-strip img, .feature-media img'));
if (lightboxImages.length) {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Image viewer');
  overlay.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image">&times;</button><button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">&#8249;</button><img alt=""><button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">&#8250;</button>';
  document.body.appendChild(overlay);

  const lbImage = overlay.querySelector('img');
  const closeBtn = overlay.querySelector('.lightbox-close');
  const prevBtn = overlay.querySelector('.lightbox-prev');
  const nextBtn = overlay.querySelector('.lightbox-next');
  let activeIndex = 0;
  let lastFocused = null;

  const showImage = (i) => {
    activeIndex = (i + lightboxImages.length) % lightboxImages.length;
    const source = lightboxImages[activeIndex];
    lbImage.src = source.currentSrc || source.src;
    lbImage.alt = source.alt || '';
  };
  const openLightbox = (i) => {
    lastFocused = document.activeElement;
    showImage(i);
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const closeLightbox = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    lbImage.removeAttribute('src');
    if (lastFocused) lastFocused.focus();
  };

  lightboxImages.forEach((image, i) => {
    image.classList.add('lightbox-enabled');
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.addEventListener('click', () => openLightbox(i));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(i);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => showImage(activeIndex - 1));
  nextBtn.addEventListener('click', () => showImage(activeIndex + 1));
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (!overlay.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
    else if (event.key === 'ArrowRight') showImage(activeIndex + 1);
  });
}
