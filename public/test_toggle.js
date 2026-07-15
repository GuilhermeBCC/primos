const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const dom = new JSDOM(`
  <!DOCTYPE html>
  <body>
    <input type="checkbox" id="t4-show-lixo" />
    <table id="tabela4-head"></table>
    <table id="tabela4-body"></table>
  </body>
`);

global.document = dom.window.document;
global.window = dom.window;

// Implement generating minimum primitives
function gerarPrimosAte(limite) {
  const max = Math.max(2, Math.floor(Number(limite) || 100));
  const lista = [];
  for (let n = 2; n <= max; n += 1) {
    let primo = true;
    for (let i = 2; i * i <= n; i += 1) {
      if (n % i === 0) { primo = false; break; }
    }
    if (primo) lista.push(n);
  }
  return lista;
}

let currentBase = 10;

// The actual preencherTabela4
function preencherTabela4(listaPrimos, limiteY = 50) {
  const head = document.getElementById("tabela4-head");
  const body = document.getElementById("tabela4-body");

  if (!head || !body) return;

  const showLixo = document.getElementById("t4-show-lixo");
  const mostrarLixo = showLixo ? showLixo.checked : false;

  const primosParaBases = gerarPrimosAte(limiteY);
  const bases = [];
  let currentPrimorial = 1n;
  primosParaBases.forEach((p, idx) => {
    currentPrimorial *= BigInt(p);
    let strBase = String(currentPrimorial);
    bases.push({
      label: \`Base \${strBase}\`,
      val: currentPrimorial
    });
  });

  const basesRev = [...bases].reverse();
  const maiorBase = bases[bases.length - 1].val;
  const primosSet = new Set(listaPrimos);
  const maiorPrimo = listaPrimos[listaPrimos.length - 1];
  let candidatos = [];

  primosParaBases.forEach(p => {
    candidatos.push({ num: p, isPrime: true, isRoot: true });
  });

  for (let n = 2; n <= maiorPrimo; n++) {
    if (primosParaBases.includes(n)) continue; 
    let coprimo = n % 2 !== 0; 
    if (coprimo) {
      for (let r of primosParaBases) {
        if (n % r === 0) {
          coprimo = false;
          break;
        }
      }
    }
    if (coprimo) {
      candidatos.push({ num: n, isPrime: primosSet.has(n), isRoot: false });
    }
  }
  candidatos.sort((a, b) => a.num - b.num);

  // Filtrar candidatos:
  const candidatosFiltrados = mostrarLixo
    ? candidatos
    : candidatos.filter(c => c.isPrime);

  console.log("Candidatos gerados:", candidatos.length);
  console.log("Lixo:", candidatos.filter(c => !c.isPrime).map(c => c.num));
  console.log("Candidatos Filtrados e exibidos:", candidatosFiltrados.length);
  
  // Just dummy update
  body.innerHTML = candidatosFiltrados.map(c => \`<tr><td>\${c.num}</td></tr>\`).join("");
}

// SIMULATION: 
// 1. initial load with X=100, Y=5
const primos = gerarPrimosAte(100);
preencherTabela4(primos, 5);

// 2. User checks toggle
document.getElementById("t4-show-lixo").checked = true;

// 3. toggle change listener fires
preencherTabela4(primos, 5);

