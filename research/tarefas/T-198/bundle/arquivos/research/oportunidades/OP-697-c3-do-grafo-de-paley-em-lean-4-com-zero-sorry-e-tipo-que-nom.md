---
id: OP-697
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: OP-691 recusada em 2026-09-09 pelo planejador sub-arquiteto-a; fatia 2 de 2 (c3 sozinho)
papel_alvo: planejador
artefato: ausente
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-697 — c3 do grafo de Paley em Lean 4 com zero sorry e tipo que nomeia o corpo finito e o grafo: piloto minimo de prova verificada por maquina na base da escada de Paley (fatia 2 de OP-691)

## Oportunidade

**Enunciado falseável:** a fórmula exata de `c3` — o número de triângulos do grafo de Paley —
que `research/labs/sato-tate-vertical-cliques/lab.md:25` registra como *"fórmula validada e
composição formal (R3 interno para J(p)=2u)"*, é enunciável e provável em **Lean 4 sobre Mathlib
com zero `sorry`**, com o tipo do teorema nomeando **o corpo finito e o grafo** (adjacência pelo
caractere quadrático), e o par `.lean` + `lake build` satisfaz a condição 1 de `AGENTS.md` §2.5
na leitura `[juízo]` "prova verificada por máquina". Falsifica-se se a formalização não fechar em
três rodadas, ou se o enunciado exato revelar hipótese que o claim do lab não declara — e este
segundo desfecho **não** mata a oportunidade (ver §Critério de morte).

É a **fatia 2** da `OP-691`, recusada em 2026-09-09; a fórmula vem da fonte do lab, não desta
oportunidade — a tarefa a transcreve de lá e cita a linha. **`artefato: ausente`** até `OP-696`
(ambiente) encerrar; `c4` fica **fora**, e só ganha oportunidade própria depois que `c3` fechar.

**Cuidado que `OP-350` (aceita) já mediu:** o objeto existe sobre `GF(q)` com `q` não-primo, e
exigir `p` primo no tipo como se fosse a proteção reproduziria o erro que `OP-350` nomeia. O
enunciado certo nomeia o corpo finito (Mathlib: `quadraticChar` sobre um `FiniteField`), e a
proteção contra tautologia vem daí: uma identidade em `Z[p]` não compila contra esse objeto.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** é o menor teorema verificado por máquina que o
programa da escada de Paley pode ter, e é a base de `c4`/`c5`/`c6`. `DEC-011` §4 L1 mede: dois
claims com prova escrita (`C-109`, `C-111`), nenhum verificado por máquina, e um gate de
tautologia que `OP-286` (aceita) mediu não rodado em três entregas seguidas. Lean pega o erro
semântico **antes**, por construção: o tipo obriga a escrever as hipóteses (`q ≡ 1 mod 4`, o corpo,
o grafo), e é exatamente a hipótese não escrita que custou um R3 (`revisor-critico.md` §3).

**O que se perde ao não fazer:** a base do carro-chefe continua sustentada só por auditoria
humana, e a régua externa de 2026-09 (`DEC-011` §3: os dois lados entregaram Lean) fica fora
do alcance do projeto.

## Custo estimado

**Dias de tarefa de pesquisa `[juízo]`, com o ambiente pronto.** O grafo de Paley entra como
`SimpleGraph` sobre um corpo finito com adjacência por `quadraticChar`; contar triângulos reduz a
uma soma de caracteres quadráticos de segunda ordem, que Mathlib cobre pela maquinaria de somas
de Gauss e de Jacobi. O que torna caro: achar os lemas certos de Mathlib e a contagem de cliques
em `SimpleGraph` (`cliqueFinset`), que pode exigir lemas novos de contagem. Nenhum número aqui é
medido; é estimativa deste papel, e a tarefa a corrige.

## Critério de morte

1. **Morre por dependência:** `OP-696` encerra como "Lean não atingível neste ambiente". Esta
   morre junto, sem tarefa, apontando aquele artefato;
2. **Morre por custo:** com o ambiente de pé, `c3` não chega a zero `sorry` em **três rodadas** de
   tarefa de pesquisa. Registrar onde travou — que lema de Mathlib faltou — e parar;
3. **Não morre — é o achado:** o enunciado exato exigido pelo Lean revela hipótese que o claim de
   `c3` não declara. Abre oportunidade de `registro` contra o claim afetado, com o enunciado
   corrigido. Um piloto que só acha isso já pagou o custo.

**A tarefa derivada falha** se entregar `.lean` com `sorry`; se o tipo não nomear o corpo finito e
o grafo (isto é, se só compilar como identidade em `Z[p]`); ou se tentar `c4` — fora do contrato.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
grep -li -E "lean 4|lean4|mathlib" research/oportunidades/OP-*.md | grep -v '\.log\.md' \
  | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'
# OP-696 (fatia 1, ambiente) e OP-697 (esta). OP-691, recusada, é a mãe.
```

Zero tarefas citam Lean ou Mathlib. Vizinhas vivas do gate de tautologia — `OP-350`, `OP-473`,
`OP-286`, todas `aceita` — não pedem prova mecanizada; `OP-350` é restrição a esta e está no
enunciado. `OP-693` (`T-178`) é o gate de enunciado no rito: complementar, não duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-198`.

Seis perguntas: (1) vivo: o bloqueio de dependência caiu, porque `OP-696` está `encerrada` pelo artefato `T-180/outbox/resultado.md` (`lake build` com `EXIT_CODE=0`, linha 32; sem `sorryAx`, linha 47). `ls ~/.elan/bin` mostra `lean.exe`, `lake.exe` e `elan.exe` (fora do `PATH` do shell). Nada na evidência escrita decide `c3` em Lean; (2) morte: a da OP separa morte por dependência (caiu), por custo (três rodadas) e achado de hipótese (não morte); a da tarefa é a cláusula de falha da OP (`sorry`, tipo sem corpo finito e grafo, tentativa de `c4`) mais a citação da fórmula; (3) artefato: o ambiente existe; a fórmula tem de ser achada nas fontes do lab, porque `lab.md:25` só registra que ela existe (`sed -n 25p`); (4) sem duplicata: nenhuma tarefa cita Lean além de `T-180` (ambiente); (5) menor ato nomeado: `c3` só; (6) **fatiada**: esta tarefa é uma rodada, com saída informativa na falha. As rodadas 2 e 3, se vierem, são decisão do planejador depois.

Classe 3 do §4 (pesquisa com artefato pronto). É a pesquisa que `DEC-011` lição 1 pede, e a base da escada de Paley. `artefato: ausente` no front matter ficou velho com o encerramento de `OP-696`, e não o mudei: é campo de quem escreveu a OP.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
