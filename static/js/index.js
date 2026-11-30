// Copy BibTeX to clipboard
function copyBibTeX() {
    const bibtexElement = document.getElementById('bibtex-code');
    const button = document.querySelector('.copy-bibtex-btn');
    if (!bibtexElement || !button) return;
    const copyText = button.querySelector('.copy-text');

    const done = function () {
        button.classList.add('copied');
        copyText.textContent = 'Copied';
        setTimeout(function () {
            button.classList.remove('copied');
            copyText.textContent = 'Copy';
        }, 2000);
    };

    navigator.clipboard.writeText(bibtexElement.textContent).then(done).catch(function (err) {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = bibtexElement.textContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        done();
    });
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show/hide scroll to top button
window.addEventListener('scroll', function () {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (!scrollButton) return;
    scrollButton.classList.toggle('visible', window.pageYOffset > 300);
});

// Play the looping clips only while they are on screen, so the page stays light
function setupInViewVideos() {
    const videos = document.querySelectorAll('video.js-inview-video:not(.js-gait-sync)');
    if (videos.length === 0) return;

    if (!('IntersectionObserver' in window)) {
        videos.forEach(function (video) {
            video.setAttribute('autoplay', '');
            video.play().catch(function () {});
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            const video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(function (e) {
                    // Autoplay can be blocked by browser policy; the poster stays visible
                    console.log('Autoplay prevented:', e);
                });
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.25 });

    videos.forEach(function (video) {
        observer.observe(video);
    });
}

document.addEventListener('DOMContentLoaded', setupInViewVideos);

// Treat the four gait clips as one playback group.
function setupGaitVideos() {
    const videos = Array.from(document.querySelectorAll('video.js-gait-sync'));
    if (!videos.length) return;
    const grid = videos[0].closest('.video-grid');
    let visible = false;
    let ready = false;
    let loading = null;
    let epoch = null;
    let frame = null;
    const duration = 6.373033;

    videos.forEach(video => { video.loop = false; });
    function stop() {
        cancelAnimationFrame(frame);
        frame = null;
        epoch = null;
        videos.forEach(video => video.pause());
    }
    function tick(now) {
        if (!visible || !ready || document.hidden) { stop(); return; }
        // Freeze the shared clock while any clip is buffering.
        if (videos.some(video => video.readyState < 3)) {
            videos.forEach(video => video.pause());
            epoch = null;
            frame = requestAnimationFrame(tick);
            return;
        }
        if (epoch === null) epoch = now - videos[0].currentTime * 1000;
        const target = ((now - epoch) / 1000) % duration;
        videos.forEach(video => {
            if (Math.abs(video.currentTime - target) > 0.08) video.currentTime = target;
            if (video.paused) video.play().catch(() => {});
        });
        frame = requestAnimationFrame(tick);
    }
    async function start() {
        if (!loading) {
            loading = Promise.all(videos.map(video => new Promise(resolve => {
                if (video.readyState >= 3) { resolve(); return; }
                video.addEventListener('canplay', resolve, { once: true });
                video.preload = 'auto';
                video.load();
            })));
        }
        await loading;
        ready = true;
        if (!visible || document.hidden || frame !== null) return;
        videos.forEach(video => { video.currentTime = 0; });
        epoch = null;
        frame = requestAnimationFrame(tick);
    }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            if (visible) start(); else stop();
        }, { threshold: 0.05 }).observe(grid);
    } else { visible = true; start(); }
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop(); else if (visible) start();
    });
}
document.addEventListener('DOMContentLoaded', setupGaitVideos);
