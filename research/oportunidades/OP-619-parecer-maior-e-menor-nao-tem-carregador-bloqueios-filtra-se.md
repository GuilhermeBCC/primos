---
id: OP-619
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-052 (promovida por agente-1 na fila de zeladoria, 2026-09-05); medido em RC-T-151-r2 por sub-agente-1-s na volta 4 de T-151
papel_alvo: planejador
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-619 — parecer 'maior' e 'menor' nao tem carregador: bloqueios() filtra severidade bloqueante e e o unico leitor de projetar.js, retrospectiva.js e despertar.js, entao a linha 'registra e segue' de revisor-critico.md:160 autoriza fechar tarefa contra um residuo que nao aparece em lugar nenhum

## Oportunidade

`revisao-critica.js:99-100` declara em comentario que `maior` e `menor` "entram na projecao e
na retrospectiva, nao na porta", e a segunda metade e falsa. `bloqueios()` filtra
`estado === "aberta" && severidade === "bloqueante"` (`revisao-critica.js:104`), e e a UNICA
porta de leitura que os consumidores usam. Medido em 2026-09-05 por
`grep -rl "bloqueios(" research/ferramentas/`, que devolve 7 arquivos — `revisao-critica.js`,
que a define, e **seis** consumidores, todos entrando pela funcao filtrada:

- `projetar.js:16` importa `{ bloqueios }` e o chama em `:102` (`contested_by`/`objections`);
- `retrospectiva.js:38` importa `{ alvoCobre, bloqueios }` e monta `bloqueiosLista` em `:538`;
- `despertar.js:25` importa `bloqueios` como `pareceresBloqueantesPorAlvo`, e o comentario de
  `:723` diz textualmente que serve so parecer que trava tarefa viva;
- `migrar.js:19`/`:288` usa `bloqueios(projectRoot).get(entityId)` como trava de promocao;
- `validar.js:16`/`:526` usa o mesmo mapa na validacao;
- `planejar.js:284-286` monta `new Set(bloqueios(PROJECT_ROOT).keys())`.

Nenhum deles importa `pareceresEm` ou `varrerPareceres`, as duas funcoes que devolveriam parecer
de QUALQUER severidade.

**Uma excecao, e ela e o unico leitor que existe** — e por isso a formulacao de `Z-052`
("sobrevive so como arquivo") esta um grau forte demais: `despertar.js:1122` chama
`pareceresEm(...).filter((p) => p.estado === "aberta")`, SEM recorte de severidade. Um parecer
`menor` aberto chega, ali, ao ator que recebe ordem de `revisor-critico` contra aquela mesma
tarefa — para nao duplicar parecer ja escrito. O outro uso de `pareceresEm`, em `:628`, volta a
filtrar `estado === "aberta" && severidade === "bloqueante"`.

Consequencia falseavel, ja descontada a excecao: um parecer `menor` ou `maior` `aberta` nao entra
na projecao, nao entra na retrospectiva, nao gera ordem e nao trava nada. Ele aparece para
exatamente um leitor — o proximo `revisor-critico` da MESMA tarefa, enquanto ela seguir viva — e
some no instante em que a tarefa fecha, que e justamente quando o residuo passaria a importar.

## Por que vale

A tabela de severidades de `research/governanca/papeis/revisor-critico.md:160` diz "registra e
segue" para `menor`, e e essa linha que autoriza um integrador a fechar tarefa deixando um
`menor` aberto. Foi exatamente o argumento usado para aceitar `T-151` (volta 4, parecer
`RC-T-151-r2`). O carregador que a norma pressupoe nao existe: o residuo que ela manda registrar
nao e lido por ninguem depois. Sem conserto, toda severidade abaixo de `bloqueante` e um jeito
educado de descartar achado — e o custo aparece so quando alguem procura o achado e nao o acha.

## Custo estimado

Baixo em codigo, e a decisao e que e cara. Duas saidas, medidas em `Z-052`:

(a) corrigir o comentario de `revisao-critica.js:99-100` para o que o codigo faz. Um ato, mas
sela o status quo: aceita que `maior`/`menor` morram no proprio arquivo, e entao a linha
"registra e segue" de `revisor-critico.md:160` precisa dizer isso;

(b) fazer o comentario ficar verdadeiro: `projetar.js` e `retrospectiva.js` passam a ler
`pareceresEm`/`varrerPareceres` sem o filtro de severidade, marcando `bloqueante` como porta e
`maior`/`menor` como anotacao. Muda o que a retrospectiva emite, e por isso nao cabe num ato
de zeladoria.

Escolher entre (a) e (b) e decidir se `menor` e registro com leitor ou registro sem leitor —
questao de norma (`revisor-critico.md`), que `escalada-ao-dono.md` §1 poe fora de zeladoria.

## Criterio de morte

Escolhida a saida, a tarefa derivada falha se, depois do conserto:

- em (a): existir qualquer consumidor de `research/revisoes/` que leia `maior`/`menor`, ou a
  tabela de `revisor-critico.md:160` continuar prometendo carregador que nao existe;
- em (b): um parecer `menor` `aberta` contra alvo vivo NAO aparecer na saida de `projetar.js`
  nem na de `retrospectiva.js`, OU um parecer `menor` passar a BLOQUEAR transicao — trocar
  registro sem leitor por porta a mais e o modo de errar deste conserto.

## Busca de duplicata

`grep -rl "bloqueios(" research/ferramentas/` e leitura dos seis consumidores, mais
`grep -rli "parecer menor|severidade" research/oportunidades/`, em 2026-09-05. Os dois vizinhos
mais proximos, e nenhum e duplicata:

- `OP-068` (**encerrada** em 2026-08-15) mede o vocabulario: o papel declarava `substantivo` e a
  ferramenta aceitava `maior`. E sobre COMO a severidade se chama; esta e sobre o que acontece
  com ela depois de gravada;
- `OP-566` (citada em `retrospectiva.js:620`) mede que nenhum degrau da escada serve o
  fechamento de parecer. La o parecer `bloqueante` APARECE na projecao e ninguem o fecha; aqui o
  `menor` nem chega a aparecer.

Nenhuma oportunidade aberta cobre o descompasso entre o comentario de `:99-100` e os consumidores.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. É o registro canônico da família "achado `maior` ou `menor` sem carregador depois que a tarefa fecha". Esta triagem recusou três instâncias dessa família e mandou a evidência delas para cá: `OP-578` (`RC-T-141-r2`, `T-141` concluida), `OP-654` (`RC-T-107`, `T-107` concluida) e `OP-712` (`RC-T-100-r2`, `T-100` falhou). Com elas somam pelo menos três pareceres não bloqueantes abertos contra tarefa terminal, e isso responde à morte de `OP-654` (mais que duas instâncias).

Seis perguntas: (1) vivo: a OP nomeia `grep -rl "bloqueios(" research/ferramentas/` (7 arquivos) e a linha `revisao-critica.js:104`; não reexecutei; (2) morte observável para cada uma das duas saídas; (3) código existe; (4) é a canônica da família; (5) as duas saídas (a) e (b) estão nomeadas. A escolha entre elas é a parte cara, e a tarefa derivada deve começar por ela; (6) (a) cabe num ciclo; (b) provavelmente também.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
