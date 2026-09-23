---
id: OP-712
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: RC-T-100-r2 achados 1 e 2, conferidos por sub-agente-2-q (revisor-integrador) na conformidade de T-100 em 2026-09-10
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-712 — T-100 vai a estado terminal com os achados 1 (maior: H1 l.13 atribui 1,61x a alavanca, contra a secao 6.2 que o chama de numero de maquina em 2,11 nucleos) e 2 (menor: 17,6% dividido pelo teto de parede 9,16x e casado com o teto de CPU 7,49x) de RC-T-100-r2 abertos e sem rota, e a outbox fica final

## Oportunidade

Quando `T-100` sai de `em_conformidade` para estado terminal (`falhou --por-criterio-de-morte`,
rito de 2026-09-10), os achados 1 (`maior`) e 2 (`menor`) de `RC-T-100-r2` ficam `aberta`
sem nenhuma OP ou item de zeladoria que os carregue, e o `outbox/resultado.md` final
(`sha256` `a7bfc709f8543b3e...`, 29097 B) continua publicando os dois textos que eles medem:

| onde (vivo@a7bfc709) | o que diz | o que o proprio arquivo ou o CSV mede |
|---|---|---|
| l.13 (H1) | *"o paralelismo por linha do nivel A rende `1,61x` em 12 processos"* | l.364: *"`1,61x` e um numero de maquina em `2,11` nucleos efetivos, nao de algoritmo em `12`"* |
| l.349-351 | teto `7,49x`, e *"a realizacao alcancou `17,6%` do proprio teto de Amdahl"* | recomputado dos CSV: `1,6111/7,4944 = 21,50%`; `17,6%` so sai contra o teto de parede `9,1601x` (`1,6111/9,1601 = 17,59%`) |
| l.357-358 e l.437 | fracao do teto `52,5% -> 26,6% -> 17,6%` | e identicamente `nucleos_efetivos(W=12)/12` (`6,296/12`, `3,186/12`, `2,111/12`): como `c12 = 12M+E` por construcao de `M` e `E`, `speedup/teto_de_parede = (M+E/12)/parede12 = c12/(12*parede12)`. Contra o teto de CPU a serie seria `59,0% -> 32,9% -> 21,5%` |

Medido por `sub-agente-2-q` sobre `outbox/tabelas/*.csv` (vivos, que conferem com as copias
LF congeladas em `bundle:8cb2c13e`). A frase falseavel: nenhum artefato da fila leva estes
dois achados a um ato, e depois do estado terminal a `outbox/` nao volta ao executor.

## Por que vale

O H1 e a linha que o acervo indexa e cita; `RES-T-067` 10.3 sera confrontada com ele, e nao
com a correcao datada da secao 6.2. Um leitor que multiplique `17,6% x 7,49x` obtem `1,32x`,
e nao o `1,6111x` medido. E o mesmo padrao de `OP-623` (achado nao-bloqueante que perde a rota
quando o degrau fecha), agora no degrau terminal: la o parecer foi `resolvida` pela causa maior;
aqui a tarefa fecha com o parecer `aberta` e nenhum dono. O veredito cientifico nao depende de
nada disto: o braco 1 dispara sob qualquer das duas bases (`1,6111x < 2x`), e os dois tetos
(`7,49x`, `9,16x`) estao acima de `2x`.

## Custo estimado

Baixo em texto, sem experimento: o menor conserto que `RC-T-100-r2` ja escreveu (troca do H1,
ou bloco de correcao datada ao lado dele; e nomear a base do `17,6%`). O custo real e decidir a
porta, porque tarefa terminal nao volta ao executor: errata datada por tarefa nova, ou decisao
escrita de que o parecer `aberta` basta como registro.

## Critério de morte

Falha se, depois do ato que esta oportunidade gerar, qualquer um for verdade: (1) o H1 de
`T-100/outbox/resultado.md`, ou o documento que o substituir como leitura corrente, ainda
atribuir `1,61x` a alavanca sem correcao datada ao lado; (2) o `17,6%` ainda for apresentado
junto do teto `7,49x` sem nomear que e contra o teto de parede; (3) qualquer valor medido
(`T`, paredes, CPU, speedups, `f`, tetos) mudar. Se a decisao for nao consertar, ela tem de
ficar escrita aqui: silencio nao e decisao.

## Busca de duplicata

`grep` de `H1|l\.13|17,6%|teto de parede|9,16x` nas OPs que nomeiam `T-100`: `OP-444`
(`encerrada`; e a origem do conserto de 2026-09-01, de onde veio o `17,6%`), `OP-623`
(`aberta`; l.28 descreve o conserto de 2026-09-01 e cobre os achados 3 a 6 de `RC-T-100`, e
e anterior a `RC-T-100-r2`) e `OP-685` (`aberta`; l.67 cita o H1 de `RC-T-100-r2` so como
exemplo dos dois criticos duplicados). `grep RC-T-100-r2` em `research/oportunidades/`: `OP-683`
(data e log, a unica rota que `RC-T-100-r2` abriu) e `OP-685`. `research/zeladoria/`: zero.
Nenhuma carrega os achados 1 e 2 de `RC-T-100-r2`.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: decisão escrita de não consertar a outbox, como a própria morte exige ("silêncio não é decisão").** `T-100` está `falhou` (`grep estado_operacional`), e a outbox final não volta ao executor. Os dois achados (1 `maior`, 2 `menor`) seguem publicados em `RC-T-100-r2`, que é onde um leitor de `T-100` os encontra. Uma errata por tarefa nova sobre uma tarefa que falhou pelo próprio critério de morte gastaria três atores para corrigir a leitura de um resultado que o fluxo já declarou negativo. A questão de rota fica em `OP-619`, que recebeu esta instância.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
