---
id: research.labs.clique-maximo-espacos.fronteira
tipo_documento: sintese.nota_tecnica
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-09
---

# Fronteira do lab de clique: o que o estado da arte tem, e que número este lab tenta mover

Arquivo exigido por `AGENTS.md` §2.13 (`DEC-015`, 2026-12-02). Este é um lab vivo, então a fronteira é escrita na
primeira sessão depois da regra. Pedido do Guilherme em chat, 2026-12-02: "Sim, escrever aqui".

**Leia isto antes da `lab.md`.** O que não move um número desta página é **instrumento**, não avanço (§2.13).

## 1. O melhor resultado publicado

**Algoritmo exato na prática.**
- A revisão de 2024–2026 ([arXiv:2403.09742](https://arxiv.org/abs/2403.09742) v2, §2.3.1 e Tabela 1) diz que 77 das 80
  instâncias DIMACS têm ω provado.
  - Ela apresenta o CliSAT (San Segundo et al.) como o resolvedor exato que supera os anteriores no DIMACS (§3.1.2).
  - `[LIDO — §2.3.1, Tabela 1 e §3.1.2, por subagente de leitura; o resto do artigo não foi lido]`.
- No lab, o CliSAT ficou de 5,1 a 944,8 vezes à frente do método misto
  (`estado-do-lab-2026-11-30.md` l. 95, §5z16 de `aresta-pascal-vizinhanca-2026-11-08.md`).

**As três instâncias abertas.** São as linhas da Tabela 1 que têm "≥" em vez da marca de ótimo provado.
- O chão vem da revisão, com o mesmo marcador acima.
- O teto certificado vem de Krpan & Povh, [arXiv:2607.11726](https://arxiv.org/abs/2607.11726) §9.2.
  `[LIDO — texto completo]` em [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]].

| instância | n | arestas | chão publicado | teto publicado | teto anterior | folga teto − chão | relógio do teto de K–P |
|---|---|---|---|---|---|---|---|
| C500.9 | 500 | 112332 | 57 | 73 | 83 | 16 | 4d 9h |
| C1000.9 | 1000 | 450079 | 68 | 115 | 122 | 47 | 4d 14h |
| C2000.9 | 2000 | 1799532 | 80 | 168 | 177 | 88 | 17d 18h |

- As colunas de densidade e folga saíram de `node -e` nesta sessão. A densidade deu 0.9005, 0.9011 e 0.9002.
- O que Krpan & Povh fizeram, pela nota de leitura do lab (l. 73–78):
  - **só C500.9 usou core e truss.** C1000.9 e C2000.9 usaram **só o core de vértice**, porque o truss "was too
    expensive";
  - o teto local é o theta de Lovász;
  - tentaram 72 em C500.9 e pararam depois de três dias.
- Uma busca estendida em 2026-12-02 não achou teto menor publicado depois de 2026-07-13 `[NÃO LIDO — só resultados de
  busca]`. O chão (57, 68, 80) pode ter melhorado e não foi conferido em fonte mais nova.

**Pior caso teórico.**
- O melhor tempo exato publicado para conjunto independente máximo (o clique do complemento) é 1.1996^n · n^O(1), de
  Xiao & Nagamochi, *Information and Computation* 2017 `[NÃO LIDO — só resultados de busca]`.
- Algoritmo polinomial seria P = NP (`estado-do-lab-2026-11-30.md` §2).

## 2. O problema aberto, como a fonte o enuncia

A Tabela 1 da revisão diz: "optimal values are marked with '∗'". C500.9, C1000.9 e C2000.9 aparecem sem a marca,
com ω ≥ 57, ≥ 68 e ≥ 80. **O valor de ω dessas três é desconhecido.** Qualquer teto certificado menor que o de
Krpan & Povh, ou qualquer clique maior que o chão, muda o estado da arte.

## 3. O delta alvo

**Alvo principal: certificar ω(C1000.9) ≤ 114**, um abaixo do teto publicado.

**Por que este, e não os outros** `[juízo]`:
- Em C1000.9 o teto publicado **não usou o nível da aresta**: o truss ficou de fora por custo.
- O nível da aresta é a linha própria deste lab. Desde 2026-11-08, a pergunta do Guilherme é "a aresta carrega o seu
  clique": o número por aresta, a vizinhança comum, o descascar por aresta.
- É o único ponto em que o que o lab estudou toca um número publicado que ainda está aberto.

**Alvos secundários:** C500.9 ≤ 72, onde Krpan & Povh desistiram depois de três dias, e C2000.9 ≤ 167.

**O certificado** `[hipótese]`:
- A forma do `theta-lovasz.js` do lab já é auto-certificante. Qualquer matriz simétrica M com M_ii = 1 e M_ij = 1 nas
  arestas dá λ_max(M) ≥ ϑ ≥ ω, então errar na otimização só enfraquece o teto, nunca o invalida.
- O certificado de "ω(W) ≤ k" é a própria M, com a prova de que (k + 1)·I − M é definida positiva. Essa prova é uma
  fatoração de Cholesky com aritmética de erro controlado.
- Um terceiro confere isso sem rodar a otimização.

**Escala.** Valores médios, pela conta `node -e` desta sessão (vizinhança comum estimada por p²·(n − 2)):
- vértice de C1000.9: 900.2 vizinhos;
- aresta de C1000.9: 810.3 na vizinhança comum, e são 450079 arestas.

O `theta-lovasz.js` atual usa Jacobi denso e subgradiente. Foi feito para grafos de dezenas de vértices e não chega
nessa escala.

## 4. Prazo de delta

| marco | até | o que precisa existir | se não existir |
|---|---|---|---|
| 1. instrumento | 2026-12-16 | teto de theta certificado (M + Cholesky) numa vizinhança de cerca de 810 vértices de densidade 0,9, em tempo medido, com teto ≤ dsatur e ≥ ω conhecido em controles | a linha troca para C500.9 (vizinhança comum de cerca de 404 vértices) ou fecha |
| 2. delta | 2027-01-31 | ω(C1000.9) ≤ 114 certificado, ou C500.9 ≤ 72 | a linha fecha com o que mediu, e a fronteira registra até onde o teto desceu |

**Estado em 2026-12-03:** o marco 1 foi cumprido, segundo
[[research/labs/clique-maximo-espacos/theta-escala-2026-12-03.md]].
- Na aresta mediana (810 vértices na vizinhança comum), o teto certificado foi 111, então todo clique que contém essa
  aresta tem no máximo 113, abaixo do 114 que o alvo exige. No vértice, o teto foi 118.
- A maior vizinhança comum (859) dá 117 numa passada só, e precisa de descascar iterado.
- O obstáculo do marco 2 é o custo: de 150 a 411 s por aresta, ou de 781 a 2141 dias por passada num processo.

**Estado em 2026-12-05: o marco 2 tem um resultado computacional em teste**, segundo
[[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]] §4.
- **O resultado.** ω(C1000.9) ≤ 114 saiu certificado, nó a nó, por uma árvore "primeiro vértice" de 75314 nós:
  - 48438 nós por theta com Cholesky;
  - 16137 por dsatur;
  - 10651 de graça, por tamanho;
  - 88 ramificaram.
- **O custo.** 33.9 h de relógio em 11 workers, contra os 781 a 2141 dias por passada do descascar por aresta.
- **As conferências.**
  - A estrutural, independente do driver, deu 0 erros.
  - A reexecução de 41 certificados theta regenerou os 41.
- **O que ainda falta.** Isto **ainda não é avanço** pela §2.13: falta a barra da `AGENTS.md` §2.5, com o parecer do
  crítico e a conformidade do integrador. A margem de arredondamento da Cholesky segue `[hipótese]`.
- **Se passar,** o teto de C1000.9 desce de 115 para 114, e o marco 2 fica cumprido antes do prazo de 2027-01-31.

**Estado em 2026-12-07: o marco 2 passou pela barra como claim condicional.**
- **O claim.** [[research/evidencias/brain/C-114/evidencia.md]] (C-114) é nativo, R3 e `apoiado`, e afirma
  ω(C1000.9) ≤ 114 **condicional a H1–H3**:
  - H1: o teorema de erro retroativo da Cholesky, com fonte primária não lida (OP-1066);
  - H2: o rótulo `theta` implica Cholesky completa;
  - H3: o arquivo é o grafo DIMACS.
- **O rito.** Ele passou por três tarefas com atores distintos, todas `concluida`:
  - T-320: verificação independente, RC-T-320 `menor`;
  - T-321: busca de teto publicado ≤ 114, zero de lista, RC-T-321 `menor`;
  - T-322: rascunho do claim, RC-T-322 `menor`.
  Detalhes no relatório, §5.
- **Leitura pela §2.13.** O teto publicado de C1000.9 é 115, e este lab tem ω ≤ 114 na superfície canônica, condicional
  ao teorema. O marco 2 está cumprido nessa forma, antes do prazo de 2027-01-31.
  - Para a forma incondicional falta ler a fonte primária do teorema, sem a hipótese de matriz definida positiva
    (OP-1066).
  - Originalidade e publicação são do Guilherme (`AGENTS.md` §2.12).

**Estado em 2026-12-09: H1 saiu de C-114.**
- **O que mudou.** A condição H1 (teorema de erro retroativo da Cholesky, fonte primária não lida) foi trocada por
  uma prova própria a partir do modelo IEEE e da ECMA-262,
  [[research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md]], mais a hipótese de ambiente (E):
  o Node cumpre a norma. C-114 continua R3, `apoiado` e condicional, agora a H1-a (a Proposição), H1-b (E), H2 e H3.
- **O rito.** T-324 conferiu a prova (RC-T-324 `maior`, não bloqueante; OP-1066 `sem_desfecho`, porque Higham segue
  não lido). T-325 reexecutou 44 nós reais sorteados com semente 325 (44 de 44 `true`) e redigiu a emenda; foi
  devolvida uma vez (RC-T-325, três `maior`, resolvido) e aceita depois de RC-T-325-r2 `menor`. O integrador
  aplicou a emenda e encerrou OP-1076.
- **O que segue condicional.** (E) foi conferida só no ambiente de hoje, porque a rodada não registrou Node nem CPU;
  a época do código das primeiras linhas do TSV segue não medida; 109 de 48438 nós theta foram reexecutados.

O marco 1 precisa do arquivo C1000.9 do acervo DIMACS. Ele foi baixado em 2026-12-02 com autorização do Guilherme,
para `dados/C1000.9.clq`, e conferido contra os 1000 vértices e as 450079 arestas publicados:
[[research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md]]. Antes disso ele não estava no repositório: uma busca
por `C1000.9*`, `C500.9*`, `C2000.9*` e `*.clq` na raiz, fora de `node_modules`, não achou nenhum arquivo.

## 5. O que do lab conta, e o que é instrumento

- **Instrumento:**
  - a régua de consultas de aresta no pior caso;
  - o número por aresta (posicional, fatorado, com exceções);
  - a escada e o descascar;
  - a barreira recorrente de [[research/labs/clique-maximo-espacos/barreira-recorrente-2026-12-02.md]];
  - o mapa de onde cada método ganha;
  - a linha de contagem de k-cliques por inclusão-exclusão (2026-11-30 a 2026-12-02, registrada aqui em 2026-12-03 a
    pedido do Guilherme, "Sim, registre"). As notas são:
    - [[research/labs/clique-maximo-espacos/quadrados-vs-grafos-2026-11-30.md]],
      [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]],
      [[research/labs/clique-maximo-espacos/matriz-arvore-2026-11-30.md]] e
      [[research/labs/clique-maximo-espacos/aglomerados-log-2026-11-30.md]];
    - [[research/labs/clique-maximo-espacos/contador-aglomerados-2026-12-01.md]] e
      [[research/labs/clique-maximo-espacos/contador-aglomerados-escala-2026-12-01.md]];
    - [[research/labs/clique-maximo-espacos/omega-contagem-vs-mis-2026-12-02.md]].

    Os resultados: o contador de a_K por aglomerados ficou certo em 55/55 grafos, até n = 2560 e K = 6; a peneira
    por fórmula também, de 3 a 5 vezes mais lenta. "Contar até zerar" não chega ao ω: parou em K ≤ 7 nos 25 grafos
    de `omega-contagem-vs-mis`. Nada disso toca o delta da §3. A linha rodou sem fronteira própria e não foi
    comparada com contadores de k-cliques publicados `[relato: de memória, NÃO LIDO]`. Se voltar, abre com
    fronteira própria e busca externa antes do primeiro experimento (oportunidade registrada em 2026-12-03).

  Tudo isso é conhecimento útil e não se apaga, mas não move nenhum número da §1.
- **Já conhecido**, pela lição 6 do `estado-do-lab-2026-11-30.md`:
  - identidade da aresta (Hoede & Li, 1994);
  - cordal ⇔ Pascal (Rose–Tarjan–Lueker, 1976);
  - escada que desce do teto (Krpan & Povh, 2026);
  - dividir pela não-aresta (Bron–Kerbosch).
- **Contaria como avanço:** só o delta da §3, ou outro número da §1 que o lab mova.

## 6. Como saber se esta fronteira falhou

- Chega 2026-12-16 sem o marco 1 medido e sem troca de alvo registrada.
- Aparece um teto publicado abaixo de 115 para C1000.9 que esta página não cita.
- O lab abre experimento novo que não diz qual número da §1 ele tenta mover.

## 7. Linha nova (2026-12-10): chute + avaliação, pelo lado do chão

Pedido do Guilherme em chat, 2026-12-10: um algoritmo que, num grafo aleatório, dá um bom chute e avalia o chute.
Busca externa feita antes do primeiro experimento em
[[research/labs/clique-maximo-espacos/literatura-chute-inicial-2026-12-10.md]].

1. **Melhor resultado publicado.** Teoria: em G(n,1/2) o melhor chute polinomial conhecido é o guloso, que acha cerca
   de log₂ n, metade do ótimo; achar (1+ε)log₂ n é o problema aberto de Karp (1976) `[LIDO — introdução de
   arXiv:2611.28307]`. Prática: os chãos de C500.9, C1000.9 e C2000.9 são 57, 68 e 80 (§1 acima).
2. **Problema aberto.** O mesmo da §2: ω das três instâncias é desconhecido; um clique maior que o chão muda o estado
   da arte.
3. **Delta alvo:** clique de 58 em C500.9 ou de 69 em C1000.9. `[hipótese]` pelo primeiro momento
   (`node research/labs/clique-maximo-espacos/experimentos/primeiro-momento-chao.js`): log₁₀ E = 1.44 e 1.62 nesses
   tamanhos, isto é, dezenas de cliques esperados se a instância se comporta como G(n,p). Em C2000.9 o 81 dá
   log₁₀ E = −2.03 e não é alvo [relato: saída de primeiro-momento-chao.js, 2026-12-10].
4. **Prazo de delta: 2027-01-31**, o mesmo do marco 2. Sem clique novo até lá, a linha fecha com o que mediu.
5. **Pendente antes do primeiro experimento:** conferir se algum trabalho depois da revisão arXiv:2403.09742 já subiu
   esses chãos.

**Estado em 2026-12-10.** Precedência conferida: nenhum chão acima de 57 e 68 achado em busca estendida. Primeira
medição em [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-10.md]]: a busca local de platô chega a 68 em
C1000.9 nas 8 sementes e não passa. Nenhum número desta página se moveu.

