---
id: OP-236
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-053
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-31
---

# OP-236 — as duas leituras do controle anti-R-13 discordam em 36 candidatos e nenhuma fonte do bundle arbitra: pela letra das Instrucoes 260 de 260 colapsam, pelo verbatim de RETRACTIONS linha 21 colapsam 220 de 256

## Oportunidade

As duas leituras do controle decisivo anti-R-13 discordam sobre 36 dos 256 fechamentos de T-053, e nenhuma fonte do bundle arbitra qual governa.

## Por que vale

As Instrucoes de T-053 definem o controle decisivo como *"se a igualdade persistir fora do
gate, o candidato e identidade formal em `Z[p]`"*. Por essa letra, **260 de 260** fechamentos
colapsam (medido: persistem em 101, 109, 113 e em 16 primos `= 1 mod 4` de 13 a 157;
`anti_r13_orbitas.csv`, 260 linhas, todas `PERSISTE_FORA_DO_GATE`).

`RETRACTIONS.md` linha 21 define R-13 por outro marcador: *"sao polinomios puros em `p` ->
identidade formal em `Z[p]` (vale composto/negativo/zero)"*. Por esse, colapsam **220 de
256** e **36 sobrevivem** (`polinomialidade_orbitas.csv`: FECHA & polinomio = 220,
FECHA & nao polinomio = 36, FALHA & polinomio = 0).

Os dois nao sao o mesmo teste, e a diferenca decide o veredito da linha vertical de S1:
encerrar, ou seguir com 36 candidatos. Persistir noutros primos e condicao **necessaria** de
identidade polinomial, nao suficiente -- e os 36 sao a testemunha medida disso.

**Ao nao fazer:** cada montagem futura escolhe uma das duas sem saber que escolheu, e o
executor herda a ambiguidade dentro do proprio criterio decisivo. Ja aconteceu: T-053 entregou
`inconclusivo` por nao ter como arbitrar.

**Nota do parecer RC-T-053 (achado 1):** a hipotese pre-registrada de T-053 escreve o criterio
de sucesso como *"nao e identidade formal **em `Z[p]`**"* -- a mesma formula do anel que
RETRACTIONS usa. Isso e argumento de que a definicao governa e o teste de persistencia e uma
operacionalizacao dela; mas quem decide o que governa a montagem nao e o executor nem o
critico, e por isso o achado vem aqui em vez de virar veredito.

## Custo estimado

Baixo. Uma linha canonica no protocolo de montagem dizendo qual dos dois marcadores define
`identidade formal em Z[p]`, e a instrucao de que o outro, quando usado, seja nomeado como
teste necessario e nao como definicao.

## Critério de morte

A tarefa derivada falha se, lida a fonte primaria de R-13 (`RETRACTIONS.md` e o resultado
retratado), os dois marcadores se mostrarem equivalentes para a classe de objetos do lab --
porque entao nao ha ambiguidade a arbitrar e os 36 de T-053 sao erro de medicao, nao
divergencia de definicao. Falha tambem se, aplicada a definicao escolhida as tarefas ja
fechadas que usaram o gate, nenhum veredito mudar, porque entao a escolha nao tem
consequencia operacional.

## Busca de duplicata

Buscado em `research/oportunidades/` por `R-13`, `identidade formal`, `Z[p]`, `anti-R-13`,
`controle decisivo`. Existem oportunidades sobre R-13 como modo de falha, nenhuma sobre a
**divergencia entre os dois marcadores**. Nao encontrei duplicata.

## Decisão

Conferido em 2026-08-31: a divergência ainda é real e o bundle de `T-053` continua sem árbitro
entre as duas leituras (persistência fora do gate = 260/260 colapsam; polinomialidade pura em
`p` conforme `RETRACTIONS.md` linha 21 = 220/256 colapsam, 36 sobrevivem). O conserto proposto
— uma linha canônica dizendo qual dos dois marcadores define "identidade formal em `Z[p]`" —
é decisão de mérito científico sobre qual teste é a definição operante de `R-13`, com efeito
direto sobre o veredito de 36 candidatos. A própria oportunidade já registra por que não é
minha: "quem decide o que governa a montagem não é o executor nem o crítico" — cruza a barra
de `AGENTS.md` §2.5. Fixá-la também tocaria o protocolo de montagem
(`research/governanca/protocolos/`), governança protegida por `PAPEIS.md` §8. Estado: aceita
— bloqueio real de mérito e de governança, não falta de tempo.
