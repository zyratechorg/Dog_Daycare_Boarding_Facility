document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Theme (Dark/Light)
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const currentTheme = localStorage.getItem('theme') || 'light';

  if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      }
      updateThemeToggleIcons();
    });
  });

  function updateThemeToggleIcons() {
    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (document.documentElement.classList.contains('dark')) {
          icon.className = 'fa-solid fa-sun text-yellow-400 text-lg';
        } else {
          icon.className = 'fa-solid fa-moon text-slate-700 dark:text-slate-300 text-lg';
        }
      }
    });
  }
  updateThemeToggleIcons();

  // 2. Initialize RTL System
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
  const currentRtl = localStorage.getItem('rtl') === 'true';

  if (currentRtl) {
    document.documentElement.setAttribute('dir', 'rtl');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
  }

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) {
        document.documentElement.setAttribute('dir', 'ltr');
        localStorage.setItem('rtl', 'false');
      } else {
        document.documentElement.setAttribute('dir', 'rtl');
        localStorage.setItem('rtl', 'true');
      }
      updateRtlToggleLabel();
    });
  });

  function updateRtlToggleLabel() {
    rtlToggleBtns.forEach(btn => {
      const textSpan = btn.querySelector('.rtl-text');
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (textSpan) {
        textSpan.textContent = isRtl ? 'LTR' : 'RTL';
      }
    });
  }
  updateRtlToggleLabel();

  // 3. Mobile Hamburger Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.className = 'fa-solid fa-bars text-2xl';
        } else {
          icon.className = 'fa-solid fa-xmark text-2xl';
        }
      }
    });
  }

  // 4. Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scroll-to-top');
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    });
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5. Navigation Link Highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('nav-link-active');
    } else {
      link.classList.remove('nav-link-active');
    }
  });

  // 6. Testimonial Slider
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;

  if (slides.length > 0) {
    showSlide(currentSlide);

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
        showSlide(currentSlide);
      });
      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        showSlide(currentSlide);
      });
    }

    // Auto rotate every 6 seconds
    setInterval(() => {
      currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
      showSlide(currentSlide);
    }, 6000);
  }

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.remove('hidden');
        slide.classList.add('block');
      } else {
        slide.classList.remove('block');
        slide.classList.add('hidden');
      }
    });
  }

  // 7. Gallery Category Filter
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('bg-skyblue', 'text-white'));
      filterBtns.forEach(b => b.classList.add('bg-white', 'text-slate-700', 'dark:bg-navy-800', 'dark:text-slate-200'));
      btn.classList.remove('bg-white', 'text-slate-700', 'dark:bg-navy-800', 'dark:text-slate-200');
      btn.classList.add('bg-skyblue', 'text-white');

      const filterValue = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 8. FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const icon = question.querySelector('.faq-icon');
      
      // Close other questions
      faqQuestions.forEach(q => {
        if (q !== question) {
          const ans = q.nextElementSibling;
          const ic = q.querySelector('.faq-icon');
          if (ans) ans.classList.add('hidden');
          if (ic) ic.style.transform = 'rotate(0deg)';
        }
      });

      if (answer) {
        answer.classList.toggle('hidden');
        if (icon) {
          icon.style.transform = answer.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      }
    });
  });

  // 9. Blog Category Filter and Search
  const blogSearchInput = document.getElementById('blog-search');
  const blogCategoryBtns = document.querySelectorAll('.blog-category-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (blogSearchInput || blogCategoryBtns.length > 0) {
    let currentBlogCat = 'all';
    let blogSearchQuery = '';

    const filterBlogs = () => {
      blogCards.forEach(card => {
        const title = card.querySelector('.blog-title').textContent.toLowerCase();
        const excerpt = card.querySelector('.blog-excerpt').textContent.toLowerCase();
        const category = card.getAttribute('data-category');

        const matchesSearch = title.includes(blogSearchQuery) || excerpt.includes(blogSearchQuery);
        const matchesCategory = currentBlogCat === 'all' || category === currentBlogCat;

        if (matchesSearch && matchesCategory) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    };

    if (blogSearchInput) {
      blogSearchInput.addEventListener('input', (e) => {
        blogSearchQuery = e.target.value.toLowerCase();
        filterBlogs();
      });
    }

    blogCategoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        blogCategoryBtns.forEach(b => b.classList.remove('bg-skyblue', 'text-white'));
        blogCategoryBtns.forEach(b => b.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-navy-800', 'dark:text-slate-200'));
        btn.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-navy-800', 'dark:text-slate-200');
        btn.classList.add('bg-skyblue', 'text-white');

        currentBlogCat = btn.getAttribute('data-category');
        filterBlogs();
      });
    });
  }

  // 10. Contact Form Validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');

      // Clear errors
      document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

      if (!name.value.trim()) {
        showError(name, 'Name is required');
        isValid = false;
      }
      if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }
      if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
        isValid = false;
      }
      if (!message.value.trim()) {
        showError(message, 'Message is required');
        isValid = false;
      }

      if (isValid) {
        alert('Thank you! Your message has been sent successfully. We will contact you soon.');
        contactForm.reset();
      }
    });
  }

  // Helpers for validation
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function showError(inputEl, msg) {
    const container = inputEl.parentElement;
    let errorEl = container.querySelector('.error-msg');
    if (!errorEl) {
      errorEl = document.createElement('p');
      errorEl.className = 'error-msg text-red-500 text-xs mt-1';
      container.appendChild(errorEl);
    }
    errorEl.textContent = msg;
  }
});
