'use strict';
const path = require('path');
const { parseOwnershipFile } = require('../../../research/ferramentas/propriedade.js');
const { appendHistory } = require('../../../research/ferramentas/historico.js');
const { RAIZ } = require('./classificar.js');

const DATA = '2026-08-31';
const MOTIVO = 'classificacao proposta (tipo_enunciado, estado_epistemico, rigor, originalidade, '
  + 'modo_sustentacao) inserida por leitura do que o corpo transcrito ja declara, sem executar '
  + 'nada; ordem direta do dono. Bloco marcado como proposta pendente de confirmacao do revisor, '
  + 'nao atribuicao final (migracao-entidade.md reserva atribuicao ao revisor).';

function main() {
  const man = parseOwnershipFile(path.join(RAIZ, 'research', 'migracao', 'propriedade.md'));
  const linhagens = man.records.filter((r) => (r.fase === 'preparada' || r.fase === 'validada') && r.destino
    && !/^C-\d+$/.test(r.entidade) && !/^R-\d+$/.test(r.entidade));

  let ok = 0, erros = 0;
  const log = [];
  for (const r of linhagens) {
    const rel = String(r.destino).replace(/`/g, '').trim();
    const abs = path.resolve(RAIZ, rel);
    try {
      const res = appendHistory(abs, { motivo: MOTIVO, papel: 'arquiteto', origem: 'ordem direta do dono, 2026-08-31: inserir o conhecimento de fontes-legadas em research/ com nivel de verificacao', tipo: 'extensao', data: DATA });
      ok += 1;
      log.push(`OK ${r.entidade} #${res.numero}`);
    } catch (e) {
      erros += 1;
      log.push(`ERRO ${r.entidade} ${rel} :: ${e.message}`);
    }
  }
  console.log('historico registrado:', ok, '| erros:', erros, '| populacao:', linhagens.length);
  require('fs').writeFileSync('log-historico.txt', log.join('\n') + '\n', 'utf8');
}

main();
