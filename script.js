const cards = document.querySelectorAll('.card');

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;

  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;

    if (top < trigger) {
      card.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();

// Mostrar sección social si existe
const socialSection = document.querySelector('.social-section');
function showSocial() {
  if (!socialSection) return;
  const trigger = window.innerHeight * 0.85;
  const top = socialSection.getBoundingClientRect().top;

  if (top < trigger) {
    socialSection.classList.add('show');
  }
}
window.addEventListener('scroll', showSocial);
showSocial();

// NAV: ocultar al bajar, mostrar al subir
(function(){
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  if (!nav) return;

  window.addEventListener('scroll', () => {
    const current = window.pageYOffset || document.documentElement.scrollTop;

    if (current > lastScroll && current > 100) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }

    lastScroll = current <= 0 ? 0 : current;
  }, { passive: true });

  // El control del menú móvil ahora se hace mediante checkbox (HTML/CSS).
  // Este script solo controla la visibilidad del nav al hacer scroll (ocultar/mostrar).
})();

/* ===== MODAL DE IMÁGENES ===== */
(function() {
  const modal = document.getElementById('imageModal');
  const modalImage = document.querySelector('.modal-image');
  const modalClose = document.querySelector('.modal-close');
  const modalPrev = document.querySelector('.modal-prev');
  const modalNext = document.querySelector('.modal-next');
  
  let currentImageIndex = 0;
  let allImages = [];

  // Hacer todas las imágenes clickeables
  function initImageGallery() {
    allImages = Array.from(document.querySelectorAll('img'));
    
    // Filtrar solo imágenes relevantes (excluir iconos, etc)
    allImages = allImages.filter(img => {
      const src = img.src || '';
      return src.includes('fts-vds') || src.includes('jpg') || src.includes('jpeg') || src.includes('png');
    });

    allImages.forEach((img, index) => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => openModal(index));
    });
  }

  function openModal(index) {
    currentImageIndex = index;
    modalImage.src = allImages[index].src;
    modalImage.alt = allImages[index].alt;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateNavButtons();
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateNavButtons() {
    if (modalPrev) {
      modalPrev.disabled = currentImageIndex === 0;
    }
    if (modalNext) {
      modalNext.disabled = currentImageIndex === allImages.length - 1;
    }
  }

  function prevImage() {
    if (currentImageIndex > 0) {
      openModal(currentImageIndex - 1);
    }
  }

  function nextImage() {
    if (currentImageIndex < allImages.length - 1) {
      openModal(currentImageIndex + 1);
    }
  }

  // Event listeners
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  
  if (modalPrev) {
    modalPrev.addEventListener('click', prevImage);
  }
  
  if (modalNext) {
    modalNext.addEventListener('click', nextImage);
  }

  // Cerrar con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Cerrar al hacer clic fuera de la imagen
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Navegación con teclas flecha
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') {
      prevImage();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    }
  });

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageGallery);
  } else {
    initImageGallery();
  }
})();