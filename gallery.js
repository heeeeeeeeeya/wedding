(function () {
  const carousel = document.getElementById('carousel');
  const track = document.getElementById('carouselTrack');
  const dotsWrap = document.getElementById('carouselDots');

  // 갤러리 이미지를 동적으로 생성: data-count 만큼 1.jpg ~ N.jpg
  const count = parseInt(carousel.dataset.count, 10) || 0;
  for (let i = 1; i <= count; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carousel__slide';
    const img = document.createElement('img');
    img.src = `./images/gallery/${i}.jpg`;
    img.loading = 'lazy';
    img.alt = `갤러리 ${i}`;
    btn.appendChild(img);
    track.appendChild(btn);
  }

  const slides = Array.from(track.querySelectorAll('.carousel__slide'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const btnClose = document.getElementById('lightboxClose');
  const btnPrev = document.getElementById('lightboxPrev');
  const btnNext = document.getElementById('lightboxNext');

  // ----- Dots -----
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel__dot';
    dot.setAttribute('aria-label', `${i + 1}번째 사진으로 이동`);
    dot.addEventListener('click', () => {
      slides[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.querySelectorAll('.carousel__dot'));

  // ----- Active dot on scroll -----
  const setActive = (idx) => {
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  };
  setActive(0);

  let scrollRaf = null;
  track.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      const center = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let nearestDist = Infinity;
      slides.forEach((s, i) => {
        const sCenter = s.offsetLeft + s.offsetWidth / 2;
        const d = Math.abs(center - sCenter);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = i;
        }
      });
      setActive(nearest);
    });
  });

  // ----- Lightbox -----
  let currentIdx = 0;
  const openLightbox = (idx) => {
    currentIdx = idx;
    lightboxImg.src = slides[idx].querySelector('img').src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  const showRel = (delta) => {
    currentIdx = (currentIdx + delta + slides.length) % slides.length;
    lightboxImg.src = slides[currentIdx].querySelector('img').src;
  };

  slides.forEach((s, i) => {
    s.addEventListener('click', () => openLightbox(i));
  });
  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', () => showRel(-1));
  btnNext.addEventListener('click', () => showRel(1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showRel(-1);
    if (e.key === 'ArrowRight') showRel(1);
  });
})();
