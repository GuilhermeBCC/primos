---
id: OP-691
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: DEC-011, licao 1 (prova formal)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-691 — piloto de prova formal em Lean 4 das formulas exatas c3 e c4 de cliques do grafo de Paley: a condicao 1 da barra ja admite prova formal completa e nenhum claim do acervo tem prova verificada por maquina

## Oportunidade

**Enunciado falseável:** as fórmulas exatas de contagem de 3-cliques (`c3`) e 4-cliques (`c4`)
do grafo de Paley `P_p`, que `research/labs/sato-tate-vertical-cliques/lab.md:25` registra como
*"fórmula validada e composição formal (R3 interno para J(p)=2u)"*, podem ser **enunciadas e
provadas em Lean 4 sobre Mathlib com zero `sorry`**, e o par `arquivo .lean` + `lake build`
satisfaz a condição 1 de `AGENTS.md` §2.5 na modalidade *"prova formal completa"* — na leitura
`[juízo]` de que prova **verificada por máquina** é a forma mais forte dessa modalidade. O texto
da condição não diz quem verifica; hoje, nos claims que a satisfazem por prova, quem verifica é
humano (medido abaixo). Falsifica-se de duas formas: a formalização não fecha dentro do
orçamento da §Custo, ou o enunciado exato exigido pelo Lean revela hipótese que o claim não
escreve (e isso não mata a oportunidade — é o achado dela, ver §Critério de morte).

Este é um **piloto**, não uma norma: ele não torna Lean obrigatório para nada. Mede se a
modalidade "prova formal completa" é atingível por este fluxo, com que custo, e o que ela pega
que o gate de tautologia não pega.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** a pesquisa que fica mais confiável é o carro-chefe.
`c3`/`c4` são a base da escada de Paley; `c5`/`c6`/`W3` herdam delas, e `c6`/`W3` é a fronteira
declarada do lab. Prova formal na base é o que separa "fórmula exata que bateu em 35 primos" de
teorema — e o papel `revisor-critico.md` §3 registra, verbatim, o que a diferença já custou:

> Custou um R3: uma "fórmula exata" com erro absoluto zero em 35 primos, incluindo 5 predições
> cegas out-of-sample, era uma identidade em `Z[p]`.

O gate de tautologia (§3 do mesmo papel) pega esse erro **depois**, avaliando em `p` não-primo.
Lean pega **antes**, por construção: o tipo do teorema tem de nomear o objeto — o corpo finito e
o grafo de Paley sobre ele, com o caractere quadrático como adjacência —, e uma identidade
polinomial vazia não fecha contra esse objeto; ela só fecha em `Z[p]`. É a mesma proteção, movida
da auditoria para o enunciado. **Cuidado que `OP-350` (aceita) já mediu:** para `c4` a candidata
vale legitimamente em `GF(q)` com `q` não-primo, porque o objeto existe fora dos primos; por isso
o enunciado certo nomeia o corpo finito, e **não** exige `p` primo como se isso fosse a proteção
— exigir isso reproduziria o erro que `OP-350` nomeia.

**A régua externa mudou em 2026-09-08, e está em `DEC-011` §3 `[fonte externa]`:** as duas provas
de blow-up anunciadas naquela semana (OpenAI para Navier–Stokes forçado; Alpöge–Buckmaster para
IPM, Boussinesq e Euler 3D) foram entregues **com formalização em Lean**. Alpöge–Buckmaster
anunciaram primeiro, com preprints e Lean públicos, e a OpenAI reconhece a prioridade deles em
Euler forçado; `[juízo]` é o artefato público e verificável que sustenta essa prioridade quando o
segundo anúncio chega 12 horas depois. `DEC-011` retém a publicação até um problema do milênio
resolvido; quando ela liberar, prova formal é o que a comunidade e o Clay Mathematics Institute
vão pedir primeiro, e o projeto não tem uma linha de Lean.

**O que se perde ao não fazer:** os claims que satisfazem a condição 1 por prova continuam
sustentados por prova **escrita e auditada por humano** — `C-109` (R4) e `C-111` são os dois que
citam prova completa, e nenhum dos 76 é verificado por máquina — e por um gate de tautologia que
só corre quando alguém lembra de correr (`OP-286`, aceita, mediu três entregas seguidas sem
rodá-lo).

**Medido em 2026-09-09, a partir da raiz do repositório:**

