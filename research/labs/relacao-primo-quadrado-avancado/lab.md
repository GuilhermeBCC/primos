---
id: LAB-RELACAO-PRIMO-QUADRADO-AVANCADO
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: resolvida
origem_legada: legacy/labs_archive/relacao_primo_quadrado_avancado/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-RELACAO-PRIMO-QUADRADO-AVANCADO — relacao_primo_quadrado_avancado

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md`, `05_Roadmap_Completo_Pesquisa.md` e `PROXIMOS_PASSOS.md`, congelados no bundle de `T-034`. O Hub declara literalmente um `Objetivo:`; abaixo ele vai afiado em UMA quantidade:

A **fronteira de carries de Kummer módulo `p^2` na coluna central do Pascal** — a bipartição de Chebyshev em `p <= sqrt(2n)` (Bloco A, ruído sublinear `O(sqrt n)`) contra `p > sqrt(2n)` (Bloco B, estritamente squarefree, carry `<= 1`) é exata, e a densidade de binomiais centrais squarefree decai como `O(N^{-0,415})`?

Estado medido: os dois preprints que respondem a isso estão **compilados** (`paper_spectralsquarefree.pdf`, `paper_kummercarries.pdf`), com marcação de confiabilidade por asserção, e o Hub declara o escopo **fechado**.

## O que este lab NÃO é


- Não é a generalização espectral a `Z[i]`/`Z[omega]` — saiu daqui como direção 1 de `PROXIMOS_PASSOS.md` e é hoje `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`;
- Não é a constante de ruído `C_k` do multinomial k-central — direção 2, hoje `LAB-GENERALIZACAO-RUIDO-CENTRAL`;
- Não é a densidade `K`-free multidimensional — direção 3, hoje `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`;
- Não é a assinatura espectral do erro do crivo squarefree em `gamma_n/2` — objeto de `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`.
As três primeiras são **herdeiras declaradas** deste lab: o que sobrou aqui é o escopo fechado, não as continuações.

## Herança

Lab legado em `legacy/labs_archive/relacao_primo_quadrado_avancado/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Resolvido em 2026-08-31 (OP-066): conferido PROXIMOS_PASSOS.md (v1.2) congelado no bundle de
T-034 -- as tres direcoes abertas mapeiam exatamente para os tres labs vivos nomeados:
(1) Generalizacao Espectral -> LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA;
(2) Generalizacao do Ruido Central -> LAB-GENERALIZACAO-RUIDO-CENTRAL (que por sua vez encerrou
por absorvida em LAB-P007-LEI-PARABOLICA-R3 em 2026-08-31, OP-058 -- linhagem continua
rastreavel);
(3) Crivagem de Kummer de Altas Dimensoes -> LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES.
Escopo fechado com paper_spectralsquarefree.pdf e paper_kummercarries.pdf compilados. Desfecho
resolvida, nao superada -- os resultados do escopo original nao foram substituidos por trabalho
melhor, foram entregues (dois preprints), e as tres direcoes novas sao extensoes, nao
correcoes. Nenhum encerramento promove C-094 (O(N^-0,415), amarelo) -- ele segue exatamente como
estava.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
