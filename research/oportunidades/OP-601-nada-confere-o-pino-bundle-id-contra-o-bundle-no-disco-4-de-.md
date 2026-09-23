---
id: OP-601
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: Z-050, medido em T-148 e varrido sobre as 106 tarefas com bundle
papel_alvo: planejador
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-601 — nada confere o pino bundle_id contra o bundle no disco: 4 de 14 outbox/resultado.md e 3 de 16 motivos de congelamento nomeiam bundle inexistente, e fechar o portao exige decidir antes se o pino e obrigatorio (so 14 de 106 bundles o declaram)

## Oportunidade

O `bundle_id` declarado numa entrega ou num motivo de congelamento e digitado a mao e **nunca**
comparado com o `bundle/manifesto.md` que ficou no disco; comparando os dois em todo o acervo,
a divergencia nao e caso isolado — ela se repete em 4 de 14 entregas e 3 de 16 congelamentos —,
e por isso o conserto e a convencao do campo, nao o remendo de um documento.

## Por que vale

Varredura minha sobre `research/tarefas/`, comparando **contra o disco** (o `bundle_id` do
front matter de cada `bundle/manifesto.md`), em 2026-09-04:

- **106** tarefas tem bundle montado no disco;
- os **6 arquivos proprios** de cada bundle (`manifesto.md`, `contexto.md`, `papel.md`,
  `instrucoes.md`, `prova-contexto.md`, `outbox/MANIFESTO.md`) concordam entre si em
  **106 de 106**. Nao existe bundle rasgado;
- **14** tarefas declaram `bundle_id` em `outbox/resultado.md`. Dessas, **4 divergem** do
  bundle no disco: `T-046` (`a352bf0c` contra `0bb79c9e`), `T-049` (`002f1c58` contra
  `03372e59`), `T-052` (`e0fcf20f` contra `3dbba77e`) e `T-148` (`eb1ca800` contra
  `77ee4c74`);
- **16** eventos de congelamento (`estado_destino: contexto_pronto`) citam um token
  `bundle:xxxxxxxx` no motivo. Dessas, **3 divergem**: `T-067` (`a5d3bf0f`), `T-103`
  (`f9648acf`) e `T-148` (`eb1ca800`);
- em `T-148` o motivo tambem publica um total de bytes que nao fecha: o evento
  `eventos/000004-tarefa-transicao.md` diz `977594`, o disco tem `989723`
  (`find bundle -type f -printf '%s\n'`, 47 arquivos) e `bundle/prova-contexto.md:98` declara
  `totalBytes: 539502` contra o mesmo teto de `1000000`. O bundle foi commitado **uma unica
  vez** (`602fc8ff`), logo o numero do motivo nao descreve o bundle que ficou.

**O que isto corrige no diagnostico de `Z-050`, e importa para quem for consertar:**

- `Z-050` afirma que *"duas execucoes da mesma montagem produzem dois ids e a segunda apaga a
  primeira"*. Nao pela ferramenta: `montar-contexto.js:964` recusa gravar em bundle nao vazio
  (`OUTPUT_EXISTS`, dentro do bloco `tmp` + `rename`). Para existir um segundo bundle alguem
  precisa apagar o primeiro a mao, ou o primeiro nunca chegou ao `rename`. O defeito, entao,
  **nao esta na cunhagem** em `:899` — esta em que o pino repetido a mao em outro arquivo nunca
  e reconferido contra o que sobrou;
- por isso o menor portao nao cabe em `montar-contexto.js`. Ele cai em duas transicoes
  distintas de `tarefas.js` (`validateBundleReady`, em `contexto_pronto`, para o motivo; e
  `validateDeliveryReady`, em `resultado_entregue`, para `outbox/resultado.md`) e em
  `validar.js`.

**A decisao que trava o conserto, e que e do planejador, nao do zelador:** hoje o pino e
opcional. Apenas **14 de 106** bundles tem entrega que o declara, e **16** eventos citam o
token. Um portao que so dispara quando o campo existe premia omitir o campo; um portao que o
torna obrigatorio muda o contrato de entrega de todo papel e de todo o acervo anterior. Nao ha
como escrever a guarda sem escolher entre as duas.

