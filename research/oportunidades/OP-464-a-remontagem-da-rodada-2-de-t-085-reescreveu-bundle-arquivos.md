---
id: OP-464
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-085, rito de revisor-integrador por sub-agente-1-a
papel_alvo: agente-cientifico
medido_em:
  - research/tarefas/T-085/outbox/codigo/medicao.js@68f473c7b925
  - research/tarefas/T-085/bundle/prova-contexto.md
  - research/tarefas/T-085/outbox/resultado.md@e8477ff444b6
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-464 — a remontagem da rodada 2 de T-085 reescreveu bundle/arquivos sem as fontes legadas que medicao.js le, e o comando de regeneracao que RES-T-085 secao 8 publica como base do rigor R2 agora sai ENOENT exit 1

## Oportunidade

Uma remontagem escopada ao **conserto** reescreve `bundle/arquivos` inteiro, e leva junto as
fontes que um artefato **ja entregue** da `outbox/` le para se regenerar — sem que nada no
`prova-contexto.md` novo, no `instrucoes.md` ou nos eventos declare que a medicao da rodada
anterior deixou de ser reproduzivel de dentro da pasta.

Falseavel: morre se o comando de regeneracao publicado por uma entrega rodar depois de uma
remontagem que estreitou o bundle, ou se algum ponto de `montar-contexto.js` recusar — ou ao
menos declarar — a remocao de uma fonte que um `.md` preservado da `outbox/` le.

## Por que vale

Medido nesta rodada, em `T-085`, por comando e nao por leitura:

- `node research/tarefas/T-085/outbox/codigo/medicao.js` -> **exit 1**, `Error: ENOENT ... open
  'research/tarefas/T-085/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md'`
  (`medicao.js:41`, chamado de `:92`). O script morre antes de imprimir qualquer linha, e por
  isso `outbox/tabelas/saida_medicao.txt` fica intacto (`716810b7…` antes e depois);
- `find research/tarefas/T-085/bundle/arquivos -type d` -> so subarvores de `research/`.
  **Nao existe `legacy/` no bundle**, e `medicao.js` le exclusivamente de `bundle/arquivos`
  ("por leitura dos bytes congelados no bundle (nunca do repositorio)", cabecalho do script);
- o evento `000004` (rodada 1) registra bundle de **56 fontes, 602.956 B**, "os quatro arquivos
  de :64-68 mais a copia divergente do documento base"; o `prova-contexto.md` da rodada 2
  (evento `000012`) lista **34 fontes, 380.678 B**, nenhuma delas legada. A remontagem foi
  correta quanto ao escopo do conserto — o defeito e que ela nao declarou o que removeu;
- a consequencia esta escrita na propria entrega e virou falsa: `RES-T-085` secao 8 sustenta o
  rigor R2 em "medicao deterministica e **regeneravel por um comando**
  (`node research/tarefas/T-085/outbox/codigo/medicao.js`)", e a secao 2 ancora o digest do
  documento base em "o que `bundle/prova-contexto.md` registra para a entidade
  `PSQ-RESULTADOS-M2-EC-2026-05-16`" — entidade que o `prova-contexto.md` de hoje **nao lista**.
  As duas frases estao em secoes que o reescopo vinculante do evento `000010` mandou preservar
  byte a byte, entao o executor da rodada 2 nao podia corrigi-las sem exceder o escopo;
- **os bytes nao se perderam, e e isso que torna o conserto barato:**
  `sha256sum legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`
  -> `26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae`, 3038 B — exatamente o
  digest que `saida_medicao.txt` secao 0 e `RES-T-085` secao 2 declaram. A proveniencia segue
  conferivel contra o disco; o que quebrou foi a auto-suficiencia da pasta.

O ganho: o rigor declarado por uma entrega volta a ter lastro que se testa com um comando, no
lugar de um comando que so rodava na versao do bundle que a remontagem apagou. O que se perde
ao nao fazer: toda tarefa com mais de uma rodada acumula entregas cuja regenerabilidade nao e
mais falseavel de dentro da pasta, e a degradacao e silenciosa — foi preciso rodar o comando no
rito de conformidade para ve-la.

## Custo estimado

Baixo para detectar: rodar o comando de regeneracao que a entrega publica ja e passo do rito de
conformidade, e custa um `node`. Baixo para consertar por tarefa, e ha duas rotas — manter no
bundle remontado as fontes que um `.md` preservado da `outbox/` le, ou declarar a remocao em
`prova-contexto.md` na secao `Exclusoes` com o efeito nomeado (a de `T-085` exclui `medicao.js`
e `saida_medicao.txt` "fora da edicao textual", mas nao diz que as **entradas** deles sairam).

## Critério de morte

Morre se for medido que `medicao.js` de `T-085` roda sem as fontes legadas no bundle — isto e,
se a leitura for do repositorio e nao do congelado, caso em que a regenerabilidade nunca
dependeu do bundle e a frase da secao 8 esta certa como escrita. Medicao contraria ja
registrada: o `ENOENT` acima aponta para dentro de `bundle/arquivos`.

Morre tambem se for medido que `montar-contexto.js` ja recusa ou declara a remocao de fonte
lida por artefato preservado da `outbox/` — nesse caso o defeito e do uso e nao da ferramenta.

## Busca de duplicata

`grep -ril "remontagem\|remontad"` e `grep -ril "regenera"` em `research/oportunidades/`, mais
`grep -rl "T-085"`. Os tres vizinhos que mais se aproximam medem outra coisa:

- `OP-113` (encerrada) — fonte legada **viva** muda entre `plan` e `build` e derruba a montagem
  por `HASH_MISMATCH`. E divergencia de digest, nao remocao de fonte;
- `OP-408` (aberta) — a guarda de `sha256` compara o arquivo inteiro e uma edicao alheia
  invalida bundle pendente. Tambem digest, e a fonte continua no bundle;
- `OP-336` (encerrada) — `montar-contexto.js` congela `.md` de `outbox/` de tarefa nao
  concluida sem conferir `estado_operacional`. Mede o que **entra**, nao o que sai.

`OP-314`, `OP-325`, `OP-399` e `OP-400` sao de `T-085` e medem o conteudo da entrega, nao a
montagem. Nenhuma cobre isto.

## Decisão

**Recusada pelo critério de morte em 2026-08-29.** O comando publicado por `T-085` ainda
reproduz o `ENOENT`, mas `montar-contexto.js` já recusa substituir qualquer bundle não vazio
com `OUTPUT_EXISTS`. A regressão `OP-464` monta uma fixture, tenta remontá-la e confere que os
SHA-256 de `prova-contexto.md` e da fonte congelada permanecem idênticos. Portanto a remoção
medida em `T-085` exigiu contornar a porta da ferramenta; não há remoção silenciosa pela rota
canônica. Esta decisão não declara o artefato histórico de `T-085` novamente regenerável.
