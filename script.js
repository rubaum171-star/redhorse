document.addEventListener('DOMContentLoaded', function() {
  // Menu mobile
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });
  
  // Contagem regressiva para eventos
  const countdownElements = document.querySelectorAll('.countdown');
  
  countdownElements.forEach(countdown => {
    const eventDate = new Date(countdown.parentElement.querySelector('.event-date').getAttribute('data-date'));
    updateCountdown(countdown, eventDate);
    
    setInterval(() => updateCountdown(countdown, eventDate), 1000);
  });
  
  function updateCountdown(element, targetDate) {
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
      element.innerHTML = '<span>EVENTO EM ANDAMENTO!</span>';
      return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    element.innerHTML = `
      <span>${days}d</span>
      <span>${hours}h</span>
      <span>${minutes}m</span>
      <span>${seconds}s</span>
    `;
  }
  
  // Barra de energia animada
  const energyLevel = document.getElementById('energyLevel');
  let energy = 0;
  const energyInterval = setInterval(() => {
    energy += 5;
    energyLevel.style.width = `${energy}%`;
    
    if (energy >= 100) {
      clearInterval(energyInterval);
      document.querySelector('.energy-text').textContent = 'ENERGIA SELVAGEM CARREGADA!';
    }
  }, 100);
  
  // Efeito hover nos vídeos
  const videoItems = document.querySelectorAll('.video-item');
  
  videoItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transition = 'transform 0.3s ease';
    });
  });
  
  // Modal de vídeo
  const videoThumbnails = document.querySelectorAll('.video-thumbnail');
  
  videoThumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
      alert('Abrir modal de vídeo aqui');
    });
  });
  
  // Scroll suave para links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70,
          behavior: 'smooth'
        });
        
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          menuToggle.classList.remove('open');
          document.body.classList.remove('no-scroll');
        }
      }
    });
  });

  // Função para abrir o chatbot
  function openChatbot() {
    const dfMessenger = document.querySelector('df-messenger');
    if (dfMessenger) {
      // Acessa o shadow DOM do df-messenger
      const shadowRoot = dfMessenger.shadowRoot;
      if (shadowRoot) {
        // Encontra o botão de toggle do chat
        const chatButton = shadowRoot.querySelector('button');
        if (chatButton) {
          // Simula o clique no botão
          chatButton.click();
        }
      }
    }
  }

  // Adiciona evento de clique aos botões CTA
  document.querySelectorAll('.cta-button, #cta-button, #cta-button-2, #cta-button-3').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      openChatbot();
    });
  });

  // Hero Slider
  class HeroSlider {
    constructor() {
      this.slides = document.querySelectorAll('.hero-slide');
      this.dotsContainer = document.querySelector('.slide-dots');
      this.prevBtn = document.querySelector('.slide-prev');
      this.nextBtn = document.querySelector('.slide-next');
      this.heroSection = document.querySelector('.hero');
      this.currentIndex = 0;
      this.interval = null;
      this.autoRotate = true;
      this.rotationTime = 5000;
      
      this.init();
    }
    
    init() {
      this.slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('slide-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => this.goToSlide(index));
        this.dotsContainer.appendChild(dot);
      });
      
      this.prevBtn.addEventListener('click', () => {
        this.pauseRotation();
        this.prevSlide();
        this.resumeRotation();
      });
      
      this.nextBtn.addEventListener('click', () => {
        this.pauseRotation();
        this.nextSlide();
        this.resumeRotation();
      });
      
      this.startRotation();
      
      this.heroSection.addEventListener('mouseenter', () => this.pauseRotation());
      this.heroSection.addEventListener('mouseleave', () => this.resumeRotation());
      
      this.updateSlide();
      this.preloadImages();
    }
    
    updateSlide() {
      this.slides.forEach(slide => slide.classList.remove('active'));
      document.querySelectorAll('.slide-dot').forEach(dot => dot.classList.remove('active'));
      
      this.slides[this.currentIndex].classList.add('active');
      document.querySelectorAll('.slide-dot')[this.currentIndex].classList.add('active');
      
      const bgColor = this.slides[this.currentIndex].dataset.bgColor;
      this.heroSection.style.backgroundColor = bgColor;
    }
    
    nextSlide() {
      this.currentIndex = (this.currentIndex + 1) % this.slides.length;
      this.updateSlide();
    }
    
    prevSlide() {
      this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
      this.updateSlide();
    }
    
    goToSlide(index) {
      this.currentIndex = index;
      this.updateSlide();
    }
    
    startRotation() {
      if (this.autoRotate) {
        this.interval = setInterval(() => this.nextSlide(), this.rotationTime);
      }
    }
    
    pauseRotation() {
      clearInterval(this.interval);
    }
    
    resumeRotation() {
      if (this.autoRotate) {
        this.pauseRotation();
        this.startRotation();
      }
    }
    
    preloadImages() {
      this.slides.forEach(slide => {
        const img = slide.querySelector('img');
        if (img && !img.classList.contains('loaded')) {
          const tempImg = new Image();
          tempImg.src = img.src;
          img.classList.add('loaded');
        }
      });
    }
  }

  new HeroSlider();
});
// Modal de Vídeo
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const closeModal = document.querySelector('.close-modal');

// Abrir modal quando clicar no thumbnail
document.querySelectorAll('.video-thumbnail').forEach(thumbnail => {
  thumbnail.addEventListener('click', function() {
    const videoId = this.getAttribute('data-video-id');
    videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    videoModal.style.display = 'block';
    document.body.classList.add('no-scroll');
  });
});

// Fechar modal
closeModal.addEventListener('click', function() {
  videoModal.style.display = 'none';
  videoFrame.src = '';
  document.body.classList.remove('no-scroll');
});

// Fechar quando clicar fora do modal
window.addEventListener('click', function(event) {
  if (event.target === videoModal) {
    videoModal.style.display = 'none';
    videoFrame.src = '';
    document.body.classList.remove('no-scroll');
  }
});