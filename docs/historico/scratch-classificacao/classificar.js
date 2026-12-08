// Motor de classificação — leitura, não julgamento novo. Não roda nada, não busca
// precedência, não infere além do que o corpo transcrito já diz. Onde não há sinal,
// o padrão é o mais honesto da taxonomia: `nao_testado`, `R0`, `nao_avaliada`.
'use strict';
const fs = require('fs');
const path = require('path');
const { parseOwnershipFile } = require('../../../research/ferramentas/propriedade.js');
const { parseMarkdownFile } = require('../../../research/ferramentas/metadata');

const RAIZ = path.resolve('..');

// -------------------- mapeamento tipo_documento -> tipo_enunciado default --------------------
const TIPO_DEFAULT = {
  'avaliacao.relatorio_validacao': 'veredito',
  'avaliacao.auditoria': 'veredito',
  'avaliacao.veredito': 'veredito',
  'avaliacao.red_team': 'veredito',
  'avaliacao.revisao_critica': 'veredito',
  'avaliacao.revisao_adversarial': 'veredito',
  'avaliacao.reproducao_independente': 'reproducao_resultado_conhecido',
  'avaliacao.correcao': 'correcao',
  'avaliacao.retrospectiva': 'observacao',
  'estudo.relatorio': 'interpretacao',
  'estudo.registro_execucao': 'resultado_computacional',
  'estudo.protocolo': 'metodo',
  'formal.modelo_teorico': 'tese_argumentativa',
  'formal.prova': 'afirmacao_condicional', // sobe p/ proposicao_demonstrada se achar marcador de conclusao
  'formal.derivacao': 'identidade', // sobe p/ proposicao_demonstrada se achar marcador de conclusao
  'formal.definicoes': 'definicao',
  'formal.rascunho_demonstracao': 'afirmacao_condicional',
  'sintese.nota_tecnica': 'interpretacao',
  'sintese.relatorio_final': 'interpretacao',
  'sintese.revisao_narrativa': 'interpretacao',
  'sintese.estado_da_arte': 'interpretacao',
  'sintese.meta_analise': 'interpretacao',
  'investigacao.proposta': 'hipotese_experimental',
  'investigacao.hipoteses': 'hipotese_experimental',
  'investigacao.tese_argumentativa': 'tese_argumentativa',
  'investigacao.pre_registro': 'hipotese_experimental',
  'investigacao.plano_estudo': 'metodo',
  'evidencia.dossie': 'resultado_computacional',
  'evidencia.fonte_primaria': 'observacao',
  'evidencia.fonte_secundaria': 'observacao',
  'evidencia.resultado_processado': 'resultado_computacional',
  'evidencia.figura_tabela': 'resultado_computacional',
  'evidencia.workflow': 'metodo',
  'publicacao.preprint': 'tese_argumentativa',
  // processuais/governanca — nao carregam afirmacao cientifica testavel
  'operacao.estado': 'observacao',
  'operacao.log': 'observacao',
  'operacao.roadmap': 'observacao',
  'operacao.fila': 'observacao',
  'operacao.diario': 'observacao',
  'operacao.historico_arquivo': 'observacao',
  'operacao.briefing': 'observacao',
  'governanca.decisao': 'observacao',
  'governanca.template': 'observacao',
};
const TIPOS_PROCESSUAIS = new Set(['operacao.estado', 'operacao.log', 'operacao.roadmap', 'operacao.fila',
  'operacao.diario', 'operacao.historico_arquivo', 'operacao.briefing', 'governanca.decisao', 'governanca.template']);

// Documentos-CONTAINER: agregam MUITAS afirmações de terceiros (um REGISTRY inteiro, um
// snapshot de estado, uma compilação de literatura). Rotular o documento inteiro como se
// fosse UM claim seria erro de categoria — cada afirmação interna tem o proprio nivel, e
// escanear o corpo inteiro por "sustenta"/"diverge" so pega ruido de sub-claims alheios.
const TIPOS_CONTAINER = new Set(['evidencia.fonte_primaria', 'evidencia.fonte_secundaria',
  'sintese.revisao_narrativa', 'sintese.estado_da_arte', 'sintese.meta_analise']);

const LIMIAR_MUITOS_ARTEFATOS = 6; // corpo citando isto ou mais e sinal de indice/agregacao, nao claim unico

const QED = /∎|Q\.?\s*E\.?\s*D\.?|prova\s+completa|demonstra[cç][aã]o\s+completa/i;

const RIGOR_MECANICO = /\bR([0-4])\b/;
const STATUS_NEG = /\b(RETRACTED|RETRATAD[OA]|REFUTAD[OA]|FALHOU|INVALIDAD[OA]|INCONSISTENTE)\b/i;
const STATUS_POS = /\b(CONFIRMED|CONFIRMAD[OA]|PASSOU|VALIDAD[OA]|SUSTENTAD[OA])\b/i;

