---
id: montagem:T-072:74d041a5-565f-4b04-84ce-f2fecc9d9b2e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-02
atualizado_em: 2026-10-02
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-072
papel: agente-cientifico
tarefa_sha256: 2615dfc7ed1410df05d4ca8ef42ffb58283ea3a9bc8b1666081cdb2d392c6f6b
tarefa_contrato_sha256: c7d702a1efdbe4c560bb34b17648b8e097b84c8ff92143d212715f70b182991c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-072, remontagem sobre o retrospectiva.js vivo (reescopo de OP-371, saida 2, sem medicao nova)

## Instrucoes

REMONTAGEM de `T-072`. Etapa 0 do papel `agente-cientifico`, por `agente-1`, em 2026-10-02
(evento `000016`), depois de o diretor reabrir a tarefa SEM mudar o escopo (evento `000015`,
congelado neste bundle). O bundle anterior, `bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024`, de
`codex-root` em 2026-08-25, continua no git (`git ls-files research/tarefas/T-072/bundle | wc -l`
e `find research/tarefas/T-072/bundle -type f | wc -l` devolveram 11 e 11 antes da retirada) e
foi movido, nao apagado, para o scratchpad do ator, porque `montar-contexto.js build` recusa
diretorio nao vazio (`OUTPUT_EXISTS`). O manifesto de 2026-08-25 (`sha256sum` devolveu
`76620fe3...3c842b13`) foi substituido por este e tem copia no mesmo scratchpad.

ESTA VOLTA NAO MEDE NADA. Nao rode `retrospectiva.js`, nao refaca replay, nao altere janela,
limiar, estatistica, valores nem codigo de medicao. O objetivo e o de `tarefa.md`: aplicar a
saida 2 do menor conserto de `RC-T-072` (transportada por `OP-371`, ambos congelados aqui).

**A. O que a montagem mediu no disco em 2026-10-02 (cada linha nomeia o comando).** Estes
valores sao da montagem; o executor os RECONFERE contra `bundle/arquivos/` antes de editar e
tenta refuta-los, em vez de copia-los.

- `sha256sum research/ferramentas/retrospectiva.js` devolveu
  `aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e`; `wc -lc` devolveu 1300
  linhas e 83241 bytes. O congelado de 25/ago tinha `f565a7a6...0418e4ed`, 694 linhas e 40958
  bytes; `diff congelado-antigo vivo | grep -c '^[<>]'` devolveu 712.
- `grep -n 'gargalo-espera-recente\|EMITEM\|const gr = m.vazao' research/ferramentas/retrospectiva.js`
  devolveu, no vivo: `:322` e `:558` (comentarios), `:681` (comentario), `:712`
  (`const gr = m.vazao?.gargalo;`), `:718` (a linha da definicao do achado, com
  `severidade: "media"`), `:732` (texto de outro achado), `:788`
  (`const EMITEM = new Set(["alta", "media"]);`) e `:812` (o unico uso de `EMITEM`, que le
  `achado.severidade`).
- `grep -n severidade research/ferramentas/retrospectiva.js` devolveu a impressao dos achados
  em `:1193` e `:1284`, as duas sem filtro por severidade na propria linha. Isto e leitura de
  duas linhas, nao teste: o executor confere no fonte congelado se o achado de severidade
  `baixa` continua impresso, que e o que `tarefa.md` chama de registro impresso.
- A regiao autorizada NAO e mais byte-identica ao congelado de 25/ago, como o evento `000015`
  avisou. `diff <(sed -n '496,510p' congelado-antigo) <(sed -n '712,726p' vivo)` acusou a linha
  da definicao: o vivo tem `papel_alvo: "planejador",` entre `severidade: "media",` e `dono:`,
  e o antigo nao. `git log -S` sobre esse trecho aponta o commit `1c3e62a8` de 2026-09-02
  (zeladoria Z-043). A condicao do gatilho e o texto do achado NAO mudaram:
  `diff <(sed -n '496,501p;503,505p' antigo) <(sed -n '712,717p;719,721p' vivo)` saiu vazio; a
  linha de `EMITEM` (`:542` antigo, `:788` vivo) e a do uso (`:553` antigo, `:812` vivo) tambem
  sairam vazias no `diff`.
