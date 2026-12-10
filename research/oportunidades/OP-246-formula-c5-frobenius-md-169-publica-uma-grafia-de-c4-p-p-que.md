---
id: OP-246
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: arquivada
origem: T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150)
criado_em: 2026-08-20
medido_em:
  - legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md@45f7962a8510
  - research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md@45f7962a8510
  - research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js@082cf42670f9
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
  - research/tarefas/T-095/outbox/resultado.md@ausente
atualizado_em: 2026-12-10
---

# OP-246 — FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4(P_p) que reproduz 0 de 11 contagens por forca bruta e devolve nao-inteiro em 10 delas

## Oportunidade

A linha 169 de `legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md` grafa `c_4 = p(p-1)/384*[(p-5)(p-9) + 12u]`, e essa expressao nao e c4(P_p): ela reproduz 0 de 11 contagens diretas de 4-cliques em P_p.

## Por que vale

Medido duas vezes, por atores diferentes, com o mesmo resultado:

- executor de T-075 (`outbox/codigo/verifica.js` bloco 0, saida congelada em `outbox/tabelas/saida_verificacao.txt`): contra contagem por forca bruta `O(p^4)` em `p = 13,17,29,37,41,53,61,73,89,97,101`, a grafia da linha 169 acerta **0/11** e devolve valor **nao inteiro em 10 dos 11** — `37,375` contra `c4 = 0` em `p = 13`;
- revisor-critico agente-2, aritmetica propria: a grafia autoritativa `c4 = p(p-1)/1536*[(p-9)^2 - 4b^2]` (`preprint_paley_clique_ramsey.tex:351`) acerta **11/11**, e as duas grafias do preprint (em `b` e em `u`) coincidem em **400/400** pares `(a,b)` arbitrarios: sao a mesma expressao, nao duas conferencias.

O que se perde ao nao fazer: a linha continua disponivel como fonte concorrente para quem montar o proximo bundle que toque `c4`. A montagem de T-075 ja gastou um CONFLITO declarado (CONFLITO 1) para congelar as duas grafias de proposito, e o executor gastou o bloco 0 para desempatar. O custo de nao consertar e uma re-medicao por bundle.

## Custo estimado

Baixo para medir (ja medido, duas vezes). O que a torna cara e a autoridade: o arquivo esta em `legacy/`, e `propriedade.md` mantem o legado autoritativo enquanto a evidencia equivalente em `research/evidencias/brain/C-074/` estiver em fase `preparada`. Nem o executor nem o revisor-critico tem autoridade para editar `legacy/`.

## Critério de morte

Falha se a grafia da linha 169 reproduzir a contagem por forca bruta de 4-cliques em `P_p` em pelo menos 1 dos 11 primos ja medidos sob a convencao declarada no proprio arquivo (`p = a^2 + b^2`, `a` impar, `u = a^2 - b^2`), porque entao a divergencia e de convencao e nao de conteudo, e o conserto muda de objeto.

## Busca de duplicata

Buscado `FORMULA_C5_FROBENIUS` na fila de oportunidades e nas 45 oportunidades roteadas para a ordem de T-075: nenhuma cita a linha 169 nem a grafia de `c4`. `OP-240` (divergencia entre as duas grafias legadas de `c4(P_p)`) foi declarada pela montagem de T-075 como CONFLITO 1 e registra a *divergencia*; esta registra qual das duas erra, e por quanto.

## Evidencia incorporada de OP-352

Em 2026-08-24, `OP-352` foi encerrada por absorcao nesta oportunidade. A medicao ampliada de
`T-095` aumenta a amostra de 11 para **39 primos**: `RES-T-095` linhas 160-162 registra
preprint **39/39**, `c4_corrected.js` **39/39** e a grafia de
`FORMULA_C5_FROBENIUS.md:169` **0/39**. `RC-T-095` linhas 168-169 reproduz as tres contagens
por implementacao independente. Os artefatos regeneraveis sao
`research/tarefas/T-095/outbox/resultado.md`, `dados-contagens.csv` e `como-regenerar.md`.

## Decisão

Conferido em 2026-08-31, com achado novo: `legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md`
**não existe mais na árvore corrente de `fontes-legadas/`** — busca recursiva por
`labs_archive` em todo `fontes-legadas/` devolve zero resultados, e `fontes-legadas/labs/`
só tem `inevitabilidade_estrutural_primos_ramsey`, não `ramsey_paley_clique`. O arquivo com a
grafia errada só sobrevive congelado dentro dos bundles de `T-075` e `T-095` (histórico de
tarefa, hash fixado em `prova-contexto.md`), que não devo reescrever — reescrever bundle
congelado corrompe o digest que a montagem daquela tarefa comprova. Não há hoje um arquivo
vivo em `fontes-legadas/` para eu (ou o dono) corrigir.

A grafia correta já existe, viva e fora de `fontes-legadas/`: `research/evidencias/brain/C-074/evidencia.md`
linha 91 registra `c_4/(p(p−1)) = 27/512 + (1/384)·a² − (11/768)·p + (1/1536)·p²`,
recuperada por ajuste exato com resíduo zero em 39/39 primos (`T-095`) — a mesma forma da
grafia autoritativa medida pelo revisor-crítico. Mas esse documento está em fase `preparada`
(`research/migracao/propriedade.md` linha 131) e sua própria seção "Limitações" diz
"Equivalente em fase `preparada`: não é autoritativo... Classificação e equivalência exigem
revisão do revisor-integrador" — promover essa equivalência é decisão de mérito/migração que
cruza `AGENTS.md` §2.5, não conserto textual meu. Estado: aceita — bloqueio real duplo (fonte
errada só existe em bundle congelado, e a fonte certa aguarda revisão de promoção), não falta
de tempo.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: FORMULA_C5_FROBENIUS.md (linha 169, a grafia errada de c4(P_p)) saiu com legacy/ (commit 329f324e, 2026-08-26) e nao esta em fontes-legadas/; a grafia errada p(p-1)/384 nao vive em nenhum texto vivo, e a grafia correta ja esta em research/evidencias/brain/C-074/evidencia.md. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E 'FORMULA_C5_FROBENIUS' devolve 0 (controle: o mesmo comando com preprint_paley_clique_ramsey\.tex devolve 2); git grep -E 'p\(p ?- ?1\)/384' -- . ':!research/tarefas' ':!research/oportunidades' ':!research/revisoes' ':!research/avaliacoes' ':!research/projecoes' devolve 0 linhas (controle: a mesma regex sobre research/oportunidades/OP-246-* devolve 1 arquivo). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-246).
