// Peek-and-expand "Build log" panels under gallery rows. Collapsed, the
// panel is a short peek (--peek, set below); this animates its height to the
// full content and back. .is-revealed (added on first open, never removed)
// un-hides the images past the first row, so they only lazy-load then.
//
// A panel with data-step-rows="N" opens in two presses: the first shows N
// full rows with the next row fading out (.is-mid), the second shows the
// rest. The button looks the same at the middle step.
document.querySelectorAll('.build-log').forEach((log) => {
    const button = log.querySelector('.build-log-toggle');
    const panel = log.querySelector('.build-log-panel');
    const label = log.querySelector('.build-log-toggle-label');
    if (!button || !panel) return;

    const LABEL_CLOSED = 'See the process';
    const LABEL_OPEN = 'Show less';
    const stepRows = parseInt(log.dataset.stepRows, 10) || 0;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let state = 'closed'; // 'closed' | 'mid' | 'open'

    // Both the peek and the middle step cut through an image row at the same
    // point (75% of the way down), whatever size the tiles are at this width.
    const ROW_FRACTION = 0.75;
    const tiles = [...panel.querySelectorAll('.build-log-images .artwork-item')];

    // Where to cut through the tile that starts row `rowIndex` (0-based):
    // { height, fade } in px, or null if there aren't that many rows.
    function cutAtRow(rowIndex) {
        const panelTop = panel.getBoundingClientRect().top;
        let rows = -1;
        let lastTop = -Infinity;
        for (const tile of tiles) {
            if (!tile.offsetParent) continue; // display: none
            const top = tile.getBoundingClientRect().top - panelTop;
            if (top > lastTop + 2) {
                rows += 1;
                lastTop = top;
                if (rows === rowIndex) {
                    const visible = tile.offsetHeight * ROW_FRACTION;
                    return { height: Math.round(top + visible), fade: Math.round(visible) };
                }
            }
        }
        return null;
    }

    function setFade(px) {
        // The fade covers just the visible part of the row, never the text.
        panel.style.setProperty('--peek-fade', px + 'px');
    }

    function measure() {
        if (state === 'closed') {
            const cut = cutAtRow(0);
            if (!cut) return;
            panel.style.setProperty('--peek', cut.height + 'px');
            setFade(cut.fade);
        } else if (state === 'mid') {
            const cut = cutAtRow(stepRows);
            if (!cut) return;
            panel.style.height = cut.height + 'px';
            setFade(cut.fade);
        }
    }
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts) document.fonts.ready.then(measure);

    // Runs once the height transition ends (or straight away with no motion).
    function afterTransition(callback) {
        if (reducedMotion.matches) {
            callback();
            return;
        }
        const onEnd = (event) => {
            if (event.target !== panel || event.propertyName !== 'height') return;
            panel.removeEventListener('transitionend', onEnd);
            callback();
        };
        panel.addEventListener('transitionend', onEnd);
    }

    function animateTo(target) {
        panel.style.height = panel.offsetHeight + 'px';
        void panel.offsetHeight; // commit the start height before animating
        panel.style.height = target + 'px';
    }

    // First press on a two-step panel: N full rows, the next one fading out.
    // Returns false when there's no row past N, so it should open fully.
    function openMid() {
        const start = panel.offsetHeight;
        log.classList.add('is-revealed');
        const cut = cutAtRow(stepRows);
        if (!cut) return false;

        state = 'mid';
        log.classList.add('is-mid');
        panel.inert = false;
        panel.style.height = start + 'px';
        void panel.offsetHeight;
        panel.style.height = cut.height + 'px';
        setFade(cut.fade);
        return true;
    }

    function open() {
        state = 'open';
        log.classList.add('is-revealed');
        log.classList.remove('is-mid');
        log.classList.add('is-open');
        panel.inert = false;
        button.setAttribute('aria-expanded', 'true');
        if (label) label.textContent = LABEL_OPEN;

        animateTo(panel.scrollHeight);

        afterTransition(() => {
            if (state !== 'open') return;
            panel.style.height = 'auto';
            log.classList.add('is-settled');
        });
    }

    function close() {
        state = 'closed';
        panel.style.height = panel.offsetHeight + 'px';
        log.classList.remove('is-settled', 'is-open', 'is-mid');
        void panel.offsetHeight;
        measure(); // the peek and its fade, for the current width
        panel.style.height = ''; // back to the --peek height from the stylesheet
        panel.inert = true;
        button.setAttribute('aria-expanded', 'false');
        if (label) label.textContent = LABEL_CLOSED;

        // If the panel's top has scrolled off screen, bring it back so the
        // reader isn't left far below the section they just closed.
        const top = log.getBoundingClientRect().top;
        if (top < 0) {
            window.scrollBy({ top: top - 80, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        }
    }

    // Click tracking: one beacon per open, sent on the press that opens the
    // panel from closed (so a two-step panel counts once). /t/ paths don't
    // exist on the site; they only show up in the analytics' top paths.
    const TRACK_PATHS = {
        'build-log-hammerhead': '/t/hammerhead-process',
        'build-log-razor-88': '/t/razor88-process',
    };
    function trackOpen() {
        const path = TRACK_PATHS[panel.id];
        if (!path) return;
        try {
            navigator.sendBeacon(path);
        } catch (e) {}
    }

    button.addEventListener('click', () => {
        if (state === 'open') {
            close();
            return;
        }
        if (state === 'closed') trackOpen();
        if (state === 'closed' && stepRows > 0 && openMid()) {
            // stays at the middle step until the next press
        } else {
            open();
        }
    });
});
