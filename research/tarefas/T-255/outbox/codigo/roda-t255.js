// research-meta
// id: research.tarefas.t-255.roda
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Lanca nulo_<k>.exe <cache> 40 <nfix> em <dir-scratch>, registra carga antes/durante/depois (Win32_Processor.LoadPercentage,
// memoria livre) e le TotalProcessorTime ENQUANTO o processo roda (OP-440). Equivalente em node do roda-t253.ps1.
// Uso: node roda-t255.js <dir-scratch> <k> <nfix>
const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
function ps(cmd) { return execFileSync("powershell", ["-NoProfile", "-Command", cmd], { encoding: "utf8" }).trim(); }
function carga(d, k, rot) {
  const l = ps("$os=Get-CimInstance Win32_OperatingSystem; $c=Get-CimInstance Win32_Processor; \"LoadPercentage=$($c.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory)\"");
  fs.appendFileSync(path.join(d, `carga_${k}${globalThis.__T}.txt`), `${rot} ${l} hora=${new Date().toISOString()}\n`);
}
async function main() {
  const [d, ks, nfix, tag] = process.argv.slice(2); const T = tag ? "_" + tag : "";
  const k = Number(ks);
  carga(d, k, "antes");
  const out = fs.openSync(path.join(d, `out_nulo_${k}.txt`), "w"), err = fs.openSync(path.join(d, `err_nulo_${k}.txt`), "w");
  const t0 = Date.now();
  const p = spawn(path.join(d, `nulo_${k}.exe`), [path.join(d, `cache${k}.bin`), "40", String(nfix)], { stdio: ["ignore", out, err] });
  let ultimo = 0, n = 0, fim = false, code = null;
  p.on("exit", (c) => { fim = true; code = c; });
  while (!fim) {
    await new Promise((r) => setTimeout(r, 15000));
    if (fim) break;
    try { ultimo = Number(ps(`(Get-Process -Id ${p.pid}).TotalProcessorTime.TotalSeconds`)); } catch (e) {}
    n++; if (n % 8 === 0) carga(d, k, `durante cpu_s=${ultimo.toFixed(1)}`);
  }
  carga(d, k, "depois");
  fs.appendFileSync(path.join(d, `tempos_${k}.txt`), `nulo_${k} exit=${code} parede_s=${((Date.now() - t0) / 1000).toFixed(1)} cpu_s_ultima_leitura_em_execucao=${ultimo.toFixed(1)}\n`);
}
if (require.main === module) main();
module.exports = { main };
