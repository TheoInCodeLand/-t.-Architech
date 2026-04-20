// ========== MOBILE MENU ==========
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const closeIcon = document.getElementById('closeIcon');
let menuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  menuIcon.style.display = menuOpen ? 'none' : 'block';
  closeIcon.style.display = menuOpen ? 'block' : 'none';
});

function closeMobile() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  menuIcon.style.display = 'block';
  closeIcon.style.display = 'none';
}

// ========== HEADER SCROLL ==========
const headerEl = document.getElementById('headerEl');
window.addEventListener('scroll', () => {
  headerEl.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ========== HERO SCROLL ANIMATION ==========
const heroSection = document.getElementById('hero');
const heroBento = document.getElementById('heroBento');
const heroLeft = document.getElementById('heroLeft');
const heroRight = document.getElementById('heroRight');
const heroCenter = document.getElementById('heroCenter');
const heroTextBehind = document.getElementById('heroTextBehind');
const heroTagline = document.getElementById('heroTagline');

function updateHero() {
  if (!heroSection) return;
  const rect = heroSection.getBoundingClientRect();
  const scrollableHeight = window.innerHeight * 2;
  const scrolled = -rect.top;
  const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

  const textOpacity = Math.max(0, 1 - (progress / 0.2));
  const imageProgress = Math.max(0, Math.min(1, (progress - 0.2) / 0.8));

  const centerWidth = 100 - (imageProgress * 80);
  const sideWidth = imageProgress * 40;
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100);
  const sideTranslateRight = 100 - (imageProgress * 100);
  const gap = imageProgress * 8;
  const sideTranslateY = -(imageProgress * 15);

  heroBento.style.gap = gap + 'px';

  heroLeft.style.width = sideWidth + '%';
  heroLeft.style.gap = gap + 'px';
  heroLeft.style.transform = `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`;
  heroLeft.style.opacity = sideOpacity;

  heroRight.style.width = sideWidth + '%';
  heroRight.style.gap = gap + 'px';
  heroRight.style.transform = `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`;
  heroRight.style.opacity = sideOpacity;

  heroCenter.style.width = centerWidth + '%';

  heroTextBehind.style.opacity = textOpacity;
  heroTagline.style.opacity = textOpacity;
}

// ========== PHILOSOPHY SCROLL ANIMATION ==========
const philosophyScroll = document.getElementById('philosophyScroll');
const phTitles = [
  document.getElementById('phTitle0'),
  document.getElementById('phTitle1'),
  document.getElementById('phTitle2'),
];
const philosophyTitlesData = ["Sustainable Architecture.", "Built for Tomorrow.", "Eco-Responsible."];

const philosophyDescEl = document.getElementById('philosophyDesc');
const philosophyWordsEl = document.getElementById('philosophyWords');
const phDescText = "A design home that combines contemporary aesthetics and energy performance. Built with eco-friendly materials, it minimizes carbon footprint while offering optimal comfort.";
const phDescWords = phDescText.split(' ');

// Build word spans for philosophy description
phDescWords.forEach((word, i) => {
  const span = document.createElement('span');
  span.textContent = word + (i < phDescWords.length - 1 ? ' ' : '');
  span.style.opacity = '0';
  span.style.filter = 'blur(40px)';
  span.style.transition = 'opacity 0.3s ease, filter 0.3s ease';
  philosophyWordsEl.appendChild(span);
});

function updatePhilosophy() {
  if (!philosophyScroll) return;
  const rect = philosophyScroll.getBoundingClientRect();
  const wh = window.innerHeight;
  const sectionHeight = philosophyScroll.offsetHeight;
  const scrollableRange = sectionHeight - wh;
  const scrolled = -rect.top;
  const progress = Math.max(0, Math.min(1, scrolled / scrollableRange));

  const segmentSize = 1 / philosophyTitlesData.length;

  phTitles.forEach((el, index) => {
    const isLast = index === philosophyTitlesData.length - 1;
    const start = index * segmentSize;
    const end = (index + 1) * segmentSize;

    let rotateX = 90, opacity = 0;

    if (progress >= start && progress < end) {
      const local = (progress - start) / segmentSize;
      rotateX = (1 - local) * 90;
      opacity = local;
    } else if (progress >= end) {
      if (isLast) { rotateX = 0; opacity = 1; }
      else { rotateX = -90; opacity = 0; }
    }

    el.style.transform = `rotateX(${rotateX}deg) translateZ(0)`;
    el.style.opacity = opacity;
  });

  // Description word reveal
  const descRect = philosophyDescEl.getBoundingClientRect();
  const startTrigger = wh * 0.8;
  const endTrigger = wh * 0.2;
  let descProgress = 0;

  if (descRect.top < startTrigger && descRect.top > endTrigger - descRect.height) {
    descProgress = Math.max(0, Math.min(1, (startTrigger - descRect.top) / (startTrigger - endTrigger)));
  }

  const wordSpans = philosophyWordsEl.children;
  for (let i = 0; i < wordSpans.length; i++) {
    const wp = Math.max(0, Math.min(1, (descProgress * wordSpans.length) - i));
    wordSpans[i].style.opacity = wp;
    wordSpans[i].style.filter = `blur(${(1 - wp) * 40}px)`;
  }
}

// ========== BENTO GRID FADE-IN ==========
function initBentoGrid() {
  const items = document.querySelectorAll('.bento-grid .item img');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '50px' });

  items.forEach(img => observer.observe(img));
}

