/* ==========================================================================
   Motor da Apresentação e Simulações - Constante de Estrutura Fina (α)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initBackgroundCanvas();
    initRegimeController();
    initPhysicsSimulation();
});

/* ==========================================================================
   1. Fundo Dinâmico de Ondas Quânticas / Densidade de Probabilidade
   ========================================================================== */
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const maxParticles = 45;
    
    class QuantumWaveParticle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.baseSize = Math.random() * 2 + 1;
            this.size = this.baseSize;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.amplitude = Math.random() * 30 + 10;
            this.frequency = Math.random() * 0.01 + 0.002;
            this.phase = Math.random() * Math.PI * 2;
            this.opacity = Math.random() * 0.25 + 0.05;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.phase += this.frequency;
            
            // Movimento ondulatório adicional
            const waveOffset = Math.sin(this.phase) * 0.15;
            this.x += waveOffset;
            this.y += Math.cos(this.phase) * 0.1;
            
            // Limites de tela
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
            
            // Flutuação sutil de tamanho (probabilidade ondulatória)
            this.size = this.baseSize + Math.sin(this.phase * 2) * 0.8;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(157, 163, 208, ${this.opacity})`;
            ctx.shadowBlur = 4;
            ctx.shadowColor = 'rgba(0, 242, 254, 0.2)';
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }
    
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new QuantumWaveParticle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Desenha ondulações fracas de grade quântica
        ctx.strokeStyle = 'rgba(123, 44, 191, 0.015)';
        ctx.lineWidth = 1;
        const spacing = 60;
        for (let x = 0; x < width; x += spacing) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = 0; y < height; y += spacing) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/* ==========================================================================
   2. Controlador de Interface (Abas e Slider de Escala)
   ========================================================================== */
let activeRegime = 1;
const regimeChangeCallbacks = [];

function initRegimeController() {
    const tabs = document.querySelectorAll('.regime-tab-btn');
    const slider = document.getElementById('power-slider');
    const ticks = document.querySelectorAll('.slider-ticks .tick');
    const textSections = document.querySelectorAll('.regime-text-content');
    const displayLabel = document.getElementById('slider-scale-display');
    
    const regimeData = {
        1: { name: "Regime I: α (Velocidade)", formula: "v/c = α", value: "~ 0.007297" },
        2: { name: "Regime II: α² (Energia)", formula: "E_H = ½ m_e c² α²", value: "~ 13.605 eV (~ 5.325 × 10⁻⁵ m_e c²)" },
        3: { name: "Regime III: α/2π (QED)", formula: "a_e ≈ α/2π", value: "~ 0.0011614" }
    };
    
    function setRegime(regimeNum) {
        if (regimeNum < 1 || regimeNum > 3) return;
        activeRegime = regimeNum;
        
        // Atualiza abas
        tabs.forEach((tab, idx) => {
            tab.classList.toggle('active', (idx + 1) === activeRegime);
        });
        
        // Atualiza slider
        if (slider) slider.value = activeRegime;
        
        // Atualiza ticks
        ticks.forEach((tick, idx) => {
            tick.classList.toggle('active', (idx + 1) === activeRegime);
        });
        
        // Atualiza blocos de texto do ensaio
        textSections.forEach((section, idx) => {
            section.classList.toggle('active', (idx + 1) === activeRegime);
        });
        
        // Atualiza rótulo de escala
        if (displayLabel) {
            displayLabel.textContent = regimeData[activeRegime].name;
            // Muda cor do texto conforme regime
            displayLabel.className = 'font-mono';
            if (activeRegime === 1) displayLabel.classList.add('text-accent');
            if (activeRegime === 2) displayLabel.classList.add('text-primary');
            if (activeRegime === 3) displayLabel.classList.add('text-red');
        }
        
        // Dispara callbacks de animação física
        regimeChangeCallbacks.forEach(cb => cb(activeRegime));
    }
    
    // Listeners das Abas
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const num = parseInt(tab.getAttribute('data-regime'));
            setRegime(num);
        });
    });
    
    // Listener do Slider
    if (slider) {
        slider.addEventListener('input', (e) => {
            const num = parseInt(e.target.value);
            setRegime(num);
        });
    }
    
    // Listeners dos Ticks de Escala
    ticks.forEach(tick => {
        tick.addEventListener('click', () => {
            const num = parseInt(tick.getAttribute('data-val'));
            setRegime(num);
        });
    });
}

/* ==========================================================================
   3. Motor de Simulação Física Interativa (Canvas de Física)
   ========================================================================== */
function initPhysicsSimulation() {
    const canvas = document.getElementById('sim-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const titleEl = document.getElementById('visualizer-title');
    const formulaEl = document.getElementById('metric-formula');
    const valueEl = document.getElementById('metric-value');
    const pauseBtn = document.getElementById('btn-pause-visuals');
    
    let width = canvas.width = canvas.parentElement.clientWidth;
    let height = canvas.height = canvas.parentElement.clientHeight;
    
    let isRunning = true;
    let currentScaleVal = 1; // Suporta interpolação visual entre regimes
    
    // Variáveis Comuns de Animação
    let angleRegime1 = 0;
    const trailRegime1 = [];
    
    // Regime II: Níveis de Energia
    let electronN = 2; // Nível atual
    let targetN = 2;   // Nível alvo de transição
    let transitionProgress = 1.0; // 0.0 a 1.0
    let electronAngle = 0;
    const shells = [
        { n: 1, radiusCoeff: 0.22, name: "n = 1 (Fundamental)" },
        { n: 2, radiusCoeff: 0.44, name: "n = 2 (Excitado 1)" },
        { n: 3, radiusCoeff: 0.68, name: "n = 3 (Excitado 2)" },
        { n: 4, radiusCoeff: 0.88, name: "n = 4 (Excitado 3)" }
    ];
    let photons = []; // Fótons emitidos ou absorvidos
    let popups = [];  // Anotações de texto flutuantes no canvas
    
    // Regime III: Vácuo Quântico & Feynman
    const virtualPairs = [];
    let feynmanPulse = 0; // Progresso do pulso de fóton virtual (0 a 1)
    
    // Métricas
    const simulationMetrics = {
        1: { title: "<i class='fa-solid fa-gauge-high text-accent'></i> Modelo Físico: Velocidade Orbital", formula: "v = α · c", value: "~ 2.188 km/s (0.73% de c)" },
        2: { title: "<i class='fa-solid fa-bolt text-primary'></i> Modelo Físico: Estados de Ligação Atômica", formula: "E_n = -R_y / n²", value: "-3.40 eV (Selecione orbitais!)" },
        3: { title: "<i class='fa-solid fa-wave-square text-red'></i> Modelo Físico: Correção Quântica (g-2)", formula: "a_e ≈ α / 2π", value: "~ 0.0011614 (Schwinger)" }
    };

    // Registrar mudança de regime
    regimeChangeCallbacks.push((regime) => {
        // Atualiza títulos e métricas imediatas
        titleEl.innerHTML = simulationMetrics[regime].title;
        formulaEl.innerHTML = simulationMetrics[regime].formula;
        valueEl.innerHTML = simulationMetrics[regime].value;
        
        // Força renderização do KaTeX local nos overlays se houver equações dinâmicas
        if (window.renderMathInElement) {
            renderMathInElement(formulaEl);
        }
        
        // Resetar estados e transições específicos
        photons = [];
        popups = [];
        feynmanPulse = 0;
    });
    
    // Controle de Pause / Play
    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            isRunning = !isRunning;
            pauseBtn.innerHTML = isRunning ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
            if (isRunning) loop();
        });
    }

    // Interação de Clique na Simulação (específica para Regime II)
    canvas.addEventListener('click', (e) => {
        if (activeRegime !== 2) return;
        
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        const cx = width / 2;
        const cy = height / 2;
        const dx = mouseX - cx;
        const dy = mouseY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const maxRadius = Math.min(width, height) * 0.45;
        
        // Encontrar a órbita mais próxima
        let closestShell = shells[0];
        let minDistDiff = Infinity;
        
        shells.forEach(shell => {
            const shellRadius = maxRadius * shell.radiusCoeff;
            const diff = Math.abs(dist - shellRadius);
            if (diff < minDistDiff) {
                minDistDiff = diff;
                closestShell = shell;
            }
        });
        
        // Só muda se não estiver no meio de uma transição
        if (transitionProgress >= 1.0 && closestShell.n !== electronN) {
            triggerTransition(closestShell.n);
        }
    });

    function triggerTransition(newN) {
        targetN = newN;
        transitionProgress = 0.0;
        
        const cx = width / 2;
        const cy = height / 2;
        const maxRadius = Math.min(width, height) * 0.45;
        
        const rStart = maxRadius * shells.find(s => s.n === electronN).radiusCoeff;
        const rEnd = maxRadius * shells.find(s => s.n === newN).radiusCoeff;
        
        const currentAngle = electronAngle;
        const transitionX = cx + rStart * Math.cos(currentAngle);
        const transitionY = cy + rStart * Math.sin(currentAngle);
        
        const energies = { 1: -13.6, 2: -3.4, 3: -1.51, 4: -0.85 };
        const dE = Math.abs(energies[newN] - energies[electronN]).toFixed(2);
        
        if (newN < electronN) {
            // Emissão de Fóton (caiu para orbital mais baixo)
            photons.push({
                x: transitionX,
                y: transitionY,
                vx: Math.cos(currentAngle) * 3,
                vy: Math.sin(currentAngle) * 3,
                phase: 0,
                color: getPhotonColor(dE),
                type: 'emission'
            });
            
            popups.push({
                x: transitionX,
                y: transitionY - 15,
                text: `Emissão de Fóton: ΔE = ${dE} eV`,
                color: 'var(--color-blue)',
                age: 0,
                maxAge: 90
            });
            
            valueEl.textContent = `-${energies[newN].toFixed(2)} eV (Emissão: -${dE} eV)`;
        } else {
            // Absorção de Fóton (subiu para orbital mais alto)
            photons.push({
                x: cx + Math.cos(currentAngle + Math.PI) * width * 0.5,
                y: cy + Math.sin(currentAngle + Math.PI) * height * 0.5,
                vx: Math.cos(currentAngle) * 3,
                vy: Math.sin(currentAngle) * 3,
                targetX: transitionX,
                targetY: transitionY,
                phase: 0,
                color: getPhotonColor(dE),
                type: 'absorption'
            });
            
            popups.push({
                x: transitionX,
                y: transitionY - 15,
                text: `Absorção de Fóton: ΔE = ${dE} eV`,
                color: 'var(--color-warning)',
                age: 0,
                maxAge: 90
            });
            
            valueEl.textContent = `-${energies[newN].toFixed(2)} eV (Absorção: +${dE} eV)`;
        }
    }
    
    function getPhotonColor(dE) {
        const energy = parseFloat(dE);
        if (energy > 10.0) return 'rgba(0, 242, 254, 0.9)'; // UV / Azul forte (Lyman)
        if (energy > 2.0) return 'rgba(255, 42, 95, 0.9)';   // Vermelho (Balmer H-alfa)
        return 'rgba(241, 196, 15, 0.9)';                    // Amarelo / Baixa energia
    }
    
    /* ==========================================================================
       Renderizadores Individuais dos Regimes
       ========================================================================== */
       
    // --------------------------------------------------------------------------
    // REGIME 1: Acoplamento & Velocidade Orbital (v/c = α)
    // --------------------------------------------------------------------------
    let speedRegime1Factor = 1.0;
    
    function drawRegime1(cx, cy, maxRadius) {
        // Órbita Semiclássica de Bohr
        const orbitRadius = maxRadius * 0.6;
        
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, orbitRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]); // Reset
        
        // Desenhar Núcleo (Próton)
        const nucleusGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 18);
        nucleusGlow.addColorStop(0, '#ffffff');
        nucleusGlow.addColorStop(0.3, 'rgba(0, 242, 254, 0.8)');
        nucleusGlow.addColorStop(1, 'rgba(0, 242, 254, 0)');
        ctx.fillStyle = nucleusGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // Atualiza posição do elétron
        // Bohr: v/c = alpha. A velocidade real é muito mais lenta, mas aceleramos para ser visível.
        angleRegime1 += 0.05 * speedRegime1Factor;
        const ex = cx + orbitRadius * Math.cos(angleRegime1);
        const ey = cy + orbitRadius * Math.sin(angleRegime1);
        
        // Histórico de Rastro (Trail)
        trailRegime1.push({ x: ex, y: ey });
        if (trailRegime1.length > 25) trailRegime1.shift();
        
        // Desenhar Rastro
        if (trailRegime1.length > 1) {
            ctx.beginPath();
            ctx.moveTo(trailRegime1[0].x, trailRegime1[0].y);
            for (let i = 1; i < trailRegime1.length; i++) {
                ctx.lineTo(trailRegime1[i].x, trailRegime1[i].y);
            }
            ctx.strokeStyle = 'rgba(0, 242, 254, 0.45)';
            ctx.lineWidth = 2.5;
            ctx.stroke();
        }
        
        // Desenhar Elétron
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'var(--color-blue)';
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
        
        // COMPARADOR DE VELOCIDADE (LIGHT VS ELECTRON METER)
        // Linhas de medição horizontais no rodapé do simulador
        const meterY = height - 55;
        const meterXStart = 40;
        const meterWidth = width - 80;
        
        // Trilho de Light (Fóton)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fillRect(meterXStart, meterY - 14, meterWidth, 6);
        // Trilho do Elétron
        ctx.fillRect(meterXStart, meterY + 12, meterWidth, 6);
        
        // Posição da Luz (C) - Completa o trilho rapidamente
        const lightProgress = (Date.now() * 0.4) % meterWidth;
        // Posição do Elétron (v = α·c ≈ c/137)
        // Anda exatamente 137 vezes mais lento
        const electronProgress = (Date.now() * 0.4 / 137.036) % meterWidth;
        
        // Desenhar Pulso de Luz (Fóton)
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(241, 196, 15, 0.8)';
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(meterXStart + lightProgress, meterY - 11, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Desenhar Pulso do Elétron
        ctx.shadowColor = 'var(--color-blue)';
        ctx.fillStyle = 'var(--color-blue)';
        ctx.beginPath();
        ctx.arc(meterXStart + electronProgress, meterY + 15, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Rótulos de velocidade
        ctx.font = '10px Outfit';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText("Luz (c)", meterXStart, meterY - 20);
        ctx.fillText(`Elétron (v = α·c ≈ c/137)`, meterXStart, meterY + 7);
        
        // Informação didática extra
        ctx.fillStyle = 'var(--color-accent)';
        ctx.font = 'bold 9px JetBrains Mono';
        ctx.textAlign = 'right';
        ctx.fillText("Razão exata: 137.036x mais lento", meterXStart + meterWidth, meterY - 20);
        ctx.textAlign = 'left';
    }
    
    // --------------------------------------------------------------------------
    // REGIME 2: Ligação Atômica (E_H = ½ m_e c² α²)
    // --------------------------------------------------------------------------
    function drawRegime2(cx, cy, maxRadius) {
        // Desenha Órbitas Discretas de Bohr (n = 1 a 4)
        shells.forEach(shell => {
            const radius = maxRadius * shell.radiusCoeff;
            const isActive = shell.n === electronN || shell.n === targetN;
            
            ctx.strokeStyle = isActive ? 'rgba(123, 44, 191, 0.4)' : 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = isActive ? 2 : 1;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.stroke();
            
            // Rótulo da órbita
            ctx.font = '9px JetBrains Mono';
            ctx.fillStyle = isActive ? '#a06cd5' : 'rgba(255, 255, 255, 0.2)';
            ctx.fillText(`n=${shell.n}`, cx + radius - 12, cy - 8);
        });
        ctx.setLineDash([]); // Reset
        
        // Desenhar Núcleo Atômico
        const nucleusGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 14);
        nucleusGlow.addColorStop(0, '#ffffff');
        nucleusGlow.addColorStop(0.3, 'rgba(123, 44, 191, 0.8)');
        nucleusGlow.addColorStop(1, 'rgba(123, 44, 191, 0)');
        ctx.fillStyle = nucleusGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        
        // Física de Transição de Níveis de Rydberg
        let currentRadiusCoeff = shells.find(s => s.n === electronN).radiusCoeff;
        
        if (transitionProgress < 1.0) {
            transitionProgress += 0.025; // Velocidade de transição
            if (transitionProgress >= 1.0) {
                electronN = targetN;
                transitionProgress = 1.0;
            }
            
            const startCoeff = shells.find(s => s.n === electronN).radiusCoeff;
            const endCoeff = shells.find(s => s.n === targetN).radiusCoeff;
            
            // Suavização da transição (Ease In-Out)
            const t = transitionProgress;
            const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            currentRadiusCoeff = startCoeff + (endCoeff - startCoeff) * easeT;
        }
        
        // Desenhar o elétron orbitando
        electronAngle += 0.03 / currentRadiusCoeff; // Velocidade angular decai com raio
        const currentRadius = maxRadius * currentRadiusCoeff;
        const ex = cx + currentRadius * Math.cos(electronAngle);
        const ey = cy + currentRadius * Math.sin(electronAngle);
        
        // Desenhar Elétron
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'var(--color-primary)';
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex, ey, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Desenhar e Atualizar Fótons Emitidos/Absorvidos
        photons.forEach((photon, index) => {
            if (photon.type === 'emission') {
                // Desenhar onda senoidal do fóton emitido
                drawWavyPhoton(photon.x, photon.y, photon.vx, photon.vy, photon.phase, photon.color);
                photon.x += photon.vx;
                photon.y += photon.vy;
                photon.phase += 0.25;
                
                // Remove se sair da tela
                if (Math.abs(photon.x - cx) > width || Math.abs(photon.y - cy) > height) {
                    photons.splice(index, 1);
                }
            } else if (photon.type === 'absorption') {
                // Fóton convergindo no elétron
                const dx = photon.targetX - photon.x;
                const dy = photon.targetY - photon.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 8) {
                    // Fóton colidiu / absorvido
                    photons.splice(index, 1);
                } else {
                    drawWavyPhoton(photon.x, photon.y, photon.vx, photon.vy, photon.phase, photon.color);
                    // Move em direção ao elétron
                    const angleToTarget = Math.atan2(dy, dx);
                    photon.vx = Math.cos(angleToTarget) * 4.5;
                    photon.vy = Math.sin(angleToTarget) * 4.5;
                    photon.x += photon.vx;
                    photon.y += photon.vy;
                    photon.phase += 0.25;
                }
            }
        });
        
        // Desenhar e Atualizar Popups de Informações Textuais no Canvas
        popups.forEach((popup, index) => {
            popup.age++;
            popup.y -= 0.3; // Flutua lentamente para cima
            
            ctx.font = 'bold 9px Outfit';
            ctx.fillStyle = popup.color;
            ctx.textAlign = 'center';
            ctx.fillText(popup.text, popup.x, popup.y);
            ctx.textAlign = 'left';
            
            if (popup.age >= popup.maxAge) {
                popups.splice(index, 1);
            }
        });
        
        // Instrução visual no centro
        ctx.font = '10px Outfit';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.textAlign = 'center';
        ctx.fillText("Dica: Clique nas outras órbitas para forçar transições", cx, height - 20);
        ctx.textAlign = 'left';
    }
    
    // Auxiliar para desenhar ondas de fótons no Canvas
    function drawWavyPhoton(x, y, vx, vy, phase, color) {
        const velAngle = Math.atan2(vy, vx);
        const waveLength = 25;
        const waveAmp = 5;
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        
        for (let d = -15; d <= 15; d += 1) {
            // Onda longitudinal
            const perpOffset = Math.sin((d / waveLength) * Math.PI * 4 - phase) * waveAmp;
            
            // Rotação da coordenada da onda perpendicular à velocidade
            const wx = x + d * Math.cos(velAngle) - perpOffset * Math.sin(velAngle);
            const wy = y + d * Math.sin(velAngle) + perpOffset * Math.cos(velAngle);
            
            if (d === -15) {
                ctx.moveTo(wx, wy);
            } else {
                ctx.lineTo(wx, wy);
            }
        }
        ctx.stroke();
    }
    
    // --------------------------------------------------------------------------
    // REGIME 3: Correções Radiativas (a_e = α/2\pi)
    // --------------------------------------------------------------------------
    function drawRegime3(cx, cy, maxRadius) {
        // Gerador e atualizador de flutuações quânticas (vácuo)
        if (Math.random() < 0.05 && virtualPairs.length < 15) {
            // Gera um novo par virtual
            const spawnRadius = maxRadius * 0.7;
            const spawnAngle = Math.random() * Math.PI * 2;
            const px = cx + Math.cos(spawnAngle) * (Math.random() * spawnRadius);
            const py = cy + Math.sin(spawnAngle) * (Math.random() * spawnRadius);
            
            virtualPairs.push({
                x: px,
                y: py,
                dx: (Math.random() - 0.5) * 1.5,
                dy: (Math.random() - 0.5) * 1.5,
                age: 0,
                maxAge: 40 + Math.random() * 20,
                color: Math.random() > 0.5 ? '#00f2fe' : '#ff2a5f',
                size: Math.random() * 3 + 1
            });
        }
        
        // Desenha o Vácuo Quântico (Pares Virtuais)
        virtualPairs.forEach((pair, index) => {
            pair.age++;
            
            // Separação em direções opostas
            const curX = pair.x + pair.dx * Math.sin(pair.age * 0.1);
            const curY = pair.y + pair.dy * Math.sin(pair.age * 0.1);
            
            const lifePercent = pair.age / pair.maxAge;
            const opacity = Math.sin(lifePercent * Math.PI) * 0.35;
            
            ctx.fillStyle = pair.color;
            ctx.shadowBlur = 4;
            ctx.shadowColor = pair.color;
            
            // Representação de Partícula
            ctx.beginPath();
            ctx.arc(curX, curY, pair.size * opacity * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${pair.color === '#00f2fe' ? '0, 242, 254' : '255, 42, 95'}, ${opacity})`;
            ctx.fill();
            
            // Antipartícula (drifta simetricamente oposta)
            const antiX = pair.x - pair.dx * Math.sin(pair.age * 0.1);
            const antiY = pair.y - pair.dy * Math.sin(pair.age * 0.1);
            
            ctx.beginPath();
            ctx.arc(antiX, antiY, pair.size * opacity * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${pair.color === '#00f2fe' ? '255, 42, 95' : '0, 242, 254'}, ${opacity})`;
            ctx.fill();
            
            ctx.shadowBlur = 0;
            
            // Limpeza
            if (pair.age >= pair.maxAge) {
                virtualPairs.splice(index, 1);
            }
        });
        
        // ANIMAR FEYNMAN DIAGRAM (One-loop / Schwinger Term) no centro
        const diagramRadius = maxRadius * 0.45;
        
        // Desenhar a linha principal do elétron (linha verde/azul cruzando o centro)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - maxRadius * 0.8, cy);
        ctx.lineTo(cx + maxRadius * 0.8, cy);
        ctx.stroke();
        
        // Desenhar Laço de Fóton Virtual (Arco por cima)
        ctx.strokeStyle = 'rgba(241, 196, 15, 0.25)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 2]);
        ctx.beginPath();
        // Desenha arco superior ligando os pontos de emissão e absorção
        const pEmitX = cx - diagramRadius;
        const pAbsorbX = cx + diagramRadius;
        ctx.arc(cx, cy, diagramRadius, Math.PI, 0, false);
        ctx.stroke();
        ctx.setLineDash([]);
        
        // Rótulos do diagrama de Feynman
        ctx.font = '10px JetBrains Mono';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText("e⁻ (Real)", cx - maxRadius * 0.7, cy + 18);
        ctx.fillText("γ (Virtual)", cx - 20, cy - diagramRadius - 10);
        
        // Atualiza e Anima o Pulso de Emissão-Laço-Reabsorção
        feynmanPulse += 0.008;
        if (feynmanPulse > 1.0) feynmanPulse = 0;
        
        const currentPulseX = pEmitX + (pAbsorbX - pEmitX) * feynmanPulse;
        
        // Desenha vértices de interação (Pontos brilhantes)
        ctx.fillStyle = '#ff2a5f';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ff2a5f';
        ctx.beginPath();
        ctx.arc(pEmitX, cy, 5, 0, Math.PI * 2);
        ctx.arc(pAbsorbX, cy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Animação de propagação da perturbação no laço (virtual photon wave)
        const angleOnLoop = Math.PI - feynmanPulse * Math.PI;
        const loopPhotonX = cx + diagramRadius * Math.cos(angleOnLoop);
        const loopPhotonY = cy + diagramRadius * Math.sin(angleOnLoop); // Sentido horário invertido
        
        // Emite onda pequena de fóton virtual no arco
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(241, 196, 15, 0.8)';
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(loopPhotonX, loopPhotonY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Desenha a perturbação do elétron no trilho físico
        // O elétron anda fisicamente por baixo ao mesmo tempo
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'var(--color-blue)';
        ctx.fillStyle = '#00f2fe';
        ctx.beginPath();
        ctx.arc(currentPulseX, cy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
    
    /* ==========================================================================
       Loop de Atualização Geral do Simulador
       ========================================================================== */
    function loop() {
        if (!isRunning) return;
        
        // Limpar tela com efeito de trail suave
        ctx.fillStyle = 'rgba(8, 10, 29, 0.15)';
        ctx.fillRect(0, 0, width, height);
        
        const cx = width / 2;
        const cy = height / 2;
        const maxRadius = Math.min(width, height) * 0.45;
        
        // Renderiza simulação conforme regime ativo
        if (activeRegime === 1) {
            drawRegime1(cx, cy, maxRadius);
        } else if (activeRegime === 2) {
            drawRegime2(cx, cy, maxRadius);
        } else if (activeRegime === 3) {
            drawRegime3(cx, cy, maxRadius);
        }
        
        requestAnimationFrame(loop);
    }
    
    // Iniciar loop e gerenciar redimensionamento
    loop();
    
    window.addEventListener('resize', () => {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
    });
}