- `sha256sum research/tarefas/T-072/outbox/resultado.md` devolveu
  `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f`, o mesmo valor de 25/ago:
  a entrega da rodada 1 nao foi tocada. `grep -n '^## ' ` nela devolveu a secao 4 em `:119`, a
  secao 8 em `:242`, a 10 em `:323` e a 12 em `:371`; a propriedade 2 esta em `:126`-`:130`.
- `grep -n 'gargalo-espera-recente\|EMITEM' research/testes/operacao.test.js` devolveu zero
  linhas. Denominador: zero para estes dois literais nesse arquivo, e nao "nenhum teste depende
  da severidade". O arquivo de testes (412364 bytes por `wc -c`) NAO esta no bundle.

**B. Conflito declarado, e como esta montagem o resolve (papel, secao 0.5).** `tarefa.md` diz
"Em `research/ferramentas/retrospectiva.js`, baixar ...", isto e, pede escrita em arquivo vivo
de ferramenta. O papel (secao 10) proibe escrever fora da `outbox/`, e o bundle de 25/ago
tinha dado "permissao explicita para os dois alvos vivos" por instrucao de montagem. Esta
montagem NAO repete essa permissao: instrucao de bundle nao alarga o que o papel autoriza. A
leitura conservadora e a que vale aqui:

- o executor NAO escreve em `research/ferramentas/retrospectiva.js`;
- o conserto do fonte e entregue como copia corrigida integral em
  `outbox/codigo/retrospectiva.js`, partindo byte a byte de
  `bundle/arquivos/research/ferramentas/retrospectiva.js`, mais o diff unificado em
  `outbox/tabelas/retrospectiva-diff.txt` (as duas saidas cabem em `outbox_opcional`);
- `outbox/resultado.md` declara, sem atenuar, que o fonte vivo CONTINUA com severidade `media`
  ao fim desta execucao, que a aplicacao da copia ao vivo e ato de quem o fluxo autoriza a
  escrever ferramenta e nao foi feita, e o sha256 de base (`aa593055...a759e45e`) contra o qual
  quem aplicar tem de conferir o vivo antes: se o vivo tiver divergido de novo, aplica-se o
  diff, nao a copia inteira, para nao sobrescrever edicao alheia (a familia que `OP-408` mede).

Se o executor concluir que entregar copia em vez de editar o vivo NAO cumpre o objetivo de
`tarefa.md`, isso e limite de autoridade do papel: nao edite o vivo, e siga o rito de bloqueio
com oportunidade em vez de entregar artefato parcial.

**C. Os dois alvos, e somente eles.**

1. `outbox/resultado.md` (edicao no lugar, e o unico alvo vivo que o papel autoriza). Antes de
   editar, confira o sha256 contra o valor de A e contra a copia congelada em
   `bundle/arquivos/research/tarefas/T-072/outbox/resultado.md`. Se divergir, nao sobrescreva.
   Se bater: (a) retire da secao 4 a propriedade 2, a alegacao de complementaridade com
   `fila-parada`; (b) reescreva a secao 8 para dizer que o unico disparo fora da amostra e um
   lote de destravamento e nao uma taxa, usando apenas numeros ja publicados em `RC-T-072` e
   `OP-371`, cada um atribuido a quem o mediu (o parecer e de `agente-3`), sem recomputar
   nenhum; (c) onde as secoes 10 e 12 afirmam consequencia da severidade `media` ou cobertura
   por `fila-parada`, acrescente ressalva datada em vez de apagar o registro historico; (d) os
   achados nao bloqueantes de `RC-T-072` recebem so as limitacoes textuais que couberem sem
   medicao nova, e o que nao couber e listado como nao tratado; (e) acrescente secao nova com o
   antes/depois dos dois alvos, os comandos de verificacao e a declaracao explicita de que
   nenhuma medicao foi refeita. A secao 1 (hipotese pre-registrada) e os valores medidos das
   secoes 2 a 7 e 11 nao se reescrevem.
2. `outbox/codigo/retrospectiva.js`. Na linha da definicao do achado
   `gargalo-espera-recente`, troque `severidade: "media"` por `severidade: "baixa"`. E essa
   troca que o tira de `EMITEM`: `EMITEM` e um conjunto de SEVERIDADES consultado por
   `achado.severidade`, nao uma lista de chaves. NAO edite a linha `const EMITEM = ...`:
   mudar o conjunto mudaria a emissao de todos os outros achados de severidade `media`, que
   nao sao objeto desta tarefa. Pode ajustar os comentarios imediatamente vizinhos da
   definicao para que nao afirmem mais severidade `media`, citando `OP-371`. Nao toque
   `LIMIARES`, a condicao do gatilho, o texto do achado, `medirVazao` nem `papel_alvo`. O campo
   `tipo` nao e nomeado por `tarefa.md`; se entender que "registro" pede `tipo: "registro"`,
   NAO edite: declare a ambiguidade em `resultado.md`. Atualize `atualizado_em` do bloco
   `research-meta` da copia somente se declarar isso no diff.

