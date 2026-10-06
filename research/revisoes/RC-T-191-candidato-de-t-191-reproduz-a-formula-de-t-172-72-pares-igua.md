---
id: RC-T-191
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-191
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-06T13:58:08-03:00
atualizado_em: 2026-10-06T13:58:08-03:00
---

# RC-T-191 — candidato de T-191 reproduz a formula de T-172 (72 pares, igualdade de conjunto) e npm test 391/380/3 com as falhas de OP-853, mas o modo decisao padrao mantem 2 vinculos falsos pelo .log.md e o modulo nao tem consumidor vivo: objetivo pela metade

## Contrato e execução

**Prometido (`tarefa.md`).** Objetivo: criar um modulo vivo com `RE_B2` *para que* `retrospectiva.js` (`medirNaoAplicado`) e o futuro `--migrar` leiam o mesmo codigo. Criterio de morte: o instrumento nao reproduz a FORMULA de `RES-T-172` §2 sobre o acervo do dia, ou `npm test` cai. `OP-752` (aceita, absorvida por `T-191`) acrescenta: o instrumento nao pode ler `OP-751 -> T-050`.

**Medido e reproduzido por agente-3** (arquivos no scratchpad da sessao, pasta `agente-3-T-191/`):

- `node research/tarefas/T-191/outbox/codigo/medir-t191.js > medicao-agente3.json` (sem `--gravar`, exit 0), comparado campo a campo com `outbox/tabelas/medicao-t191.json` por um `node -e` de selecao: universo 71, alcance 71 de 71 vs 61 de 71, 72 pares na congelada e no modo "texto", `so_na_congelada` e `so_no_candidato` vazios, 70 pares / 69 OPs no modo "decisao", zero inexistentes, controle negativo `OP-751 -> T-050` ausente, controles positivos presentes nos dois modos, perdidos `OP-751 -> T-050` (`## Oportunidade`, l.20) e `OP-790 -> T-208` (`## Busca de duplicata`, l.35). Unica diferenca: 853 `OP-*.md` lidas contra 852, porque `OP-855` foi criada nesta revisao antes da corrida; ela nao acrescenta par.
- `node --test vinculo-oportunidade-tarefa.test.js` em `outbox/codigo/`: 6 testes, 6 pass.
- `npm test` numa copia por `tar` da arvore sem `.git` e `.claude` (pasta `copia/` do scratchpad; o `tar` falhou so num symlink de `T-198/outbox/.lean-work/.lake/packages`), com o modulo em `research/ferramentas/`, o teste em `research/testes/` e a linha em `test/run.js`, `TMP`/`TEMP` no scratchpad: 391 testes, 380 pass, 3 fail, 8 skipped, exit 1. As 3 falhas (`T-174 E3.7`, `E3.8`, "a projecao cita a norma de autoridade") sao as que `OP-853` (paragrafo da linha 19) registra como reprovando nas duas versoes em copia sem `.git`. A linha de base sem candidato nao foi rodada por mim: o 385/374/3 de `npm-test-copia.txt` nao foi reproduzido, so e consistente com 391 - 6.

**Lacuna.** O criterio de morte nao dispara, e a entrega o diz com justica. Mas (a) o objetivo pede consumidores lendo o modulo e ele sai sem nenhum, e (b) o modo padrao ("decisao") mantem 2 vinculos falsos do mesmo tipo que `OP-752` manda eliminar.

## Achados

