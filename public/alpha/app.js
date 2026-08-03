/* ==========================================================================
   Motor da Apresentação e Interatividades - Números de Ramsey
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initBackgroundCanvas();
    initPresentationNavigation();
    initHeroGraph();
    initR33Game();
    initPlayground();
    initCombinatorialCalculator();
    initSatoTateVertical();
});

/* ==========================================================================
   1. Fundo Dinâmico de Grafos (Canvas)
   ========================================================================== */
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const maxParticles = 60;
    const connectionDist = 150;
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 3 + 1.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(157, 163, 208, 0.3)';
            ctx.fill();
        }
    }
    
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Desenhar conexões
        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i];
            p1.update();
            p1.draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < connectionDist) {
                    const alpha = (1 - dist / connectionDist) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(157, 163, 208, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/* ==========================================================================
   2. Navegação dos Slides
   ========================================================================== */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function initPresentationNavigation() {
    const nextBtns = document.querySelectorAll('#next-slide-btn, .next-slide-btn');
    const prevBtns = document.querySelectorAll('#prev-slide-btn');
    const menuItems = document.querySelectorAll('.nav-menu-item');
    const dots = document.querySelectorAll('.dot-indicator');
    const counter = document.getElementById('current-slide-num');
    
    function goToSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        
        // Transição de slides
        slides[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        
        // Atualizar menu superior
        menuItems.forEach((item, idx) => {
            item.classList.toggle('active', idx === currentSlide);
        });
        
        // Atualizar dots inferiores
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentSlide);
        });
        
        // Atualizar contador
        if (counter) counter.textContent = currentSlide + 1;
    }
    
    // Listeners de Botões
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => goToSlide(currentSlide + 1));
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => goToSlide(currentSlide - 1));
    });
    
    // Listeners do Menu Superior
    menuItems.forEach((item, idx) => {
        item.addEventListener('click', () => goToSlide(idx));
    });
    
    // Listeners dos Dots
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => goToSlide(idx));
    });
    
    // Navegação via Teclado (Setas)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            goToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowLeft') {
            goToSlide(currentSlide - 1);
        }
    });

    // Reiniciar
    const restartBtn = document.getElementById('btn-restart-presentation');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => goToSlide(0));
    }
}

/* ==========================================================================
   3. Grafo Dinâmico de Capa (Hero Visual)
   ========================================================================== */
function initHeroGraph() {
    const container = document.getElementById('hero-graph-container');
    if (!container) return;
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.style.width = '100%';
    svg.style.height = '100%';
    container.appendChild(svg);
    
    const numNodes = 6;
    const radius = 65;
    const centerX = 100;
    const centerY = 100;
    const nodes = [];
    
    // Criar Nós
    for (let i = 0; i < numNodes; i++) {
        const angle = (i * 2 * Math.PI) / numNodes;
        nodes.push({
            id: i,
            baseX: centerX + radius * Math.cos(angle),
            baseY: centerY + radius * Math.sin(angle),
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        });
    }
    
    // Desenhar Arestas (Colorir aleatoriamente mantendo padrão simétrico de cores)
    const edges = [];
    for (let i = 0; i < numNodes; i++) {
        for (let j = i + 1; j < numNodes; j++) {
            const isRed = (i - j) % 2 === 0; // Padrão alternado
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', nodes[i].x);
            line.setAttribute('y1', nodes[i].y);
            line.setAttribute('x2', nodes[j].x);
            line.setAttribute('y2', nodes[j].y);
            line.setAttribute('stroke', isRed ? 'var(--color-red)' : 'var(--color-blue)');
            line.setAttribute('stroke-width', '1.5');
            line.setAttribute('opacity', '0.7');
            svg.appendChild(line);
            edges.push({ line, u: i, v: j });
        }
    }
    
    // Desenhar Nós
    const nodeElements = [];
    nodes.forEach(node => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', '5');
        circle.setAttribute('fill', 'var(--color-bg-light)');
        circle.setAttribute('stroke', 'var(--color-accent)');
        circle.setAttribute('stroke-width', '1.5');
        svg.appendChild(circle);
        nodeElements.push(circle);
    });
    
    // Loop de Animação (Rotação sutil do grafo)
    let rotationAngle = 0;
    function rotateHeroGraph() {
        rotationAngle += 0.003;
        
        // Atualiza posições rotacionadas
        nodes.forEach((node, idx) => {
            const initialAngle = (idx * 2 * Math.PI) / numNodes + rotationAngle;
            node.x = centerX + radius * Math.cos(initialAngle);
            node.y = centerY + radius * Math.sin(initialAngle);
            
            nodeElements[idx].setAttribute('cx', node.x);
            nodeElements[idx].setAttribute('cy', node.y);
        });
        
        // Atualiza arestas
        edges.forEach(edge => {
            edge.line.setAttribute('x1', nodes[edge.u].x);
            edge.line.setAttribute('y1', nodes[edge.u].y);
            edge.line.setAttribute('x2', nodes[edge.v].x);
            edge.line.setAttribute('y2', nodes[edge.v].y);
        });
        
        requestAnimationFrame(rotateHeroGraph);
    }
    
    rotateHeroGraph();
}

