const fs = require('fs');
const path = require('path');
const { classificar, RAIZ } = require('./classificar.js');

const rel = process.argv[2];
const abs = path.resolve(RAIZ, rel);
const bruto = fs.readFileSync(abs, 'utf8');
const crlf = bruto.includes('\r\n');
const { parseMarkdownFile } = require('../../../research/ferramentas/metadata');
const meta = parseMarkdownFile(abs).metadata || {};
const c = classificar(rel, meta.tipo_documento);
const linhas = c.estrutura.linhas.slice();
const modos = c.modo_sustentacao.map((m) => `\`${m}\``).join(', ');
const bloco = [
  '>',
  '> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo',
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
linhas.splice(c.estrutura.indiceInsercao, 0, ...bloco);
console.log(linhas.slice(Math.max(0, c.estrutura.indiceInsercao - 12), c.estrutura.indiceInsercao + bloco.length + 6).join('\n'));