**Estado em 2026-12-10 (2).** C500.9 baixado e medido: a mesma busca para em 57 (o chão) nas 8 sementes, e 6 delas
acham o mesmo clique, que não admite troca 1-por-1. Nenhum número desta página se moveu.

**Estado em 2026-12-20.** Avaliação de raio j em [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-20.md]]:
os três 57 de C500.9 e cinco dos sete 68 de C1000.9 são ótimos até trocas de 4 vértices (exato, com corte de 240 s);
um clique de 58 em C500.9, se existir, divide no máximo 52 vértices com cada um deles. Nenhum número desta página se moveu.

**Estado em 2026-12-21.** A poda por cliques achados foi medida antes de implementar e descartada: o raio 4 exclui
menos de 1% do esperado. A conta de primeiro momento falhou perto de um clique conhecido (previu 10^4.22, o exato deu
zero), o que enfraquece o `[hipótese]` do alvo §7.3. Próxima leitura: Marino-Kirkpatrick arXiv:2209.04824. Nenhum número
desta página se moveu.

**Estado em 2026-12-21 (2).** Leitura de Marino-Kirkpatrick (Sci Rep 2023) em
[[research/labs/clique-maximo-espacos/literatura-marino-kirkpatrick-2026-12-21.md]]. A cota de segundo momento não
concentra em p = 0.9 nesses n, então o `[hipótese]` da §7.3 fica **sem apoio** (não refutado); o alvo 58/69 segue como
o número que esta linha pode mover. Próximo experimento: SM0 → iter[SMi] do artigo, a partir dos cliques achados.