**D. Criterio de morte de `tarefa.md`, pre-registrado e conferido ANTES de editar.** Releia a
entrega e o fonte congelados. Se a propriedade 2 ja estiver retirada, a secao 8 ja classificar
o disparo vivo como lote de destravamento E o achado ja estiver em severidade `baixa` fora de
`EMITEM`, registre que o conserto estava aplicado e nao altere nada. A montagem mediu as tres
condicoes como NAO satisfeitas (itens de A); o executor nao declara isso por confianca: mede
de novo no bundle e procura a forma em que estaria errado, por exemplo outra definicao do mesmo
achado em outro ponto do fonte, ou a propriedade 2 ja ressalvada em secao posterior da entrega.

**E. Criterio de morte de `OP-408`, que NAO e desta tarefa decidir.** `OP-408` (congelada
aqui) diz que ela e abandonada se, remontado o bundle sobre o fonte vivo, o diff entre o
congelado novo e o antigo tocar a definicao do achado `gargalo-espera-recente` ou `EMITEM`. A
medicao de A mostra que o diff toca UMA linha da definicao do achado (o campo `papel_alvo`
acrescentado em 2026-09-02) e nao toca a linha de `EMITEM`, a severidade, o gatilho nem o
texto. A montagem nao conclui se isso satisfaz o criterio: em 25/ago, quando `OP-408` foi
medida, as duas regioes eram byte-identicas, e o toque e posterior. Quem decide o estado de
`OP-408` e o curador. O executor leva o fato a `outbox/propostas.md` como oportunidade
(`propor.js iniciar` responde "ja existe": o arquivo da rodada 1 esta congelado aqui com a
decisao de `agente-3`; acrescente a proposta nova no mesmo formato, sem alterar as cinco ja
decididas) e nao edita `OP-408`.

**F. Aceitacao, que manda medir.** (1) `diff` entre o fonte congelado e
`outbox/codigo/retrospectiva.js`: conte as linhas alteradas e mostre o diff inteiro; qualquer
linha fora da definicao do achado e dos comentarios vizinhos (e de `atualizado_em`, se
declarado) reprova a copia. (2) `node --check outbox/codigo/retrospectiva.js` sai com 0. A
copia NAO e executavel a partir da outbox (os `require("./...")` resolvem para a pasta de
ferramentas), entao nenhum teste de comportamento e possivel nesta execucao: diga isso como
limitacao, e diga que a suite `research/testes/operacao.test.js` so pode ser rodada por quem
aplicar a copia ao vivo. (3) `grep -n` na copia mostrando a linha da definicao depois da troca
e a linha de `EMITEM` intacta. (4) antes/depois das secoes 4 e 8 de `resultado.md` por `diff`
contra a copia congelada. (5) sha256 final dos artefatos de outbox, com a convencao LF do papel
(secao 6). (6) declaracao explicita: nenhuma medicao foi refeita.

