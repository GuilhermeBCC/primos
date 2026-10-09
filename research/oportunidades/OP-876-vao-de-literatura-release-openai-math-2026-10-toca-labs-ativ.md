---
id: OP-876
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: openai/math CONTENTS.md (2026-10-06/07), filtrado em 2026-10-09 com grep -i -E sobre 372 familias
papel_alvo: agente-cientifico
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# OP-876 — Vao de literatura: release openai/math (2026-10) toca labs ativos - 003 quasi-RH Re s>7/8 (Mertens), 007 Chowla 2 pontos/Liouville (Mertens), 021 Jacobsthal O(k^2) (C-020 Frente C, PSQ gaps-CRT), 026 gaps grandes >C log p (informacao-crivo-gaps), 170/189 Ramsey (inevitabilidade-primos-ramsey); 002/006/030 BSD/Goldfeld/modularidade (curvas-elipticas-schoof). Nenhum sobre Paley, Cramer, Sato-Tate ou Mertens pelo nome (0 ocorrencias; controle positivo: ramsey=12). Lido so o resumo da familia [LIDO - resumo do CONTENTS.md], corpo nao lido; sem revisao externa.

> **Correção de enquadramento (2026-10-09, pedido do Guilherme):** o título mapeia por lab;
> o mapa que vale é por **objetivo** (os 6 macro-objetivos do `README.md` do brain, cópia
> congelada em `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md` §50–84). O
> corpo abaixo está por objetivo. Os status daquele README são registro histórico e não são
> endossados aqui (ex.: o Obj 6 alega "validado matematicamente"; ver C-109).

## Oportunidade

O release `openai/math` (2026-10-06/07; 719 manuscritos, 372 famílias, `CONTENTS.md`) contém
resultados declarados que mudam o estado da arte sob três dos seis objetivos; ler o corpo de
cada um e decidir, por objetivo, se o projeto tem afirmação que fica superada, contradita ou
sem precedência. Todo resumo abaixo é **[LIDO — resumo da família no `CONTENTS.md`]**; corpo
não lido; nenhum tem revisão externa, só parte tem Lean.

Por objetivo:

- **Obj 6 (Hipótese de Riemann).** Família **003** — declara toda *L* de Dirichlet, incluindo
  ζ, sem zeros em Re s > 7/8 ("quasi-RH"). Se valer: ψ(x) − x e M(x) ficam O(x^{7/8+ε})
  incondicionalmente. Afeta qualquer afirmação nossa de exclusão de zero com σ > 1/2 e a
  questão de precedência. Família **007** — Chowla de 2 pontos para Liouville, com
  O(X/(log X)^c); toca a oscilação de Mertens.
- **Obj 1 (geração determinística / roda primorial).** Família **021** — função de Jacobsthal
  j(n) ≤ C·k², k = nº de primos distintos de n. Para o primorial, é cota para o maior buraco
  de resíduos coprimos da roda. O projeto usa Jacobsthal em C-020 (Frente C, `≈0.43·π(B)²`) e
  em `PSQ-primos-gaps-conexao-cramer-crt.md` (A_c = gap_real/Jacobsthal). Família **026** —
  proporção positiva de gaps > C·log p_n, para todo C.
- **Obj 5 (entropia / estatística dos primos).** Famílias **011** (fatores primos de p−1 →
  Poisson–Dirichlet PD(1)) e **012** (maiores fatores primos de n e n+1 independentes —
  Erdős–Pomerance). Leis exatas onde o projeto tem modelos empíricos.
- **Obj 2, 3, 4 (primalidade O(1), fatoração, ECDLP):** nada direto. Ausência medida no
  `CONTENTS.md` inteiro com GNU grep 3.0, `grep -i -E -c`: `discrete log`=0,
  `integer factori`=0, `primality`=0, `wheel|primorial`=0; controle positivo `ramsey`=12,
  `entropy`=41. A **279** (fatoração quântica exata) é quântica, não muda o Obj 3 clássico; a
  **002/006/030** (BSD, Goldfeld, modularidade) é sobre curvas sobre ℚ, não ECDLP em 𝔽_p.
- **Fora dos objetivos mas no programa do milênio (DEC-011):** 003 (RH parcial), 002 (BSD
  parcial), 376 (Navier–Stokes forçado, computação universal).

## Por que vale

Se a 003 estiver certa, qualquer texto do Obj 6 que trate σ > 7/8 como aberto fica superado,
e qualquer reivindicação nossa nessa faixa perde precedência. A 021 pode substituir uma
constante empírica de C-020 por cota provada. Não fazer = publicar ou promover algo já
superado.

## Custo estimado

Leitura: 003, 007, 021, 026 (corpo + Lean quando houver). Horas, não dias. Caro só se a 003
exigir conferir o Lean.

## Critério de morte

Morre se, lido o corpo, nenhuma afirmação canônica do projeto sob Obj 1, 5 ou 6 for
superada, contradita ou perder precedência.

## Busca de duplicata

`grep -l -i -E 'openai/math|quasi-riemann|722 manuscri' research/oportunidades/*.md`
(GNU grep 3.0, 1752 arquivos `.md`): nenhum além desta OP. Controle positivo não rodado
neste comando — o mesmo motor achou `ramsey`=12 no `CONTENTS.md`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
