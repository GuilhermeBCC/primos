---
id: OP-107
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: relatorio externo Discovery Harness 2026-08-15 (c6_report.json), artefatos ausentes neste repositorio
destino: lab
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/labs/sato-tate-vertical-cliques/lab.md@344041a8907d
atualizado_em: 2026-08-31
---

# OP-107 — c6 do lab Paley reduzido a um unico lema nomeado (momentos torcidos de genero 2) segundo relatorio externo cujos artefatos nao existem neste repositorio

## Oportunidade

Um relatório externo afirma ter reduzido `c₆(P_p)` a **uma** precondição órfã — a avaliação
em forma fechada dos momentos torcidos por caractere da família de gênero 2 com 5 pontos de
ramificação. Vale decidir se isso é entrada nova para o bloqueio de
`LAB-SATO-TATE-VERTICAL-CLIQUES`, **ou** repetição do que o lab já registrou.

## Por que vale

**Precedência, primeiro — e ela é forte.** O lab já cobre o terreno:

- `research/labs/sato-tate-vertical-cliques/lab.md` declara `c₆`/`W₃` (peso 3, GSp(4))
  **bloqueada** por `obsidian/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md`;
- esse documento de bloqueio já enuncia a hipótese de gênero 2 (linha 61): *"o residuo nao
  polinomial deve envolver somas de genero 2 ou termos 3F2/formas modulares"*;
- a subárvore `exploratorio_c6/` (ex-`c6_paley_modular`, absorvida em 19/jul/2026) já tem
  código de gênero 2 (`check_genus2_sum.py`, `analyze_g2_regression.py`) em rigor **R1–R2**,
  com retratações registradas — e o README manda citá-la como hipótese, nunca como teorema;
- o motivo do bloqueio é explícito: a *"fórmula exata"* de `W₃` via ₃F₂ / newform de peso 3
  era **sobreajuste** (34 features);
- `R-13` do `REGISTRY` retrata uma falsa fórmula "exata" de `c₅(Γ)/c₇` da mesma linha.

O relatório externo também **declara** que já conhecia a linha de próximos passos da `F-09`
(*"derivar c₆ via formas modulares peso 3 / superfícies abelianas"*) antes de rodar. A
convergência, portanto, não é independente do apontamento humano.

**O que seria novo, se sobreviver:** não a hipótese de gênero 2, mas a **cadeia citável até
ela** — expansão de caracteres (Evans–Pulham–Sheehan) → redução afim → o somatório interno
como traço de Frobenius de `y² = (x−x₁)···(x−x_{k−1})`, com `d = k−1` ramificações e gênero
`⌊(d−1)/2⌋`, logo `k=6 ⇒ 5 ramificações ⇒ gênero 2` — e o **falsificador executado**: o
ansatz de Jacobi (`c_k/(p(p−1))` polinomial em `p` e `a`, `p = a²+b²`) fecha para `c₃`/`c₄` e
é inconsistente para `c₅` (22 equações em excesso) e `c₆` (13). Um falsificador que roda é o
que `R-13` mostra faltar nessa linha.

## Custo estimado

**Bloqueado antes de começar, e por falta de artefato.** Os commits citados (`cdd5790`,
`5ae771b`), os scripts (`claim_c6.py`), o relatório (`c6_report.json`) e a árvore
`descobrir-algo-novo/` **não existem neste repositório** — `git cat-file` não resolve
nenhum dos dois hashes. Sem eles não há artefato regenerável, e `AGENTS.md §2.5` condição 1
não é atendível por nenhum ator. Nada aqui foi verificado.

Se o artefato chegar: ordem de 1 sessão para reproduzir as âncoras declaradas (`c₃`/`c₄`
contra contagem exata em 38 primos `p ≤ 409`; inconsistência do ansatz; degrau de Weil) e
decidir se a cadeia acrescenta algo ao documento de bloqueio.

## Critério de morte

- **o artefato não chega em 30 dias** → a oportunidade encerra por falta de fonte, e nada
  do relatório entra em documento algum do projeto;
- se, chegando, as âncoras não reproduzirem (`c₃`/`c₄` falharem em qualquer um dos 38
  primos, ou o ansatz de Jacobi fechar para `c₅`/`c₆`), a linha cai inteira;
- se a cadeia citável não acrescentar nada além do que `preparacao_c6_w3_bloqueada.md` linha
  61 já diz, encerra por precedência.

## Cautela obrigatória na redação

O relatório declara `no_verified_path` **relativo ao corpus que ele mesmo declarou**. Isso
**não** é evidência de que `c₆` não tem forma fechada, e não pode ser escrito assim em
lugar nenhum. Do mesmo modo, *"falta só um passo"* mede a **forma** da ignorância, não a
direção: o passo que falta pode ser impossível.

## Busca de duplicata

Buscado em `research/labs/` e `obsidian/labs/` por `c6`, `genero 2`, `genus 2`,
`superficies abelianas`, `paramodular`, `Siegel`, `peso 3`. Encontrado o terreno acima —
que é **precedência, não duplicata de oportunidade**: nenhuma `OP` aberta trata da chegada
de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]].

## Perna verificável extraída para `T-095` — 2026-08-21

**A oportunidade continua `aberta`**, e o relógio de 30 dias do critério de morte continua
correndo: o objeto principal daqui é a chegada do artefato externo (`claim_c6.py`,
`c6_report.json`, os commits `cdd5790` e `5ae771b`), e nada disso chegou.

**Mas uma perna dela não depende de artefato externo nenhum**, e foi separada por ordem do
dono: o **ansatz de Jacobi**. Contar clique em grafo de Paley é reimplementável do zero neste
repositório, e o próprio texto acima nomeia o teste com precisão suficiente para executá-lo —
`c_k/(p(p−1))` polinomial em `(p, a)` com `p = a²+b²`, fechando para `c₃`/`c₄` e inconsistente
para `c₅` (22 equações em excesso) e `c₆` (13).

Isso importa porque `RC-T-055` mede exatamente esta lacuna: o ansatz de Jacobi é *"o único
exemplo concreto de falsificador executado"* da linha, e **ninguém nesta cadeia o executou** —
o relatório externo declara tê-lo rodado, e os artefatos não existem. Um falsificador que
ninguém rodou é o que `R-13` mostra faltar aqui.

**`T-095`** (classe `pesquisa`, prioridade 0, `LAB-SATO-TATE-VERTICAL-CLIQUES`) executa essa
perna, com quatro ramos de morte pré-registrados — inclusive o ramo em que o ansatz **fecha**
para `c₅`/`c₆`, que refutaria a afirmação de inconsistência feita acima — e com o gate de
tautologia obrigatório antes de qualquer conclusão.

**O que `T-095` NÃO decide, e continua sendo desta oportunidade:** se a *cadeia citável* do
relatório (expansão de caracteres → redução afim → traço de Frobenius de gênero 2) acrescenta
algo à linha 61 de `preparacao_c6_w3_bloqueada.md`. Isso exige o artefato, e sem ele encerra
por falta de fonte, como já está escrito no critério de morte.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Já existe tarefa em andamento cobrindo a perna
acionável: `T-095` executa o ansatz de Jacobi, que é a parte desta oportunidade que não
depende de artefato externo. O que resta desta OP (a cadeia citável do relatório externo)
está bloqueado pela ausência do próprio artefato (`c6_report.json`, commits `cdd5790`/
`5ae771b` inexistentes no repo) — não é acionável agora, e o critério de morte por 30 dias
já está escrito e correndo. Fica `recusada` e reversível; `destino: lab` também torna a
decisão de fundo trabalho de curador, não do planejador.