// ========== TECHNOLOGY SECTION ==========
const technologySection = document.getElementById('technologySection');
const techBento = document.getElementById('techBento');
const techLeft = document.getElementById('techLeft');
const techRight = document.getElementById('techRight');
const techCenter = document.getElementById('techCenter');
const techImg2 = document.getElementById('techImg2');
const techImg3 = document.getElementById('techImg3');
const techImg4 = document.getElementById('techImg4');

const techTextCycles = ["Design & Sustainability.", "Passive Energy.", "Bio-sourced Construction."];
const techCycleEls = [
  document.getElementById('techCycle0'),
  document.getElementById('techCycle1'),
  document.getElementById('techCycle2'),
];

// Build word spans for tech cycles
techTextCycles.forEach((text, ci) => {
  const words = text.split(' ');
  words.forEach((word, wi) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.opacity = '0';
    span.style.filter = 'blur(40px)';
    span.style.display = 'inline-block';
    span.style.marginRight = '0.3em';
    span.style.transition = 'opacity 0.1s linear, filter 0.1s linear';
    techCycleEls[ci].appendChild(span);
  });
});

// Tech description scroll-reveal text
const techDescEl = document.getElementById('techDescription');
const techDescWordsEl = document.getElementById('techDescWords');
const techDescText = "Passive architecture reimagining modern living. Triple glazing, reinforced insulation and natural ventilation combine with solar panels to create an energy-autonomous home. Bio-sourced materials like solid wood and hemp wool ensure healthy indoor air and minimal ecological footprint.";
const techDescWords = techDescText.split(' ');

techDescWords.forEach((word, i) => {
  const span = document.createElement('span');
  span.textContent = word;
  span.style.display = 'inline-block';
  span.style.opacity = '0';
  span.style.filter = 'blur(40px)';
  span.style.marginRight = '0.3em';
  span.style.transition = 'opacity 0.1s linear, filter 0.1s linear';
  techDescWordsEl.appendChild(span);
});

function updateTechnology() {
  if (!technologySection) return;
  const rect = technologySection.getBoundingClientRect();
  const scrollableHeight = window.innerHeight * 4;
  const scrolled = -rect.top;
  const scrollProgress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

  // Image layer transitions
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));
  const centerWidth = 100 - (imageProgress * 58);
  const sideWidth = imageProgress * 22;
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100);
  const sideTranslateRight = 100 - (imageProgress * 100);
  const gap = imageProgress * 16;
  const padding = imageProgress * 16;

  techBento.style.gap = gap + 'px';
  techBento.style.padding = padding + 'px';

  techLeft.style.width = sideWidth + '%';
  techLeft.style.transform = `translateX(${sideTranslateLeft}%)`;
  techLeft.style.opacity = sideOpacity;

  techRight.style.width = sideWidth + '%';
  techRight.style.transform = `translateX(${sideTranslateRight}%)`;
  techRight.style.opacity = sideOpacity;

  techCenter.style.width = centerWidth + '%';

  // Layered images fade
  techImg2.style.opacity = Math.max(0, Math.min(1, (scrollProgress - 0.1) / 0.2));
  techImg3.style.opacity = Math.max(0, Math.min(1, (scrollProgress - 0.4) / 0.2));
  techImg4.style.opacity = Math.max(0, Math.min(1, (scrollProgress - 0.7) / 0.2));

  // Text cycles with word-by-word blur
  techTextCycles.forEach((text, ci) => {
    const words = text.split(' ');
    const cycleStart = ci / techTextCycles.length;
    const cycleEnd = (ci + 1) / techTextCycles.length;
    const spans = techCycleEls[ci].children;

    for (let wi = 0; wi < spans.length; wi++) {
      let wordOpacity = 0, wordBlur = 40;

      if (scrollProgress >= cycleStart && scrollProgress < cycleEnd) {
        const localProgress = (scrollProgress - cycleStart) / (cycleEnd - cycleStart);
        if (localProgress < 0.5) {
          const ap = (localProgress / 0.5) * (words.length + 1);
          const wap = Math.max(0, Math.min(1, ap - wi));
          wordOpacity = wap;
          wordBlur = (1 - wap) * 40;
        } else {
          const dp = ((localProgress - 0.5) / 0.5) * (words.length + 1);
          const wdp = Math.max(0, Math.min(1, dp - wi));
          wordOpacity = 1 - wdp;
          wordBlur = wdp * 40;
        }
      }

      spans[wi].style.opacity = wordOpacity;
      spans[wi].style.filter = `blur(${wordBlur}px)`;
    }
  });

  // Tech description scroll reveal
  if (techDescEl) {
    const descRect = techDescEl.getBoundingClientRect();
    const wh = window.innerHeight;
    const startOffset = wh * 0.9;
    const endOffset = wh * 0.1;
    const totalDistance = startOffset - endOffset;
    const currentPosition = startOffset - descRect.top;
    const newProgress = Math.max(0, Math.min(1, currentPosition / totalDistance));

    const descSpans = techDescWordsEl.children;
    const appearProgress = newProgress * (descSpans.length + 1);
    for (let i = 0; i < descSpans.length; i++) {
      const wap = Math.max(0, Math.min(1, appearProgress - i));
      descSpans[i].style.opacity = wap;
      descSpans[i].style.filter = `blur(${(1 - wap) * 40}px)`;
    }
  }
}

