// Aplica a classificação em todos os documentos da população (linhagens preparada+validada,
// exclui C- e R-, que têm trilha própria). Escreve um bloco de blockquote, contínuo com o
// existente, PROPOSTO e não-atribuído — migracao-entidade.md reserva atribuição ao revisor.
'use strict';
const fs = require('fs');
const path = require('path');
const { parseOwnershipFile } = require('../../../research/ferramentas/propriedade.js');
const { parseMarkdownFile } = require('../../../research/ferramentas/metadata');
const { classificar, RAIZ } = require('./classificar.js');

const DATA = '2026-08-31';

function montarBloco(c) {
  const modos = c.modo_sustentacao.map((m) => `\`${m}\``).join(', ');
  return [
    '>',
    '> **Classificação proposta — pendente de confirmação do revisor.** Inserida em ' + DATA + ' pelo',
    '> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o',
    '> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva',
    '> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.',
    '>',
    `> - **tipo_enunciado:** \`${c.tipo_enunciado}\``,
    `> - **estado_epistemico:** \`${c.estado_epistemico}\``,
    `> - **rigor:** \`${c.rigor}\``,
    '> - **originalidade:** `nao_avaliada`',
    `> - **modo_sustentacao:** ${modos}`,
    `> - **verificação pendente:** ${c.pendencia}`,
  ];
}

function main() {
  const man = parseOwnershipFile('../../../research/migracao/propriedade.md');
  const linhagens = man.records.filter((r) => (r.fase === 'preparada' || r.fase === 'validada') && r.destino
    && !/^C-\d+$/.test(r.entidade) && !/^R-\d+$/.test(r.entidade));

  let ok = 0, erros = 0, jaClassificado = 0;
  const log = [];
  for (const r of linhagens) {
    const rel = String(r.destino).replace(/`/g, '').trim();
    const abs = path.resolve(RAIZ, rel);
    const bruto = fs.readFileSync(abs, 'utf8');
    if (bruto.includes('Classificação proposta')) { jaClassificado += 1; continue; }
    const crlf = bruto.includes('\r\n');

    let meta = {};
    try { meta = parseMarkdownFile(abs).metadata || {}; } catch { /* ignore */ }
    const c = classificar(rel, meta.tipo_documento || '(sem tipo)');
    if (c.erro) { erros += 1; log.push(`ERRO ${r.entidade} ${rel} ${c.erro}`); continue; }

    const linhas = c.estrutura.linhas.slice();
    const bloco = montarBloco(c);
    linhas.splice(c.estrutura.indiceInsercao, 0, ...bloco);
    let saida = linhas.join('\n');
    if (crlf) saida = saida.replace(/\n/g, '\r\n');
    // preserva se o arquivo original terminava com newline
    if (!bruto.endsWith('\n') && saida.endsWith(crlf ? '\r\n' : '\n')) {
      saida = saida.slice(0, saida.length - (crlf ? 2 : 1));
    }
    fs.writeFileSync(abs, saida, 'utf8');
    ok += 1;
    log.push(`OK ${r.entidade} ${rel} -> ${c.tipo_enunciado}/${c.estado_epistemico}/${c.rigor}`);
  }
  console.log('aplicadas:', ok, '| ja classificadas (pulei):', jaClassificado, '| erros:', erros, '| populacao:', linhagens.length);
  fs.writeFileSync('log-aplicacao.txt', log.join('\n') + '\n', 'utf8');
}

main();
