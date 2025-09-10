
(() => {
    const IMAGE_SELECTOR = '.gallery img';
    const images = Array.from(document.querySelectorAll(IMAGE_SELECTOR));
    if (!images.length) return;

    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImage');
    const lbCaption = document.getElementById('lbCaption');
    const btnPrev = document.getElementById('lbPrev');
    const btnNext = document.getElementById('lbNext');
    const btnClose = document.getElementById('lbClose');
    const backdrop = document.getElementById('lbBackdrop');

    let current = 0;
    let lastFocused = null;

    const setSlide = (index) => {
        current = (index + images.length) % images.length;
        const imgEl = images[current];
        const src = imgEl.dataset.full || imgEl.src;
        lbImg.src = src;
        lbImg.alt = imgEl.alt || '';
        lbCaption.textContent = `${imgEl.alt || 'Bild'} — ${current + 1} / ${images.length}`;
    };

    const open = (index) => {
        setSlide(index);
        lastFocused = document.activeElement;
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
        document.documentElement.style.overflow = 'hidden';
        btnNext.focus();
    };

    const close = () => {
        lb.classList.remove('open');
        lb.setAttribute('aria-hidden', 'true');
        lbImg.removeAttribute('src');
        document.documentElement.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    };

    const prev = () => setSlide(current - 1);
    const next = () => setSlide(current + 1);

    images.forEach((img, idx) => {
        img.style.cursor = 'zoom-in';
        img.setAttribute('tabindex', '0');
        img.addEventListener('click', () => open(idx));
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(idx); }
        });
    });

    btnPrev.addEventListener('click', prev);
    btnNext.addEventListener('click', next);
    btnClose.addEventListener('click', close);
    backdrop.addEventListener('click', close);

    document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') prev();
        else if (e.key === 'ArrowRight') next();
    });

    let startX = 0;
    lb.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) { dx > 0 ? prev() : next(); }
    }, { passive: true });
})();