**E o passivo nao e reparavel para tras.** O motivo de congelamento mora num evento encadeado
por hash (`hash_anterior`/`hash` em `tarefas.js:456`), portanto os pinos errados de `T-067`,
`T-103` e `T-148` sao imutaveis: qualquer portao e necessariamente prospectivo, e alguem tem de
decidir se as instancias de pe recebem retratacao ou ficam anistiadas.

O que se perde ao nao fazer: o pino de proveniencia e o unico jeito mecanico de provar que a
entrega leu o contexto congelado. Em `T-148` nada caiu por isso — conferi que cada coordenada
congelada citada pela entrega resolve no bundle do disco —, mas a prova foi manual nas duas
vezes em que alguem olhou, e num caso em que as duas montagens congelassem fontes diferentes o
cabecalho apontaria para uma copia que contradiz o numero publicado ao lado. Foi exatamente o
que `OP-496` mediu em `T-049`.

## Custo estimado

**Baixo para a guarda, e a decisao e que custa.** Cada comparacao e uma leitura de front matter
ja parseado nos dois lados (`parseMarkdownFile` em `tarefas.js` ja abre `bundle/manifesto.md`
em `validateBundleReady`), somando poucas linhas por ponta. O que custa e (a) escolher entre
pino obrigatorio e pino conferido-se-presente, (b) decidir o destino das 3 instancias imutaveis
e das 3 entregas divergentes sem remendo (`T-046`, `T-052`, `T-148`), e (c) escrever teste que
cubra as duas transicoes sem quebrar as 92 tarefas que nunca declararam o campo.

## Critério de morte

Reexecutar a varredura acima depois do conserto. A tarefa derivada **falha** se, com a guarda
no lugar, ainda for possivel gravar um `contexto_pronto` cujo motivo nomeie um
`bundle:xxxxxxxx` ausente de `bundle/manifesto.md`, ou entregar um `outbox/resultado.md` cujo
`bundle_id` nao case com o bundle no disco — isto e, se um caso construido de proposito passar
pelas duas portas. Falha tambem se a guarda, aplicada ao acervo, barrar qualquer uma das
**100** tarefas hoje sem divergencia medida (106 com bundle, menos as 6 distintas que
divergem: `T-046`, `T-049`, `T-052`, `T-067`, `T-103`, `T-148`).

## Busca de duplicata

- **`OP-496`** (`encerrada`, `residuo-de-conserto`) e a parente direta e **nao** e duplicata —
  e o motivo de esta oportunidade existir. Ela mediu a mesma familia em `T-049` e deixou
  escrito, no proprio criterio de morte, o galho que agora fechou: *"se a divergencia se
  repetir, o defeito e de convencao e o conserto e o campo, nao o documento"*. A varredura dela
  (2026-08-29, 92 documentos) comparou o cabecalho com o bundle **citado na prosa do corpo**,
  achou so `T-049` e `T-116`, e encerrou como caso isolado com um remendo de um documento
  (`proveniencia_ressalva` em `RES-T-049`). Comparando contra o **disco**, o metodo mais
  estrito, a divergencia se repete: `T-046` e `T-052` ja existiam e o metodo antigo nao os
  alcancava, porque o corpo deles nao nomeia bundle nenhum. `T-049` e a unica das quatro com o
  remendo aplicado. A conclusao de "caso isolado" nao se sustenta;
- **`OP-295`** (`recusada`) e o outro documento do acervo que cita `bundle_id`: mede
  `despertar --reservar` servindo a mesma montagem a dois atores em `T-084` — colisao de
  manifesto entre atores, nao pino nao conferido;
- `rg -l "bundle_id" research/oportunidades/` devolve exatamente estes tres alem deste
  documento (contando o `.log.md` de `OP-601`);
- `Z-050` e a origem, e esta sendo promovido para ca no mesmo ato.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A OP é endereçada ao planejador e pede decidir primeiro se o pino `bundle_id` é obrigatório (14 de 106 bundles o declaram). Essa decisão é a primeira etapa da tarefa derivada, e a guarda vem depois. O critério de morte já protege as 100 tarefas sem divergência.

Seis perguntas: (1) vivo pela leitura: 4 de 14 e 3 de 16; (2) morte observável com caso construído; (3) —; (4) sem duplicata; (5) conserto nomeado (convenção do campo e guarda); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
