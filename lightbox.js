// Tap-to-view lightbox for gallery images on touch screens: a tap shows the
// image full screen; a tap anywhere, the close button or Esc closes it.
// While a mouse is in use (.has-mouse on <html>, set by app.js) images
// enlarge on hover instead, so clicks are left alone.
(function () {
    const root = document.documentElement;

    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML =
        '<img class="lightbox-img" alt="">' +
        '<button type="button" class="lightbox-close" aria-label="Close">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>';
    document.body.appendChild(box);

    const img = box.querySelector('.lightbox-img');
    let hideTimer = null;

    function open(source) {
        clearTimeout(hideTimer);
        img.src = source.currentSrc || source.src;
        img.alt = source.alt || '';
        box.hidden = false;
        root.classList.add('lightbox-open');
        void box.offsetHeight; // start the fade from opacity 0
        box.classList.add('is-visible');
    }

    function close() {
        box.classList.remove('is-visible');
        root.classList.remove('lightbox-open');
        hideTimer = setTimeout(() => {
            box.hidden = true;
            img.removeAttribute('src');
        }, 200);
    }

    document.addEventListener('click', (event) => {
        if (root.classList.contains('has-mouse')) return;
        const source = event.target.closest('.artwork-item img');
        if (source) open(source);
    });

    box.addEventListener('click', close);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !box.hidden) close();
    });
})();
