/* ============================================================
   PORTFOLIO — MAIN JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Elements ──
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const themeToggle = document.getElementById('theme-toggle');
  const musicToggle = document.getElementById('music-toggle');
  const musicWave = document.getElementById('music-wave');
  const bgMusic = document.getElementById('bg-music');
  const cursorGlow = document.getElementById('cursor-glow');
  const typingText = document.getElementById('typing-text');
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const canvas = document.getElementById('particles-canvas');

  // ── Typing Effect ──
  const phrases = [
    'AI & Data Science Student',
    'Tech Content Creator',
    'Video Editor',
    'Web Developer',
    'UI/UX Enthusiast'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // ── Cursor Glow ──
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursorGlow);
  }

  // Only enable cursor glow on non-touch devices
  if (window.matchMedia('(hover: hover)').matches) {
    animateCursorGlow();
  } else {
    cursorGlow.style.display = 'none';
  }

  // ── Navbar Scroll ──
  let lastScrollY = 0;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // Sticky navbar background
    if (currentScrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;

    // Active section highlight
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom >= 150) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── Mobile Menu ──
  function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', toggleMobileMenu);

  navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksContainer.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // ── Theme Toggle ──
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    const icon = themeToggle.querySelector('i');
    icon.classList.replace(isLight ? 'fa-moon' : 'fa-sun', isLight ? 'fa-sun' : 'fa-moon');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });

  // ── Music Toggle ──
  let musicPlaying = false;

  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      bgMusic.pause();
      musicWave.classList.remove('playing');
      musicToggle.querySelector('i').style.color = '';
    } else {
      bgMusic.volume = 0.3;
      bgMusic.play().catch(() => {
        // Autoplay may be blocked
        console.log('Music autoplay blocked by browser.');
      });
      musicWave.classList.add('playing');
      musicToggle.querySelector('i').style.color = 'var(--neon-purple)';
    }
    musicPlaying = !musicPlaying;
  });

  // ── Scroll Reveal ──
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Stat Counter Animation ──
  const statNumbers = document.querySelectorAll('.stat-number');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  function animateCounter(el, target) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 40);
  }

  // ── Skill Bars Animation ──
  const skillBars = document.querySelectorAll('.skill-progress');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width;
        bar.style.setProperty('--target-width', width + '%');
        bar.classList.add('animated');
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ── Project Filters ──
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── Project Modal ──
  const projectData = {
    1: {
      title: 'AI Sentiment Analyzer',
      desc: 'A powerful real-time sentiment analysis tool built with Python and TensorFlow. It uses advanced NLP techniques including BERT-based tokenization and fine-tuned transformer models to classify emotions in text across multiple categories (positive, negative, neutral, mixed) with 94% accuracy. Features include batch processing, API integration, and a clean dashboard for visualization.',
      tags: ['Python', 'TensorFlow', 'NLP', 'BERT', 'Flask'],
      hue: 270,
      icon: 'fas fa-brain'
    },
    2: {
      title: 'NeonBeats Music Player',
      desc: 'A futuristic music streaming interface built with vanilla HTML, CSS, and JavaScript. Features glassmorphism design, animated audio visualizers, playlist management, and a mini-player bar. The UI draws inspiration from Spotify and adds a cyberpunk neon aesthetic with smooth micro-interactions throughout.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Web Audio API'],
      hue: 180,
      icon: 'fas fa-music'
    },
    3: {
      title: 'Image Style Transfer',
      desc: 'A deep learning project that applies artistic styles to photographs using neural style transfer. Built with PyTorch and CNNs, it uses a VGG-19 backbone to separate content and style representations, then generates stunning artistic images. Includes a web interface for users to upload images and select artistic styles.',
      tags: ['Python', 'PyTorch', 'CNN', 'Computer Vision'],
      hue: 300,
      icon: 'fas fa-image'
    },
    4: {
      title: 'TechVerse YouTube Channel',
      desc: 'A tech-focused YouTube channel featuring cinematic product reviews, in-depth tutorials, and tech explainer videos. Every video is crafted with professional-grade editing using Premiere Pro and After Effects, featuring motion graphics, sound design, and engaging storytelling to make complex tech topics accessible.',
      tags: ['Premiere Pro', 'After Effects', 'Content Strategy'],
      hue: 45,
      icon: 'fas fa-play-circle'
    },
    5: {
      title: 'CryptoTrack Dashboard',
      desc: 'A real-time cryptocurrency tracking dashboard built with React. Features live price updates via WebSocket connections, interactive Chart.js visualizations, portfolio tracking with P&L calculations, customizable price alerts, and a responsive design that works seamlessly across all devices.',
      tags: ['React', 'Chart.js', 'WebSocket', 'REST API'],
      hue: 120,
      icon: 'fas fa-exchange-alt'
    },
    6: {
      title: 'AI Chatbot Assistant',
      desc: 'An intelligent conversational AI chatbot built with transformer architecture for automating customer support. Features context-aware responses, multi-turn conversation handling, intent classification, and seamless handoff to human agents. Built with Python, Hugging Face Transformers, and served via FastAPI.',
      tags: ['Python', 'Transformers', 'FastAPI', 'Hugging Face'],
      hue: 210,
      icon: 'fas fa-comments'
    }
  };

  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.project;
      const data = projectData[id];
      if (!data) return;

      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-desc').textContent = data.desc;

      const tagsContainer = document.getElementById('modal-tags');
      tagsContainer.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');

      const modalImage = document.getElementById('modal-image');
      modalImage.innerHTML = `<div class="project-placeholder" style="--ph-hue: ${data.hue}; height:100%;"><i class="${data.icon}" style="font-size:4rem; color: hsl(${data.hue}, 70%, 60%); opacity:0.6;"></i></div>`;

      projectModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ── Contact Form (Fake Backend) ──
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const originalContent = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
    submitBtn.disabled = true;

    // Simulate sending
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Sent!</span>';

      // Show toast
      showToast('Message sent successfully! I\'ll get back to you soon. 🚀');

      // Reset form
      contactForm.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
      }, 2000);
    }, 1500);
  });

  function showToast(message) {
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ── Particles Background ──
  const ctx = canvas.getContext('2d');
  let particles = [];
  const particleCount = 60;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - distance / 150) * 0.08;
          ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(animateParticles);
  }

  animateParticles();

  // ── Smooth Scroll for all anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Initial scroll check ──
  handleScroll();
});