**Estado em 2026-12-21 (3).** SM2 completo e SM0 → iter[SM4] de Marino-Kirkpatrick em
[[research/labs/clique-maximo-espacos/sm-iter-2026-12-21.md]]: SM2 fica abaixo da busca local (56 e 66); o iter[SM4]
volta a 57 e 68, sempre perto do clique de partida. Três métodos param no mesmo chão. Nenhum número desta página se moveu.

**Estado em 2026-12-21 (4).** DLS-MC (Pullan e Hoos 2006) reimplementado e calibrado em
[[research/labs/clique-maximo-espacos/dls-mc-2026-12-21.md]]: chega a 57 e 68 em segundos e, com alvo 58 e 69 por
2·10⁸ e 1.5·10⁸ passos em 4 sementes, não passa. Quatro métodos param no mesmo chão. Nenhum número desta página se moveu.

**Estado em 2026-12-22: o lado do chão da linha §7 fecha sem delta.** Decisão do Guilherme em chat ("Sim, voltar ao
teto"). Quatro métodos de busca local, conferidos contra os controles e contra o artigo de referência (DLS-MC), param
em 57 e 68; nenhum número moveu. O que fica: a avaliação de raio j (`raio-j.js`) e a proposição de que todo clique
maior divide no máximo |K| − j − 1 vértices com um clique K de raio j fechado. O esforço volta ao teto: alvo
secundário C500.9 ≤ 72 (§3).

**Estado em 2026-12-22 (2).** Escala de C500.9 ≤ 72 medida em
[[research/labs/clique-maximo-espacos/arvore-c500-plano-2026-12-22.md]]: a árvore com ramificação de Tomita (prefixo
com theta como teto) estima de 274000 a 347060 thetas nas folhas, cerca de 2 a 3 dias em 11 workers `[juízo]`. Próximo:
piloto em 20 nós de vértice. Nenhum número desta página se moveu.

**Estado em 2026-12-23.** O piloto em 20 raízes de C500.9 ≤ 72 certificou as 20, e o custo extrapolado caiu para
0.71 dia em 11 workers ([[research/labs/clique-maximo-espacos/arvore-c500-piloto-2026-12-23.md]]). A rodada inteira
foi disparada. Nenhum número desta página se moveu.
