---
id: OP-622
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: T-120 / RC-T-120-r7
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-622 — constante de conferencia exportada e nunca lida atravessa 5 reentregas e 3 pareceres sem ser notada: COM_PISO_RESOLUCAO (as 11 grades transcritas de RES-T-116 sec 7.1) e declarada como dado de entrada de uma predicao em medir-resolucao-horas.js:256, exportada em :864, e lida por nenhum caminho de codigo; o teste de mecanismo de P-A que ela existia para servir nunca foi escrito

## Oportunidade

Uma constante declarada em código como **dado de entrada de uma predição** pode ficar morta —
declarada, exportada, e lida por nenhum caminho — sem que o programa, as tabelas de saída ou a
revisão percebam; e uma varredura de *identificador exportado e nunca lido* nos `.js` da
`outbox` pega esse caso em segundos, antes da primeira entrega.

**Frase falseável:** existe hoje, em `outbox/codigo/` de tarefas já entregues, ao menos um
identificador declarado com comentário de propósito (`dados de entrada`, `conferencia`,
`predicao`) que nenhum caminho de código lê.

## Por que vale

**Medido em `T-120`, e é o caso que originou esta oportunidade.** `COM_PISO_RESOLUCAO` — as 11
grades de `RES-T-116` seção 7.1 com `min_t s = 0,1` no argmax de `A` — é declarada em
`research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js:256`, sob o comentário
*"constantes de conferencia, novas em T-118 (dados de entrada)"* e *"Usadas so para testar a
predicao P2 (pre-registro 1.2)"*, e exportada em `:864`. A varredura completa do identificador
no instrumento devolve exatamente essas duas ocorrências. O identificador **não aparece** em
`outbox/tabelas/medicao.txt` (a saída integral do programa), e aparece em
`outbox/resultado.md` **numa única linha** — a `351`, dentro da tabela que afirma consumi-lo.

**O ganho concreto é duplo.**

1. **Pega o defeito no lugar certo.** A constante atravessou **cinco reentregas** e **três
   pareceres** sem ser notada, e só apareceu porque a quinta reentrega publicou uma tabela
   afirmando consumi-la — isto é, o defeito só ficou visível quando virou uma *afirmação
   falsa publicada*, que é o pior momento possível para descobri-lo. Uma varredura mecânica o
   teria pego na primeira rodada, quando o conserto era escrever o teste;
2. **O teste que falta é barato e o número é informativo.** A constante existia para medir o
   **mecanismo** que o pré-registro deu como razão de `P-A` (`pre-registro.txt:41`–`43`:
   *"espero que a maioria dessas 11 perca o argmax atual"*). Medido em `RC-T-120-r7` sobre a
   mesma cadeia congelada: **das 11, o argmax de `A` trocou em `1` e se manteve em `10`** — só
   `G3` (`W=1 → W=2`). O mecanismo nomeado falhou ainda mais fundo que a contagem, o que
   **reforça** a falsificação de `P-A`. Esse número não está publicado em lugar nenhum.

**O que se perde ao não fazer:** a linhagem continua produzindo instrumentos cujos comentários
de propósito não são conferíveis contra o que o código de fato faz, e o único detector é um
revisor que decide varrer um identificador à mão. Pior: uma constante morta transcrita de uma
fonte cujo pino **não** confere (`RES-T-116`, `OP-592`) dá ao auditor a impressão de que uma
conferência contra aquela fonte existe. Ela não existe.

## Custo estimado

**Baixo — horas, não dias.** A varredura é sintática e não precisa executar nada: para cada
`.js` de uma `outbox`, listar os identificadores de topo (`const`/`let`/`function`) e contar
ocorrências fora da declaração e fora do bloco `module.exports`. Zero ocorrências ⟹ candidato.

**O que a torna cara é só o ruído**, e ele é conhecido: exportação deliberada para consumo por
outro programa (legítima), acesso dinâmico por string (`module.exports[nome]`), e destructuring
com renome. As três são detectáveis e devem entrar como exceções declaradas, não como
tolerância silenciosa — senão a varredura vira carimbo. No caso medido, as três foram
verificadas e nenhuma se aplica.

## Critério de morte

**A tarefa derivada falha se a varredura, rodada sobre as `outbox/codigo/` de todas as tarefas
entregues, não separar sinal de ruído** — concretamente, se produzir uma taxa de falso positivo
acima de `50%` (isto é, se mais da metade dos identificadores apontados como mortos forem
exportações legítimas consumidas por outro programa, acesso dinâmico ou renome). Nesse caso a
varredura custa mais atenção do que economiza e **não deve ser adotada**.

Falha também, por vacuidade, se `COM_PISO_RESOLUCAO` em `T-120` for o **único** caso em todo o
corpus: um detector para uma ocorrência única é mais caro que a ocorrência, e o conserto certo
é o de `RC-T-120-r7` (uma célula em `resultado.md:351`), não uma ferramenta.

## Busca de duplicata

Varri `research/oportunidades/` (regex, sem distinguir maiúsculas) por
`nunca lida | codigo morto | dead code | constante morta | identificador .* nao lido |
exportad. e nunca`, e li também as 18 abertas roteadas ao papel na ordem desta rodada.

A varredura devolveu **11 arquivos**; tirando `OP-622` e o seu `.log`, sobram **9 arquivos** sob **7 IDs distintos** (alguns entram com o `.md` e o `.log.md`): `OP-135`,
`OP-181`, `OP-237`, `OP-410`, `OP-412`, `OP-567`, `OP-579`. **Nenhum é duplicata** — os hits
são de vocabulário (`constante`, `nao lido`) em objetos diferentes: portão de `migrar.js`
(`OP-579`), cota por classe (`OP-567`), coluna `zeros` de tabela congelada (`OP-237`), gate de
base composta (`OP-181`), contabilidade de recusa e de declaração de oportunidade (`OP-410`,
`OP-412`), `papel_alvo` em `planejar.js` (`OP-135`).

**Das roteadas a esta ordem, as vizinhas mais próximas, e por que nenhuma cobre esta:**

- **`OP-599`** e **`OP-604`** tratam do `grep -icF` que aborta — também um método de varredura
  defeituoso, mas o objeto é *contagem de termos em prosa congelada*, não *identificador de
  código não lido*. São vizinhas, não duplicatas;
- **`OP-590`** e **`OP-592`** são de proveniência de bundle (pino `CRLF`/`LF`; fonte congelada
  que não sabe da errata). Tocam a mesma seção `0.2` de `T-120` e nada mais;
- **`OP-587`** é sobre motivo de transição aceitar placeholder. Outro eixo.

**Nada encontrado que cubra o objeto desta.** Registro o limite da busca em vez de escondê-lo:
a varredura por regex cobre o corpo de todas as oportunidades, mas os termos são meus — uma
duplicata escrita com vocabulário que eu não previ passaria por ela.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o único caso conhecido está numa tarefa que falhou, e o detector proposto não tem segundo caso.** `T-120` está `falhou` (`grep estado_operacional`), então a constante morta em `medir-resolucao-horas.js` não sustenta nada vivo. A própria morte admite que um detector para uma ocorrência só custa mais do que previne. Uma varredura de identificador exportado e nunca lido em todas as outboxes é ferramenta nova de custo incerto (a morte já prevê falso positivo acima de 50%). Reabrir se aparecer um segundo caso numa entrega viva.
