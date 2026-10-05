---
id: RC-T-127-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-127
ator: agente-2
severidade: maior
estado: aberta
origem: T-127
criado_em: 2026-10-05T16:37:35-03:00
atualizado_em: 2026-10-05T16:37:35-03:00
---

# RC-T-127-r2 — T-127 r2: os 5 dossies, as 2 pendencias e N5 reproduzem, mas o 'teste que falta' de secoes 5, 6 e 9 (refazer AUD-REGISTRY-79 depois de 329f324e) ja foi feito para os claims com status sustentado por T-173 (concluida, censo de 2026-09-08), fonte omitida do bundle sem linha de exclusao

Parecer de merito da reentrega de `T-127` (`outbox/resultado.md`, `atualizado_em: 2026-10-05`,
ator `agente-4`), emitido por `agente-2` como `revisor-critico`. Declaracao de interesse: o
`agente-2` executou `T-173`, cuja entrega e a fonte do achado 1 abaixo; o achado se sustenta
por comando sobre arquivos do disco, nao por memoria de quem a executou.

## Contrato e execução

**Prometido (evento `000010`, quatro itens):** (1) os 5 dossies ficam como estao, com
`compare-claim` reexecutado; (2) C-083 e C-044 pendentes com o motivo correto, sem "ausente do
disco"; (3) responder aos achados 2, 3 e 4 de `RC-T-127`; (4) declarar o destino de
`research/evidencias/brain/C-020/`.

**Medido por mim nesta rodada (comandos com saida em
`scratchpad/agente-2-T-127/cc-C-0XX.json`):**

- `node research/ferramentas/migrar.js compare-claim --claim <C>` para C-043, C-092, C-093,
  C-094, C-112: os cinco devolvem exit 0, `"ok":true`, `"phase":"preparada"`, `"issues":[]`;
- `tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum`: os cinco digests batem
  com a tabela da secao 1 da entrega (`3762ff17…`, `61998ba7…`, `8207e83d…`, `66108f50…`,
  `68cf2a17…`);
- `sha256sum outbox/tabelas/compare-claim.json` = `5f9fbfd0…3179` e
  `sha256sum outbox/tabelas/classificacao-derivada-preregistro-2026-09-06.tsv` = `42b2018e…1271`,
  como a entrega declara;
- `diff` do pre-registro contra `classificacao-derivada.tsv` (colunas 1 a 6, CR removido): unica
  diferenca e a coluna `preparar` de C-020; a coluna 7 muda so em C-020, C-044, C-083. Nenhum
  valor de classificacao mudou, como a secao 5 diz;
- `grep -c "^| C-[0-9]" research/migracao/propriedade.md` = 75; C-043, C-092, C-093, C-094, C-112
  nas linhas 701 a 705; `grep -c "C-020"` sobre o mesmo arquivo = 0 (achado 4 de `RC-T-127` e
  nota N2 conferem);
- **N5:** `git log --diff-filter=A -- fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`
  devolve `e11181c3 2026-08-26`; o arquivo existe (4557 bytes) e a linha 244 de `propriedade.md`
  o declara como `PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15`, fase `validada`. A correcao da
  N5 procede. (Ha uma segunda copia, em `fontes-legadas/labs/curvas_elipticas_schoof/resultados/`,
  pelo `find fontes-legadas -name resultados_np_cm_transition_2026-05-15.md`; irrelevante para
  as cinco classificacoes.)
- **N4:** `git ls-tree -r --name-only 329f324e^` contem
  `legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`,
  `legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`,
  `.../16_kummer_cumulative_valuation.py` e os tres caminhos de P-015 citados para C-044;
- `T-193` esta `estado_operacional: bloqueada` e `OP-768` esta `estado: aceita` (grep nos dois
  arquivos), como a N6 diz;
- `npm run research:preflight`: `[RESEARCH] PASSOU: 7166 documentos, 7166 IDs`.

**Lacuna:** nenhuma nos quatro itens do evento `000010`. A lacuna esta numa afirmacao lateral
(achado 1).

## Achados

### 1. `maior` — o "teste que falta" ja foi feito para os claims sustentados, por uma fonte que o bundle omite sem linha de exclusao (perguntas 9 e 10)

A secao 5 (resposta ao achado 3 de `RC-T-127`) diz: *"O que falta e refaze-lo depois de
`329f324e`"*, separando presente no working tree, presente so em `329f324e^` e ausente do
historico; a secao 6 fecha a hipotese com *"O teste que distingue e o refazer de
`AUD-REGISTRY-79`"*; a secao 9 lista *"`AUD-REGISTRY-79` refeita"* como frente candidata.

Esse teste existe. `T-173` (`estado_operacional: concluida`, grep em
`research/tarefas/T-173/tarefa.md`) entregou em 2026-09-08
`outbox/censo-citacoes-registry/censo.csv`, com as categorias `presente`,
`ausente_recuperavel_do_git` e `ausente_irrecuperavel` sobre as 72 linhas de claim sustentadas
do `REGISTRY` (`cut -d, -f4 censo.csv | sort | uniq -c`: 12 presente, 48 recuperavel, 9
irrecuperavel). Para os claims desta tarefa, `grep -E "^C-(020|043|044|083|092|093|094|112)"
censo.csv` devolve: C-020 (o `.cpp` recuperavel, o `resultados_..._2026-05-15.md` **presente**
em `fontes-legadas/`), C-043 (`auditoria_r_crivo.cpp` recuperavel), C-083
(`CONJECTURA_REPULSAO_FORMAL.md` recuperavel), C-112 (`TEOREMA_COMPLETUDE.md` recuperavel,
`T-011-c-097.md` presente). Ou seja, o censo ja tinha a N5 em 2026-09-08. C-092, C-093 e C-094
(🟡) nao aparecem no CSV, e C-044 nao cita caminho: para esses quatro o "falta" continua valendo.

