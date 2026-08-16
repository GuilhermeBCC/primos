---
id: OP-107
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: relatorio externo Discovery Harness 2026-08-15 (c6_report.json), artefatos ausentes neste repositorio
destino: lab
papel_alvo: planejador
criado_em: 2026-08-15
atualizado_em: 2026-08-15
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

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