// ========== GALLERY SECTION ==========
const gallerySection = document.getElementById('gallery');
const galleryImages = [
  { src: '/images/mono-1.png', alt: 'Modern architecture at sunrise' },
  { src: '/images/mono-2.png', alt: 'Modern architecture in daylight' },
  { src: '/images/mono-3.png', alt: 'Modern architecture at dusk' },
  { src: '/images/mono-4.png', alt: 'Modern architecture at night' },
];

// Set gallery height
gallerySection.style.minHeight = ((galleryImages.length + 1) * 100) + 'vh';

// Build gallery
const galleryStickyDiv = document.createElement('div');
galleryStickyDiv.className = 'gallery-sticky';
const galleryContainer = document.createElement('div');
galleryContainer.className = 'gallery-container';

galleryImages.forEach((image, index) => {
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.style.zIndex = index;
  card.id = 'galleryCard' + index;

  const inner = document.createElement('div');
  inner.className = 'gallery-card-inner';
  inner.id = 'galleryInner' + index;

  const img = document.createElement('img');
  img.src = image.src;
  img.alt = image.alt;

  inner.appendChild(img);
  card.appendChild(inner);
  galleryContainer.appendChild(card);
});

galleryStickyDiv.appendChild(galleryContainer);
gallerySection.appendChild(galleryStickyDiv);

function updateGallery() {
  if (!gallerySection) return;
  const rect = gallerySection.getBoundingClientRect();
  const wh = window.innerHeight;
  const sectionHeight = gallerySection.offsetHeight;
  const scrollableRange = sectionHeight - wh;
  const scrolled = -rect.top;
  const scrollProgress = Math.max(0, Math.min(1, scrolled / scrollableRange));

  const isLastImage = galleryImages.length - 1;
  const fullscreenStartProgress = 0.6;
  const fullscreenProgress = Math.max(0, Math.min(1, (scrollProgress - fullscreenStartProgress) / (1 - fullscreenStartProgress)));
  const easedFullscreenProgress = 1 - Math.pow(1 - fullscreenProgress, 3);

  galleryImages.forEach((_, index) => {
    const card = document.getElementById('galleryCard' + index);
    const inner = document.getElementById('galleryInner' + index);
    const isLast = index === isLastImage;

    const imageProgress = (scrollProgress * galleryImages.length) - index;
    const stackProgress = Math.max(0, Math.min(1, imageProgress));

    let translateY = (1 - stackProgress) * 100;
    let scale = 0.8 + (stackProgress * 0.2);
    let opacity = stackProgress;

    if (isLast) {
      const normalScale = 0.8 + (stackProgress * 0.2);
      const expandedScale = 1 + (easedFullscreenProgress * 0.8);
      scale = normalScale + (Math.max(0, stackProgress - 0.8) * 5) * (expandedScale - normalScale);
    }

    const borderRadius = (isLast && easedFullscreenProgress > 0.3) ? (1 - easedFullscreenProgress) * 16 : undefined;

    card.style.transform = `translate3d(0, ${translateY}%, 0) scale(${scale}) translateZ(0)`;
    card.style.opacity = opacity;

    if (borderRadius !== undefined) {
      inner.style.borderRadius = borderRadius + 'px';
    }
  });
}

// ========== EDITORIAL VIDEO PARALLAX ==========
const editorialVideoWrapper = document.getElementById('editorialVideo');
const editorialVideoEl = document.getElementById('editorialVideoEl');

function updateEditorialParallax() {
  if (!editorialVideoWrapper) return;
  const rect = editorialVideoWrapper.getBoundingClientRect();
  const wh = window.innerHeight;
  const videoBottom = rect.bottom;
  const videoTop = rect.top;

  if (videoBottom > 0 && videoTop < wh) {
    const progress = 1 - (videoTop + rect.height / 2) / (wh + rect.height);
    const clampedProgress = Math.max(0, Math.min(1, progress));
    const parallaxY = (clampedProgress - 0.5) * 30;
    editorialVideoEl.style.transform = `scale(1.15) translate3d(0, ${parallaxY}px, 0) translateZ(0)`;
  }
}

// ========== MASTER SCROLL HANDLER ==========
let ticking = false;

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateHero();
      updatePhilosophy();
      updateTechnology();
      updateGallery();
      updateEditorialParallax();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });

// ========== INIT ==========
window.addEventListener('DOMContentLoaded', () => {
  initBentoGrid();
  onScroll();
});