Nao escreva em `fontes-legadas/`, nao promova claim, nao altere parecer nem oportunidade, nao
confirme as proprias propostas e nao integre a propria entrega. Use somente o bundle; se faltar
contexto, devolva com ponto-alvo (papel, secao 9) em vez de pesquisar o repositorio.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e | fonte vivo de 2026-10-02, base byte a byte da copia corrigida que vai para outbox/codigo |  |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | parecer de merito que define a saida 2 e os achados nao bloqueantes |  |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 0f5bebb46db81bbb8c05cc9ad86a6e82b0d9e38735af5be9c90b31e7331de772 | oportunidade que transporta o achado 1 e fixa o reescopo conservador |  |
| OP-408 | research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md | 7135b1e63592791bc5f1381bcfbefa5b4199889c79e85bb2994c19cebce53f33 | causa do bloqueio de 25/ago e criterio de morte que a remontagem toca |  |
| a5ad5053-744b-43a5-89a5-d0237541bd26 | research/tarefas/T-072/eventos/000010-tarefa-transicao.md | 3c6f968bc7ce35c8c2e19d3174365b7759d8b3fcf336760d89c19c8d7571c840 | evento do reescopo pela saida 2 |  |
| 35517be2-9c6d-4846-bcf7-8fb678f2e035 | research/tarefas/T-072/eventos/000014-tarefa-transicao.md | 20d5f8e51194c55271429234d63ca456d5abb4e5c6eb3a4b4fc4115adc30d3c4 | evento do bloqueio pela guarda de sha256 |  |
| 7d37aa58-cfe5-4426-b3d8-05b4be580d7d | research/tarefas/T-072/eventos/000015-tarefa-transicao.md | 2fbe215670c0fe560c235ac154631a531621f989a70c9cd93205d07e625641bc | evento da reabertura sem mudanca de escopo, com o aviso sobre a regiao autorizada |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | entrega da rodada 1, estado de partida da edicao e base do antes/depois | montando_contexto |
| PROP-T-072 | research/tarefas/T-072/outbox/propostas.md | b9c9c7c5458b5a0b3ffac1abc4fda694d7ba37e9e176cca799173a1fe112188b | propostas da rodada 1 ja decididas, formato a preservar ao acrescentar | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de retrospectiva.js; a tarefa nao executa nem edita o modulo e a copia corrigida nao e executavel a partir da outbox |
| research/ferramentas/tarefas.js | dependencia estatica de retrospectiva.js; mesmo motivo de metadata.js |
| research/ferramentas/revisao-critica.js | dependencia estatica de retrospectiva.js; mesmo motivo de metadata.js |
| research/ferramentas/labs.js | dependencia estatica de retrospectiva.js; mesmo motivo de metadata.js |
| research/ferramentas/oportunidades.js | dependencia estatica de retrospectiva.js; mesmo motivo de metadata.js |
| research/testes/operacao.test.js | 412364 bytes; zero linhas para os literais gargalo-espera-recente e EMITEM (grep nomeado nas instrucoes, item A); a suite nao pode ser rodada contra a copia da outbox e fica para quem aplicar ao vivo, limitacao que o resultado tem de declarar |
| research/projecoes/retrospectiva-*.md | serie inteira excluida em bloco: 32 arquivos no disco em 2026-10-02 (ls research/projecoes, grep -c retrospectiva), de retrospectiva-2026-08-12.md a retrospectiva-2026-09-07-8.md; o reescopo proibe medicao nova e nenhuma projecao e lida |
| research/tarefas/T-072/bundle (bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024, 2026-08-25) | bundle anterior, obsoleto: congelava retrospectiva.js em f565a7a6; continua no git e foi movido para o scratchpad do ator; a comparacao antigo x vivo esta transcrita com comando nas instrucoes, item A |
| research/tarefas/T-072/eventos (os outros 13 eventos, 000001 a 000009, 000011 a 000013 e 000016) | ciclo da rodada 1 e transicoes de fila; os tres eventos que fixam escopo, bloqueio e reabertura estao em Arquivos |
| research/tarefas/T-105 e research/tarefas/T-106 | tarefas criadas das propostas 1 e 2 da rodada 1; objetos proprios (varrer todos os estados, calibrar a janela), fora do reescopo |
| research/oportunidades/OP-366, OP-367, OP-225, OP-223, OP-224 | citadas pela entrega e pelo parecer; nenhuma e alvo do conserto e o texto relevante ja esta em RES-T-072 e RC-T-072 |
| research/governanca/papeis/agente-cientifico.md | nao e linha de Arquivos porque o build o congela integral em bundle/papel.md |
| ferramentas nomeadas pelo papel (portao-precedencia.js, busca-literal.js, extrair-declaracao-js.js, montar-contexto.js, propor.js) | a tarefa nao afirma novidade, entao o portao de precedencia da secao 0.2 nao foi executado e nenhuma ausencia de precedente e alegada; a comparacao da copia e por diff do arquivo inteiro contra o congelado, nao por extracao de declaracao |
| fontes-legadas/ e entidades-nucleo (REGISTRY, STATE, RETRACTIONS) | o objeto e ferramenta de fluxo e entrega de tarefa, nao corpus cientifico nem claim |
| normas de research/taxonomia, research/schemas e research/governanca/protocolos | o papel e autossuficiente e a tarefa nao cria documento de tipo novo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
