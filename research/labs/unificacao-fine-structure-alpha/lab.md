---
id: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/unificacao_fine_structure_alpha/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA — unificacao_fine_structure_alpha

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/unificacao_fine_structure_alpha/README.md` (proposta `P-014`, R2), congelado no bundle de `T-034`. O documento tem uma quantidade medida e uma analogia declarada; o objeto é **a quantidade**:

A **assinatura espectral do erro do crivo squarefree**: os picos da FFT de `E(e^u).e^{-u/2}` caem nas frequências `gamma_n/2` (metade dos zeros de Riemann) e colapsam sob Shuffle Control — a assinatura sobrevive a `N = 10^7` com grid super-resoluto, múltiplos seeds e detrend logarítmico, ou é artefato de discretização e de drift `ln(x)` na amostragem logarítmica?

Medido no legado (ponto de partida, `N = 2.10^6`, `2^15` bins): pico em `gamma = 6,9786` contra alvo `gamma_1/2 = 7,0673` (desvio 0,0887), SNR 7,71; sob Shuffle Control o SNR cai para 2,26 (-70,71%); sob Bin Sensitivity a posição varia 0,0019%.

## O que este lab NÃO é


- **Não é** a identificação `alpha <-> X`, `alpha^2 <-> X^2`, `alpha/2pi <-> gamma/2pi`: o próprio documento a declara como *isomorfismo de estrutura de escala* — analogia formal, e explicitamente **não** afirma que primos governam forças físicas. Analogia não tem critério de morte e não é objeto de lab;
- Não é a duplicação espectral de Selberg como resultado independente: **retratada em `R-11`** (identidade trivial de Fourier);
- Não é a bipartição de Kummer / fronteira `p^2 <= 2n` — objeto de `LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`;
- Não é o espectro de `L(E,s)` de curvas elípticas — toca `LAB-CURVAS-ELIPTICAS-SCHOOF`.

## Herança

Lab legado em `obsidian/labs/unificacao_fine_structure_alpha/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14, **transcrevendo o critério que o próprio legado já pré-registrou** (§"Critério de Morte da Hipótese") e fixando o desfecho. Encerra por `refutada` se:
(1) Bin Sensitivity ou Jitter Test indicarem que os picos em `gamma/2` são artefatos estatísticos de discretização; OU
(2) a variação sistemática de janelas no crivo linear violar a convergência monotônica de dispersão prevista por Goldston-Montgomery (`1 - ln H / ln X`).
Encerra por `resolvida` se a assinatura sobreviver a `N = 10^7`, a múltiplos seeds e ao detrend logarítmico, com SNR reprodutível e posição de pico estável. Este lab **não** encerra por argumento sobre `alpha`: a analogia não é falsificável e não conta como desfecho.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Tratar a Duplicação Espectral de Selberg como resultado aritmético próprio: **retratada em `R-11`** — a prova de `(Ê_2 h)(r) = 2h(2r)` é substituição de variável `u = v/2` em duas linhas, e a Fórmula de Weil vale para qualquer par de Fourier admissível; aplicá-la a uma função escalada não traz resultado novo sobre zeros ou primos.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
