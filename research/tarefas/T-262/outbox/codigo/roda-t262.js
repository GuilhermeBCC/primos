// research-meta
// id: research.tarefas.t-262.roda
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Lanca fragmentos de nulo_<k>.exe em <dir-scratch>, e registra carga antes/durante/depois
// (Win32_Processor.LoadPercentage, memoria livre) e CPU somado dos processos (OP-440). Cultura invariante ja na leitura (errata de roda-t255.js).
// Uso: node roda-t262.js <dir-scratch> V            -> calcula o cache de V para k=7 e k=8 (2 processos)
//      node roda-t262.js <dir-scratch> F [ks]       -> lanca os fragmentos A,B,C,Wlo,Whi das escalas ks (padrao 7,8) em paralelo
// Saidas: out_<k>_<tag>.txt, err_<k>_<tag>.txt, carga_<fase>.txt, tempos_<fase>.txt  (tag = V, A, B, C, Wlo, Whi)
const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
function ps(cmd) { return execFileSync("powershell", ["-NoProfile", "-Command", cmd], { encoding: "utf8" }).trim(); }
function carga(d, fase, rot) {
  const l = ps("$os=Get-CimInstance Win32_OperatingSystem; $c=Get-CimInstance Win32_Processor; \"LoadPercentage=$($c.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory)\"");
  fs.appendFileSync(path.join(d, `carga_${fase}.txt`), `${rot} ${l} hora=${new Date().toISOString()}\n`);
}
function cpuSoma(pids) {
  if (!pids.length) return 0;
  const s = ps(`($ids=@(${pids.join(",")}) | ForEach-Object { (Get-Process -Id $_ -ErrorAction SilentlyContinue).TotalProcessorTime.TotalSeconds } | Measure-Object -Sum).Sum.ToString([Globalization.CultureInfo]::InvariantCulture)`);
  const v = Number(s.replace(",", "."));
  return Number.isFinite(v) ? v : 0;
}
async function roda(d, fase, trabalhos) {
  carga(d, fase, "antes");
  const t0 = Date.now(), vivos = new Map(), res = [];
  for (const t of trabalhos) {
    const out = fs.openSync(path.join(d, `out_${t.k}_${t.tag}.txt`), "w"), err = fs.openSync(path.join(d, `err_${t.k}_${t.tag}.txt`), "w");
    const p = spawn(path.join(d, `nulo_${t.k}.exe`), t.args, { stdio: ["ignore", out, err] });
    // ERRATA: a 1a corrida (fase V) usou prioridade abaixo do normal e ficou faminta (CPU 3,5 s em 4 min com LoadPercentage=100); prioridade normal desde entao.
    vivos.set(p.pid, t); const ini = Date.now();
    p.on("exit", (c) => { vivos.delete(p.pid); res.push(`${t.k}_${t.tag} exit=${c} parede_s=${((Date.now() - ini) / 1000).toFixed(1)}`); });
  }
  let n = 0, cpuMax = 0;
  while (vivos.size) {
    await new Promise((r) => setTimeout(r, 30000));
    if (!vivos.size) break;
    try { cpuMax = Math.max(cpuMax, cpuSoma([...vivos.keys()])); } catch (e) {}
    n++; if (n % 6 === 0) carga(d, fase, `durante vivos=${vivos.size} cpu_s_dos_vivos=${cpuMax.toFixed(1)}`);
  }
  carga(d, fase, "depois");
  const par = (Date.now() - t0) / 1000;
  fs.appendFileSync(path.join(d, `tempos_${fase}.txt`), `${res.join(" ; ")}\nfase=${fase} parede_s=${par.toFixed(1)} pico_cpu_s_somado_dos_vivos(subestima; so lido enquanto vivos)=${cpuMax.toFixed(1)}\n`);
}
async function main() {
  const [d, modo, ks] = process.argv.slice(2);
  if (modo === "V") {
    await roda(d, "V", [7, 8].map((k) => ({ k, tag: "V", args: [path.join(d, `cache${k}.bin`), "V"] })));
  } else if (modo === "F") {
    const escalas = (ks || "7,8").split(",").map(Number), tr = [];
    for (const k of escalas) {
      const c = path.join(d, `cache${k}.bin`);
      tr.push({ k, tag: "A", args: [c, "A", "1", "1000"] }, { k, tag: "B", args: [c, "B", "1", "1000"] }, { k, tag: "C", args: [c, "C", "1", "1000"] },
        { k, tag: "Wlo", args: [c, "W", "1", "500"] }, { k, tag: "Whi", args: [c, "W", "501", "1000"] });
    }
    await roda(d, "F" + escalas.join(""), tr);
  } else throw new Error("uso: roda-t262.js <dir> V|F [ks]");
}
if (require.main === module) main();
module.exports = { main };
