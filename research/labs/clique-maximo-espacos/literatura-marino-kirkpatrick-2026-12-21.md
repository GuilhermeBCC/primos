---
id: research.labs.clique-maximo-espacos.literatura-marino-kirkpatrick-2026-12-21
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: R. Marino e S. Kirkpatrick, "Hard Optimization Problems have Soft Edges", Scientific Reports 2023, arXiv:2209.04824 v2
fonte_url: https://arxiv.org/abs/2209.04824
fonte_data: 2023
criado_em: 2026-12-21
atualizado_em: 2026-12-21
---

# Leitura: Marino e Kirkpatrick 2023, e o que serve à linha chute + avaliação

> [!aviso] **Os resultados lidos não são deste projeto.** Pedido do Guilherme em chat ("Sim, seguir", 2026-12-21),
> depois de [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-20.md]] §4 propor esta leitura. Lido pelo
> agente (arquiteto, em chat). Nada passou por `revisor-critico` nem `revisor-integrador`.

`[LIDO — introdução, §1 "Greedy Algorithms", §2 até 2.2, legendas das figuras 1 a 10; texto extraído com pdftotext do
PDF v2; a §3 (conclusões) e o fim da §2.2 não foram lidos]`. O autor é **Kirkpatrick**, não Parisi como as notas de
2026-12-21 diziam antes da leitura; a correção está nos históricos.

## 1. O que o artigo faz

Estuda o clique máximo em G(N, 1/2) em N finito, de 100 a 100000, e mede algoritmos gulosos contra a "escada" de
K_max (o maior k com número esperado de k-cliques ≥ 1).

- **SM0** (Brockington e Culberson): guloso que escolhe, a cada passo, o candidato com mais vizinhos. É a regra
  "melhor vizinhança" do lab (`chute-avaliacao.js`).
- **SMi**: roda SM0 a partir de **todo** i-clique do grafo. Custo O(N^(i+2)). SM2 acompanha a escada de K_max até
  N = 4000, maior que as instâncias aleatórias do DIMACS; SM1 fica cerca de 1 abaixo no fim dessa faixa.
- **SM0 → iter[SMi]**: pega o clique C de SM0 e roda SM0 a partir de cada i-subconjunto de C. Se sai clique maior,
  repete a partir dele. Custo O(t·N²·ln N). [relato: Tabela 1 do artigo] Usaram i de 2 (N de 100 a 589) a 7 (N de 65000 a 100000), por experimento
  (Tabela 1). O resultado fica entre a escada de K_max e a escada do primeiro momento condicionado a partir de um
  i-clique qualquer (eq. 5).
- **OGP em N finito.** Pelo perfil de sobreposição esperado (Fig. 8), definem K1 como o maior K em que há cliques a
  toda sobreposição j. Acima de K1, cliques do mesmo tamanho só se tocam nas bordas. Medem K1/log₂N caindo de 1.34
  para 1.24 entre N = 10³ e 5·10⁴. SM0 fica em 1.2 a 1.17·log₂N, **abaixo** do limite; SM1 e SM2, com um pouco de
  retrocesso, chegam a 1.39 a 1.36·log₂N, **acima** do limite que a OGP sugere.
- **Sobre o DIMACS:** dizem que os métodos da época ficaram pelo menos 1 ou 2 abaixo de R(N) nos grafos aleatórios de
  1000 a 2000 vértices, e que K_max de muitos grafos de teste segue desconhecido.
- **Clique escondido** (§2): é outro problema, porque o clique escondido é único; SM1 com parada antecipada e limpeza
  acha cliques escondidos menores que o limite do AMP (√(N/e)) em N = 10⁴.

## 2. O que serve à linha do lab

1. **"Chute + avaliação" já tem forma publicada:** SM0 → iter[SMi] é exatamente um chute (SM0) avaliado pelos
   recomeços a partir de i-subconjuntos dele. A diferença para o que o lab mediu: o recomeço reconstrói o resto do
   clique pelo guloso, então **pode cair longe** do chute (divide só i vértices com ele). É o salto que a avaliação de
   raio j disse faltar (o maior clique, se existir, está a 5 trocas ou mais).
2. **A régua certa é a OGP medida em N finito**, não a assintótica. Em p = 1/2 o retrocesso passa do limite.
   `[hipótese]` O mesmo pode valer em p = 0.9; não há medição publicada em p = 0.9 neste artigo.
3. **Todos os números do artigo são em p = 1/2.** As instâncias do alvo são p = 0.9. Nada aqui diz quanto SMi rende
   em C500.9 ou C1000.9.

## 3. Conta do lab com a cota da eq. 4 (Matula), em p = 0.9

`node experimentos/segundo-momento.js` (saída em `experimentos/segundo-momento.saida.txt`). O primeiro momento dá a
cota superior; a desigualdade de Cauchy-Schwarz P(X > 0) ≥ E[X]²/E[X²] dá a inferior.

| instância | k | log₁₀ E | P(ω ≥ k) em G(n,p) |
|---|---|---|---|
| C500.9 | 57 | 3.12 | [5.13e-6, 1] |
| C500.9 | 58 | 1.40 | [3.74e-7, 1] |
| C500.9 | 59 | −0.36 | [2.13e-8, 4.35e-1] | [relato: segundo-momento.saida.txt]
| C1000.9 | 69 | 1.58 | [4.90e-6, 1] |
| C1000.9 | 70 | −0.42 | [1.41e-7, 3.78e-1] | [relato: segundo-momento.saida.txt]
| C2000.9 | 81 | −2.03 | [8.61e-8, 9.23e-3] |

- **O segundo momento não concentra** em p = 0.9 nesses n: a cota inferior para 57 em C500.9 é 5·10⁻⁶, e um 57 existe
  (achado e conferido). A conta não decide se existe 58.
- Consequência: o apoio da hipótese do alvo da fronteira §7.3 ("dezenas de 58 esperados") **cai**. A hipótese fica
  **sem apoio**, não refutada. [relato: segundo-momento.saida.txt] O que a conta ainda diz: P(ω ≥ 59) ≤ 4.35e-1 em C500.9, P(ω ≥ 70) ≤ 3.78e-1 em C1000.9 e
  P(ω ≥ 81) ≤ 9.23e-3 em C2000.9 [relato: segundo-momento.saida.txt], como probabilidade a priori de um G(n,p) sorteado.
- `[juízo]` O alvo (58 ou 69) continua sendo o número publicado que esta linha pode mover; o que mudou é que não há
  mais razão quantitativa para achar que ele existe.

## 4. Próximo experimento sugerido

SM0 → iter[SMi] em C500.9 e C1000.9, com i de 2 a 4 a partir dos cliques já achados (57 e 68), e SM1 e SM2 completos
em C500.9 (SM2 é cerca de 1,1·10⁵ arestas como ponto de partida). Mede se o recomeço por subconjunto salta para
um clique distante igual ou maior. Precedente: este artigo, em p = 1/2.
