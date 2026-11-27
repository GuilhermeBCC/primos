---
id: LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/crivagem_kummer_altas_dimensoes/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-22
---

# LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES — crivagem_kummer_altas_dimensoes

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/crivagem_kummer_altas_dimensoes/README.md`, `01_topologia_p_adica_kummer.md` e `LOG_PESQUISA.md` (congelados no bundle de `T-034`):

A densidade **`D_{K-free}^{(D)}(N)`** de coeficientes multinomiais `K`-free (valoração p-ádica `< K` para todo primo `p`) no simplexo discreto `Delta_N^D = { x : soma x_i <= N }` — existe expoente de decaimento `beta(D,K)` com `D_{K-free}^{(D)}(N) = O(N^{-beta(D,K)})` em forma fechada nos dois índices, estendendo o caso binomial `D=2`?

Medido no legado, e é o ponto de partida (não o objeto): `D=3`, squarefree cai de 41,61% (`N=10`) a 3,10% (`N=80`); cubefree de 75,52% a 14,80%.

## O que este lab NÃO é


- Não é o caso binomial `D=2` — o expoente `O(N^{-0,415})` é `C-094`, já medido e **amarelo** com ressalva de auditoria (`P-012`);
- Não é a constante de ruído `C_k` do multinomial k-central `M_k(n)=(kn)!/(n!)^k` — objeto de `LAB-GENERALIZACAO-RUIDO-CENTRAL`;
- Não é a lei parabólica `C(theta)` do binomial geral — objeto de `LAB-P007-LEI-PARABOLICA-R3`;
- Não é a bipartição de Chebyshev / fronteira `p^2 <= 2n` — origem em `LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`, de onde esta linha saiu como direção 3 de `PROXIMOS_PASSOS.md`.

## Herança

Lab legado em `legacy/labs/crivagem_kummer_altas_dimensoes/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) existir forma fechada ou cota provada para `beta(D,K)`, validada **fora do domínio de ajuste** (`D>=4` ou `K>=4`), com o caso `D=2` reproduzido como controle pelo mesmo código — desfecho `resolvida`; OU
(b) se medir que as escalas acessíveis não distinguem candidatos de `beta` (a mesma falha que deixou `C-094` em R2: ajuste empírico sem forma fechada) — desfecho `abandonada`, com o teto de escala registrado.
Ambos são resultado; (b) é o mais barato e deve ser testado antes de escalar `N`.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Herdar a linguagem forte de `C-094` (expoente `-0,415` como se fosse teorema): é **fit empírico sem forma fechada**, tratável só como lei de potência empírica R2. Evidência: `LOG_PESQUISA.md` "O que NÃO fazer" item 1, ressalva de auditoria `P-012`. Literatura próxima identificada e não esgotada: Sarkozy; Granville-Ramare.

- Lema de janela p-ádico da prova anunciada da RH, usado sozinho: limita valuação por cima (o decaimento pede cota por baixo) e, somado nos primos, diverge, sem certificar sequer fração positiva de n squarefree. Evidência: [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]].
- Ler expoente assintótico de ajuste em N pequeno (1,44 de `C-073` em N=120): a contagem exata até N=8000 dá expoente local 2.014, compatível com D-1. Evidência: [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]].

## Referências do lab

- Razão de chances dos inteiros livres de quadrados, `(1 - 1/ζ(2))/(1/ζ(2)) = ζ(2) - 1 ≈ 0,644934` (caso de base em inteiros, densidade constante; [relato: saída de `experimentos/razao-chances-squarefree.js`]): [[research/labs/crivagem-kummer-altas-dimensoes/razao-chances-squarefree-2026-11-27.md]].

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