const PROSA_POS = /\b(sustenta(do)?|confirma(do)?|consistente com|reproduz(iu)?(-se)?|valida(do)?|corrobora|bate(m)?\s+com|converge(m)?\s+para)\b/i;
const PROSA_NEG = /\b(n[aã]o\s+sustenta|contradiz|refuta(do)?|invalida(do)?|n[aã]o\s+bate|n[aã]o\s+reproduz|falha(ram)?\s+em)\b/i;
const QUALIFICADOR = /\b(condicional|pendente|proposta de|aguardando|preliminar)\b/i;

const ARTEFATO = /\b[\w][\w\-]*\.(cpp|c|py|js|ipynb|sh)\b/g;

function extrairBlocoTranscricao(texto) {
  const linhas = texto.split(/\r?\n/);
  let i = 0;
  if (linhas[i] !== '---') return null;
  i += 1;
  while (i < linhas.length && linhas[i] !== '---') i += 1; // fim do front matter
  if (i >= linhas.length) return null;
  i += 1; // pula o '---' de fechamento do front matter
  while (i < linhas.length && linhas[i].trim() === '') i += 1;
  const inicioBlocoquote = i;
  while (i < linhas.length && linhas[i].startsWith('>')) i += 1;
  const fimBlocoquote = i;
  while (i < linhas.length && linhas[i].trim() === '') i += 1;
  const indiceSeparador = (i < linhas.length && linhas[i] === '---') ? i : null;
  return {
    linhas,
    blocoTexto: linhas.slice(inicioBlocoquote, fimBlocoquote).join('\n'),
    indiceInsercao: fimBlocoquote, // insere DEPOIS do blockquote, ANTES da linha em branco + separador
    indiceSeparador,
  };
}

function classificar(destinoRel, tipoDocumento) {
  const abs = path.resolve(RAIZ, destinoRel);
  const texto = fs.readFileSync(abs, 'utf8');
  const estrutura = extrairBlocoTranscricao(texto);
  if (!estrutura || estrutura.indiceSeparador === null) return { erro: 'estrutura-nao-reconhecida' };

  const declaraMatch = estrutura.blocoTexto.match(/o original declara:\*\*\s*(.+)/);
  const linhaDeclara = declaraMatch ? declaraMatch[1].trim() : '';
  const corpo = estrutura.linhas.slice(estrutura.indiceSeparador + 1).join('\n');

  const rigorMec = linhaDeclara.match(RIGOR_MECANICO) || corpo.match(/[Nn][ií]vel de rigor[:\s]+R([0-4])/);
  const statusNegMec = STATUS_NEG.test(linhaDeclara);
  const statusPosMec = !statusNegMec && STATUS_POS.test(linhaDeclara);

  const artefatos = [...new Set((corpo.match(ARTEFATO) || []))].slice(0, 8);
  const ehContainer = TIPOS_CONTAINER.has(tipoDocumento) || artefatos.length >= LIMIAR_MUITOS_ARTEFATOS;

  // Prosa só é escaneada em documento de claim único. Em container ela pegaria sub-claims
  // alheios — foi assim que o REGISTRY inteiro virou "inconclusivo" no primeiro rascunho.
  const prosaPos = !ehContainer && PROSA_POS.test(corpo);
  const prosaNeg = !ehContainer && PROSA_NEG.test(corpo);

  // ---- tipo_enunciado ----
  let tipoEnunciado = TIPO_DEFAULT[tipoDocumento] || 'observacao';
  const temQed = !ehContainer && QED.test(corpo);
  if (!ehContainer && (tipoDocumento === 'formal.prova' || tipoDocumento === 'formal.derivacao') && temQed) {
    tipoEnunciado = 'proposicao_demonstrada';
  }
  if (ehContainer) tipoEnunciado = 'observacao';

  // ---- estado_epistemico ----
  let estado;
  if (statusNegMec) estado = 'refutado';
  else if (statusPosMec) estado = 'apoiado';
  else if (ehContainer) estado = 'nao_testado';
  else if (prosaPos && prosaNeg) estado = 'inconclusivo';
  else if (prosaNeg) estado = 'inconclusivo';
  else if (prosaPos) estado = 'apoiado_parcialmente';
  else estado = 'nao_testado';

  // ---- rigor ----
  let rigor;
  if (rigorMec) rigor = 'R' + rigorMec[1];
  else if (ehContainer) rigor = 'R0';
  else if (temQed) rigor = 'R2';
  else if (statusPosMec || statusNegMec) rigor = 'R1';
  else if (artefatos.length && (prosaPos || prosaNeg)) rigor = 'R1';
  else rigor = 'R0';

  // ---- modo_sustentacao ----
  const modos = [];
  if (artefatos.length && !ehContainer) modos.push('evidencia_computacional');
  if (!ehContainer && (tipoDocumento.startsWith('formal.') || temQed)) modos.push('demonstracao_formal');
  if (!ehContainer && /\bet al\.?\b|\bteorema de\b|\bconjectura de\b|\[\d+\]/.test(corpo)) modos.push('referencia_primaria');
  if (!modos.length) modos.push('argumento_teorico');

  // ---- verificacao pendente ----
  const partes = [];
  if (TIPOS_PROCESSUAIS.has(tipoDocumento)) {
    partes.push('documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema');
  } else if (ehContainer) {
    partes.push(artefatos.length >= LIMIAR_MUITOS_ARTEFATOS && !TIPOS_CONTAINER.has(tipoDocumento)
      ? `corpo cita ${artefatos.length} artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações`
      : 'documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação');
  } else {
    if (tipoDocumento === 'formal.prova' || tipoDocumento === 'formal.derivacao') {
      partes.push(temQed
        ? 'demonstração com marcador de conclusão, mas SEM auditoria independente registrada nesta camada'
        : 'conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo');
    }
    if (artefatos.length) partes.push(`rodar/conferir o(s) artefato(s) citado(s) no corpo: ${artefatos.join(', ')}`);
    else partes.push('nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar');
  }
  if (!ehContainer && QUALIFICADOR.test(linhaDeclara)) {
    partes.push(`o original qualifica isso — "${linhaDeclara.slice(0, 90)}" — não tratar como confirmação limpa`);
  }
  const pendencia = partes.join('; ');

  return {
    tipo_enunciado: tipoEnunciado, estado_epistemico: estado, rigor,
    originalidade: 'nao_avaliada', modo_sustentacao: modos, pendencia,
    linhaDeclara, temQed, artefatos, prosaPos, prosaNeg, statusPosMec, statusNegMec,
    rigorMec: rigorMec ? rigorMec[1] : null, ehContainer,
    estrutura,
  };
}

