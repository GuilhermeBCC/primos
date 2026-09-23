---
id: OP-654
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-112 (merito, revisor-critico agente-3, ao confirmar propostas)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-654 — os quatro achados de RC-T-107 pedem menor conserto DENTRO de RES-T-107, que esta concluida e imutavel: segunda instancia da mesma anatomia de OP-578 (T-141), que e instancia e nao caso geral

## Oportunidade

`RC-T-107` (`severidade: maior`, `estado: aberta`, autor `agente-2`) tem quatro achados cujo
**menor conserto** esta escrito para acontecer **dentro de `RES-T-107`**, e `T-107` esta
`concluida`: artefato de `outbox` de tarefa concluida e imutavel, e nenhum degrau do fluxo serve
parecer aberto a ator nenhum depois de `concluida`. A frase falseavel: **os quatro consertos
menores de `RC-T-107` nao tem nenhuma rota no fluxo atual que os leve a um leitor de
`RES-T-107`, e o unico transporte que ja funcionou foi decisao de montagem de um terceiro.**

## Por que vale

Medido ao confirmar as propostas de `T-112` (papel `revisor-critico`, secao 12), conferido nos
arquivos vivos e nao no bundle:

- `research/revisoes/RC-T-107-...md` — `severidade: maior`, `estado: aberta`;
- `research/tarefas/T-107/tarefa.md` — `estado_operacional: concluida`.

Os quatro achados pedem, cada um, uma edicao em `RES-T-107`: acrescentar a secao 3.2 a linha
restrita a `m >= 5` (achado 1), trocar uma frase da secao 2 (achado 2), corrigir a receita de
verificacao da secao 1.8 (achado 3) e acrescentar uma nota a secao 3.1 (achado 4). Nenhuma pode
acontecer.

**Correcao ao texto da proposta que originou este registro, feita por quem a admitiu.** A
proposta do executor de `T-112` afirma que os quatro achados ficam sem rota. Conferido no
parecer: o proprio `RC-T-107`, na secao `## Oportunidades`, encaminhou o achado 2 para fora como
oportunidade de processo (a forma geral esta citada em `RES-T-112` secao 2.2 como `OP-447`) e
declarou por escrito que **nao** abriria oportunidade sobre os achados 1, 3 e 4 porque *"os tres
tem menor conserto dentro da propria entrega e nao valem fora dela"*. Portanto o numero medido e
**tres sem rota nenhuma** (1, 3, 4) e **um com rota parcial** (2, cuja forma geral saiu, e cujo
conserto de texto dentro de `RES-T-107` continua impossivel). O defeito de desenho e o mesmo; a
contagem e menor do que a proposta diz.

**O ganho concreto** e o achado 1: ele mede que, restrita ao regime `m >= 5`, a grade primaria da
ordenacao **identica** sob `A` e sob `Q`. Quem le `RES-T-107` secao 3.2 hoje nao ve essa
restricao. `T-112` so a teve porque a montagem congelou `RC-T-107` inteiro ao lado da entrega —
decisao de um executor, nao rota do fluxo. **O que se perde ao nao fazer:** a proxima tarefa que
citar `RES-T-107` secao 3.2 sem congelar `RC-T-107` junto cita a leitura que o parecer corrige.

**Segunda instancia da mesma anatomia, e por isso vale como medicao e nao so como queixa.**
`OP-578` (`aberta`, origem `T-141`, classe `residuo-de-conserto`) registra o mesmo padrao: dois
achados `menores` de `RC-T-141-r2` abertos contra uma `T-141` `concluida`. Conferido no arquivo:
`OP-578` esta enunciada como **instancia** — a frase falseavel dela nomeia
`outbox/codigo/medir-artefatos-citados.js` e as contagens de `T-141` —, e **nao** como caso
geral. Logo esta nao e duplicata dela: as duas juntas sao a segunda medicao independente do
mesmo defeito de desenho, o que importa para qualquer criterio de morte contado em instancias.

## Custo estimado

Baixo para medir, medio para consertar. Medir e uma varredura de `research/revisoes/` cruzando
`estado: aberta` com `estado_operacional` da tarefa alvo — as duas informacoes estao em front
matter e o custo e de minutos. Consertar exige decisao de desenho que **nao** e desta
oportunidade: ou o fluxo passa a servir parecer aberto contra tarefa concluida a algum papel, ou
a imutabilidade de `outbox` ganha uma excecao anotada, ou o achado sem rota vira oportunidade por
obrigacao no ato de fechar a tarefa. As tres tem custo diferente e a escolha e do planejador.

## Critério de morte

Se a varredura de `research/revisoes/` encontrar **zero** pareceres com `estado: aberta` cujo
alvo esteja `concluida` alem de `RC-T-107` e `RC-T-141-r2`, entao o padrao tem duas instancias em
toda a historia e nao e defeito de desenho e sim residuo de duas rodadas — a tarefa derivada
falha por nao sustentar mudanca de fluxo, e o registro fica como nota nas duas tarefas.

## Busca de duplicata

Buscada em `research/oportunidades/` a partir do ponteiro que a propria proposta declarou
(`OP-578`, chegada na ordem da rodada de `T-112`). Lido o corpo de `OP-578`: e instancia de
`T-141`, nao caso geral — ver acima. Nao busquei a fila inteira por termo livre; a busca feita e
a que a proposta pedia, e declaro o limite em vez de afirmar cobertura.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-619` na parte de desenho, e a parte de caso é conserto em entrega concluída.** A OP se declara segunda instância da anatomia de `OP-578` e deixa a decisão de desenho explicitamente fora de si. Essa decisão é o objeto de `OP-619`. A morte desta OP pedia mais de duas instâncias: esta triagem registrou três em `OP-619` (`RC-T-141-r2`, `RC-T-107`, `RC-T-100-r2`), então o padrão fica documentado lá. Os quatro achados de `RC-T-107` seguem no parecer.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
