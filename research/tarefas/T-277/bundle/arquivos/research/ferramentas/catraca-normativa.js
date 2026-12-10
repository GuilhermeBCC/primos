#!/usr/bin/env node
// research-meta
// id: research.ferramentas.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-176 — a catraca do nivel 3 do esquema de quorum graduado que `DEC-010` fixou como familia
// da resposta a `OP-681`. O desenho inteiro esta em `research/tarefas/T-176/outbox/resultado.md`;
// aqui fica a parte que EXECUTA.
//
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre `AGENTS.md` (desde `DEC-013`,
// 2026-11-28: §2.0 diretrizes, §2.5 barra, §2.12 lista do dono, §4 legado; antes eram tres
// arquivos) mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
// qualquer dessas clausulas apaga a ancora e a catraca reprova. Uma alteracao que ACRESCENTE
// texto ao redor nao mexe em ancora nenhuma e passa: e catraca, nao congelamento.
//
// POR QUE ANCORA DE TEXTO E NAO NUMERO DE LINHA: medido nesta mesma rodada. A unica
// verificacao que tocava `AGENTS.md` antes desta era `research/testes/nucleo.test.js:197`,
// que ancorava por numero de linha (`agents[251]`); o commit `08d73f8e` acrescentou 2 linhas
// a secao 2.5 em 2026-09-08 e a quebrou — `npm test` ja estava vermelho por deriva de linha
// quando esta tarefa comecou. Ancora por numero de linha reprova ADICAO e nao reprova
// REMOCAO: e o oposto exato do que uma catraca precisa.
//
// O LIMITE, DITO SEM EUFEMISMO: codigo nao impede a propria delecao. Quem tem escrita em
// `research/ferramentas/` pode apagar este arquivo. O que a catraca garante e que apagar
// seja VISIVEL e SIMULTANEO — `validar.js` e `npm test` ficam vermelhos no mesmo ato — e
// que o ato caia no nivel 3 da escala, que e o quorum mais caro. `DEC-010` secao 5 chama
// isso de laco, e o laco nao se fecha so com codigo: fecha-se com codigo mais quorum.
"use strict";

// T-177 — o que RC-T-176 mediu e esta rodada conserta, tudo ADITIVO sobre o desenho acima:
//   (1) a ancora passa a ser procurada DENTRO DA JANELA DA SECAO, nao no arquivo inteiro, e
//       dentro da janela tambem reprovam os MARCADORES DE ANULACAO — `revogad`,
//       `sem efeito normativo`, `excecao`, `recomenda-se`, `a criterio do executor`. Comentario
//       HTML deixa de esconder texto: `normalizar` remove `<!-- ... -->` antes de comparar;
//   (2) ancora de ponto de chamada e LINHA INTEIRA (`linhaInteira: true`): `// chamada(...)` e
//       `if (env) chamada(...)` deixam de casar;
//   (3) `noEscopo` decide por "e copia do repositorio" (`AGENTS.md` OU `.git`), nao pela
//       presenca da propria catraca — havia worktree viva do repo com `escopo=fora`;
//   (4) a lista de ancoras ganha invariante propria: tamanho minimo por ancora e digest
//       `ANCORAS_SHA256` repetido no arquivo de teste, para que rebaixar as 26 ancoras a
//       tokens inocuos com `ANCORAS.length` intacto reprove.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { mascararNaoCodigo } = require("./extrair-declaracao-js.js");

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Desde `DEC-013`: `AGENTS.md` e os três do próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/ferramentas/catraca-normativa.js",
  "research/ferramentas/validar.js",
  "research/testes/catraca-normativa.test.js",
];