```sh
grep -n "prova formal" AGENTS.md
# 81: 1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte

grep -rhn "^rigor:" research/evidencias/brain/C-*/evidencia.md | sed 's/^[0-9]*://' | sort | uniq -c
#   3 rigor: R0    6 rigor: R1    34 rigor: R2    32 rigor: R3    1 rigor: R4

grep -rli "prova completa\|prova formal\|demonstra[çc][aã]o formal\|theorem1_proof" research/evidencias/brain/C-*/evidencia.md
# research/evidencias/brain/C-109/evidencia.md   ("Prova completa: artigos/10_rh_primorial_obstructions/theorem1_proof.md")
# research/evidencias/brain/C-111/evidencia.md

grep -rli "lean 4\|lean4\|mathlib" research/labs research/governanca research/evidencias research/MANIFESTO.md AGENTS.md | grep -v DEC-011
# research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md — nota em `externas/` sobre trabalho de terceiros, não claim C-NNN

which lean lake elan
# nenhum dos três no PATH
```

## Custo estimado

**Médio, e o que o torna caro é o ambiente, não a matemática de `c3`.**

- **Ambiente:** `elan` + Lean 4 + Mathlib nesta máquina (Windows 11). O cache de Mathlib
  (`lake exe cache get`) é de gigabytes, e nenhum ator do fluxo tem trilha de Lean registrada.
  Ordem de grandeza: um dia de tarefa de plataforma só para `lake build` de um projeto mínimo
  passar;
- **`c3` [juízo]:** o grafo de Paley entra como `SimpleGraph (ZMod p)` com adjacência pelo
  símbolo de Legendre (`legendreSym`, já em Mathlib); contar triângulos reduz a uma soma de
  caracteres quadráticos de segunda ordem, que Mathlib cobre pela maquinaria de somas de Gauss.
  Dias de tarefa, não semanas;
- **`c4` [juízo]:** a fórmula de Evans–Pulham–Sheehan (1981) depende da representação
  `p = a² + b²`, isto é, de somas de Jacobi de caracteres de ordem 4. Mathlib tem somas de Jacobi,
  mas a avaliação específica é trabalho novo. Semanas. É por isso que o piloto mínimo é `c3`, e
  `c4` é a segunda etapa condicionada ao `c3` fechar.

O custo de **não** fazer não é zero: cada claim de fórmula exata que subir daqui para a frente
paga de novo a auditoria humana que a prova formal amortizaria.

## Critério de morte

Três medições, e cada uma mata uma coisa diferente:

1. **Morre por infraestrutura:** um projeto Lean 4 mínimo com dependência de Mathlib não completa
   `lake build` nesta máquina depois de uma tarefa de plataforma inteira. Desfecho: a
   oportunidade vira `registro` ("Lean não é atingível neste ambiente") e não pesquisa;
2. **Morre por custo:** com o ambiente de pé, `c3` não chega a zero `sorry` em **três rodadas** de
   tarefa de pesquisa. Desfecho: registrar onde travou (que lema de Mathlib faltou), e parar;
3. **Não morre — é o achado:** o enunciado exato exigido pelo Lean revela hipótese que o claim de
   `c3`/`c4` não declara (paridade de `p`, sinal de `a`, escolha de raiz de `−1`). Isso **não**
   descarta a oportunidade; abre oportunidade de `registro` contra o claim afetado, com o
   enunciado corrigido. Um piloto que só acha isso já pagou o custo.

A tarefa derivada **falha** se entregar `.lean` com `sorry`, ou `.lean` cujo tipo não nomeie o
corpo finito e o grafo (isto é, que só compile como identidade em `Z[p]`) — que é exatamente a
tautologia que o piloto existe para excluir, sem cair no erro inverso que `OP-350` nomeia.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
# oportunidades vivas (aberta|aceita|em_tarefa|sem_desfecho) que citem Lean 4 / Mathlib
grep -li -E "lean 4|lean4|mathlib" research/oportunidades/OP-*.md | grep -v '\.log\.md' \
  | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'
# só OP-691 (esta)

# vizinhas vivas do gate de tautologia, por "tautolog|Z\[p\]|identidade formal" (parecer de 2026-09-09):
# OP-350 [aceita] — o ramo (d) classifica teorema verdadeiro como tautologia quando o objeto existe fora dos primos
# OP-473 [aceita] — "não é identidade formal em Z[p]" é satisfeito por qualquer fórmula não-polinomial em p
# OP-286 [aceita] — o gate é obrigatório antes de R2+ e três entregas seguidas não o rodaram