1. **maior — o modulo nao tem consumidor vivo, e o objetivo fica pela metade.** Lido em `research/ferramentas/retrospectiva.js` l.980-1010: `medirNaoAplicado` nao usa regex nenhuma de carimbo; resolve o vinculo pelo sentido TAREFA -> OP (`corpo.includes(o.id)` sobre `tarefa.md`). `grep -rn -E` pela forma do carimbo em `research/ferramentas/*.js` e `research/evidencias/*.js` acha so `planejar.js` (que o escreve, l.424 e l.442) e a evidencia congelada `oportunidade-em-tarefa-sem-desfecho.js`. Logo a premissa do objetivo ("cada consumidor reimplementar a regex") nao vale para `retrospectiva.js`, e o `--migrar` ainda nao existe: instalado hoje, o modulo seria codigo sem leitor. A entrega declara isto (§5, "meio cumprido") e nao o esconde; o que este parecer acrescenta e que ligar `retrospectiva.js` nao e "terminar o fio", e trocar o sentido do vinculo, com efeito no que a retrospectiva imprime. **Isto nao impede `passou`**: o criterio de morte da `tarefa.md` mede a formula e `npm test`, nao o consumidor, e reinterpretar o criterio depois do resultado e vedado ao critico. Reduz o escopo do que se integra: um modulo candidato com teste, nao um instrumento consumido. **Menor conserto:** o resultado registra no §6 que a integracao entrega modulo sem consumidor e que o consumidor e `T-221` (proposta 1, criada nesta revisao).
2. **maior — o modo padrao "decisao" traz 2 vinculos falsos pelo braco `.log.md`, e um deles e a propria `OP-752`.** Conferido lendo os arquivos: `OP-752 -> T-050` vem da entrada 1 do `.log.md` de `OP-752` (criacao, `sistema`, motivo que copia o titulo, l.19); `OP-577 -> T-001` vem da entrada 6 do `.log.md` de `OP-577`, que a entrada 8 (dono, 2026-09-05, l.26) declara retirada; o vinculo real `T-158` vem da `## Decisão`. Um script do scratchpad (`conferir.js`) confirma que, no acervo do dia, os pares que vem SO do `.log.md` sao exatamente esses 2: o braco do log nao traz nenhum par verdadeiro que a `## Decisão` ja nao traga. A `## Decisão` de `OP-752` pede, ao pe da letra, restringir `RE_B2` a secao `## Decisão`; o candidato restringiu a `## Decisão` **mais** o log (apoiado no "ou ao `.log.md`" do custo estimado de `OP-752` e na formula de `T-172`). O criterio de morte de `OP-752` so testa `OP-751 -> T-050`, e passa. A entrega nao mudou a regra depois de ver o dado, e esta certa nisso. **Menor conserto:** quem integra nao trata o modo "decisao" como livre de falso positivo; a escolha do braco do log e de `OP-855` (proposta 2, criada nesta revisao), com pre-registro proprio.
3. **menor — a metrica "71 de 71" e cheia por construcao.** Lido no script congelado de `T-172` (l.42-46 e l.91-100): o universo e a uniao de `REGEX_ANTIGA` e `RE_B2`, e `RE_B2` contem a forma antiga (o prefixo `[Ee]ncaminhad[ao]s? para` seguido de ate 6 de crase, grifo ou espaco cobre a forma antiga com crase opcional; no log a antiga e so minuscula). O alcance de `RE_B2` sobre esse universo e, portanto, sempre o universo inteiro: "71 de 71" nao pode falhar. O que de fato morde e a igualdade de CONJUNTO de pares (predicao 1), e a entrega a mediu. Nao altera a conclusao; registra que o numero da formula nao e evidencia de qualidade da regex. **Menor conserto:** nenhum nesta entrega; o reparo e na redacao futura de criterios que citem "N de N".
4. **menor — o seletor de secao nao conhece cerca de codigo.** Lido em `vinculo-oportunidade-tarefa.js` l.45-58: uma linha `## ` dentro de bloco cercado abre ou fecha a secao. Nenhum caso no acervo foi medido; o teste nao o cobre. **Menor conserto:** um caso de teste, se e quando houver OP com bloco de codigo.

## Explicação rival

**Rival 1: a igualdade com a formula congelada e copia, nao medicao.** O modo "texto" usa a mesma fonte de `RE_B2`, os mesmos arquivos e a mesma uniao corpo+log; igualdade e esperada por construcao. Nao foi excluida e nao precisa ser: o contrato pede reproduzir a formula, e copia fiel e exatamente o que se quer de um modulo compartilhado. O teste e informativo sobre fidelidade de copia (leitura de arquivos, normalizacao, ordenacao), e para isso basta.

**Rival 2: os 68 casamentos da `## Decisão` sao carimbos por acaso de redacao, e nao por desenho.** Excluida no acervo do dia: `conferir.js` imprime as formas (58 com crase, 9 com negrito, 1 "Tarefa derivada") e procura, em cada linha casada, outro `OP-NNN` ou as palavras nao/retirada/exemplo/errad/falso/corrig. Um unico suspeito (`OP-012 -> T-015`), e lido: o "nao" e de outra frase; `T-015/tarefa.md` l.17 cita `OP-012` como origem. Nao exclui OPs futuras: `planejar.js` l.424 e quem escreve a forma, e enquanto ele for o unico escritor da `## Decisão` a forma vale.

## O que não caiu

- ramo 1 do criterio de morte (formula): reproduzido por corrida propria, igualdade de conjunto;
- ramo 2 (`npm test`): reproduzido com o candidato, 391/380/3, falhas iguais as de `OP-853`;
- ramo 3 (`OP-752`): `OP-751 -> T-050` ausente no modo "decisao";
- os 2 pares perdidos pelo recorte sao falsos (lidos: `OP-751` l.20 e `OP-790` l.33-35; o carimbo real de `OP-624` para `T-208` esta na `## Decisão` de `OP-624`, l.124);
- os 2 falsos que restam estao corretamente classificados (achado 2);
- a anomalia foi reportada antes de interpretar e a regra nao foi trocada depois do dado.

Estado de execucao `passou` sustentado no sentido estrito declarado no §6 do resultado; o escopo do que se integra e menor que o titulo da tarefa (achados 1 e 2).

## Oportunidades

- proposta 1 do executor: criada como `T-221` (`propor.js confirmar --aceitar 1,2`); tem criterio de morte, e desta frente, e nasce do achado 1;
- proposta 2 do executor: criada como `OP-855` (`oportunidades.js criar`, apos busca de duplicata contra `OP-751` e `OP-752`); nasce do achado 2;
- nenhuma oportunidade nova alem dessas duas.
