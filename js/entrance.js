/**
 * Create matrix rain effect
 */
function createMatrixRain() {
    const container = document.getElementById('matrix-rain');
    if (!container) return;

    const columns = Math.floor(window.innerWidth / 20);

    for (let i = 0; i < columns; i++) {
        setTimeout(() => {
            createMatrixColumn(container, i);
        }, Math.random() * 1000);
    }
}

/**
 * Create a single matrix column
 */
function createMatrixColumn(container, index) {
    const column = document.createElement('div');
    column.className = 'matrix-column';

    // Random characters
    const length = Math.floor(Math.random() * 20) + 10;
    let chars = '';
    for (let i = 0; i < length; i++) {
        chars += MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
    }
    column.textContent = chars;

    // Position
    column.style.left = `${(index / Math.floor(window.innerWidth / 20)) * 100}%`;
    column.style.animationDuration = `${Math.random() * 3 + 2}s`;
    column.style.animationDelay = `${Math.random() * 2}s`;
    column.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(column);
}

/**
 * Typewriter effect for text
 */
function typewriterEffect(elementId, text, speed = 50) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let i = 0;
    element.textContent = '';

    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };

    type();
}

/**
 * Trigger staggered entrance animations
 */
function triggerEntranceAnimations() {
    const elements = document.querySelectorAll('.entrance-animate');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('animate-fadeInUp');
    });
}

// ========================================
// SOUND EFFECTS (Web Audio API - No external files)
// ========================================

let audioContext = null;

/**
 * Get or create audio context
 */
function getAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

/**
 * Play a beep sound with specified frequency and duration
 */
function playTone(frequency, duration, type = 'sine', volume = 0.3) {
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(volume, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        console.log('Audio not supported');
    }
}

/**
 * Sound: Connection established (happy ascending tones)
 */
function playConnectSound() {
    playTone(523, 0.15, 'sine', 0.3); // C5
    setTimeout(() => playTone(659, 0.15, 'sine', 0.3), 100); // E5
    setTimeout(() => playTone(784, 0.2, 'sine', 0.3), 200); // G5
}

/**
 * Sound: Message received (soft notification)
 */
function playMessageSound() {
    playTone(880, 0.1, 'sine', 0.2); // A5
    setTimeout(() => playTone(1047, 0.15, 'sine', 0.15), 80); // C6
}

/**
 * Sound: Error/disconnect (descending tones)
 */
function playErrorSound() {
    playTone(440, 0.15, 'square', 0.2); // A4
    setTimeout(() => playTone(349, 0.2, 'square', 0.2), 120); // F4
}

/**
 * Sound: Send message (quick blip)
 */
function playSendSound() {
    playTone(660, 0.08, 'sine', 0.15);
}

// ========================================
// SUCCESS EFFECTS
// ========================================

/**
 * Show confetti burst effect
 * @param {number} x - X position (optional, defaults to center)
 * @param {number} y - Y position (optional, defaults to center)
 */
function showConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2) {
    const colors = ['#1C1D1B', '#2E5A4C', '#5E8C7C', '#B58938', '#9E4A3B', '#56636B'];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle(x, y, colors[Math.floor(Math.random() * colors.length)]);
    }
}

/**
 * Create a single confetti particle
 */
function createParticle(x, y, color) {
    const particle = document.createElement('div');
    particle.className = 'success-particle';
    particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        background: ${color};
        transform: translate(-50%, -50%) scale(${Math.random() * 0.5 + 0.5});
    `;

    // Random direction
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 100 + 50;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    document.body.appendChild(particle);

    // Animate
    let currentX = x;
    let currentY = y;
    let opacity = 1;

    const animate = () => {
        currentX += vx * 0.02;
        currentY += vy * 0.02 + 2; // gravity
        opacity -= 0.02;

        particle.style.left = `${currentX}px`;
        particle.style.top = `${currentY}px`;
        particle.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };

    requestAnimationFrame(animate);
}

/**
 * Show success toast notification
 * @param {string} message - Message to display
 */
function showSuccessToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.copy-toast');
    if (existingToast) existingToast.remove();

    // Create toast
    const toast = document.createElement('div');
    toast.className = 'copy-toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Hide and remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2000);
}

// ========================================
// RADAR/WAVE ANIMATION
// ========================================

/**
 * Create radar wave animation element
 * @returns {HTMLElement} Radar container element
 */
function createRadarAnimation() {
    const container = document.createElement('div');
    container.className = 'radar-container';
    container.innerHTML = `
        <div class="radar-wave"></div>
        <div class="radar-wave"></div>
        <div class="radar-wave"></div>
        <div class="radar-wave"></div>
        <div class="radar-center"></div>
    `;
    return container;
}

// ========================================
// STEP TRANSITIONS
// ========================================

let currentStep = null;

/**
 * Enhanced showStep with animations
 * @param {string} id - Step ID to show
 * @param {string} direction - 'left' or 'right' for slide direction
 */
function showStepAnimated(id, direction = 'right') {
    const steps = document.querySelectorAll('.step');
    const newStep = document.getElementById(id);

    if (!newStep) return;

    // Exit current step
    steps.forEach(step => {
        if (step.classList.contains('active') && step.id !== id) {
            step.style.animation = direction === 'right'
                ? 'slideOutLeft 0.3s ease-out forwards'
                : 'slideOutRight 0.3s ease-out forwards';

            setTimeout(() => {
                step.classList.remove('active');
                step.style.animation = '';
            }, 300);
        }
    });

    // Enter new step
    setTimeout(() => {
        newStep.classList.add('active');
        newStep.style.animation = direction === 'right'
            ? 'slideInRight 0.4s ease-out forwards'
            : 'slideInLeft 0.4s ease-out forwards';
    }, 150);

    currentStep = id;
}
