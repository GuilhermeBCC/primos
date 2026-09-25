// research-meta
// id: research.tarefas.T-205.codigo.medir-t205
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// medir-t205.js — T-205, criterios 1 a 5 do bundle.
// Roda os dois escritores do ledger (preparar-linhagem.js e recertificar.js) DENTRO de uma copia
// isolada do repositorio e passa o ledger resultante no gate corrigido de T-186 e no vigente.
// As ferramentas resolvem PROJECT_ROOT por __dirname: rodadas na copia, so escrevem na copia.
//
// Uso: node medir-t205.js <raiz da copia isolada> <pasta bundle/arquivos>
// Saida: JSON com um bloco por cenario. Nunca escreve fora de <raiz da copia>.
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

function main(copia, arquivos) {
  const LEDGER = path.join(copia, "research", "migracao", "propriedade.md");
  const LOG = path.join(copia, "research", "migracao", "propriedade.log.md");
  const GATE_CORR = path.join(arquivos, "research", "tarefas", "T-186", "outbox", "codigo", "propriedade-corrigido.js");
  const GATE_VIG = path.join(copia, "research", "ferramentas", "propriedade.js");
  const saida = { copia, cenarios: [] };

  // 0. Hashes do bundle contra a copia (bytes brutos e LF-normalizados).
  const conferir = [
    "research/ferramentas/preparar-linhagem.js", "research/ferramentas/recertificar.js",
    "research/ferramentas/propriedade.js", "research/migracao/propriedade.md",
    "research/migracao/propriedade.log.md",
  ];
  saida.hashes = conferir.map((rel) => {
    const b = fs.readFileSync(path.join(arquivos, rel)), c = fs.readFileSync(path.join(copia, rel));
    const lf = (x) => Buffer.from(x.toString("utf8").replace(/\r\n/g, "\n"));
    return { rel, bruto_igual: sha(b) === sha(c), lf_igual: sha(lf(b)) === sha(lf(c)), bundle: sha(b).slice(0, 16), copia: sha(c).slice(0, 16) };
  });

  const ledger0 = fs.readFileSync(LEDGER), log0 = fs.readFileSync(LOG);
  const restaurar = () => { fs.writeFileSync(LEDGER, ledger0); fs.writeFileSync(LOG, log0); };
  const run = (args) => {
    const r = spawnSync(process.execPath, args, { cwd: copia, encoding: "utf8" });
    return { cmd: `node ${args.map((a) => (path.isAbsolute(a) ? path.relative(copia, a).split(path.sep).join("/") : a)).join(" ")}`, status: r.status, stdout: r.stdout.trim(), stderr: r.stderr.trim() };
  };
  const gates = () => {
    const corr = require(GATE_CORR), vig = require(GATE_VIG);
    const um = (mod) => {
      try { const m = mod.validateOwnership(mod.parseOwnershipFile(LEDGER), copia, { warnings: [] }); return { ok: true, linhas: m.records.length, issues: [] }; }
      catch (e) { return { ok: false, issues: e.issues || [e.message] }; }
    };
    return { corrigido: um(corr), vigente: um(vig) };
  };
  const novasLinhas = () => {
    const antes = new Set(ledger0.toString("utf8").split(/\r?\n/));
    return fs.readFileSync(LEDGER, "utf8").split(/\r?\n/).filter((l) => !antes.has(l));
  };
  const cenario = (nome, fn) => {
    restaurar();
    let passos;
    try { passos = fn(); } catch (e) { passos = { excecao: e.message }; }
    saida.cenarios.push({ nome, passos, linhas_novas_ou_alteradas: novasLinhas(), gate: gates() });
  };

  // Fixture de origem legada: arquivo novo DENTRO da copia, sem tocar em origem real.
  const FX_DIR = path.join(copia, "fontes-legadas", "fixture-t205");
  fs.mkdirSync(FX_DIR, { recursive: true });
  for (const n of ["a", "b", "c", "d"]) fs.writeFileSync(path.join(FX_DIR, `${n}.md`), `# fixture ${n}\n\nStatus: fixture de T-205\n\ncorpo ${n}\n`);
  const lista = (nome, itens) => {
    const p = path.join(FX_DIR, `${nome}.jsonl`);
    fs.writeFileSync(p, itens.map((i) => JSON.stringify(i)).join("\n") + "\n");
    return p;
  };
  const PL = path.join(copia, "research", "ferramentas", "preparar-linhagem.js");
  const RC = path.join(copia, "research", "ferramentas", "recertificar.js");

  // C0. Controle: ledger intacto.
  cenario("C0 controle: ledger da copia intacto", () => ({}));

  // C5. Controle do gate: linha real com Hash legado apagado; e com as duas apagadas.
  cenario("C5a controle: SRC-BRAIN-REGISTRY sem Hash legado (a mao)", () => {
    const t = fs.readFileSync(LEDGER, "utf8");
    const alvo = t.split(/\r?\n/).find((l) => l.startsWith("| SRC-BRAIN-REGISTRY |"));
    const cel = alvo.split("|").map((c) => c.trim());
    fs.writeFileSync(LEDGER, t.replace(alvo, alvo.replace(cel[6], "")));
    return { linha_original: alvo };
  });
  cenario("C5b controle: SRC-BRAIN-REGISTRY sem Origem legada e sem Hash legado (a mao)", () => {
    const t = fs.readFileSync(LEDGER, "utf8");
    const alvo = t.split(/\r?\n/).find((l) => l.startsWith("| SRC-BRAIN-REGISTRY |"));
    const cel = alvo.split("|").map((c) => c.trim());
    fs.writeFileSync(LEDGER, t.replace(alvo, alvo.replace(cel[5], "").replace(cel[6], "")));
    return { linha_original: alvo };
  });

  // C1. preparar-linhagem, caminho canonico (sem --destino): registrarPropriedade direto.
  cenario("C1 preparar-linhagem canonico (sem --destino)", () => ({
    run: run([PL, "--prefixo", "TFA", "--lista", lista("l1", [{ caminho: "fontes-legadas/fixture-t205/a.md", tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3"]),
  }));

  // C1x. adversariais do caminho canonico: caminho vazio, inexistente, com barra invertida.
  cenario("C1x-vazio preparar-linhagem canonico, caminho vazio", () => ({
    run: run([PL, "--prefixo", "TFB", "--lista", lista("l2", [{ caminho: "", tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3"]),
  }));
  cenario("C1x-inexistente preparar-linhagem canonico, origem inexistente", () => ({
    run: run([PL, "--prefixo", "TFC", "--lista", lista("l3", [{ caminho: "fontes-legadas/fixture-t205/nao-existe.md", tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3"]),
  }));
  cenario("C1x-sem-caminho preparar-linhagem canonico, item sem a chave caminho", () => ({
    run: run([PL, "--prefixo", "TFD", "--lista", lista("l4", [{ tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3"]),
  }));

  // C2. preparar-linhagem --destino (outbox de mentira dentro da copia) + aplicar.
  const OUT = path.join(copia, "fixture-t205-outbox");
  cenario("C2 preparar-linhagem --destino + aplicar", () => {
    fs.rmSync(OUT, { recursive: true, force: true });
    const prep = run([PL, "--prefixo", "TFE", "--lista", lista("l5", [{ caminho: "fontes-legadas/fixture-t205/b.md", tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3", "--destino", path.join(OUT, "linhagens")]);
    const pendente = fs.readFileSync(path.join(OUT, "propriedade-pendente.md"), "utf8").split(/\r?\n/).filter((l) => l.startsWith("| TFE"));
    const apl = run([PL, "aplicar", "--outbox", OUT, "--ator", "agente-3"]);
    return { prep, pendente, apl };
  });

  // C2x. aplicar com pendente adulterado: coluna Origem legada da linha esvaziada, digest mantido.
  const adulterar = (prefixo, arq, idx, tag) => {
    fs.rmSync(OUT, { recursive: true, force: true });
    const prep = run([PL, "--prefixo", prefixo, "--lista", lista(`l-${tag}`, [{ caminho: `fontes-legadas/fixture-t205/${arq}.md`, tipo_documento: "fonte.documento", migrar: "sim" }]), "--data", "2026-09-25", "--ator", "agente-3", "--destino", path.join(OUT, "linhagens")]);
    const pend = path.join(OUT, "propriedade-pendente.md");
    const t = fs.readFileSync(pend, "utf8");
    const alvo = t.split(/\r?\n/).find((l) => l.startsWith(`| ${prefixo}`));
    // linha: | ENT | destino | ¦ ENT ¦ obsidian ¦ destino ¦ preparada ¦ origem ¦ hash ¦ data ¦ |
    const partes = alvo.split("¦");
    const antes = partes[idx];
    partes[idx] = " ";
    const nova = partes.join("¦");
    fs.writeFileSync(pend, t.replace(alvo, nova));
    const apl = run([PL, "aplicar", "--outbox", OUT, "--ator", "agente-3"]);
    return { prep, pendente_original: alvo, pendente_adulterado: nova, celula_esvaziada: antes.trim(), apl };
  };
  cenario("C2x-origem aplicar com pendente sem Origem legada", () => adulterar("TFF", "c", 5, "origem"));
  cenario("C2x-hash aplicar com pendente sem Hash legado (digest pleno some da linha)", () => adulterar("TFG", "d", 6, "hash"));

  // C3. recertificar: origem real de uma linha preparada muda na copia; recertifica.
  const ORIG = path.join(copia, "fontes-legadas", "brain", "ROADMAP.md");
  const orig0 = fs.readFileSync(ORIG);
  const comOrigemMudada = (fn) => () => {
    fs.writeFileSync(ORIG, Buffer.concat([orig0, Buffer.from("\n<!-- fixture T-205 -->\n")]));
    try { return fn(); } finally { /* restaurado apos o gate, abaixo */ }
  };
  cenario("C3-antes origem mudada, sem recertificar (controle)", comOrigemMudada(() => ({})));
  cenario("C3 recertificar apos mudanca da origem", comOrigemMudada(() => ({
    run: run([RC, "fontes-legadas/brain/ROADMAP.md", "--motivo", "fixture T-205", "--ator", "agente-3"]),
  })));
  // C3x. linha com Origem legada e Hash legado vazio (inserida a mao) e recertificada.
  cenario("C3x recertificar linha com Hash legado vazio", comOrigemMudada(() => {
    const t = fs.readFileSync(LEDGER, "utf8");
    const alvo = t.split(/\r?\n/).find((l) => /\| fontes-legadas\/brain\/ROADMAP\.md \|/.test(l));
    const cel = alvo.split("|").map((c) => c.trim());
    const semHash = alvo.replace(cel[6], "");
    fs.writeFileSync(LEDGER, t.replace(alvo, semHash));
    return { linha_original: alvo, linha_sem_hash: semHash, run: run([RC, "fontes-legadas/brain/ROADMAP.md", "--motivo", "fixture T-205", "--ator", "agente-3"]) };
  }));
  fs.writeFileSync(ORIG, orig0);
  restaurar();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.rmSync(FX_DIR, { recursive: true, force: true });
  for (const p of ["tfa", "tfb", "tfc", "tfd", "tfe", "tff", "tfg"]) fs.rmSync(path.join(copia, "research", "linhagens", p), { recursive: true, force: true });
  saida.restaurado = { ledger: sha(fs.readFileSync(LEDGER)) === sha(ledger0), roadmap: sha(fs.readFileSync(ORIG)) === sha(orig0) };
  return saida;
}

module.exports = { main };

if (require.main === module) {
  const [copia, arquivos] = process.argv.slice(2);
  if (!copia || !arquivos) { console.error("uso: node medir-t205.js <raiz da copia> <bundle/arquivos>"); process.exit(2); }
  console.log(JSON.stringify(main(path.resolve(copia), path.resolve(arquivos)), null, 2));
}