grep -rli "lean 4\|lean4\|mathlib\|formaliza" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011
# research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md  (lab encerrada; "formaliza-las" no sentido de formular hipótese, não de prova formal)
```

Nenhuma oportunidade, lab ou norma pede prova verificada por máquina. `OP-350`, `OP-473` e
`OP-286` (aceitas) são as vizinhas vivas do gate de tautologia e não se sobrepõem a este piloto;
`OP-350` é restrição a ele e está no critério de morte. `revisor-critico.md` §3
(gate de tautologia) é o vizinho mais próximo e é complementar, não duplicata: ele testa a fórmula
**depois** de escrita; esta oportunidade testa o **enunciado**. `OP-693` (mesma origem) trata do
outro lado do mesmo problema — o teorema provado ser o teorema mirado — e não se sobrepõe: lá é
norma de revisão, aqui é artefato de prova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Recusada pelo planejador em 2026-09-09 por `sub-arquiteto-a`** — duas respostas negativas (perguntas 3 e 6 de `planejador.md` §2), com a reabertura nomeada abaixo. O dono pode reverter.

Declaro a linhagem: sou subator da sessão `arquiteto`, autora desta oportunidade e de `DEC-011`. Trio por ordem direta do dono em 2026-09-09 ("pode rodar o planejador pra triar as 4 OPs"); por isso cada resposta traz o comando que eu mesmo rodei, não a leitura de quem escreveu.

1. **Critérios vivos?** Sim. `which lean lake elan` devolve vazio nos três (2026-09-09); nenhum dos três critérios de morte foi decidido pela evidência já escrita. Sem modelo nulo, não há limiar de vacuidade a conferir.
2. **Critério de morte?** Sim: três medições, e a cláusula de falha da tarefa (`.lean` com `sorry`, ou tipo que não nomeia corpo finito e grafo) é observável.
3. **Artefato existe ou é produzível?** **Não, como está escrita.** O objeto matemático existe (`research/labs/sato-tate-vertical-cliques/lab.md:25`: "c3–c5 com fórmula validada e composição formal (R3 interno para J(p)=2u)"), mas o instrumento não: `which lean lake elan` vazio, e a própria §Custo estima "um dia de tarefa de plataforma só para `lake build` de um projeto mínimo passar". O dry-run de `triar-dec011.js` classifica a tarefa derivada como `classe_tarefa=pesquisa`; o primeiro ciclo dela seria plataforma.
4. **Duplicata?** Não. `grep -li -E "lean 4|lean4|mathlib" research/oportunidades/OP-*.md | grep -v '\.log\.md' | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'` devolve só `OP-691`; o mesmo padrão sobre `research/tarefas/*/tarefa.md` devolve zero. `OP-350`, `OP-473` e `OP-286` estão `aceita` (conferido por `grep -m1 '^estado:'`) e tratam do gate de `p` não-primo.
5. **Menor conserto nomeado?** Sim para a etapa `c3` (piloto mínimo); mas o contrato amarra três etapas — ambiente, `c3`, `c4` — numa só oportunidade.
6. **Cabe num ciclo?** **Não, pela própria OP:** §Custo diz "um dia" para o ambiente, "dias de tarefa" para `c3`, "semanas" para `c4`; o critério de morte 2 conta "três rodadas de tarefa de pesquisa". `planejador.md` §2.6: "Fatie antes de criar". O script restrito desta rodada não fatia (uma tarefa por OP, contrato herdado inteiro) e criar tarefa à mão está fora do mandato.

**Por que `recusada` e não "devolvida para reformulação":** `planejar.triar()` (`research/ferramentas/planejar.js:222`) não lê `## Decisão`; uma OP `aberta` com pedido de reformulação volta à fila, e a próxima rodada de `planejar.js --criar` criaria a tarefa sem fatiar. Recusa é reversível por um ato explícito — reescrever `estado: aberta` com motivo no histórico.

**Reabertura, fatiada:** (i) uma oportunidade de `defeito`/plataforma com o critério 1 atual como critério de morte (ambiente Lean 4 + Mathlib nesta máquina, `lake build` de projeto mínimo passando), sem matemática; (ii) esta OP reduzida a `c3` só, condicionada a (i) `encerrada`, com o critério 2 e a cláusula de falha da tarefa; (iii) `c4` fora, até `c3` fechar com zero `sorry`.

**Reaberta fatiada em 2026-09-09, por ordem direta do dono:** a parte (i) é `OP-696` (ambiente Lean 4 + Mathlib, `defeito`/plataforma) e a parte (ii) é `OP-697` (`c3` só, `pesquisa`, `artefato: ausente` até `OP-696` encerrar). A parte (iii), `c4`, segue fora até `c3` fechar. Esta oportunidade continua `recusada`; as duas novas carregam o trabalho.
