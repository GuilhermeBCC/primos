---
id: OP-371
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-072 / RC-T-072 achado 1 (bloqueante)
papel_alvo: agente-cientifico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js@9df35661cbb0
atualizado_em: 2026-12-10
---

# OP-371 — o disparo vivo de gargalo-espera-recente e um lote de destravamento e nao uma taxa: as 14 passagens da janela tem mediana 0,05h contra media 53,0h, seis represadas 115,7-128,1h saem em 3h24, e a complementaridade com fila-parada declarada na secao 4 de RES-T-072 nao vale

**Procedencia.** Esta oportunidade nao mede nada de novo: ela transporta para fora da pasta de
`T-072` o achado 1 (`bloqueante`) de
[[research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md]],
escrito por `agente-3` em 2026-08-24 e que segue `aberta`. A medicao e dele; o transporte e o
que a porta `BLOQUEIO_SEM_ACHADO` exige para que `T-072` saia da fila de execucao sem que o
achado morra dentro dela (`DESPERTAR.md` secao 5.5). Nao refiz a revisao — a ordem desta
rodada mandava nao refazer.

## Oportunidade

`gargalo-espera-recente` (`research/ferramentas/retrospectiva.js`, `severidade: media`, dentro
de `EMITEM`) dispara sobre a **media** dos `dt` fechados na janela de 2 dias e nunca mede a
**forma** da distribuicao dentro dela. Isso o torna incapaz de distinguir dois regimes que
pedem decisoes opostas: espera que piorou para quem passou (unimodal, mediana perto da media)
e lote represado que acabou de ser liberado (bimodal, mediana em zero mais cauda de longas).
No unico disparo fora da amostra que a entrega apresenta — secao 8 de `RES-T-072`,
`contexto_pendente`, `r = 2,72` — RC-T-072 mediu o segundo regime: **mediana 0,05h contra
media 53,0h, com nenhuma passagem entre 0,1h e 115,7h**, oito das 14 em `<= 0,1h`, seis em
`>= 115,7h`, quatro delas entradas no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`)
e todas as seis saindo entre 18:24 e 21:48 de 24/ago.

Duas consequencias medidas, e nao uma:

1. **o texto emitido afirma o que a media nao sustenta.** `retrospectiva.js:494` emite *"quem
   passou por '<estado>' nesta janela esperou mais do que quem passou por ele na historia
   inteira"*; oito dos 14 que passaram esperaram `<= 0,1h`;
2. **a propriedade 2 da secao 4 de `RES-T-072` — complementaridade com `fila-parada` por
   exclusao do intervalo aberto — nao vale.** O intervalo aberto de uma tarefa represada
   **vira** fechado no instante do destravamento e entra inteiro na janela recente ali.
   `fila-parada` ve a tarefa *enquanto* esta presa; `gargalo-espera-recente` a ve *quando* e
   solta. Nao sao complementares: a segunda e eco atrasado e concentrado da primeira — e, por
   estar em `EMITEM`, esse eco **abre oportunidade** na proxima execucao com `--emitir`.

## Por que vale

O alarme esta no ar e e o unico gatilho proprio do `vazao.gargalo`. Como esta, ele acende
**depois** que o represamento foi resolvido, e nao enquanto ele existe — o sinal chega no
momento em que a acao ja nao e possivel, e abre oportunidade automatica sobre um eco. Quem
ler o achado (planejador ou diretor) decide sobre uma populacao que a estatistica emitida nao
descreve.

O que se perde ao nao fazer: cada destravamento em lote futuro gera um achado `media` falso, e
a fila de oportunidades passa a conter ruido com a mesma aparencia de sinal. O custo composto
e pior que o de um alarme mudo, porque um alarme que erra com confianca gasta a rodada de quem
o atende.

## Custo estimado

**Baixo — uma linha de codigo e uma frase, nenhum experimento novo.** RC-T-072 registra as
duas saidas suficientes, e basta **uma**:

1. **fechar o vao no gatilho** — exigir, alem de `passagens_recentes >= 5`, que a **mediana**
   da janela tambem cruze o limiar (hoje `0,05h` contra `19,6h`, `r_mediana = 0,003`, mudo),
   ou excluir as passagens cuja entrada precede a janela em mais de `k*W`; e levar `n`,
   mediana e maximo ao texto do achado. Os `dt` ja passam pelo laco de `medirVazao` que
   acumula `recente_ms` — e guardar o vetor em vez da soma;
2. **rebaixar o escopo declarado** — retirar a propriedade 2 da secao 4, reescrever a secao 8
   como *"um disparo fora da amostra, cuja janela e um lote de destravamento e nao uma taxa"*,
   e baixar a severidade para `baixa` (fora de `EMITEM`) ate a condicao de forma existir,
   deixando o achado como registro impresso, como `gargalo-por-estado` de `T-073`.

O caro nao e o conserto: e decidir qual dos dois, porque a saida 2 desiste do alarme como
gatilho e a 1 o mantem.

## Critério de morte

Reproduzir o replay as-of de `RES-T-072` sobre a janela viva de 24/ago e medir a **mediana**
das passagens fechadas de `contexto_pendente` junto com a media. **Se a mediana acompanhar a
media** — isto e, se `r_mediana` tambem cruzar `razaoEsperaRecente` (1,5) naquela janela —
entao a janela e taxa e nao lote, a explicacao rival de RC-T-072 cai, e esta oportunidade
falhou: nao ha vao de forma a fechar. Numero que a derruba: `r_mediana >= 1,5` no ponto vivo
de 24/ago (RC-T-072 mediu `0,003`).

Segundo ponto, para a consequencia 2: se, apos o conserto, uma janela contendo destravamento
em lote **continuar** emitindo `gargalo-espera-recente`, o conserto nao fechou o vao.

## Busca de duplicata

Buscado em `research/oportunidades/` por nome de arquivo (`gargalo`, `espera`, `represa`,
`lote`, `t-072`) e por conteudo (`grep -rln "gargalo-espera-recente"`). Encontradas e
descartadas como duplicata:

- **`OP-366`** — mede que `vazao.gargalo` trocou de `criada` para `contexto_pendente` em
  `2026-08-22T16:00Z` sem que nada registre a troca. Mesma tarefa de origem, objeto diferente:
  ela mede **qual estado** o alarme vigia, esta mede **o que a estatistica do alarme sustenta**
  sobre o estado vigiado. Uma nao conserta a outra;
- **`OP-229`** — `gargalo-por-estado` impresso no corpo das projecoes; e sobre o achado
  anterior, sem janela recente e sem media;
- **`OP-055`** / **`OP-223`** — recriacao de tarefa zera o relogio de parada; toca `fila-parada`,
  nao o gatilho de espera recente.

Nao ha oportunidade aberta que meca a forma da distribuicao dentro da janela.

## Decisão

**Nota do planejador, 2026-10-02 (`planejador-g1`): resolvida pela saída 2; estado inalterado, encerramento formal pendente.** Conferido por comando em 2026-10-02:

- `grep -n gargalo-espera-recente research/ferramentas/retrospectiva.js` -> linhas 322, 558, 724 e 738; a 724 é a definição do achado e traz `severidade: "baixa"`;
- `grep -n 'const EMITEM' research/ferramentas/retrospectiva.js` -> linha 794, `new Set(["alta", "media"])`: `baixa` fica fora, então o achado é impresso e não abre oportunidade (linha 818 devolve em `ignoradas` com motivo `severidade baixa`);
- `sha256sum research/ferramentas/retrospectiva.js` -> `58f89ff4...`, diferente do `aa593055...` em que `Z-090` encontrou `severidade: "media"` na linha 718;
- `grep -n '^estado:' research/zeladoria/Z-090-*.md` -> `resolvida`; `grep -h '^estado_operacional:' research/tarefas/T-072/tarefa.md` -> `concluida`.

**Artefatos que a resolvem:** `research/tarefas/T-072/outbox/` (cópia e diff do conserto, entrega `concluida`), o item `research/zeladoria/Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md` (aplicação ao vivo) e `research/ferramentas/retrospectiva.js` linha 724. O planejador **não** rodou `emitir()` nem a suíte contra o vivo: o segundo ponto do critério de morte (janela com lote *continuar emitindo*) está coberto por leitura de `EMITEM`, não por execução. Também não reli as seções 4 e 8 de `RES-T-072`; que o reescopo está na entrega é o que o título de `RC-T-072-r2` afirma.

**O que fica de fora desta resolução:** a saída 1 (condição de forma no gatilho) não foi feita e ninguém a decidiu. Quem a propuser lê antes `OP-811` (recusada hoje, com três janelas de `bloqueada` em que a mediana acompanha a média). O comentário do vivo diz *não recalibrar W enquanto `OP-371` não estiver encerrada* (`sed -n 84,100p`): o encerramento destrava essa trava, e por isso deve ser ato de quem encerra — `revisor-integrador` ou `curador`, com `oportunidades.js encerrar --id OP-371 --artefato <um dos acima>` —, não do planejador: o protocolo só lhe dá `aceita` e `recusada`.

**aceita, bloqueada.** Conferido em 2026-09-01: a tarefa que carrega este conserto (`T-072`) já
está reescopada exatamente pela saída 2 do `Custo estimado` (evento 000010, 2026-08-25: "remover
a alegação de complementaridade, descrever disparo ao vivo como lote de liberação e rebaixar
`gargalo-espera-recente`"), mas segue `estado_operacional: bloqueada` (evento 000014): a guarda
de proveniência do bundle disparou porque `research/ferramentas/retrospectiva.js` divergiu do
que o bundle congelou (a divergência é alheia ao objeto — inserção de outra tarefa, a seção
`## Não aplicado` — mas o executor corretamente recusou decidir por conta própria que a guarda
não o alcança). O próprio evento nomeia a saída barata: remontar o bundle de `T-072` sobre o
`retrospectiva.js` atual — e essa saída **é o objeto de `OP-408`**, também nesta rodada.

Não conserto aqui por atalho (editar `T-072/outbox/resultado.md` e a severidade direto,
por fora do ciclo de montagem/lease/execução da tarefa): isso bypassaria a própria máquina de
estados que este projeto usa para impedir edição de outbox fora do fluxo de execução, e T-072
já está com um executor (`agente-1`) investido nela. **Depende de trabalho não terminado**
(remontagem de `T-072`, tratada em `OP-408`, e a execução em si). Nada foi alterado em
`retrospectiva.js` por conta desta oportunidade — as mudanças que este mesmo lote de conserto
fez em `retrospectiva.js` foram para `OP-366` (identidade do estado do gargalo), objeto
diferente do que `OP-371` mede (o que a estatística do alarme sustenta).