/* ==========================================================================
   4. Mini-jogo Interativo R(3,3) - Slide 2
   ========================================================================== */
function initR33Game() {
    const svg = document.getElementById('r33-svg');
    if (!svg) return;
    
    const numNodes = 6;
    const radius = 170;
    const centerX = 250;
    const centerY = 250;
    
    const nodes = [];
    const edgeStates = {}; // Chave: 'u-v', Valor: 'red' | 'blue'
    const edgeLines = [];
    const nodeCircles = [];
    
    // Geração de Vértices
    for (let i = 0; i < numNodes; i++) {
        const angle = (i * 2 * Math.PI) / numNodes - Math.PI / 2;
        nodes.push({
            id: i,
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        });
    }
    
    // Construir Edges
    function createEdges() {
        // Limpar arestas existentes
        svg.querySelectorAll('line').forEach(line => line.remove());
        edgeLines.length = 0;
        
        for (let i = 0; i < numNodes; i++) {
            for (let j = i + 1; j < numNodes; j++) {
                const key = `${i}-${j}`;
                
                // Inicialização das cores: misturado, mas com triângulos
                if (!(key in edgeStates)) {
                    edgeStates[key] = Math.random() > 0.5 ? 'red' : 'blue';
                }
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', nodes[i].x);
                line.setAttribute('y1', nodes[i].y);
                line.setAttribute('x2', nodes[j].x);
                line.setAttribute('y2', nodes[j].y);
                line.setAttribute('class', `edge-line ${edgeStates[key] === 'red' ? 'edge-red' : 'edge-blue'}`);
                line.setAttribute('data-edge', key);
                
                // Clique para alternar cor
                line.addEventListener('click', () => {
                    edgeStates[key] = edgeStates[key] === 'red' ? 'blue' : 'red';
                    line.setAttribute('class', `edge-line ${edgeStates[key] === 'red' ? 'edge-red' : 'edge-blue'}`);
                    analyzeTriangles();
                });
                
                svg.appendChild(line);
                edgeLines.push({ element: line, u: i, v: j, key });
            }
        }
    }
    
    // Desenhar Vértices (Acima das arestas)
    function createNodes() {
        svg.querySelectorAll('.node-group').forEach(group => group.remove());
        nodeCircles.length = 0;
        
        nodes.forEach(node => {
            const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.setAttribute('class', 'node-group');
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', '12');
            circle.setAttribute('class', 'node-circle');
            
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', node.x);
            label.setAttribute('y', node.y);
            label.setAttribute('class', 'node-label');
            label.textContent = node.id + 1;
            
            group.appendChild(circle);
            group.appendChild(label);
            svg.appendChild(group);
            nodeCircles.push(circle);
        });
    }
    
    // Algoritmo de Busca de Triângulos Monocromáticos (K3)
    function analyzeTriangles() {
        const redTriangles = [];
        const blueTriangles = [];
        
        // Encontrar todos os triângulos monocromáticos
        for (let i = 0; i < numNodes; i++) {
            for (let j = i + 1; j < numNodes; j++) {
                for (let k = j + 1; k < numNodes; k++) {
                    const e1 = edgeStates[`${i}-${j}`];
                    const e2 = edgeStates[`${j}-${k}`];
                    const e3 = edgeStates[`${i}-${k}`];
                    
                    if (e1 === e2 && e2 === e3) {
                        const triangle = [
                            `${i}-${j}`,
                            `${j}-${k}`,
                            `${i}-${k}`
                        ];
                        if (e1 === 'red') {
                            redTriangles.push(triangle);
                        } else {
                            blueTriangles.push(triangle);
                        }
                    }
                }
            }
        }
        
        // Resetar estilos de todas as linhas para o padrão normal
        edgeLines.forEach(edge => {
            const color = edgeStates[edge.key];
            edge.element.setAttribute('class', `edge-line ${color === 'red' ? 'edge-red' : 'edge-blue'}`);
        });
        
        // Se houver triângulos monocromáticos, dar brilho
        const allTriangleEdges = new Set();
        
        redTriangles.forEach(tri => {
            tri.forEach(key => {
                allTriangleEdges.add(key);
                const edge = edgeLines.find(e => e.key === key);
                if (edge) edge.element.classList.add('edge-glow-red');
            });
        });
        
        blueTriangles.forEach(tri => {
            tri.forEach(key => {
                allTriangleEdges.add(key);
                const edge = edgeLines.find(e => e.key === key);
                if (edge) edge.element.classList.add('edge-glow-blue');
            });
        });
        
        // Desbotar arestas que não participam de nenhum triângulo (efeito visual focado)
        if (allTriangleEdges.size > 0) {
            edgeLines.forEach(edge => {
                if (!allTriangleEdges.has(edge.key)) {
                    edge.element.classList.add('edge-faded');
                }
            });
        }
        
        // Atualizar painéis
        document.getElementById('red-triangle-count').textContent = redTriangles.length;
        document.getElementById('blue-triangle-count').textContent = blueTriangles.length;
        
        const badge = document.getElementById('game-status-indicator');
        if (redTriangles.length + blueTriangles.length > 0) {
            badge.className = 'status-badge alert';
            badge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Triângulo Encontrado!`;
        } else {
            // Este caso é impossível em um K6 completo, mas útil se implementássemos um grafo incompleto
            badge.className = 'status-badge success';
            badge.innerHTML = `<i class="fa-solid fa-circle-check"></i> Sem Triângulos!`;
        }
    }
    
    // Reiniciar
    document.getElementById('btn-reset-r33').addEventListener('click', () => {
        // Redefinir cores aleatórias
        for (const key in edgeStates) {
            edgeStates[key] = Math.random() > 0.5 ? 'red' : 'blue';
        }
        createEdges();
        createNodes();
        analyzeTriangles();
    });
    
    // Resolver quase-livre (Padrão ótimo: Pentágono K5 com no-triangles + 1 vértice central conectado de forma ótima)
    // O mínimo absoluto de triângulos monocromáticos em um K6 colorido é 2.
    document.getElementById('btn-solve-r33').addEventListener('click', () => {
        // Colorir de forma a garantir exatamente 2 triângulos (mínimo absoluto)
        // Construção clássica: ciclo de 5 azul externo, estrela de 5 vermelha interna.
        // O vértice 6 (ID 5) é conectado de tal forma a minimizar os triângulos resultantes.
        const optimalColoring = {
            '0-1': 'blue', '1-2': 'blue', '2-3': 'blue', '3-4': 'blue', '0-4': 'blue', // Ciclo de 5 (Azul)
            '0-2': 'red', '0-3': 'red', '1-3': 'red', '1-4': 'red', '2-4': 'red',     // Estrela de 5 (Vermelha)
            
            // Vértice 5 conectado: 3 azuis e 2 vermelhas
            '0-5': 'blue', '2-5': 'blue', '3-5': 'blue',
            '1-5': 'red', '4-5': 'red'
        };
        
        for (const key in optimalColoring) {
            edgeStates[key] = optimalColoring[key];
        }
        
        createEdges();
        createNodes();
        analyzeTriangles();
    });
    
    // Inicialização
    createEdges();
    createNodes();
    analyzeTriangles();
}

/* ==========================================================================
   5. Playground de Contraexemplos de Ramsey - Slide 4
   ========================================================================== */
function initPlayground() {
    const svg = document.getElementById('playground-svg');
    if (!svg) return;
    
    const tabs = document.querySelectorAll('.tab-btn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const verifyBtn = document.getElementById('btn-verify-cliques');
    const verificationPanel = document.getElementById('verification-panel');
    
    let activeGraph = 'r33'; // r33, r34, r35, r44
    let activeFilter = 'all'; // all, red, blue
    
    let nodes = [];
    let edges = [];
    let isDragging = false;
    let draggedNode = null;
    
    // Definições de dados para cada grafo
    const graphConfigs = {
        r33: {
            name: "Contraexemplo de R(3,3) - Grafo C₅",
            vertices: 5,
            desc: "Um pentágono clássico. As arestas na periferia são vermelhas (diferença modular 1) e as internas formam uma estrela azul (diferença modular 2). Não possui triângulos monocromáticos de nenhuma das cores.",
            targetRed: 3,
            targetBlue: 3,
            build: (n) => {
                const list = [];
                for (let i = 0; i < n; i++) {
                    for (let j = i + 1; j < n; j++) {
                        const diff = Math.min(Math.abs(i - j), n - Math.abs(i - j));
                        const color = diff === 1 ? 'red' : 'blue';
                        list.push({ u: i, v: j, color });
                    }
                }
                return list;
            }
        },
        r34: {
            name: "Contraexemplo de R(3,4) - Grafo Circulante K₈",
            vertices: 8,
            desc: "Grafo circulante de 8 vértices. Conectado em vermelho se a distância modular entre os vértices for {1, 4} (arestas externas e diagonais principais). Livre de triângulos vermelhos e livre de subgrafos completos K₄ azuis.",
            targetRed: 3,
            targetBlue: 4,
            build: (n) => {
                const list = [];
                for (let i = 0; i < n; i++) {
                    for (let j = i + 1; j < n; j++) {
                        const diff = Math.min(Math.abs(i - j), n - Math.abs(i - j));
                        // Conectado em vermelho se a diferença for 1 ou 4.
                        const color = (diff === 1 || diff === 4) ? 'red' : 'blue';
                        list.push({ u: i, v: j, color });
                    }
                }
                return list;
            }
        },
        r35: {
            name: "Contraexemplo de R(3,5) - Grafo Cúbico K₁₃",
            vertices: 13,
            desc: "Um grafo circulante de 13 vértices altamente simétrico. Dois vértices estão conectados por uma aresta vermelha se sua distância modular for um resíduo cúbico modulo 13: {1, 5, 8, 12}. Livre de triângulos vermelhos e K₅ azuis.",
            targetRed: 3,
            targetBlue: 5,
            build: (n) => {
                const list = [];
                const residues = [1, 5, 8, 12];
                for (let i = 0; i < n; i++) {
                    for (let j = i + 1; j < n; j++) {
                        const diff = Math.abs(i - j);
                        const modDiff = diff > 6 ? 13 - diff : diff;
                        // Cubic residues: 1, 5, 8, 12. Modulo 13, we check if modDiff is in residues or if diff mod 13 is in residues.
                        // Since cubic residues are: 1^3=1, 2^3=8, 3^3=1, 4^3=12, 5^3=8, 6^3=8, 7^3=5, 8^3=5, 9^3=1, 10^3=12, 11^3=5, 12^3=12.
                        // The full set of residues mod 13 is {1, 5, 8, 12}.
                        const val = diff % 13;
                        const isRed = residues.includes(val) || residues.includes(13 - val);
                        list.push({ u: i, v: j, color: isRed ? 'red' : 'blue' });
                    }
                }
                return list;
            }
        },
        r44: {
            name: "Contraexemplo de R(4,4) - Grafo de Paley K₁₇",
            vertices: 17,
            desc: "O lendário Grafo de Paley de ordem 17. Dois vértices i e j possuem aresta vermelha se a diferença (i-j) mod 17 for um resíduo quadrático mod 17: {1, 2, 4, 8, 9, 13, 15, 16}. Este grafo não contém nenhum K₄ vermelho nem K₄ azul.",
            targetRed: 4,
            targetBlue: 4,
            build: (n) => {
                const list = [];
                const residues = [1, 2, 4, 8, 9, 13, 15, 16];
                for (let i = 0; i < n; i++) {
                    for (let j = i + 1; j < n; j++) {
                        const val = (i - j + 17) % 17;
                        const isRed = residues.includes(val);
                        list.push({ u: i, v: j, color: isRed ? 'red' : 'blue' });
                    }
                }
                return list;
            }
        }
    };
    
    // Carregar grafo selecionado
    function loadGraph(graphKey) {
        activeGraph = graphKey;
        const config = graphConfigs[graphKey];
        
        // Atualizar Textos
        document.getElementById('selected-graph-name').textContent = config.name;
        document.getElementById('selected-graph-desc').textContent = config.desc;
        document.getElementById('viewport-title').textContent = `Visualizador: N = ${config.vertices} vértices`;
        
        // Esconder painel de clique se aberto
        verificationPanel.classList.add('hidden');
        
        // Gerar Nós (Circular layout inicial)
        nodes = [];
        const numV = config.vertices;
        const radius = 170;
        const centerX = 250;
        const centerY = 250;
        
        for (let i = 0; i < numV; i++) {
            const angle = (i * 2 * Math.PI) / numV - Math.PI / 2;
            nodes.push({
                id: i,
                // Posições base de mola para onde o nó voltará
                targetX: centerX + radius * Math.cos(angle),
                targetY: centerY + radius * Math.sin(angle),
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle),
                vx: 0,
                vy: 0
            });
        }
        
        // Gerar Arestas
        edges = config.build(numV);
        
        renderGraph();
    }
    
    // Renderizar Grafos e configurar listeners de arraste
    function renderGraph() {
        svg.innerHTML = ''; // Limpar tudo
        
        // Desenhar Arestas
        edges.forEach(edge => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', nodes[edge.u].x);
            line.setAttribute('y1', nodes[edge.u].y);
            line.setAttribute('x2', nodes[edge.v].x);
            line.setAttribute('y2', nodes[edge.v].y);
            
            // Classes de filtro de exibição
            let classString = `edge-line ${edge.color === 'red' ? 'edge-red' : 'edge-blue'}`;
            if (activeFilter === 'red' && edge.color === 'blue') classString += ' edge-faded';
            if (activeFilter === 'blue' && edge.color === 'red') classString += ' edge-faded';
            
            line.setAttribute('class', classString);
            svg.appendChild(line);
            edge.element = line;
        });
        
        // Desenhar Vértices
        nodes.forEach(node => {
            const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.setAttribute('class', 'node-group');
            group.setAttribute('data-node', node.id);
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', '11');
            circle.setAttribute('class', 'node-circle');
            
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', node.x);
            label.setAttribute('y', node.y);
            label.setAttribute('class', 'node-label');
            label.textContent = node.id + 1;
            
            group.appendChild(circle);
            group.appendChild(label);
            svg.appendChild(group);
            
            // Drag listeners
            group.addEventListener('mousedown', (e) => startDrag(e, node));
            group.addEventListener('touchstart', (e) => startDrag(e, node), { passive: true });
        });
    }
    
    // Funções de Arraste (Drag and Drop)
    function startDrag(e, node) {
        isDragging = true;
        draggedNode = node;
        
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('touchend', endDrag);
    }
    
    function drag(e) {
        if (!isDragging || !draggedNode) return;
        
        // Prevenir scroll de página no mobile
        if (e.cancelable) e.preventDefault();
        
        const rect = svg.getBoundingClientRect();
        let clientX = e.clientX;
        let clientY = e.clientY;
        
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }
        
        // Converter coordenadas da tela para o viewBox 500x500 do SVG
        const scaleX = 500 / rect.width;
        const scaleY = 500 / rect.height;
        
        draggedNode.x = (clientX - rect.left) * scaleX;
        draggedNode.y = (clientY - rect.top) * scaleY;
        
        // Garantir limites
        draggedNode.x = Math.max(15, Math.min(485, draggedNode.x));
        draggedNode.y = Math.max(15, Math.min(485, draggedNode.y));
        
        updatePositions();
    }
    
    function endDrag() {
        isDragging = false;
        draggedNode = null;
        
        document.removeEventListener('mousemove', drag);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchmove', drag);
        document.removeEventListener('touchend', endDrag);
    }
    
    function updatePositions() {
        // Atualizar SVG dos nós
        nodes.forEach(node => {
            const group = svg.querySelector(`g[data-node="${node.id}"]`);
            if (group) {
                const circle = group.querySelector('.node-circle');
                const label = group.querySelector('.node-label');
                circle.setAttribute('cx', node.x);
                circle.setAttribute('cy', node.y);
                label.setAttribute('x', node.x);
                label.setAttribute('y', node.y);
            }
        });
        
        // Atualizar SVG das arestas
        edges.forEach(edge => {
            if (edge.element) {
                edge.element.setAttribute('x1', nodes[edge.u].x);
                edge.element.setAttribute('y1', nodes[edge.u].y);
                edge.element.setAttribute('x2', nodes[edge.v].x);
                edge.element.setAttribute('y2', nodes[edge.v].y);
            }
        });
    }
    
    // Animação de Mola (Spring Physics) para retornar os nós ao seu lugar
    function springLoop() {
        if (!isDragging) {
            let needsUpdate = false;
            
            nodes.forEach(node => {
                // Força de retorno à órbita circular
                const dx = node.targetX - node.x;
                const dy = node.targetY - node.y;
                
                // Equação simples de mola com amortecimento (amortecedor viscoso)
                const k = 0.05; // Constante elástica
                const damping = 0.82; // Fator de perda
                
                node.vx = (node.vx + dx * k) * damping;
                node.vy = (node.vy + dy * k) * damping;
                
                node.x += node.vx;
                node.y += node.vy;
                
                // Parar se a energia estiver muito baixa
                if (Math.abs(node.vx) > 0.01 || Math.abs(node.vy) > 0.01 || Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
                    needsUpdate = true;
                } else {
                    node.x = node.targetX;
                    node.y = node.targetY;
                    node.vx = 0;
                    node.vy = 0;
                }
            });
            
            if (needsUpdate) {
                updatePositions();
            }
        }
        requestAnimationFrame(springLoop);
    }
    
    springLoop();
    
    // Algoritmo Geral de Busca de Cliques (Bron-Kerbosch simplificado ou busca por subgrafos completos)
    // Procuramos cliques vermelhos de tamanho 'r' e cliques azuis de tamanho 's'
    function countCliques(color, targetSize) {
        let count = 0;
        const numV = nodes.length;
        
        // Gerar matriz de adjacência da cor selecionada
        const adj = Array(numV).fill(0).map(() => Array(numV).fill(false));
        edges.forEach(edge => {
            if (edge.color === color) {
                adj[edge.u][edge.v] = true;
                adj[edge.v][edge.u] = true;
            }
        });
        
        // Função recursiva para encontrar cliques
        function find(v, currentSet) {
            if (currentSet.length === targetSize) {
                count++;
                return;
            }
            
            for (let i = v; i < numV; i++) {
                // Verificar se o vértice i é adjacente a todos os vértices do conjunto atual
                let isAdjacentToAll = true;
                for (let u of currentSet) {
                    if (!adj[u][i]) {
                        isAdjacentToAll = false;
                        break;
                    }
                }
                
                if (isAdjacentToAll) {
                    currentSet.push(i);
                    find(i + 1, currentSet);
                    currentSet.pop();
                }
            }
        }
        
        find(0, []);
        return count;
    }
    
    // Verificar Contraexemplo
    verifyBtn.addEventListener('click', () => {
        const config = graphConfigs[activeGraph];
        
        const redTarget = config.targetRed;
        const blueTarget = config.targetBlue;
        
        // Contar cliques proibidos
        const redCliques = countCliques('red', redTarget);
        const blueCliques = countCliques('blue', blueTarget);
        
        // Atualizar painel de resultados
        document.getElementById('verify-red-target').textContent = `K${getSubscript(redTarget)}`;
        document.getElementById('verify-blue-target').textContent = `K${getSubscript(blueTarget)}`;
        
        const redCountEl = document.getElementById('verify-red-count');
        const blueCountEl = document.getElementById('verify-blue-count');
        
        redCountEl.textContent = redCliques;
        blueCountEl.textContent = blueCliques;
        
        // Atualizar indicadores de sucesso
        const panels = verificationPanel.querySelectorAll('.result-status');
        panels[0].className = redCliques === 0 ? 'result-status success' : 'result-status alert';
        panels[0].innerHTML = redCliques === 0 ? '<i class="fa-solid fa-circle-check"></i> Livre' : '<i class="fa-solid fa-circle-xmark"></i> Falhou!';
        
        panels[1].className = blueCliques === 0 ? 'result-status success' : 'result-status alert';
        panels[1].innerHTML = blueCliques === 0 ? '<i class="fa-solid fa-circle-check"></i> Livre' : '<i class="fa-solid fa-circle-xmark"></i> Falhou!';
        
        // Mostrar painel
        verificationPanel.classList.remove('hidden');
    });
    
    // Esconder painel de verificação se clicar em qualquer lugar nele
    verificationPanel.addEventListener('click', () => {
        verificationPanel.classList.add('hidden');
    });
    
    // Aba Listener
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadGraph(tab.getAttribute('data-graph'));
        });
    });
    
    // Filtro Listener
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-filter');
            renderGraph();
        });
    });
    
    // Auxiliar
    function getSubscript(n) {
        const subs = ['₀','₁','₂','₃','₄','₅','₆','₇','₈','₉'];
        return n.toString().split('').map(char => subs[parseInt(char)] || char).join('');
    }
    
    // Inicialização
    loadGraph('r33');
}

/* ==========================================================================
   6. Calculadora de Explosão Combinatória - Slide 5
   ========================================================================== */
function initCombinatorialCalculator() {
    const slider = document.getElementById('vertex-slider');
    if (!slider) return;
    
    const sliderVal = document.getElementById('slider-val-display');
    const calcN = document.getElementById('calc-n');
    const calcEdges = document.getElementById('calc-edges');
    const calcColorings = document.getElementById('calc-colorings');
    const compText = document.getElementById('calc-comparison-text');
    const compBox = document.getElementById('calc-comparison-box');
    const diffBar = document.getElementById('calc-difficulty-bar');
    const diffLabel = document.getElementById('calc-difficulty-label');
    
    function calculate() {
        const N = parseInt(slider.value);
        
        // 1. Atualizar Elementos Simples
        sliderVal.textContent = `N = ${N}`;
        calcN.textContent = N;
        
        // 2. Calcular número de arestas E = N * (N - 1) / 2
        const E = (N * (N - 1)) / 2;
        calcEdges.textContent = E.toLocaleString('pt-BR');
        
        // 3. Calcular número de colorações possíveis 2^E usando BigInt para precisão infinita
        const coloringsBig = 2n ** BigInt(E);
        
        // Formatar colorações de forma amigável
        let formattedColorings = "";
        if (coloringsBig < 1000000n) {
            formattedColorings = Number(coloringsBig).toLocaleString('pt-BR');
        } else {
            // Converter para notação científica
            const digits = coloringsBig.toString();
            const exponent = digits.length - 1;
            const mantissa = digits.slice(0, 4);
            const floatMantissa = parseFloat(mantissa[0] + '.' + mantissa.slice(1));
            formattedColorings = `${floatMantissa.toFixed(2)} × 10^{${exponent}}`;
        }
        
        calcColorings.innerHTML = formattedColorings.replace('^{', '<sup>').replace('}', '</sup>');
        
        // 4. Comparação e Escala de Dificuldade
        let difficulty = "Trivial";
        let barWidth = "5%";
        let barColor = "var(--color-success)";
        let compHTML = "";
        
        if (N <= 6) {
            difficulty = "Trivial";
            barWidth = "5%";
            barColor = "var(--color-success)";
            compHTML = `<i class="fa-solid fa-microchip" style="color: var(--color-success)"></i>
                        <div>
                            <strong>Instantâneo:</strong> Com apenas 2<sup>${E}</sup> = ${Number(coloringsBig).toLocaleString('pt-BR')} combinações, qualquer celular moderno resolve este problema em milionésimos de segundo usando força bruta.
                        </div>`;
        } else if (N <= 9) {
            difficulty = "Fácil";
            barWidth = "20%";
            barColor = "var(--color-success)";
            compHTML = `<i class="fa-solid fa-laptop" style="color: var(--color-success)"></i>
                        <div>
                            <strong>Fração de Segundo:</strong> Há ${formattedColorings.replace('^{', '<sup>').replace('}', '</sup>')} colorações possíveis. Um computador comum resolve o problema via força bruta estruturada em menos de um segundo.
                        </div>`;
        } else if (N <= 12) {
            difficulty = "Moderado";
            barWidth = "40%";
            barColor = "var(--color-warning)";
            compHTML = `<i class="fa-solid fa-server" style="color: var(--color-warning)"></i>
                        <div>
                            <strong>Minutos a Horas:</strong> O número de combinações aproxima-se de 10<sup>19</sup> (equivalente à quantidade de grãos de areia em toda a Terra). Requer algoritmos bem otimizados para rodar em poucos minutos.
                        </div>`;
        } else if (N <= 14) {
            difficulty = "Desafiador";
            barWidth = "60%";
            barColor = "var(--color-warning)";
            compHTML = `<i class="fa-solid fa-database" style="color: var(--color-warning)"></i>
                        <div>
                            <strong>Supercomputadores:</strong> Há cerca de 10<sup>27</sup> estados possíveis (o número de átomos no corpo humano). Requer computação em cluster massiva por várias semanas para verificação completa de subgrafos.
                        </div>`;
        } else if (N <= 17) {
            difficulty = "Extremo";
            barWidth = "80%";
            barColor = "var(--color-red)";
            compHTML = `<i class="fa-solid fa-radiation" style="color: var(--color-red)"></i>
                        <div>
                            <strong>Limite Terrestre:</strong> Com 10<sup>40</sup> a 10<sup>50</sup> combinações, isso supera o volume de água dos oceanos em mililitros e se aproxima da quantidade total de átomos do nosso planeta. É o limite absoluto de computação física que a humanidade consegue processar com toda a infraestrutura disponível.
                        </div>`;
        } else if (N <= 30) {
            difficulty = "Ficção Científica";
            barWidth = "95%";
            barColor = "var(--color-red)";
            compHTML = `<i class="fa-solid fa-user-astronaut" style="color: var(--color-red)"></i>
                        <div>
                            <strong>Inconcebível:</strong> Mais de 10<sup>130</sup> estados (superando amplamente os 10<sup>80</sup> átomos contidos em todo o universo observável). Nem mesmo se cada átomo do universo fosse um supercomputador calculando desde o Big Bang, o problema seria resolvido.
                        </div>`;
        } else {
            difficulty = "Fim do Universo";
            barWidth = "100%";
            barColor = "var(--color-red)";
            compHTML = `<i class="fa-solid fa-skull" style="color: #ff0055; filter: drop-shadow(0 0 8px rgba(255,0,85,0.6));"></i>
                        <div>
                            <strong>Morte Térmica do Universo:</strong> Há mais de ${formattedColorings.replace('^{', '<sup>').replace('}', '</sup>')} colorações possíveis. A física impede que esse número seja computado por força bruta antes que todas as estrelas do universo se apaguem. É um limite intransponível para a física clássica.
                        </div>`;
        }
        
        diffLabel.textContent = difficulty;
        diffLabel.style.color = barColor;
        diffBar.style.width = barWidth;
        diffBar.style.background = barColor;
        compBox.innerHTML = compHTML;
    }
    
    slider.addEventListener('input', calculate);
    calculate(); // Executar cálculo inicial
}

/* ==========================================================================
   7. Sato-Tate Vertical & Momentos de Cliques (Slide 5)
   ========================================================================== */
function legendreSymbol(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0) return 0;
    let exp = (p - 1) / 2;
    let res = 1;
    let base = a;
    while (exp > 0) {
        if (exp % 2 === 1) res = (res * base) % p;
        base = (base * base) % p;
        exp = Math.floor(exp / 2);
    }
    return res === p - 1 ? -1 : 1;
}

function getLegendreCurveTrace(v, p) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        let term = (z * (z - 1) * (z - v)) % p;
        term = (term + p) % p;
        sum += legendreSymbol(term, p);
    }
    return -sum;
}

function initSatoTateVertical() {
    const select = document.getElementById('st-prime-select');
    if (!select) return;

    function factorPrimeGauss(p) {
        for (let a = 1; a * a < p; a += 2) {
            let b2 = p - a * a;
            let b = Math.round(Math.sqrt(b2));
            if (b * b === b2 && b % 2 === 0) {
                return { a, b, u: a * a - b * b };
            }
        }
        return null;
    }

    function drawChart(p, traces, chiVals, B = 11) {
        const svg = document.getElementById('st-histogram-svg');
        if (!svg) return;
        svg.innerHTML = '';

        const width = 500;
        const height = 180;
        const marginTop = 20;
        const marginBottom = 30;
        const marginLeft = 40;
        const marginRight = 20;
        const chartWidth = width - marginLeft - marginRight;
        const chartHeight = height - marginTop - marginBottom;

        // Group normalized traces ap / 2*sqrt(p) into B bins
        const halfWidth = 2 * Math.sqrt(p);
        const bins = new Array(B).fill(0);
        
        traces.forEach(ap => {
            const x = ap / halfWidth; // normalized trace in [-1, 1]
            let binIdx = Math.floor((x + 1) / 2 * B);
            if (binIdx >= B) binIdx = B - 1;
            if (binIdx < 0) binIdx = 0;
            bins[binIdx]++;
        });

        const maxCount = Math.max(...bins, 1);
        const maxYValue = Math.ceil(maxCount / 5) * 5;
        const yScale = chartHeight / maxYValue;

        // Draw grid lines and axes
        const svgNS = 'http://www.w3.org/2000/svg';
        
        // Draw grid lines
        for (let i = 0; i <= 4; i++) {
            const gridY = marginTop + (chartHeight / 4) * i;
            const line = document.createElementNS(svgNS, 'line');
            line.setAttribute('x1', marginLeft);
            line.setAttribute('y1', gridY);
            line.setAttribute('x2', width - marginRight);
            line.setAttribute('y2', gridY);
            line.setAttribute('class', 'chart-grid-line');
            svg.appendChild(line);

            // Grid text label
            const labelValue = Math.round(maxYValue - (maxYValue / 4) * i);
            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', marginLeft - 10);
            text.setAttribute('y', gridY + 3);
            text.setAttribute('text-anchor', 'end');
            text.setAttribute('class', 'chart-text');
            text.textContent = labelValue;
            svg.appendChild(text);
        }

        // Draw vertical grid lines & X-axis labels
        for (let i = 0; i <= 4; i++) {
            const xVal = -1 + 0.5 * i;
            const gridX = marginLeft + (chartWidth / 4) * i;
            const line = document.createElementNS(svgNS, 'line');
            line.setAttribute('x1', gridX);
            line.setAttribute('y1', marginTop);
            line.setAttribute('x2', gridX);
            line.setAttribute('y2', height - marginBottom);
            line.setAttribute('class', 'chart-grid-line');
            svg.appendChild(line);

            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', gridX);
            text.setAttribute('y', height - marginBottom + 15);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('class', 'chart-text');
            text.textContent = xVal.toFixed(1);
            svg.appendChild(text);
        }

        // Draw Bars
        const binWidth = chartWidth / B;
        for (let i = 0; i < B; i++) {
            const count = bins[i];
            if (count === 0) continue;
            
            const barHeight = count * yScale;
            const barX = marginLeft + i * binWidth + 2;
            const barY = marginTop + chartHeight - barHeight;

            const rect = document.createElementNS(svgNS, 'rect');
            rect.setAttribute('x', barX);
            rect.setAttribute('y', barY);
            rect.setAttribute('width', binWidth - 4);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('class', 'hist-bar');
            
            // Tooltip / title
            const titleEl = document.createElementNS(svgNS, 'title');
            const centerVal = -1 + (i + 0.5) * (2 / B);
            titleEl.textContent = `Intervalo: [${(centerVal - 1/B).toFixed(2)}, ${(centerVal + 1/B).toFixed(2)}]\nFrequência: ${count} curvas`;
            rect.appendChild(titleEl);
            svg.appendChild(rect);
        }

        // Draw theoretical Sato-Tate Semicircular density path: f(x) = (2 / pi) * sqrt(1 - x^2)
        // Scaled expected count in bin is: (p-2) * f(x) * (2/B)
        let pathD = '';
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
            const x = -1 + (i / steps) * 2;
            const f_x = (2 / Math.PI) * Math.sqrt(Math.max(0, 1 - x * x));
            const expectedCount = (p - 2) * f_x * (2 / B);
            const svgX = marginLeft + (x + 1) / 2 * chartWidth;
            const svgY = marginTop + chartHeight - expectedCount * yScale;
            
            if (i === 0) pathD += `M ${svgX} ${svgY}`;
            else pathD += ` L ${svgX} ${svgY}`;
        }

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', pathD);
        path.setAttribute('class', 'density-curve');
        
        const pathTitle = document.createElementNS(svgNS, 'title');
        pathTitle.textContent = "Densidade Teórica de Sato-Tate: 2/π * √(1-x²)";
        path.appendChild(pathTitle);
        
        svg.appendChild(path);

        // Draw solid axes lines
        const xAxis = document.createElementNS(svgNS, 'line');
        xAxis.setAttribute('x1', marginLeft);
        xAxis.setAttribute('y1', height - marginBottom);
        xAxis.setAttribute('x2', width - marginRight);
        xAxis.setAttribute('y2', height - marginBottom);
        xAxis.setAttribute('class', 'chart-axis');
        svg.appendChild(xAxis);

        const yAxis = document.createElementNS(svgNS, 'line');
        yAxis.setAttribute('x1', marginLeft);
        yAxis.setAttribute('y1', marginTop);
        yAxis.setAttribute('x2', marginLeft);
        yAxis.setAttribute('y2', height - marginBottom);
        yAxis.setAttribute('class', 'chart-axis');
        svg.appendChild(yAxis);
    }

    function updateSatoTate(p) {
        const gaussInfo = factorPrimeGauss(p);
        const gaussLabel = document.getElementById('st-gauss-fact');
        const uLabel = document.getElementById('st-u-val');
        const t5Label = document.getElementById('st-t5-val');
        const c5Label = document.getElementById('st-c5-val');
        const formulaLabel = document.getElementById('st-formula-c5');

        let u = 0;
        if (gaussInfo) {
            gaussLabel.textContent = `${p} = ${gaussInfo.a}² + ${gaussInfo.b}²`;
            uLabel.textContent = gaussInfo.u;
            u = gaussInfo.u;
        } else {
            gaussLabel.textContent = "N/A";
            uLabel.textContent = "N/A";
        }

        // Calculate all traces
        const traces = [];
        const chiVals = [];
        let sumChiAp2 = 0;
        
        for (let v = 2; v < p; v++) {
            const ap = getLegendreCurveTrace(v, p);
            const chi = legendreSymbol(v, p);
            traces.push(ap);
            chiVals.push(chi);
            sumChiAp2 += chi * ap * ap;
        }

        const t5 = sumChiAp2 + (p - 3);
        t5Label.textContent = t5;

        // Reconstruct c5 via local c3(Gamma) formula
        const expected_3072c3 = p*p*p - 54*p*p + 866*p - 3579 + 12*u*(p-19) + 15*t5;
        let c3g = Math.round(expected_3072c3 / 3072);
        if (c3g < 0) c3g = 0;
        
        const c5 = Math.round(p * (p-1) / 40 * c3g);
        c5Label.textContent = c5;

        formulaLabel.innerHTML = `c₅ = ${p}·${p-1}/40 · c₃(Γ) = ${c5} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[c₃(Γ) = ${c3g}]`;

        // Render SVG histogram
        drawChart(p, traces, chiVals);
    }

    select.addEventListener('change', (e) => {
        updateSatoTate(parseInt(e.target.value));
    });

    // Run initial update
    updateSatoTate(97);
}