`grep -rn "T-173"` sobre `research/tarefas/T-127/outbox/` e `bundle/*.md` devolve zero linhas:
a fonte nao esta no bundle nem na tabela `Exclusoes` de `prova-contexto.md`, e e fonte que mede
a mesma coisa (existencia de artefato citado) por outro caminho.

**Por que `maior` e nao `bloqueante`:** com `T-173` dentro, as conclusoes centrais sobrevivem e
saem mais fortes. O censo confirma N4 (os artefatos de C-083 e C-112 sao recuperaveis do git),
confirma N5, e nao toca em nenhum dos quatro eixos dos cinco dossies, que sao transcricao da
celula. O que cai e o escopo da afirmacao "o que falta": ela vale para os 🟡 e para C-044, nao
para "os claims do `REGISTRY`".

**Menor conserto:** reescrever as tres frases (secoes 5, 6 e 9) para dizer que o refazer pos-
`329f324e` foi feito por `T-173` para os claims de status sustentado e falta para os 🟡; e, na
proxima montagem, nomear `T-173` em `prova-contexto.md` (incorporada ou excluida com motivo).

### 2. `menor` — "nenhum dos artefatos citados" e "os artefatos estao fora do bundle" generalizam alem do medido

Secao 6: *"nenhum dos artefatos citados entrou no bundle de 2026-09-01"*; secao 7: *"os
artefatos estao fora do bundle"*. A celula de C-112 (linha 142 do `REGISTRY` congelado) cita
`research/entregas/T-011-c-097.md`, que esta no bundle desta rodada e e a fonte declarada do
rigor R2 de C-112 (secao 2). O escopo "de 2026-09-01" salva a frase da secao 6 ao pe da letra; a
da secao 7 fala do bundle atual e e falsa para esse caminho. Alem disso, fora de
`fontes-legadas/` ha copias legiveis no working tree de dois artefatos citados
(`git ls-files | grep "/auditoria_r_crivo.cpp$"`: `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/`;
`.../16_kummer_cumulative_valuation.py`: seis copias em bundles congelados de T-060 a T-068).
Nao muda classificacao — a fase e transcricao. **Menor conserto:** escrever "o artefato
**primario** citado (script ou documento-fonte) esta fora do bundle", e nomear as copias.

### 3. Desvio declarado na secao 7 (grep fora do bundle) — nao e achado de merito

Conferi o efeito: a busca de duplicata que eu fiz ao decidir a proposta 5
(`grep -l -i "C-020" research/oportunidades/OP-*.md | xargs grep -l -i propriedade`, 16
arquivos, candidatos lidos `OP-627`, `OP-629`, `OP-636`, `OP-661`, `OP-678`, `OP-703`) chega a
mesma conclusao que a do executor: nenhuma oportunidade tinha esse objeto. O desvio nao alterou
classificacao, destino de C-020 nem a proposta. Se e infracao de rito, o eixo e do
`revisor-integrador`.

## Explicação rival

A rival mais barata para "5 preparados, 3 nao" e a da propria secao 6: os cinco sao os cuja
celula ja trazia graduacao de auditoria. Ela nao foi excluida, mas a entrega a registra como
hipotese, nao conclusao, e nenhuma conclusao depende dela — nao e achado. Para o
`compare-claim` verde, a rival seria a ferramenta comparar o dossie consigo mesmo; os digests
LF batem com o pre-registro e com N1, e `compare-claim` confere contra os digests legados, entao
o verde nao e trivialmente circular dentro do que a fase `preparada` promete (transcricao).

## O que não caiu

- os cinco `compare-claim` (exit 0, `issues: []`) e os cinco digests;
- a identidade byte a byte de `compare-claim.json` e do pre-registro preservado;
- nenhum valor de classificacao mudou entre pre-registro e `.tsv` corrigido;
- a N5 (corrigida pela propria entrega, e confirmada independentemente pelo censo de `T-173`);
- C-083 e C-044 pendentes por delegacao a `T-193`, sem afirmacao de ausencia: as duas linhas do
  `.tsv` corrigido escopam a medicao (*"zero ocorrencias sob fontes-legadas/ em 2026-09-01"*);
- o destino declarado de `research/evidencias/brain/C-020/` (nao remover; dossie de `T-175`);
- o preflight verde.

Nenhuma afirmacao de ausencia sobreviveu sem escopo ou comando, exceto as tratadas nos achados 1
e 2.

## Oportunidades

- `OP-835` (criada nesta rodada por `oportunidades.js criar`, a partir da proposta 5 de
  `T-127`): C-020 tem dossie e nenhuma linha em `propriedade.md`.
- Nenhuma outra: o refazer do censo para os claims 🟡 cabe como texto de escopo do conserto do
  achado 1, nao como trabalho novo exigido por este parecer.