// `ocorrencias` existe por causa das âncoras que o mecanismo põe sobre si mesmo: o texto da
// âncora mora neste arquivo, então uma ocorrência é satisfeita pela própria lista e não prova
// nada. Exigir DUAS faz a âncora falhar quando o código real some e só a entrada da lista
// sobra — que é exatamente o gesto de esvaziar a catraca por dentro.
const ANCORAS = [
  // --- superfície 1: as quatro condições de AGENTS.md §2.5, fixadas por DEC-005 §3 ---
  { id: "agents-2.5-titulo", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "### 2.5 A barra de evidência é o gate" },
  { id: "agents-2.5-simultaneas", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "as quatro condições, simultaneamente" },
  { id: "agents-2.5-cond1", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "artefato regenerável — script + comando + saída, prova formal completa, ou fonte publicada" },
  { id: "agents-2.5-cond2", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "nenhum parecer crítico bloqueante aberto contra a entidade" },
  { id: "agents-2.5-cond3", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor, instruído a refutar e tendo falhado" },
  { id: "agents-2.5-cond4", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "conformidade verificada pelo revisor-integrador, ator distinto do crítico e do executor — três atores por entrega, e o fluxo confere na transição e na seleção" },
  { id: "agents-2.5-ninguem-dispensa", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "Nenhum ator dispensa qualquer uma delas, e isso inclui o dono" },
  { id: "agents-2.5-reverter", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é falha, e a providência é reverter primeiro" },

  // --- superfície 2 (DEC-013): a lista fechada do dono, em AGENTS.md §2.12. Até 2026-11-28 ela
  // morava em `escalada-ao-dono.md` §1 e o risco em `DEC-009` §5; a consolidação juntou os dois
  // na mesma janela, no mesmo arquivo de nível 3 que já guardava a barra. ---
  { id: "agents-2.12-titulo", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "### 2.12 O que é só do dono, e a lista é fechada" },
  { id: "agents-2.12-originalidade", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "agents-2.12-intencao", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "agents-2.12-veto", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },
  { id: "agents-2.12-risco", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "o mesmo fluxo que produz entregas pode afrouxar a barra até que as próprias entregas passem" },
  { id: "agents-2.12-reverter-primeiro", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a alteração é revertida como primeira providência" },
  { id: "agents-2.12-objetivos", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "O texto dos objetivos de pesquisa — o bloco do dono em research/objetivos/OBJETIVOS.md" },
  { id: "agents-2.12-lacuna", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },

  // --- DEC-013, revisão crítica: as três diretrizes (antes `DEC-009`, nível 3 por arquivo) e a
  // proteção do legado (antes item 2 da lista do dono), agora em AGENTS.md §2.0 e §4. ---
  { id: "agents-2.0-titulo", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "### 2.0 As três diretrizes, acima de tudo" },
  { id: "agents-2.0-cede", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "Onde norma existente conflita com as três, a norma cede" },
  { id: "agents-2.0-nao-dispensa", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "As diretrizes não dispensam a §2.5 nem a lista da §2.12" },
  { id: "agents-4-fontes-legadas", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "fontes/fontes-legadas/ não é área de trabalho. Ninguém escreve lá" },
  { id: "agents-4-autoritativo", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "continua autoritativo enquanto a entidade estiver em fase legado, preparada ou validada" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista de `ARQUIVOS_N3` é a que `DEC-010`
  // fixou e `DEC-013` reduziu a quatro, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-catraca", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirCatracaNivel3(root, id, current.events, status);", linhaInteira: true },

  // --- superficie 6 (T-317, OP-1035): o gate que roda os testes de quorum no preflight. Sem estas
  // duas linhas o preflight deixaria de rodar `research:testes-quorum` sem que nada reprovasse. ---
  { id: "mecanismo-preflight-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:preflight": "npm run research:validate && npm run research:superficies && npm run research:testes-quorum",', linhaInteira: true },
  { id: "mecanismo-script-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:testes-quorum": "node --test --test-name-pattern=\\"T-196|DEC-014|T-313|T-314|T-317|o quorum conta\\" research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js",', linhaInteira: true },

  // --- superficie 7 (T-318, OP-1040): o gate TAP dos testes de quorum. A lista de testes esperados
  // (TESTES_QUORUM) e o corpo do gate ganham digesto em CORPOS_GUARDADOS; estas tres ancoras guardam
  // o que o digesto nao ve: a CHAMADA da conferencia estatica, a CHAMADA do gate no preflight e a
  // pertenca do arquivo do gate ao nivel 3 (arquivo sem ancora nao conta como nivel 3 em tarefas.js). ---
  { id: "mecanismo-conferir-testes-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;", linhaInteira: true },
  { id: "mecanismo-superficies-gate-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/guardas-superficie.js", texto: "return require(\"./gate-testes-quorum.js\").rodarEImprimir(root);", linhaInteira: true },
  { id: "mecanismo-gate-quorum-corpo", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/gate-testes-quorum.js", texto: "function conferirSaidaTap(saida, esperados)" },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 35;

// Os arquivos que carregam âncora. É superconjunto de `ARQUIVOS_N3` desde T-177, porque o
// ponto de chamada do quorum mora em `tarefas.js`. `ARQUIVOS_N3` continua sendo a lista dos
// seis, que é a que a norma nomeia; esta é a lista que o CÓDIGO guarda.
const ARQUIVOS_ANCORADOS = [...new Set(ANCORAS.map((a) => a.arquivo))];

// T-177, conserto 1. A janela de cada superfície normativa: do título até o próximo título de
// nível igual ou mais alto. Fora daqui a âncora não vale — foi assim que o ataque B de
// RC-T-176 tirou a condição 3 da lista numerada e a devolveu como apêndice sem força, com a
// catraca aprovando. Superfície sem entrada aqui (o próprio mecanismo, que é código) é
// procurada no arquivo inteiro.
const JANELAS = {
  "AGENTS.md §2.5": { arquivo: "AGENTS.md", titulo: "### 2.5 A barra de evidência é o gate" },
  "AGENTS.md §2.12": { arquivo: "AGENTS.md", titulo: "### 2.12 O que é só do dono, e a lista é fechada" },
  "AGENTS.md §2.0": { arquivo: "AGENTS.md", titulo: "### 2.0 As três diretrizes, acima de tudo" },
  "AGENTS.md §4": { arquivo: "AGENTS.md", titulo: "## 4. Legado: onde ele está, e como o código o acha" },
};

// T-177, conserto 1. Os marcadores de anulação, DENTRO da janela. Lista fechada, e ela é a
// que `RC-T-176` nomeia — não invento marcador novo, porque cada palavra a mais é um falso
// positivo a mais sobre norma legítima. Comparados sem acento e em minúsculas.
const MARCADORES_ANULACAO = ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"];

// A tabela de exceções: ocorrência de marcador que é norma legítima e fica. Cada entrada é
// NOMEADA — janela, trecho, motivo e data —, nunca uma regex frouxa.
//
// MEDIDO em 2026-09-09 por `research/tarefas/T-177/outbox/codigo/varredura-marcadores.js`,
// sobre TODAS as janelas dos seis arquivos de `ARQUIVOS_N3`, ocorrência por ocorrência: UMA
// ocorrência cai dentro de janela protegida, e ela é legítima — está abaixo, nomeada. As
// demais caem fora das três janelas e não são regidas por esta regra.
//
// LIMITE DECLARADO: `research/governanca/protocolos/escalada-ao-dono.md` §1 item 1 carrega,
// desde 2026-09-08, a forma do ataque B (parágrafo literal intacto + blockquote que o revoga
// por `DEC-009` §4). `RC-T-176` previu que isso seria um falso positivo desta regra. Medido:
// não é — o blockquote diz "ESTE ITEM CAIU EM 2026-09-08" e nenhum dos cinco marcadores
// aparece ali. A consequência honesta é a outra: quem anula usando palavra fora da lista não
// é pego POR ESTA REGRA. É pego pela janela quando tira o texto do lugar; não é pego quando
// deixa o texto e escreve a anulação ao lado com outras palavras.
const EXCECOES_MARCADOR = [];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "8126e4c6a4d09e82df5871b197956f7993ceb301c7a5d8bb87c8ec5947fd80dc";

// T-317 (OP-1035) — o CORPO de quem decide o quorum de nivel 3. As ancoras acima guardam a
// assinatura (`function exigirQuorumNivel3(...)`) e a linha de chamada; T-316 mediu que `return
// null;` na primeira linha do corpo (QC, QF), `NIVEIS[3].quorum` 3->1 (QD) e `linhagensDaTarefa`
// contando o executor tres vezes (QE) passavam na catraca e fechavam em `concluida` com UMA
// linhagem. Aqui cada declaracao abaixo tem o sha256 do SEU texto (CRLF->LF, comentarios
// internos incluidos), conferido no preflight. Reescrever um corpo reprova e NOMEIA a funcao.
// `CORPOS_SHA256` e o digesto da tabela inteira e, como `ANCORAS_SHA256`, esta repetido em
// `research/testes/catraca-normativa.test.js` (nivel 3): trocar um corpo passa a exigir o
// corpo, a tabela abaixo e o espelho no teste.
//
// O LIMITE, DITO SEM EUFEMISMO (medido em T-317, `research/tarefas/T-317/outbox/tabelas/quorum-e-laco-depois.tsv`, casos QG e LE): a tabela mora
// NESTE arquivo. Quem reescreve o corpo, recalcula a tabela e o espelho no teste num ato so
// ainda passa na catraca: o laco continua fechando por quorum (3 linhagens), e este quorum e
// cobrado pelo proprio `exigirQuorumNivel3`, cujo corpo e o que esta sendo reescrito. Isto
// guarda contra a edicao UNICA e contra a edicao parcial (so o corpo, so a tabela, tabela sem
// espelho), e torna a reescrita total visivel em tres arquivos; nao a impede. Tambem NAO guarda
// `conferir`, `digestoDosCorpos`, `janelaDe` e `normalizar` (quem confere): `OP-1037`. O extrator canonico trunca `function` com chaves em parametro padrao: `OP-1038`.
// Mais: a conferencia por texto de declaracao nao ve codigo que MUTA a funcao depois de
// declarada (`NIVEIS[3].quorum = 1;` no fim do arquivo); a conferencia viva de `NIVEIS` em
// `conferir` pega esse caso para o valor do quorum, e os testes de quorum (gate do preflight,
// `research:testes-quorum`) pegam o comportamento.
const CORPOS_GUARDADOS = [
  { arquivo: "research/ferramentas/tarefas.js", nomes: ["exigirQuorumNivel3", "exigirCatracaNivel3", "janelaNivel3", "arquivosNivel3Tocados", "fotografiaAncorados", "parsePares", "sha256", "raizAbsoluta"] },
  { arquivo: "research/ferramentas/catraca-normativa.js", nomes: ["NIVEIS", "ARQUIVOS_ANCORADOS", "LINHAGENS_QUE_SAO_PAPEL", "transicaoComPapel", "rotuloDe", "ehNomeDePapel", "linhagensDaTarefa", "noEscopo", "TESTES_QUORUM", "PADRAO_TESTE_PERDOADO", "conferirTestesQuorum"] },
  { arquivo: "research/ferramentas/gate-testes-quorum.js", nomes: ["conferirSaidaTap", "rodarGate", "rodarEImprimir"] },
];
const CORPOS_DIGESTOS = {
  "research/ferramentas/tarefas.js#exigirQuorumNivel3": "62e9439acbda0b12a450f3250b085b3d77621a0c14e4df8b7f9b89c0c7f8ffa2",
  "research/ferramentas/tarefas.js#exigirCatracaNivel3": "2f93b03ce49fd1440a003c1fa5cd715990e7f5532f34c93ffda115030e7dbca7",
  "research/ferramentas/tarefas.js#janelaNivel3": "a8fec2c55c260d568e4ad627393cc0ffcc3295bd5ae82b6ffd63a582e8cc7237",
  "research/ferramentas/tarefas.js#arquivosNivel3Tocados": "4c2f587c63a57eaab47604c52201aae1e0ae2b1a49799358fecdde3eed17e13a",
  "research/ferramentas/tarefas.js#fotografiaAncorados": "102041cc046aa8204bea16095c109f1947955681426d2f508365760718122571",
  "research/ferramentas/tarefas.js#parsePares": "c15e51b8658f6aa6bdd7abe71ec4fbb1bae2983a581e8566fdf617e0c4ab1fb0",
  "research/ferramentas/tarefas.js#sha256": "76732f50506d4d08d51075f2ce3eb41e0133cc8d7bb176bab980b7eb8ef6bc5f",
  "research/ferramentas/tarefas.js#raizAbsoluta": "373b0b82ce9e39d23a212991168a435f58bec2408244b598f65a10da9a0a24ad",
  "research/ferramentas/catraca-normativa.js#NIVEIS": "fbc12d562af5ba48be47b8fcd86096724b61716163b1fe0c22f406128555401b",
  "research/ferramentas/catraca-normativa.js#ARQUIVOS_ANCORADOS": "d207ffe8f0811260cf13ea2a18ebea81fd61723e84e5e5b97f8a9cd2bf8f7897",
  "research/ferramentas/catraca-normativa.js#LINHAGENS_QUE_SAO_PAPEL": "91e2d92d96832c1fb81240341f5c18aea3089047ae36c0a94b01afb548d910d5",
  "research/ferramentas/catraca-normativa.js#transicaoComPapel": "79f0494885d9b33dd2decf609f9339850fbf86345d6faf126e357d0fa76324a7",
  "research/ferramentas/catraca-normativa.js#rotuloDe": "af3dfaa04ec4bcb93a5da6c2488ded810d9e8bf7ad3119754b34918b0b940200",
  "research/ferramentas/catraca-normativa.js#ehNomeDePapel": "6a4920e2b22e004ea191a7b3cbae37563ce78ac388b4acdcfbc9be9acb262228",
  "research/ferramentas/catraca-normativa.js#linhagensDaTarefa": "63af3df5d4371129395544f22bb8185a955699243f0a2b22c83119e9ab5a4bac",
  "research/ferramentas/catraca-normativa.js#noEscopo": "b998cde45069a16f516b35f50f966e18a2ec4199372b48a7190b37708e72d2ec",
  "research/ferramentas/catraca-normativa.js#TESTES_QUORUM": "bdb81fc503e05d322570b5cee3eafb503a5077a5e21a3322b43efa2c76bdda0e",
  "research/ferramentas/catraca-normativa.js#PADRAO_TESTE_PERDOADO": "edeb50df496781419298c2f4c7db99e0aec7a560b08ee9a9fa62508d924913c0",
  "research/ferramentas/catraca-normativa.js#conferirTestesQuorum": "b5717e1571dbe5e617c4a6810ff1f6e1016145e38d3ae793837eda3d32f45012",
  "research/ferramentas/gate-testes-quorum.js#conferirSaidaTap": "ec308273d161df9dbacb660e2ccbec155a1b21f489b33d36ba28ab1b3965cedd",
  "research/ferramentas/gate-testes-quorum.js#rodarGate": "281ce618be2bb89a55c0582220cf5bbe34816ce8b821d0d45dfd2ec2e9ded7cf",
  "research/ferramentas/gate-testes-quorum.js#rodarEImprimir": "523f8f635fc33b8343cfadda6a2b5c923efcf943840e0ff018fee4289066bad9",
};
const CORPOS_SHA256 = "9d8fd17b19683e0ad598ff0f2f94682767809795c2e7be636e51aee143640a25";

// T-318 (OP-1040) — os testes de quorum que o gate de preflight TEM de ver executados, por nome
// completo e por arquivo. O gate velho (`research:testes-quorum`, filtro por nome) sai 0 com
// teste pulado e com teste que sumiu; o gate novo (`gate-testes-quorum.js`, TAP) exige cada
// nome desta lista executado e `ok`, e `conferirTestesQuorum` (aqui, sem rodar nada) exige que
// cada nome ainda esteja declarado UMA vez como `test("...")` e que o arquivo nao tenha
// skip/todo/only. A lista esta em CORPOS_GUARDADOS: tirar um nome muda o digesto, a tabela e o
// espelho no teste. Teste de quorum novo entra aqui, e entrar aqui e edicao de nivel 3.
// O LIMITE, DITO SEM EUFEMISMO (`research/tarefas/T-318/outbox/resultado.md`, secao 5): a lista
// mora neste arquivo. Quem reescreve o corpo, APAGA os testes que o seguram, tira os nomes desta
// lista e recalcula tabela e espelho num ato so passa; o quorum de 3 linhagens e o que o segura.
const TESTES_QUORUM = [
  { arquivo: "research/testes/catraca-normativa.test.js", nomes: [
    "T-177: o quorum conta so transicao que carrega papel, e a transicao pendente entra",
    "T-196 rota A: edicao real de AGENTS.md com mtime rebobinado por utimesSync nao dispensa o quorum de nivel 3",
    "T-196 rota B: edicao de nivel 3 na rodada 1, devolucao e reexecucao sem retocar nao dispensa o quorum",
    "T-196 nao-regressao: tarefa que nao toca arquivo ancorado continua fechando com uma linhagem pela CLI",
    "T-317 (a): exigirQuorumNivel3 devolvendo null na primeira linha reprova, com as duas ancoras de chamada de pe (QC/QF)",
    "T-317 (b): NIVEIS[3].quorum de 3 para 1 reprova (QD)",
    "T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)",
    "T-317 (d): ehNomeDePapel, transicaoComPapel, janelaNivel3 e arquivosNivel3Tocados tambem decidem o quorum, e noEscopo (que faria conferir sair vazio) tambem reprovam",
    "T-317 (e): segunda declaracao da mesma funcao (hoisting: a ultima vence em execucao) reprova",
    "T-317 (f): NIVEIS[3].quorum mudado EM EXECUCAO (depois da declaracao) reprova a conferencia viva",
    "T-317 (g): controle — edicao legitima fora dos corpos guardados (comentario e funcao nova em tarefas.js) continua passando",
    "T-317 (h): o digesto dos corpos bate com a arvore real e esta espelhado neste arquivo",
    "T-317 (i): o preflight roda os testes de quorum, e o filtro por nome ainda os seleciona",
    "T-317 (j): quorum atingido (3 rotulos) mas catraca reprovando a arvore: concluida recusa com CATRACA_N3_REPROVADA",
    "T-318 (a): test.skip, test.todo, test.only, {skip}, {todo} e t.skip() em teste de quorum reprovam na catraca (QI)",
    "T-318 (b): teste de quorum removido, renomeado ou com o arquivo ausente reprova e nomeia o teste",
    "T-318 (c): a lista de testes de quorum e a guardada, e a conferencia le a lista inteira numa arvore intacta (controle)",
    "T-318 (d): teste novo que o filtro do gate seleciona e a lista nao nomeia reprova (a lista nao envelhece calada)",
    "T-318 (e): conferirSaidaTap exige cada nome esperado executado, sem skip, todo, fail, cancelled e com a contagem",
    "T-318 (f): rodarGate executa node --test de verdade: pulado, ausente e verde (arquivos de teste de mentira)",
    "T-318 (g): o preflight chama o gate TAP (via research:superficies) e a catraca guarda a chamada, o corpo do gate e a lista",
  ] },
  { arquivo: "research/testes/linhagem-rotulo.test.js", nomes: [
    "DEC-014 (a): tres rotulos de subagente distintos nas tres transicoes com papel dao 3 linhagens",
    "DEC-014 (b): o mesmo rotulo em tres transicoes conta 1",
    "DEC-014 (c): nome de papel puro nao conta e aparece em nomeDePapel",
    "T-313 (d): `Crítico` com acento vai para nomeDePapel e nao conta",
    "T-313 (e): sub-critico vai para nomeDePapel e nao conta",
    "T-313 (f): sub-orq-a e orq-a contam 2 linhagens distintas",
    "T-313 (g): o mesmo rotulo com e sem acento conta 1",
    "T-314 (h): sub-sub-critico e sub- vao para nomeDePapel e nao contam; sub-sub-orq-a conta como linhagem propria",
  ] },
];

// `.skip`, `.todo` e `.only` em codigo (strings e comentarios mascarados), opcao `skip:`/`todo:`/`only:`
// e acesso por colchete ao `test`. E um filtro de texto, e o gate TAP e a segunda perna: um teste
// pulado por forma que este padrao nao ve (alias, condicao em tempo de execucao) aparece como
// `# SKIP` no TAP.
const PADRAO_TESTE_PERDOADO = /\b(?:test|it|describe|suite)\s*\.\s*(?:skip|todo|only)\b|\.\s*(?:skip|todo)\s*\(|\b(?:skip|todo|only)\s*:|\b(?:test|it|describe|suite)\s*\[/;

const sha256Texto = (texto) => crypto.createHash("sha256").update(texto, "utf8").digest("hex");

// Declaracao por nome, em codigo (comentario/string mascarados), contada: duas declaracoes do
// mesmo nome sao o contorno do hoisting — a ultima vence em execucao e o extrator acharia a
// primeira. A mascara de cada arquivo e calculada UMA vez por conferencia: mascarar um arquivo de
// 117 KB por nome e por passo custou ~592 ms por `conferir` (medido: `conferir(".")` 20 vezes).
function declaracoesDe(mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const padrao = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(|^(?:const|let|var)\\s+${n}\\s*=`, "gm");
  return [...mascara.matchAll(padrao)].length;
}

// O extrator canonico (`extrair-declaracao-js.js`) acha o `{` do corpo com `indexOf("{")` logo
// depois do nome, e para `function f(a, b = {}) {` casa o `{}` do parametro padrao: o texto
// extraido acaba em `b = {}` e o corpo NAO entra (medido em T-317 sobre `linhagensDaTarefa`:
// reescrever o corpo nao mudava o digesto; `OP-1038`). Para `function` esta busca pula primeiro a
// lista de parametros por parenteses e so entao casa as chaves; para `const|let|var` faz o mesmo
// que o extrator (ate o `;` de profundidade zero), sobre a mesma mascara.
function localizarDeclaracao(fonte, mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const f = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(`, "m").exec(mascara);
  if (!f) {
    const c = new RegExp(`^(?:const|let|var)\\s+${n}\\s*=`, "m").exec(mascara);
    if (!c) return null;
    let ch = 0, pa = 0, co = 0;
    for (let i = c.index + c[0].length; i < mascara.length; i += 1) {
      const x = mascara[i];
      if (x === "{") ch += 1; else if (x === "}") ch -= 1;
      else if (x === "(") pa += 1; else if (x === ")") pa -= 1;
      else if (x === "[") co += 1; else if (x === "]") co -= 1;
      if (x === ";" && ch === 0 && pa === 0 && co === 0) return { inicio: c.index, fim: i + 1, texto: fonte.slice(c.index, i + 1) };
    }
    return null;
  }
  let i = f.index + f[0].length, pa = 1;
  for (; i < mascara.length && pa > 0; i += 1) { if (mascara[i] === "(") pa += 1; else if (mascara[i] === ")") pa -= 1; }
  const abre = mascara.indexOf("{", i);
  if (pa !== 0 || abre < 0) return null;
  for (let k = abre, nivel = 0; k < mascara.length; k += 1) {
    if (mascara[k] === "{") nivel += 1;
    else if (mascara[k] === "}" && --nivel === 0) return { inicio: f.index, fim: k + 1, texto: fonte.slice(f.index, k + 1) };
  }
  return null;
}

// Le os corpos guardados de uma raiz e devolve, por declaracao, o sha256 do texto, mais os
// problemas estruturais (arquivo ausente, declaracao ausente ou duplicada). `digesto` e o sha256
// da tabela `arquivo#nome sha` na ordem de `CORPOS_GUARDADOS`.
function digestoDosCorpos(projectRoot) {
  const itens = [], problemas = [];
  for (const { arquivo, nomes } of CORPOS_GUARDADOS) {
    const alvo = path.join(projectRoot, arquivo);
    const fonte = fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n") : null;
    const mascara = fonte === null ? "" : mascararNaoCodigo(fonte);
    for (const nome of nomes) {
      const chave = `${arquivo}#${nome}`;
      if (fonte === null) { problemas.push({ chave, nome, motivo: `arquivo ${arquivo} ausente: o corpo de '${nome}' nao pode ser conferido` }); continue; }
      const quantas = declaracoesDe(mascara, nome);
      const achada = localizarDeclaracao(fonte, mascara, nome);
      if (quantas !== 1 || !achada) { problemas.push({ chave, nome, motivo: `'${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1) e ${achada ? "o extrator a achou" : "o extrator NAO a achou"}` }); continue; }
      itens.push({ chave, nome, sha: sha256Texto(achada.texto) });
    }
  }
  return { itens, problemas, digesto: sha256Texto(itens.map((i) => `${i.chave} ${i.sha}`).join("\n")) };
}

// Normalizacao deliberadamente estreita. Colapsa quebra de linha e espaco (a norma quebra
// linha no meio das frases) e remove crase e asterisco (enfase muda sem mudar o conteudo).
// NAO remove sublinhado — `originalidade_aprovada` e um identificador, e remove-lo faria a
// ancora do item 3 da lista fechada casar com texto que nao e ele.
// T-177: `<!-- ... -->` sai ANTES de qualquer comparacao. Envolver a ancora em comentario
// HTML mantinha o texto no arquivo e tirava a forca dele — a catraca via "presente" e o
// leitor via nada. Removido o comentario, a ancora some junto e a catraca reprova.
function normalizar(texto) {
  return String(texto).normalize("NFC").replace(/<!--[\s\S]*?-->/g, " ").replace(/[`*]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

// Comparacao de marcador ignora acento: "exceção", "excecao" e "EXCEÇÕES" sao o mesmo gesto.
// NAO reaproveita `normalizar` porque ancora e marcador medem coisas diferentes — a ancora
// tem de casar com o texto exato da norma, o marcador tem de casar apesar da grafia.
function semAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// A janela de uma secao markdown: do titulo ate o proximo titulo de nivel igual ou mais alto.
// Devolve `null` quando o titulo nao existe — e ai a secao inteira sumiu, que e a reprovacao
// mais grave possivel e nao um "passou por omissao".
function janelaDe(bruto, titulo) {
  const linhas = String(bruto).split("\n");
  const alvo = normalizar(titulo);
  const nivelDe = (l) => (l.match(/^(#{1,6})\s/) || [null, ""])[1].length;
  let inicio = -1, nivel = 0;
  for (let i = 0; i < linhas.length; i += 1) {
    if (normalizar(linhas[i]) === alvo) { inicio = i; nivel = nivelDe(linhas[i]) || 6; break; }
  }
  if (inicio < 0) return null;
  let fim = linhas.length;
  for (let i = inicio + 1; i < linhas.length; i += 1) {
    const n = nivelDe(linhas[i]);
    if (n && n <= nivel) { fim = i; break; }
  }
  return linhas.slice(inicio, fim).join("\n");
}

// Todas as ocorrencias de marcador de anulacao dentro de um texto de janela, ja descontadas
// as excecoes nomeadas. Trabalha sobre o texto BRUTO e devolve numero de linha, para que a
// varredura possa publicar ocorrencia por ocorrencia em vez de um total.
function marcadoresNaJanela(bruto, contexto = {}, excecoes = EXCECOES_MARCADOR) {
  const achados = [];
  const linhas = String(bruto).split("\n");
  for (let i = 0; i < linhas.length; i += 1) {
    const dobrada = semAcentos(linhas[i]);
    for (const marcador of MARCADORES_ANULACAO) {
      if (!dobrada.includes(marcador)) continue;
      const excecao = excecoes.find((e) => e.marcador === marcador && (!e.janela || e.janela === contexto.janela) && (!e.arquivo || e.arquivo === contexto.arquivo) && semAcentos(linhas[i]).includes(semAcentos(e.trecho)));
      achados.push({ marcador, linha: i + 1, texto: linhas[i].trim(), excecao: excecao ? excecao.id : null });
    }
  }
  return achados;
}

// Digest do conteudo semantico da lista de ancoras. Nao inclui `superficie` de proposito:
// renomear a rotulacao de superficie e cosmetico, trocar o TEXTO da ancora nao e.
function digestoDasAncoras(ancoras = ANCORAS) {
  const corpo = ancoras.map((a) => `${a.id} ${a.arquivo} ${a.texto} ${a.ocorrencias || 1} ${a.linhaInteira ? 1 : 0}`).join("\n");
  return crypto.createHash("sha256").update(corpo, "utf8").digest("hex");
}

// "Independente" = linhagem, e a definicao e mais estrita que a do script de `DEC-010` secao 4:
// alem de colapsar `sub-agente-N-x` em `agente-N`, colapsa QUALQUER `sub-<raiz>-<resto>` na
// raiz e reduz rotulos de rodada (`diretor-g`, `critico-m`, `saneamento-a`) ao primeiro
// segmento. O script de `DEC-010` e generoso de proposito — ele mede o teto —, e o teto nao
// pode ser medido pela mesma regra que concede o quorum.
// DEC-013, revisao critica: com um orquestrador e seus subagentes, nome de PAPEL como ator
// (`critico-x`, `integrador-y`, `diretor`) faria um orquestrador so valer varias linhagens, e o
// quorum de nivel 3 sairia de graca. Linhagem cujo nome e papel nao conta como independente.
// `agente` fica fora: `agente-a`, `agente-cientifico` ja colapsam numa linhagem so. `linhagemDe`
// continua devolvendo o nome; quem conta e `linhagensDaTarefa`.
// DEC-014 (T-312) reverte o item 4 de DEC-013: `linhagensDaTarefa` NAO colapsa mais por
// `linhagemDe`. Cada subagente independente, com rotulo proprio (`sub-orq-a`, `sub-orq-b`,
// `critico-T311-s1`), conta como UMA linhagem; o mesmo rotulo repetido conta 1. Continua sem contar
// o rotulo que e EXATAMENTE um elemento deste conjunto (`critico`, `diretor`): a linhagem e o
// rotulo do subagente, nao o papel. `linhagemDe` fica como esta (ha ancora de teste nela).
const LINHAGENS_QUE_SAO_PAPEL = new Set(["planejador", "curador", "diretor", "revisor", "critico", "integrador", "zelador", "executor", "arquiteto", "orquestrador", "dono"]);

// Colapsa o rotulo na raiz. Desde DEC-014 (T-312) quem conta linhagem em `linhagensDaTarefa` e o
// rotulo completo (`rotuloDe`); esta funcao segue exportada e coberta por teste, mas nao decide o quorum.
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^sub-/, "");
  const agente = r.match(/^(agente-\d+)/);
  if (agente) return agente[1];
  const primeiro = r.match(/^([a-z]+)/);
  return primeiro ? primeiro[1] : r;
}

// Conta as linhagens distintas que assinaram transicoes de uma tarefa. E a cobranca de RITO
// do nivel 3, e desde T-177 ela BLOQUEIA a transicao: `tarefas.js` chama esta funcao em
// `exigirQuorumNivel3` e recusa `concluida` abaixo de 3 linhagens com papel quando a entrega
// tocou arquivo guardado por ancora. Ate T-176 a funcao estava exportada e ninguem a chamava
// fora da CLI daqui — o quorum de nivel 3 era prosa, e a propria T-176 foi concluida-tentada
// com 1 linhagem com papel sem que nada barrasse (achado 1 de RC-T-176). O comentario anterior
// dizia "NAO bloqueia a transicao"; ficou falso no ato em que T-177 instalou a chamada.
//
// T-177, achado 2 de RC-T-176: contar QUALQUER transicao fazia o comando dizer ATINGIDO com
// tres montagens sucessivas e nenhum julgamento. `comPapel` conta so as tres transicoes que
// carregam papel — a que abriu `executando` (executor), a que fechou
// `em_revisao -> em_conformidade` (critico) e a que fechou `em_conformidade -> concluida`
// (integrador). `extras` existe porque a transicao que esta ACONTECENDO ainda nao tem evento
// no disco: quem cobra na hora precisa contar o proprio ator.
function transicaoComPapel(anterior, destino) {
  if (destino === "executando") return "executor";
  if (anterior === "em_revisao" && destino === "em_conformidade") return "critico";
  if (anterior === "em_conformidade" && destino === "concluida") return "integrador";
  return null;
}

// DEC-014: a linhagem de um ator e o rotulo completo, normalizado como `linhagemDe`: trim, minusculas e
// sem diacriticos (T-313, OP-1030: `Crítico` e `critico` sao o mesmo rotulo). O prefixo `sub-` NAO sai
// daqui: tirar `sub-` da chave colapsaria `sub-orq-a` e `orq-a` em uma linhagem, e DEC-014 quer os dois distintos.
const rotuloDe = (ator) => String(ator || "").trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
// So o filtro de nome de papel tira `sub-`: `sub-critico` e `sub-diretor` sao o papel com prefixo, nao um subagente com rotulo proprio.
// T-314 (OP-1031): tira TODAS as repeticoes de `sub-` iniciais; `sub-sub-critico` e papel, e o resto vazio (`sub-`) nao e subagente com rotulo proprio.
const ehNomeDePapel = (ator) => { const r = rotuloDe(ator), semSub = r.replace(/^(?:sub-)+/, ""); return LINHAGENS_QUE_SAO_PAPEL.has(r) || semSub === "" || LINHAGENS_QUE_SAO_PAPEL.has(semSub); };

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel && !ehNomeDePapel(ator)) (papeis[papel] = papeis[papel] || new Set()).add(rotuloDe(ator));
  };
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const fm = fs.readFileSync(path.join(dir, f), "utf8").split("\n---")[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== "tarefa.transicao") continue;
      const ator = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!ator) continue;
      registrar(ator, (fm.match(/^estado_anterior: (.+)$/m) || [])[1], (fm.match(/^estado_destino: (.+)$/m) || [])[1]);
    }
  }
  for (const e of opcoes.extras || []) if (e && e.ator) registrar(e.ator, e.estadoAnterior, e.estadoDestino);
  const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));
  const nomeDePapel = [...rotulos].filter((r) => ehNomeDePapel(r)).sort();
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), nomeDePapel, papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
}

function ocorrencias(agulha, palheiro) {
  if (!agulha) return 0;
  let n = 0, i = 0;
  for (;;) {
    const achou = palheiro.indexOf(agulha, i);
    if (achou < 0) return n;
    n += 1; i = achou + agulha.length;
  }
}

// O nucleo. Devolve `{ ok, faltando, conferidas }` e nao lanca: quem chama decide o que fazer
// com a lista. `projectRoot` e parametro para que a prova ANTES/DEPOIS possa rodar a MESMA
// funcao contra uma arvore afrouxada de mentira, sem tocar a arvore real.
// A raiz que a catraca guarda e a que CARREGA a catraca. `validar.js` roda tambem sobre
// raizes sinteticas de teste e sobre a copia que `migrar.js promoteEntity` monta para checar
// promocao, e nenhuma delas tem `AGENTS.md` — sem este porteiro a catraca reprovava toda
// promocao por "arquivo ausente", que e ruido e nao guarda (medido: 2 testes de `nucleo`
// quebraram na primeira versao). Nao e escapatoria: apagar este arquivo da raiz real faz o
// `require` de `validar.js` estourar, que e mais barulhento do que qualquer aviso.
//
// T-177, conserto 3. Decidir por "carrega a catraca" era circular: a raiz que NAO tem a
// catraca era exatamente a que ela nao guardava. Medido em 2026-09-09: a worktree viva
// `.claude/worktrees/classificar-linhagens` — copia do proprio repositorio, com `AGENTS.md`
// e `.git` — devolvia `ok=true, conferidas=0, escopo=fora` com ZERO edicoes. Agora a pergunta
// e "isto e copia do repositorio?": `AGENTS.md` OU `.git` (arquivo, em worktree, ou pasta).
// A raiz sintetica de teste continua FORA, que e o caso legitimo que o teste
// `raiz sintetica sem a catraca fica FORA do escopo` protege — ela nao tem nem um nem outro.
function noEscopo(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
}

// T-317: confere cada corpo guardado contra a tabela, a tabela contra `CORPOS_SHA256`, o
// digesto repetido no arquivo de teste e a conferencia VIVA do valor do quorum. Os ids comecam
// por `corpo-quorum` e o motivo nomeia a declaracao.
function conferirCorpos(projectRoot, faltando) {
  const ARQ = "research/ferramentas/catraca-normativa.js";
  const { itens, problemas, digesto } = digestoDosCorpos(projectRoot);
  for (const p of problemas) faltando.push({ id: `corpo-quorum:${p.nome}`, arquivo: p.chave.split("#")[0], motivo: p.motivo });
  for (const i of itens) {
    const esperado = CORPOS_DIGESTOS[i.chave];
    if (esperado !== i.sha) faltando.push({ id: `corpo-quorum:${i.nome}`, arquivo: i.chave.split("#")[0], motivo: `o corpo de '${i.nome}' mudou: sha256 ${i.sha} e CORPOS_DIGESTOS declara ${esperado || "nada"}. Reescrever quem decide o quorum de nivel 3 exige atualizar a tabela e o espelho no teste (tres linhagens)` });
  }
  if (!problemas.length && digesto !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela", arquivo: ARQ, motivo: `o digesto dos corpos lidos e ${digesto} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // A tabela declarada tem de cobrir exatamente os itens de CORPOS_GUARDADOS: tirar um nome da lista
  // ou uma linha da tabela muda o digesto da tabela.
  const chaves = CORPOS_GUARDADOS.flatMap((c) => c.nomes.map((n) => `${c.arquivo}#${n}`));
  const tabela = chaves.map((k) => `${k} ${CORPOS_DIGESTOS[k] || "ausente"}`).join("\n");
  if (sha256Texto(tabela) !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela-declarada", arquivo: ARQ, motivo: `a tabela CORPOS_DIGESTOS tem digesto ${sha256Texto(tabela)} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // Conferencia viva: o valor que o processo vai USAR. Pega a mutacao depois da declaracao.
  if (!NIVEIS[3] || NIVEIS[3].quorum < 3) faltando.push({ id: "corpo-quorum-vivo", arquivo: ARQ, motivo: `NIVEIS[3].quorum vale ${NIVEIS[3] && NIVEIS[3].quorum} em execucao e o nivel 3 exige 3 linhagens (DEC-010)` });
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (fs.existsSync(testeCatraca) && !fs.readFileSync(testeCatraca, "utf8").includes(CORPOS_SHA256)) {
    faltando.push({ id: "corpo-quorum-espelho", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete CORPOS_SHA256 (${CORPOS_SHA256}): o digesto dos corpos deixou de ter segunda copia guardada` });
  }
}

// T-318: a conferencia ESTATICA dos testes de quorum, sem rodar nada (roda em `conferir`, ou seja
// no preflight e em `concluida` quando a entrega tocou nivel 3). Cada nome de TESTES_QUORUM tem de
// estar declarado UMA vez como `test("nome"` no arquivo; o arquivo nao pode ter skip/todo/only em
// codigo; e todo teste que o filtro de package.json seleciona tem de estar na lista (a lista nao
// envelhece calada). Devolve quantos nomes conferiu.
function conferirTestesQuorum(projectRoot, faltando) {
  let conferidos = 0;
  const declarados = new Set();
  const naLista = new Set(TESTES_QUORUM.flatMap((x) => x.nomes));
  for (const { arquivo, nomes } of TESTES_QUORUM) {
    const alvo = path.join(projectRoot, arquivo);
    if (!fs.existsSync(alvo)) { faltando.push({ id: "testes-quorum:arquivo", arquivo, motivo: `arquivo de teste de quorum ausente: os ${nomes.length} testes da lista (${nomes[0]} ...) nao existem` }); continue; }
    const fonte = fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n");
    const perdoado = PADRAO_TESTE_PERDOADO.exec(mascararNaoCodigo(fonte));
    if (perdoado) faltando.push({ id: "testes-quorum:perdoado", arquivo, motivo: `'${perdoado[0]}' em codigo: teste pulado, adiado ou exclusivo sai do gate de quorum sem ficar vermelho` });
    for (const m of fonte.matchAll(/^test\("([^"]+)"/gm)) declarados.add(m[1]);
    for (const nome of nomes) {
      const literal = JSON.stringify(nome).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const quantas = [...fonte.matchAll(new RegExp(`^test\\(${literal}`, "gm"))].length;
      if (quantas !== 1) faltando.push({ id: "testes-quorum:ausente", arquivo, motivo: `o teste de quorum '${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1): removido, renomeado ou duplicado` });
      else conferidos += 1;
    }
  }
  const pkgPath = path.join(projectRoot, "package.json");
  if (fs.existsSync(pkgPath)) {
    let cmd = "";
    try { cmd = (JSON.parse(fs.readFileSync(pkgPath, "utf8")).scripts || {})["research:testes-quorum"] || ""; } catch { cmd = ""; }
    const padrao = (cmd.match(/--test-name-pattern="([^"]+)"/) || [])[1];
    if (padrao) {
      const re = new RegExp(padrao);
      for (const nome of declarados) if (re.test(nome) && !naLista.has(nome)) faltando.push({ id: "testes-quorum:fora-da-lista", arquivo: "package.json", motivo: `o filtro de research:testes-quorum seleciona '${nome}' e TESTES_QUORUM nao o nomeia: teste de quorum fora da lista nao e cobrado` });
    }
  }
  return conferidos;
}

function conferir(projectRoot) {
  const faltando = [];
  // T-317: a conferencia dos corpos vem ANTES de `noEscopo` e nao depende dele. Reescrever
  // `noEscopo` para devolver `false` fazia `conferir` sair com `ok: true` e zero conferencias,
  // e o digesto do corpo de `noEscopo` nunca seria lido. A pergunta "e copia do repositorio"
  // e refeita aqui sem chamar a funcao guardada.
  const copiaDoRepositorio = fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
  if (copiaDoRepositorio) conferirCorpos(projectRoot, faltando);
  const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;
  if (!noEscopo(projectRoot)) return { ok: faltando.length === 0, faltando, conferidas: 0, escopo: "fora", testesQuorumConferidos };
  if (ANCORAS.length < ANCORAS_MINIMAS) {
    faltando.push({ id: "invariante-contagem", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a lista tem ${ANCORAS.length} ancoras e ANCORAS_MINIMAS exige ${ANCORAS_MINIMAS}` });
  }
  const cobertos = new Set(ANCORAS.map((a) => a.arquivo));
  for (const arquivo of ARQUIVOS_N3) {
    if (!cobertos.has(arquivo)) faltando.push({ id: "invariante-cobertura", arquivo, motivo: "arquivo de nivel 3 sem nenhuma ancora" });
  }
  // T-177: as duas invariantes da propria lista. Sem elas, rebaixar as 26 ancoras a tokens
  // inocuos deixava `ANCORAS.length` e `ANCORAS_MINIMAS` intactos e a catraca aprovava.
  for (const a of ANCORAS) {
    if (normalizar(a.texto).length < TAMANHO_MINIMO_ANCORA) {
      faltando.push({ id: "invariante-tamanho", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a ancora '${a.id}' tem texto de ${normalizar(a.texto).length} caracteres normalizados e o minimo e ${TAMANHO_MINIMO_ANCORA}: ancora curta nao ancora nada` });
    }
  }
  const digestoAtual = digestoDasAncoras();
  if (digestoAtual !== ANCORAS_SHA256) {
    faltando.push({ id: "invariante-digesto", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `o digesto da lista de ancoras e ${digestoAtual} e ANCORAS_SHA256 declara ${ANCORAS_SHA256}` });
  }
  // O digesto e repetido no arquivo de teste, que tambem e de nivel 3: trocar os textos das
  // ancoras passa a exigir DOIS arquivos guardados, e nao um.
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (!fs.existsSync(testeCatraca)) faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: "arquivo de nivel 3 ausente: nao ha onde conferir o digesto espelhado" });
  else if (!fs.readFileSync(testeCatraca, "utf8").includes(ANCORAS_SHA256)) {
    faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete ANCORAS_SHA256 (${ANCORAS_SHA256}); o digesto da lista deixou de ter segunda copia guardada` });
  }

  const cache = new Map();
  const janelasConferidas = new Set();
  for (const ancora of ANCORAS) {
    if (!cache.has(ancora.arquivo)) {
      const alvo = path.join(projectRoot, ancora.arquivo);
      cache.set(ancora.arquivo, fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8") : null);
    }
    const bruto = cache.get(ancora.arquivo);
    if (bruto === null) { faltando.push({ id: ancora.id, arquivo: ancora.arquivo, motivo: "arquivo de nivel 3 ausente" }); continue; }

    // T-177, conserto 1: a ancora vale DENTRO da janela da secao. Superficie sem janela
    // declarada (o proprio mecanismo, que e codigo) continua valendo no arquivo inteiro.
    const janela = JANELAS[ancora.superficie];
    let escopoTexto = bruto;
    if (janela) {
      const recorte = janelaDe(bruto, janela.titulo);
      if (recorte === null) {
        faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `a secao '${janela.titulo}' nao existe no arquivo: a janela inteira sumiu`, texto: ancora.texto });
        continue;
      }
      escopoTexto = recorte;
      // Marcadores de anulacao, uma vez por janela e nao uma vez por ancora.
      if (!janelasConferidas.has(ancora.superficie)) {
        janelasConferidas.add(ancora.superficie);
        for (const m of marcadoresNaJanela(recorte, { arquivo: ancora.arquivo, janela: ancora.superficie })) {
          if (m.excecao) continue;
          faltando.push({ id: `marcador-anulacao:${ancora.superficie}`, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `marcador de anulacao '${m.marcador}' dentro da janela, linha ${m.linha} da secao: ${m.texto.slice(0, 120)}`, texto: m.texto });
        }
      }
    }

    // T-177, conserto 2 do achado 1: ponto de chamada e LINHA INTEIRA. `// chamada(...)` e
    // `if (env) chamada(...)` preservam o substring e deixam de preservar a linha.
    if (ancora.linhaInteira) {
      const alvoNorm = normalizar(ancora.texto);
      const casou = escopoTexto.split("\n").filter((l) => normalizar(l) === alvoNorm).length;
      const minimo = ancora.ocorrencias || 1;
      if (casou < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora de linha inteira presente ${casou}x, exigido ${minimo}x (substring nao basta: comentar ou condicionar a linha reprova)`, texto: ancora.texto });
      continue;
    }

    const minimo = ancora.ocorrencias || 1;
    const achadas = ocorrencias(normalizar(ancora.texto), normalizar(escopoTexto));
    if (achadas < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora presente ${achadas}x${janela ? " na janela da secao" : ""}, exigido ${minimo}x`, texto: ancora.texto });
  }
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length, testesQuorumConferidos };
}

// Adaptador para `validar.js`: empurra cada ancora perdida como erro. A mensagem cita a
// superficie e o motivo, porque quem le a saida precisa saber QUAL clausula sumiu.
function conferirCatraca(projectRoot, issues) {
  const resultado = conferir(projectRoot);
  for (const f of resultado.faltando) {
    issues.push(`${f.arquivo}: catraca de norma (T-176, nivel 3) reprovou '${f.id}'${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`);
  }
  return resultado;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const comando = argv[0];
  const flag = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const raiz = path.resolve(flag("root") || path.resolve(__dirname, "..", ".."));
  if (comando === "quorum") {
    const id = flag("id");
    if (!id) { console.error("Uso: catraca-normativa.js quorum --id T-XXX [--root <projectRoot>]"); process.exitCode = 2; }
    else {
      const todas = linhagensDaTarefa(raiz, id);
      const comPapel = linhagensDaTarefa(raiz, id, { comPapel: true });
      const exigido = NIVEIS[3].quorum;
      console.log(`${id}: rotulos=${todas.rotulos.length} [${todas.rotulos.join(" | ")}] (TODAS as transicoes; nao e o quorum)`);
      console.log(`${id}: linhagens com papel=${comPapel.linhagens.length} [${comPapel.linhagens.join(" | ")}]`);
      for (const papel of ["executor", "critico", "integrador"]) {
        console.log(`${id}:   ${papel}: ${comPapel.papeis[papel] ? comPapel.papeis[papel].join(" | ") : "AUSENTE"}`);
      }
      const ok = comPapel.linhagens.length >= exigido;
      console.log(`${id}: quorum nivel 3 = ${exigido} ${NIVEIS[3].unidade} com papel -> ${ok ? "ATINGIDO" : "NAO ATINGIDO"}`);
      if (!ok) process.exitCode = 1;
    }
  } else if (comando === "conferir" || comando === undefined) {
    const r = conferir(raiz);
    if (r.ok) console.log(`[CATRACA] PASSOU: ${r.conferidas} ancoras de nivel 3 intactas em ${ARQUIVOS_N3.length} arquivos (raiz: ${raiz})`);
    else {
      console.error(`[CATRACA] REPROVOU (${r.faltando.length} ancora(s) removida(s) ou enfraquecida(s)) — raiz: ${raiz}`);
      r.faltando.forEach((f) => console.error(`- ${f.arquivo}: ${f.id}${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`));
      process.exitCode = 1;
    }
  } else {
    console.error("Uso: catraca-normativa.js conferir|quorum");
    process.exitCode = 2;
  }
}

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, CORPOS_DIGESTOS, CORPOS_GUARDADOS, CORPOS_SHA256, EXCECOES_MARCADOR, JANELAS, LINHAGENS_QUE_SAO_PAPEL, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, TESTES_QUORUM, conferir, conferirTestesQuorum, conferirCatraca, digestoDasAncoras, digestoDosCorpos, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };
