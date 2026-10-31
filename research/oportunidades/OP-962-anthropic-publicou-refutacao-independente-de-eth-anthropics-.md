---
id: OP-962
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: dono (chat 2026-10-29) + busca do arquiteto
papel_alvo: planejador
criado_em: 2026-10-29
atualizado_em: 2026-10-31
---

# OP-962 — Anthropic publicou refutacao independente de ETH (anthropics/formal-math@16a5ce41 eth/): #k-CNF em 2^O(n loglog n/sqrt(log n)), Lean com 2 kernels; complementa a 378 da OpenAI e a Nota 2 do Objetivo 7

## Oportunidade

Uma tarefa le a fonte primaria da Anthropic (README e `MainResults.lean` em https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth, Apache-2.0; paper.pdf na mesma pasta) e diz, por afirmacao, se ela confirma, amplia ou contradiz o que T-276 registrou a partir da 378 da OpenAI. [LIDO - README completo, por curl em 2026-10-29]: o README declara 3-SAT em 2^o(n), contagem #3-SAT em 2^O(n log log n / sqrt(log n)), `MainTheorem` como algoritmo de contagem para k-CNF, prova Lean que depende so de propext, Classical.choice e Quot.sound, e checagem por Comparator com um segundo kernel (`nanoda`); diz tambem que nenhuma maquina confere se `MainResults.lean` diz o que o paper diz (Apendice E lista as diferencas). [LIDO - fonte secundaria, cellcog.ai, nao o paper]: o paper diria que o resultado implica O(2^(dn)) para todo d>0 para Clique, Independent Set, Vertex Cover e Dominating Set, e refuta SETH; isso NAO foi lido no paper.

## Por que vale

Para o Objetivo 7 (clique maximo polinomial), a Nota 2 de `research/objetivos/OBJETIVOS.md` deriva clique em 2^{o(v)} condicional a 378 e a um circuito de limiar nao lido. Se o paper da Anthropic declara a implicacao para Clique direto, a derivacao deixa de depender do circuito nao lido e ganha segunda fonte independente. Continua subexponencial e nao polinomial: nao muda o status do Objetivo 7. Dois grupos chegando ao mesmo resultado independentemente nao e verificacao: Williams, Impagliazzo e Paturi organizam revisao externa, ainda sem resultado (fonte secundaria).

## Custo estimado

Uma tarefa de leitura: copiar verbatim para `fontes-tNNN/` (README, MainResults.lean, LICENSE, NOTICE, paper.pdf), ler o paper na secao da implicacao para Clique e o Apendice E. Compilar o Lean e opcional e caro (README: cerca de 8 min em 24 vCPUs e 7 GB).

## Critério de morte

Morre se o paper (corpo lido, nao abstract) nao enunciar implicacao para Clique e se `MainTheorem` nao cobrir k-CNF com k>3 no Lean; nesse caso nada muda na Nota 2.

REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim). Razao, pela pergunta 1 do papel: o original e uma conjuncao (sem implicacao para Clique E sem cobertura de k>3), e a propria oportunidade registra [LIDO - README completo, por curl em 2026-10-29, relato do arquiteto em "Oportunidade"] que o README declara `MainTheorem` como algoritmo de contagem para k-CNF; se isso for verdade o segundo termo e falso e a conjuncao nunca dispara, isto e, a tarefa nasceria sem morte possivel no dominio declarado. PRE-REGISTRO: a tarefa FALHA (resultado valido: "nada muda na Nota 2") se o corpo do paper, lido nas secoes que enunciam consequencias para problemas de grafo e no Apendice E, NAO enunciar a implicacao para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com a reducao explicita para Clique) como teorema, corolario ou proposicao numerada, com a reducao e o expoente declarados. Cobertura de k>3 no Lean e medida descritiva do resultado, nao gatilho. Se o corpo do `paper.pdf` nao puder ser lido (PDF nao extraivel, download falho, copia que nao confere com o sha256 do sidecar), a tarefa NAO conta isso como morte nem conclui nada sobre ausencia: entrega o que leu, declara a profundidade por afirmacao (`[LIDO - ...]`, AGENTS.md 2.11) e registra o vao de literatura pelo protocolo de oportunidades. Reforco: afirmacao de ausencia ("o paper nao trata Clique") so vale com o corpo lido e com motor, denominador e controle positivo (AGENTS.md 2.10); abstract nao sustenta nenhuma.

## Busca de duplicata

`grep -rl "formal-math" research` e `grep -rl "anthropics/" research/oportunidades`: rodar na triagem; o arquiteto nao conferiu com controle positivo.

Planejador-OP962-964-s1, 2026-10-31. Motor: `node research/ferramentas/busca-literal.js buscar --termo "formal-math" --termo "anthropics/" --termo "16a5ce41" --termo "OP-962" --em research/oportunidades --em research/objetivos --em research/zeladoria --ignorar-caso` (motor `rg-harness`, ripgrep 14.1.1; paridade bidirecional nao aferida), sem `grep -i -F`. Denominador: 2144 arquivos varridos, 0 ilegiveis. Controle positivo: "OP-962" reencontrada em `OP-962`, `OP-963`, `OP-964` e `RESERVAS.jsonl`. Achados: "formal-math", "anthropics/" e "16a5ce41" casam so em `OP-962` (11 hits antes desta edicao, 15 depois, que acrescentou estes termos ao proprio texto; o conjunto de arquivos com hit e o mesmo nas duas medidas); nenhuma outra OP, nota de objetivo ou item de zeladoria cita a fonte. Segunda varredura sobre os `tarefa.md` de `research/tarefas/T-*` (281 arquivos, 0 ilegiveis, via `--arquivo`): "formal-math", "anthropics/", "16a5ce41", "OP-962" e "OP-952" com 0 hits; controle positivo na mesma consulta: "ETH" reencontrado em `T-270` e `T-276` (4 hits cada). Vizinha lida: OP-952 (registro, `encerrada`), origem de T-276 e da Nota 2; nao e duplicata, e a base da comparacao. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-31 por `planejador-OP962-964-s1`.** Encaminhada para `T-282`.


**aceita** — planejador-OP962-964-s1, 2026-10-31, por ordem do dono no chat ("pode seguir com OP-963, OP-964 e OP-962"). Criterio: pesquisa com artefato produzivel (a fonte tem commit fixado `16a5ce41304fcdaea4e0be7c132e1c361dc26da5`, licenca Apache-2.0 e o arquiteto a leu por `curl` em 2026-10-29, relato da propria OP), criterio de morte reformulado e mensuravel, nao duplicata (acima), cabe num ciclo (copia verbatim, sidecars, leitura do corpo em duas partes, comparacao com RES-T-276). Motivo: a Nota 2 do Objetivo 7 diz que a derivacao para clique depende de um circuito de limiar nao lido e da correcao da 378; uma segunda fonte que enuncie a implicacao para Clique no corpo mudaria o que a nota pode dizer, e uma que nao a enuncie fecha a rota com a leitura que RES-T-276 nao teve sobre esta fonte. Limites declarados: a OP nao afirma que as duas fontes sao independentes no sentido de verificacao (ela mesma diz que nao); a tarefa so relata o que o paper diz sobre sua relacao com a 378 e nao aufere independencia. Compilar o Lean fica fora do contrato. Mudanca em `research/objetivos/OBJETIVOS.md`: so nota datada proposta na outbox e aplicada pelo `revisor-integrador` depois de parecer de merito (`FONTES-E-ESCRITA.md` secao 9), nunca no bloco do dono.
