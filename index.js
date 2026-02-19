document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('start-overlay');
    const startBtn = document.getElementById('start-btn');
    const canvas = document.getElementById('canvas');
    const song = document.getElementById('birthday-song');
    const dustBox = document.getElementById('stardust');
    const msg1 = document.getElementById('birthday-msg');
    const msg2 = document.getElementById('miracle-msg');
    const photos = document.querySelectorAll('.photo');

    // ── Start button (required for mobile audio unlock) ──
    startBtn.addEventListener('click', () => {
        // 1. Fade out the overlay
        overlay.classList.add('fade-out');

        // 2. Reveal the animated world
        canvas.classList.add('active');

        // 3. Play Arijit Singh song (gesture-unlocked)
        song.volume = 0.55;
        song.play().catch(() => { /* autoplay blocked — continue silently */ });

        // 4. Gradually show corner photos
        photos.forEach((p, i) => {
            setTimeout(() => p.classList.add('visible'), i * 600 + 800);
        });

        // 5. Birthday message at 5 seconds
        setTimeout(() => msg1.classList.add('show'), 5000);

        // 6. Romantic line at 10 seconds
        setTimeout(() => msg2.classList.add('show'), 10000);

        // 7. Start the particle shower
        startParticles();
    });

    // ── Particle shower ──
    const EMOJIS = ['❤️', '💕', '🌸', '✨', '💫', '🌹', '💖'];
    const COLORS = ['#ffd700', '#ffb7c5', '#ffffff', '#ffe4e1', '#ffc0cb'];

    function startParticles() {
        setInterval(spawn, 130);
    }

    function spawn() {
        const isEmoji = Math.random() > 0.6;
        const el = document.createElement('div');

        if (isEmoji) {
            el.className = 'ht';
            el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
            const size = (Math.random() * 14 + 10);
            el.style.setProperty('--s', size + 'px');
        } else {
            el.className = 'pt';
            const s = Math.random() * 5 + 2;
            el.style.width = s + 'px';
            el.style.height = s + 'px';
            const col = COLORS[Math.floor(Math.random() * COLORS.length)];
            el.style.background = col;
            el.style.boxShadow = `0 0 ${s * 3}px ${col}`;
        }

        el.style.left = (Math.random() * 96) + 'vw';
        const dur = (Math.random() * 9 + 8);
        el.style.setProperty('--d', dur + 's');
        // small random horizontal drift via translateX shift
        el.style.setProperty('--dx', ((Math.random() - 0.5) * 80) + 'px');

        dustBox.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000);
    }
});
