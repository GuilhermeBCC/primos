// State and constants
let state = {
    x: 100, // Starting X
    time: 0,
    speed: 1.01 // Exponential growth factor
};

// DOM Elements
const els = {
    x: document.getElementById('val-x'),
    x2: document.getElementById('val-x2'),
    entropy: document.getElementById('val-entropy'),
    temp: document.getElementById('val-temp'),
    cv: document.getElementById('val-cv'),
    snr: document.getElementById('val-snr'),
    barCv: document.getElementById('bar-cv'),
    barSnr: document.getElementById('bar-snr')
};

// Formatting helpers
const formatNum = (num) => {
    if (num > 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num > 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num > 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num > 1000) return (num / 1000).toFixed(2) + 'K';
    return Math.floor(num).toString();
};

// Canvas Setup
const setupCanvas = (id) => {
    const canvas = document.getElementById(id);
    const ctx = canvas.getContext('2d');
    const resize = () => {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    return { canvas, ctx };
};

const elevation = setupCanvas('elevationCanvas');
const zeta = setupCanvas('zetaCanvas');
const gue = setupCanvas('gueCanvas');

// Particle system for Elevation X -> X^2
const particles = [];
const initParticles = () => {
    for (let i = 0; i < 150; i++) {
        particles.push({
            angle: Math.random() * Math.PI * 2,
            radius: Math.random(), // 0 to 1 (normalized)
            speed: 0.001 + Math.random() * 0.005,
            size: Math.random() * 2 + 1,
            hue: Math.random() > 0.5 ? 180 : 300 // Cyan or Magenta
        });
    }
};
initParticles();

const drawElevation = (ctx, w, h, x) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    
    // Calculate normalized sizes
    // We visually represent X as an inner circle and X^2 as an outer boundary
    // To keep it visible, we use logarithmic scaling
    const logX = Math.log(x);
    const logX2 = Math.log(x * x);
    
    const maxRadius = Math.min(w, h) / 2 * 0.8;
    const rX = (logX / logX2) * maxRadius;
    const rX2 = maxRadius;

    // Draw X boundary
    ctx.beginPath();
    ctx.arc(cx, cy, rX, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.fill();

    // Draw X^2 boundary
    ctx.beginPath();
    ctx.arc(cx, cy, rX2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 0, 234, 0.3)';
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw particles (primos)
    particles.forEach(p => {
        p.radius += p.speed;
        if (p.radius > 1) {
            p.radius = (rX / rX2); // Reset to X boundary
        }
        
        const currentR = p.radius * rX2;
        const px = cx + Math.cos(p.angle) * currentR;
        const py = cy + Math.sin(p.angle) * currentR;
        
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        
        // Color transition from Cyan (X) to Magenta (X^2)
        const progress = (currentR - rX) / (rX2 - rX);
        const color = progress > 0 ? `hsla(300, 100%, 50%, ${1 - progress})` : `hsla(180, 100%, 50%, 0.8)`;
        
        ctx.fillStyle = color;
        ctx.fill();
    });
};

const drawZeta = (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    
    // Draw critical line s = 1/2
    const xHalf = w * 0.3;
    ctx.beginPath();
    ctx.moveTo(xHalf, 0);
    ctx.lineTo(xHalf, h);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '12px JetBrains Mono';
    ctx.fillText('s = 1/2', xHalf - 25, h - 10);

    // Draw Geometric Constraint s = 2
    const xTwo = w * 0.8;
    ctx.beginPath();
    ctx.moveTo(xTwo, 0);
    ctx.lineTo(xTwo, h);
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Glow effect for s=2
    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(0, 243, 255, 1)';
    ctx.stroke();
    ctx.shadowBlur = 0;
    
    ctx.fillStyle = 'rgba(0,243,255,1)';
    ctx.fillText('s = 2', xTwo - 20, h - 10);

    // Draw Zeros on s=1/2
    const numZeros = 10;
    const timeOffset = state.time * 0.05;
    for (let i = 0; i < numZeros; i++) {
        const y = ((i * (h / numZeros) + timeOffset) % h);
        ctx.beginPath();
        ctx.arc(xHalf, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 0, 234, 0.8)';
        ctx.fill();
        
        // Draw connection/repulsion from s=2
        ctx.beginPath();
        ctx.moveTo(xHalf, y);
        // Curve repelled by s=2
        ctx.quadraticCurveTo(xHalf + (xTwo - xHalf) / 2, y, xTwo - 10, y);
        const grad = ctx.createLinearGradient(xHalf, 0, xTwo, 0);
        grad.addColorStop(0, 'rgba(255, 0, 234, 0.2)');
        grad.addColorStop(1, 'rgba(0, 243, 255, 0.0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();
    }
};

const drawGUE = (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    
    ctx.beginPath();
    ctx.moveTo(0, h - 20);
    ctx.lineTo(w, h - 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.stroke();
    
    // Poisson Distribution (idealized random)
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
        const nx = x / w * 5; // normalize
        const y = Math.exp(-nx) * (h - 40); // exp decay
        ctx.lineTo(x, (h - 20) - y);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // GUE Distribution (Wigner Surmise approx)
    // P(s) = (32/pi^2) * s^2 * exp(-4/pi * s^2)
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
        const nx = x / w * 3; // normalize
        const p = (32 / (Math.PI ** 2)) * (nx ** 2) * Math.exp(-(4 / Math.PI) * (nx ** 2));
        const y = p * (h - 40) * 1.5;
        
        // Add tiny oscillation based on time to make it feel alive
        const noise = Math.sin(x * 0.1 + state.time * 0.1) * 2;
        
        if (x === 0) ctx.moveTo(x, (h - 20) - y);
        else ctx.lineTo(x, (h - 20) - (y + noise));
    }
    
    // Gradient fill under GUE
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255, 0, 234, 0.4)');
    grad.addColorStop(1, 'rgba(255, 0, 234, 0.0)');
    
    ctx.fillStyle = grad;
    ctx.fill();
    
    ctx.strokeStyle = 'rgba(255, 0, 234, 1)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '10px JetBrains Mono';
    ctx.fillText('Poisson (Random)', w * 0.1, h * 0.3);
    ctx.fillStyle = 'rgba(255,0,234,0.8)';
    ctx.fillText('GUE (Quantum / Primes)', w * 0.6, h * 0.4);
};

// Main Loop
const loop = () => {
    state.time += 1;
    state.x *= state.speed;
    
    // Reset if it gets too large for JS numbers to be visually distinct
    if (state.x > 1e16) state.x = 100;
    
    const lnX = Math.log(state.x);
    const lnlnX = Math.log(lnX);
    
    // Physics / Thermo values
    const h_val = lnlnX / lnX;
    const t_val = lnX * lnlnX;
    
    const cv_val = Math.sqrt(Math.max(0, lnX - 1));
    const snr_val = Math.sqrt(state.x) / lnX;

    // Update DOM
    els.x.innerText = formatNum(state.x);
    els.x2.innerText = formatNum(state.x * state.x);
    
    els.entropy.innerText = h_val.toFixed(4);
    els.temp.innerText = t_val.toFixed(2);
    els.cv.innerText = cv_val.toFixed(2);
    els.snr.innerText = formatNum(snr_val);
    
    // Progress bars (normalized arbitrarily for visual effect)
    els.barCv.style.width = Math.min(100, (cv_val / 5) * 100) + '%';
    els.barSnr.style.width = Math.min(100, Math.log10(snr_val) * 10) + '%';

    // Draw Canvases
    drawElevation(elevation.ctx, elevation.canvas.width, elevation.canvas.height, state.x);
    drawZeta(zeta.ctx, zeta.canvas.width, zeta.canvas.height);
    drawGUE(gue.ctx, gue.canvas.width, gue.canvas.height);

    requestAnimationFrame(loop);
};

// Start
loop();