module.exports = { classificar, extrairBlocoTranscricao, RAIZ };

if (require.main === module) {
  const man = parseOwnershipFile('../../../research/migracao/propriedade.md');
  const linhagens = man.records.filter((r) => (r.fase === 'preparada' || r.fase === 'validada') && r.destino
    && !/^C-\d+$/.test(r.entidade) && !/^R-\d+$/.test(r.entidade));

  const contTipo = {}, contEstado = {}, contRigor = {};
  let erros = 0, containers = 0;
  const amostra = [];
  const refutados = [];
  for (const r of linhagens) {
    const rel = String(r.destino).replace(/`/g, '').trim();
    let meta = {};
    try { meta = parseMarkdownFile(path.resolve(RAIZ, rel)).metadata || {}; } catch { /* ignore */ }
    const c = classificar(rel, meta.tipo_documento || '(sem tipo)');
    if (c.erro) { erros += 1; console.log('ERRO', r.entidade, rel, c.erro); continue; }
    contTipo[c.tipo_enunciado] = (contTipo[c.tipo_enunciado] || 0) + 1;
    contEstado[c.estado_epistemico] = (contEstado[c.estado_epistemico] || 0) + 1;
    contRigor[c.rigor] = (contRigor[c.rigor] || 0) + 1;
    if (c.ehContainer) containers += 1;
    if (c.estado_epistemico === 'refutado') refutados.push(r.entidade);
    if (amostra.length < 20) amostra.push({ id: r.entidade, rel, tipoDoc: meta.tipo_documento, ...c });
  }
  console.log('total:', linhagens.length, '| erros de estrutura:', erros, '| containers:', containers);
  console.log('--- tipo_enunciado ---'); console.log(JSON.stringify(contTipo, null, 1));
  console.log('--- estado_epistemico ---'); console.log(JSON.stringify(contEstado, null, 1));
  console.log('--- rigor ---'); console.log(JSON.stringify(contRigor, null, 1));
  console.log('--- refutados (', refutados.length, ') ---', refutados.join(', '));
  console.log('--- amostra (20) ---');
  for (const a of amostra) {
    console.log(`${a.id} | ${a.tipoDoc} -> enun=${a.tipo_enunciado} estado=${a.estado_epistemico} rigor=${a.rigor} container=${a.ehContainer} | declara="${a.linhaDeclara.slice(0,40)}" | qed=${a.temQed} art=[${a.artefatos.join(',')}] pos=${a.prosaPos} neg=${a.prosaNeg}`);
  }
}
