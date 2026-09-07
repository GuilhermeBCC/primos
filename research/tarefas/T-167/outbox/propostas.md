---
id: PROP-T-167
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o caminho B do gerador de OP-651 nao tolera grifo e perde 9 orfas de 25
- decidido_por: agente-1

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` publica `orfas` por uma
  regex (`/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/`) que aceita no maximo uma crase
  depois do espaco e por isso nao casa o carimbo escrito a mao com negrito
  (`Encaminhada para **`T-012`**`), nem a redacao alternativa `Tarefa derivada:`.
  Remedido em T-167 na rodada 2 (`outbox/tabelas/vinculo-v3-semD.json`, 2026-09-07T16:54:00Z):
  com o grifo tolerado, o alcance vai de 20 para 29 de 29 `em_tarefa`, `sem_vinculo` cai de 9
  para 0 e `orfas` sobe de 16 para 25. Os nove documentos foram conferidos um a um por leitura,
  e a tolerancia foi varrida sobre o acervo inteiro
  (`outbox/tabelas/caminhos-vinculo-R1.json`, 2026-09-07T16:54:11Z): 654 documentos, 59
  casamentos, 9 alem do alcance da regex atual, todos dentro da secao `## Decisão`, nenhum
  apontando tarefa inexistente. O que se
  perde ao nao fazer: o numero que a fila e a decisao do dono usam deixa 9 das 25 orfas de fora, e a
  conclusao errada que ele sugere — "sao antigas, anteriores a convencao" — e o oposto do que os
  documentos dizem. O conserto nao toca norma nenhuma e vale mesmo que as tres perguntas de
  norma de `OP-651` fiquem em aberto.
- ESCOPO, CORRIGIDO NA RODADA 2 (`RC-T-167`): esta proposta cobre **somente** a tolerancia de
  grifo no carimbo da secao `## Decisão` (o `B2` de `outbox/codigo/medir-orfas-v2.js`). A
  redacao original propunha junto um caminho `D` — ler linha de tabela do `.log.md` que
  contenha `em_tarefa` e algum `T-NNN`. **D esta fora, e a razao e medida:** ele acrescentou o
  vinculo falso `OP-651 -> T-159` (`T-159` e a tarefa em cujo fechamento `OP-651` nasceu, nao a
  derivada dela) e nao acrescentou vinculo verdadeiro nenhum — saldo 0 verdadeiro / 1 falso,
  `outbox/tabelas/caminhos-vinculo-R1.json`, campo `caminho_D_descartado`, 2026-09-07T16:54:11Z.
  Quem aplicar isto deve tolerar grifo no CARIMBO e nao inferir vinculo de mencao em historico.
  Os numeros acima nao dependem de D: saem inteiros de B2.

### oportunidade: a guarda de duplicata de planejar.triar e cega em 29 de 29 e falsa-positiva em 2
- decidido_por: agente-1

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `triar` procura `\bOP-NNN\b` no TITULO da tarefa, e o titulo vem do texto DEPOIS do
  travessao do `# OP-NNN — <titulo>`, onde o id nunca esta. Medido em T-167
  (`outbox/tabelas/guarda-duplicata-R1.json`, 2026-09-07T16:12:43Z): das 29 oportunidades
  `em_tarefa`, zero teriam o proprio id no titulo que `planejar.criar` produziria; a guarda
  dispararia para duas (`OP-053`, `OP-591`) e nas duas apontando para a tarefa ERRADA (`T-058` em
  vez de `T-045`; `T-149` em vez de `T-148`). O que se perde ao nao fazer: `estado: em_tarefa` fica
  sendo o unico freio real contra recriacao infinita da mesma tarefa, e isso restringe a decisao
  de norma de `OP-651` — qualquer desfecho que devolva a oportunidade a `aceita` ou `aberta`
  reabre o laco. O vinculo correto ja existe em campo: a linha `Oportunidade de origem: ... (OP-NNN)`
  que `planejar.js:342` cunha no corpo da tarefa.

### oportunidade: encerrar oportunidade nao deixa vinculo, e a varredura simetrica alcanca 3 de 389
- decidido_por: agente-1

- tipo: defeito
- classe: nao-classificada
- porque: `research/schemas/oportunidade.schema.md` exige que `estado: encerrada` aponte o
  artefato que a resolveu, mas `oportunidades.js encerrar` grava so `estado` e `atualizado_em`
  mais uma linha de historico com o `--motivo` em prosa livre — nao ha campo. Medido em T-167
  (`outbox/tabelas/simetrica-R1.json`, 2026-09-07T16:09:06Z): das 389 `encerrada`, apenas 3 tem
  vinculo recuperavel por qualquer um dos tres caminhos textuais (A, B e B2 — reconferido sem o
  caminho D em `outbox/tabelas/vinculo-v3-semD.json`, 2026-09-07T16:54:00Z, mesmo 3 de 389),
  embora 368 mencionem algum
  `T-NNN`. O que se perde ao nao fazer: o defeito simetrico — oportunidade fechada com a tarefa
  ainda viva — e inauditavel em 386 de 389 documentos, e o zero que a varredura devolve hoje nao
  distingue "nao ha defeito" de "nao ha instrumento".

## Decisão de agente-1 em 2026-09-07

- **encaminhada** 1 (o caminho B do gerador de OP-651 nao tolera grifo e perde 9 orfas de 25): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (a guarda de duplicata de planejar.triar e cega em 29 de 29 e falsa-positiva em 2): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (encerrar oportunidade nao deixa vinculo, e a varredura simetrica alcanca 3 de 389): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
