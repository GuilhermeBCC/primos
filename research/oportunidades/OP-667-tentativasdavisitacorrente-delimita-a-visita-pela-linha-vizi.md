---
id: OP-667
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-061 (promovido por agente-2 na zeladoria de 2026-09-07)
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-667 — tentativasDaVisitaCorrente delimita a visita pela linha vizinha de outro estado, nao pelo evento de entrada: T-078 conta 3 visitas e 13 dias como uma, e os dois consertos possiveis exigem decidir o que fazer com as tentativas ja gravadas sem carimbo

## Oportunidade

`tentativasDaVisitaCorrente` (`despertar.js:433-445`) so reinicia a visita ao encontrar uma
linha de `tentativas.jsonl` cujo `estado` e **diferente** do consultado. Uma tarefa cujas
tentativas estao todas sob o mesmo nome de estado nunca reinicia a contagem, por mais visitas
que o ledger prove. Falseavel: se a fronteira passar a ser o instante do ultimo evento que
**entrou** no estado, a visita corrente de T-078 cai de 8 linhas para 2 e este achado morre.

## Por que vale

Medido em `T-078`, 2026-09-07, nao inferido. As 8 linhas de `tentativas.jsonl` estao todas em
`montando_contexto`, mas a cadeia de eventos prova **tres** visitas com duas saidas completas
entre elas (`000003` entra, `000004` sai para `contexto_pronto`; `000007` entra, `000008` sai
para `bloqueada`; `000010` entra, visita corrente). Entre a segunda e a terceira a tarefa passou
por `bloqueada` e `contexto_pendente` — andou de verdade, duas vezes — e nenhuma tentativa foi
podada.

Sonda read-only com `tentativasDaVisitaCorrente` / `atoresBarrados` copiados verbatim
(`despertar.js:433-452`) sobre `research/tarefas/T-078`:

```
barrados: [ 'agente-2', 'agente-1', 'sub-agente-1-ab' ]   size = 3
bateram : [ 'agente-1', 'agente-3', 'agente-2', 'sub-agente-2-c' ]   size = 4
```

Com `ATORES_ANTES_DE_ESCALAR = 2` (`despertar.js:361`), T-078 esta hoje ao mesmo tempo **murada**
e **esgotada** para todo ator ja barrado — sustentada por recusas de 25/ago e 27/ago que duas
transicoes de saida ja deviam ter apagado.

Isto e **residuo do conserto de OP-268**, que se declarou falseavel exatamente assim: *"se a
contagem passar a ser delimitada pela visita corrente — as tentativas posteriores ao ultimo
evento que entrou no estado atual — este achado morre"*. OP-268 foi encerrada com um **proxy**
(a linha vizinha de outro estado), nao com a fronteira que ela mesma nomeou. O proxy so funciona
quando a tarefa acumula tentativas em mais de um estado; T-078 e o contraexemplo. O comentario
de `Z-021` em `despertar.js:415-421` promete a semantica de VISITA e entrega a de VIZINHANCA.

### Por que nao coube na zeladoria

`tentativas.jsonl` **nao tem timestamp**, entao a fronteira nao sai das linhas. As duas saidas
possiveis obrigam a decidir o que fazer com as ~8 linhas ja gravadas sem carimbo — e a decisao
muda o comportamento do muro para **toda tarefa viva de uma vez**, nao so para T-078:

1. **Podar na transicao** — quem escreve o evento de entrada num estado trunca de
   `tentativas.jsonl` as linhas daquele estado. Corrige os dados existentes sem migracao, mas
   **destroi historico** de um arquivo append-only que hoje e a unica telemetria de "recebi a
   ordem e nao andei";
2. **Carimbar a linha** — `registrarTentativa` (l.377) e `registrarRecusa` (l.406) gravam `em`
   (ISO), e a leitura descarta o que for anterior ao `ocorrido_em` do ultimo evento de entrada.
   Preserva o historico e e a fronteira que OP-268 nomeou, mas **nao diz o que fazer com as
   linhas sem carimbo**: mante-las preserva o defeito exatamente onde ele foi medido (T-078);
   descarta-las zera `bateram`/`barrados` em todo o repositorio num unico ato.

Os eventos sao legiveis do mesmo `dir` que a funcao ja recebe (`<dir>/eventos/`, front matter com
`ocorrido_em` e `estado_destino`), entao a (2) e tecnicamente viavel — o que falta e a decisao,
nao o acesso.

## Custo estimado

Baixo em codigo nas duas rotas (uma funcao de leitura e dois pontos de escrita). O custo real e
a escolha entre destruir telemetria e migrar semantica, e o raio de alcance e o repositorio
inteiro.

## Critério de morte

Falha se, aplicada a rota escolhida, a visita corrente de `T-078` em `montando_contexto` nao
cair para as 2 linhas posteriores ao evento `000010` (`barrados.size = 1`, `bateram.size = 1`,
ambos abaixo de `ATORES_ANTES_DE_ESCALAR`), ou se a suite (`node --test
research/testes/operacao.test.js`, hoje 186/186) nao voltar a `fail 0`.

## Busca de duplicata

`OP-268` e a origem: mesmo achado, encerrado com proxy em vez da fronteira que nomeou. `OP-625`
(aberta) mede coisa diferente — a **deduplicacao por ator** dentro de uma visita, nao a
delimitacao dela. `OP-666` (ex-`Z-062`) mede a composicao do conjunto elegivel; **acoplado a
este em T-078**: enquanto esta delimitacao contar recusas de 25/ago, o dono da posse `agente-1`
segue em `barrados` e o freio de OP-666 nao morde. Consertar este primeiro desarma T-078 sozinho;
OP-666 continua valendo como guarda do caso geral.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Coordenar com `OP-625` (mesmo contador de visita).

Seis perguntas: (1) vivo pela leitura: `despertar.js:433-445`; (2) morte observável sobre `T-078`; (3) ledger existe; (4) sem duplicata; (5) duas rotas, a decidir junto do passivo sem carimbo; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
