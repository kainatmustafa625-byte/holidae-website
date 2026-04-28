/* ============================================
   Holidae - Main JavaScript
   Handles: navigation, animations, interactions
   ============================================ */

/* --- Hamburger / Mobile Menu Toggle --- */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  /* Close menu when a link is clicked */
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

/* --- Scroll-triggered Fade-in Animation --- */
/* Uses IntersectionObserver to reveal elements as they enter the viewport */
const fadeEls = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); /* Only animate once */
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(function (el) {
    observer.observe(el);
  });
} else {
  /* Fallback: show all elements if IntersectionObserver not supported */
  fadeEls.forEach(function (el) {
    el.classList.add('visible');
  });
}

/* --- Active Nav Link Highlighting --- */
/* Marks the current page link as active */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

navLinks.forEach(function (link) {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* --- Newsletter Form Submission --- */
const ctaForm = document.querySelector('.cta-form');

if (ctaForm) {
  ctaForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = ctaForm.querySelector('input[type="email"]');
    const btn = ctaForm.querySelector('button');

    if (emailInput && emailInput.value.trim() !== '') {
      btn.textContent = 'Subscribed! ✓';
      btn.style.background = '#27ae60';
      emailInput.value = '';

      /* Reset button after 3 seconds */
      setTimeout(function () {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    }
  });
}

/* --- Search / Filter Packages (packages page) --- */
const searchInput = document.getElementById('packageSearch');
const filterSelect = document.getElementById('filterDestination');
const packageCards = document.querySelectorAll('.package-card');

function filterPackages() {
  const query = searchInput ? searchInput.value.toLowerCase() : '';
  const filter = filterSelect ? filterSelect.value.toLowerCase() : '';

  packageCards.forEach(function (card) {
    const title = card.dataset.title ? card.dataset.title.toLowerCase() : '';
    const dest = card.dataset.dest ? card.dataset.dest.toLowerCase() : '';

    const matchesQuery = query === '' || title.includes(query) || dest.includes(query);
    const matchesFilter = filter === '' || dest === filter;

    if (matchesQuery && matchesFilter) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

if (searchInput) searchInput.addEventListener('input', filterPackages);
if (filterSelect) filterSelect.addEventListener('change', filterPackages);

/* --- Booking Form Validation (package page) --- */
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('bookName');
    const email = document.getElementById('bookEmail');
    const date = document.getElementById('bookDate');
    const guests = document.getElementById('bookGuests');
    let valid = true;

    /* Simple validation: check all fields are filled */
    [name, email, date, guests].forEach(function (field) {
      if (field && field.value.trim() === '') {
        field.style.borderColor = '#c0392b';
        valid = false;
      } else if (field) {
        field.style.borderColor = '#27ae60';
      }
    });

    if (valid) {
      const confirmMsg = document.getElementById('bookingConfirm');
      if (confirmMsg) {
        confirmMsg.style.display = 'block';
        bookingForm.style.display = 'none';
      }
    }
  });
}

/* --- Contact Form Validation --- */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fields = contactForm.querySelectorAll('input, textarea, select');
    let valid = true;

    fields.forEach(function (field) {
      if (field.value.trim() === '') {
        field.style.borderColor = '#c0392b';
        valid = false;
      } else {
        field.style.borderColor = '#27ae60';
      }
    });

    if (valid) {
      const successMsg = document.getElementById('contactSuccess');
      if (successMsg) {
        successMsg.style.display = 'block';
        contactForm.style.display = 'none';
      }
    }
  });
}

/* --- Smooth scroll for anchor links --- */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* --- Hero search bar (index page) --- */
const heroSearchBtn = document.getElementById('heroSearchBtn');

if (heroSearchBtn) {
  heroSearchBtn.addEventListener('click', function () {
    /* Redirect to packages page when user clicks search */
    window.location.href = 'pages/packages.html';
  });
}
