---
id: research.labs.clique-maximo-espacos.literatura-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-08
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Técnicas da literatura para clique máximo: busca e primeiro teste

**Autor intelectual:** Guilherme Farias Lima. Pedido dele: buscar técnicas da literatura e testá-las, depois de
a linha "meio a meio para só ω" perder para o ramifica-e-limita com cores
([[research/labs/clique-maximo-espacos/meio-a-meio-2026-11-08.md]]). O agente (arquiteto, em chat) buscou,
leu, reimplementou e mediu.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

## 1. O que a busca achou

Três buscas na web (2026-11-08). Profundidade de leitura marcada em cada linha (`AGENTS.md` §2.11):

| técnica | fonte | leitura |
|---|---|---|
| Coloração gulosa como cota, ramificar na maior cor (MCQ) | Tomita & Seki 2003, citado no artigo abaixo | [NÃO LIDO — citado no §1.2 do artigo abaixo] |
| Recoloração (Re-NUMBER, MCS; BBMCR) | Tomita et al. 2010; San Segundo et al. 2011 | [LIDO — descrição e Alg. 3 em San Segundo et al. 2016, §2.1] |
| Cota infra-cromática (BBMCX): tripla de classes sem triângulo baixa a cota em 1 | San Segundo et al. 2015 | [LIDO — §2.2 e Proposição em San Segundo et al. 2016] |
| Coloração seletiva (BBMCL): colore só até k_min − 1 | San Segundo & Tapia 2014 | [LIDO — §2.3, §3, Alg. 4–5 em San Segundo et al. 2016] |
| Infra-cromática e recoloração + infra-cromática na moldura seletiva | San Segundo, Nikolaev, Batsyn, Pardalos, *Informatica* 27(2):463–487, 2016, DOI 10.15388/Informatica.2016.95 | [LIDO — pp. 463–478: §1–§4, Alg. 1–8; §5 (experimentos) não lido] [relato: volume, páginas e DOI lidos no cabeçalho da 1ª página do PDF, renderizada como imagem] |
| Cota por MaxSAT (MaxCLQ, IncMaxCLQ) | Li & Quan, AAAI 2010; Li, Fang & Xu, ICTAI 2013 | [LIDO — abstract, via resultado de busca] |
| CliSAT (filtragem por propagação + duas cotas novas, alvo: grafos densos estruturados) | San Segundo, Furini, Álvarez, Pardalos, *EJOR* 307:1008–1025, 2023, DOI 10.1016/j.ejor.2022.10.028 | [LIDO — abstract, via resultado de busca] |

## 2. O que foi testado

`node experimentos/literatura-bbmc-variantes.js [ns] ["fam1;fam2"]` (Node `v26.7.0`), reimplementação em bits
(BigInt, n ≤ 64) dos Alg. 1–8 do artigo de 2016 [relato: pseudocódigo lido nas pp. 467–475 do PDF]:

- **STD** = REFCLQ + UPPERBOUND (Alg. 1, 2), ordem minimum-degree-last, limiar k_min (≈ BBMC);
- **STD+R** = + DO_RECOL (Alg. 3) (≈ BBMCR);
- **SEL** = REFCLQ_S + UPPERBOUND_S (Alg. 4, 5) (≈ BBMCL);
- **SEL+X** = + FILTER_INFRACHROM_S (Alg. 6, 7);
- **SEL+XR** = + FILTER_RECOL_INFRACHROM_S (Alg. 8);
- **nosso BBMC** = o de `meio-a-meio-vs-bbmc.js` (grau decrescente, coloração inteira em todo nó, inclusive na
  raiz).

Mesma unidade de operação de palavra das notas anteriores.

**Limiar.** Lendo o Alg. 1, k_min parece ser max(|S_max| − |S|, 1), com S já contendo v. Com esse valor, a
primeira rodada explodiu nas famílias "K_n menos estrutura" (SEL: `17914895` ops em K_40 − emp). Uma cor c só
melhora o recorde se |S| + c > |S_max|, então as cores ≤ |S_max| − |S| podem sair: usado k_min = |S_max| − |S| + 1.
Se o texto já queria isso e a leitura do PDF perdeu o "+ 1", ou se é diferença real, fica em aberto [juizo].

Conferência: `omega dos 6 metodos = forca bruta em 270 de 270` (n = 2..16, 6 famílias, 3 sementes); nenhuma
linha `DIVERGE` em n = 40, 56, 64.

## 3. Resultado (ops; menor é melhor)

| grafo | nosso BBMC | STD | STD+R | SEL | SEL+X | SEL+XR |
|---|--:|--:|--:|--:|--:|--:|
| G(56, 0.5) | 3037 | 5415 | 5476 | 5087 | 5350 | 5314 |
| G(56, 0.7) | 6859 | 18741 | 16387 | 17256 | 16176 | 15696 |
| G(56, 0.9) | 7652 | 22574 | 23772 | 35491 | 47486 | 47486 |
| K_56 − emp | 2898 | 11909 | 11909 | 69272 | 70784 | 70784 |
| K_56 − triângulos | 1881 | 10699 | 10699 | 44570 | 45560 | 45560 |
| plantado, n = 56 | 900 | 7354 | 10598 | 8672 | 19446 | 19446 |
| G(64, 0.7) | 11813 | 21068 | 19567 | 20811 | 20665 | 20601 |
| G(64, 0.9) | 17080 | 31014 | 34032 | 48827 | 80198 | 80612 |

Leitura:

- **Nesta escala, nenhuma técnica nova ganha do nosso BBMC.** Em G(64, 0.9), STD gasta `1.82`× e SEL+XR `4.72`×
  (`node -e` na mesma sessão).
- **Entre as variantes da literatura, as cotas mais fortes ajudam um pouco no médio:** em G(56, 0.7), SEL+XR gasta
  `0.84`× o STD. No denso e no estruturado, o custo extra das cotas não se paga.
- **Por que o nosso ganha aqui** [juizo]: ele colore a raiz (o STD começa com a cota fraca min(i, Δ + 1)), e as
  árvores destes grafos têm poucos milhares de operações, então o custo fixo por nó decide. O artigo diz que as
  cotas mais fortes devem render "nos grafos mais difíceis e densos" [LIDO — §4.4].

## 4. O que isto não mostra

- **Escala.** O artigo mede em DIMACS e grafos aleatórios grandes; aqui n ≤ 64, porque o script lê no máximo duas
  palavras de 32 bits. Testar n de centenas pede conjuntos com várias palavras.
- **Referência (X14).** É reimplementação nossa, a partir do pseudocódigo. Comparar com o código dos autores
  continua pendente.
- **MaxSAT e CliSAT** não foram implementados: só o abstract foi lido.

## 5. Próximos passos sugeridos

1. Conjuntos com várias palavras (Uint32Array) para chegar a n = 100..300 e às instâncias DIMACS (brock, p_hat,
   san), onde o artigo diz que as cotas rendem.
2. Colorir a raiz no STD/SEL, para separar o efeito da raiz do efeito das cotas.
3. Ler o corpo de IncMaxCLQ e CliSAT antes de implementar.

## 6. Grafos grandes (n = 100..300) — agora a infra-cromática ganha

Pedido do Guilherme. `node experimentos/literatura-bbmc-grande.js` refaz os 6 métodos com conjuntos de várias
palavras de 32 bits (Uint32Array), sem limite de n. Unidade: cada operação sobre **uma palavra de 32 bits** conta
1 (um AND de conjunto com W palavras conta W).

Conferência (`node experimentos/literatura-bbmc-grande.js conferir`): `os 6 metodos = forca bruta em 180 de 180`
(n = 2..16) e `os 6 metodos concordam em 10 de 10` (n = 33..96, cruzando a fronteira de palavra).

Medição: `CAP=200000000 node experimentos/literatura-bbmc-grande.js medir "100:0.9;125:0.9;150:0.7;150:0.8;200:0.5;200:0.7;300:0.5"`
(uma semente por caso; nenhum método bateu no teto; nenhuma linha `DIVERGE`):

| G(n, p) | ω | nosso BBMC | STD | STD+R | SEL | SEL+X | SEL+XR | nosso / SEL+X |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 100, 0.9 | 32 | 2110127 | 2315654 | 2364936 | 2763455 | **1606398** | 2761529 | 1.31 |
| 125, 0.9 | 32 | 68186823 | 65138486 | 58582123 | 71789030 | **33366645** | 59499489 | 2.04 |
| 150, 0.7 | 15 | 13603765 | 13090793 | 13415971 | 12549340 | **8052703** | 9878177 | 1.69 |
| 150, 0.8 | 22 | 92765878 | 75968244 | 74550341 | 74956792 | **40287885** | 57544478 | 2.30 |
| 200, 0.5 | 11 | 2135492 | 2984047 | 3112976 | 2798423 | **2076631** | 2240602 | 1.03 |
| 200, 0.7 | 18 | 100942043 | 101932501 | 103639759 | 98473552 | **58885054** | 72442304 | 1.71 |
| 300, 0.5 | 12 | 34039172 | 33650106 | 35923568 | 31767899 | **23042705** | 24795511 | 1.48 |

(Razões: `node -e` na mesma sessão.)

Leitura:

- **A escala vira o resultado do §3.** Em n ≤ 64 o nosso BBMC ganhava de todos; em n = 100..300 a **coloração
  seletiva + cota infra-cromática (SEL+X)** ganha nas 7 linhas, de `1.03`× (G(200, 0.5)) a `2.30`× (G(150, 0.8)).
  O ganho é maior nos grafos densos, como o artigo antecipa [LIDO — §4.4].
- **A combinação recoloração + infra-cromática (SEL+XR), que o artigo propõe como a mais forte, fica atrás da
  SEL+X em todas as linhas aqui.** Pode ser defeito da nossa reimplementação ou diferença real nestes grafos; o
  §5 do artigo (experimentos) não foi lido, então não dá para comparar com o que eles mediram [juizo].
- **Recoloração sozinha (STD+R) quase não muda o STD.**
- **Relógio** (só pista, X12): SEL+X foi mais rápido que o nosso em 4 das 7 linhas (ms na saída: 357 contra 432, 71 contra 226,
  372 contra 476, 14 contra 16); em G(100, 0.9), G(200, 0.7) e G(300, 0.5)
  não. O custo por operação difere entre os métodos.

Limites: uma semente por caso; só G(n, p); reimplementação nossa (X14 pendente). DIMACS: ver §7.

## 7. Instâncias DIMACS (brock, san, p_hat)

Pedido do Guilherme ("Sim, baixa"). Dez instâncias baixadas em 2026-11-08 do arquivo oficial
`https://archive.dimacs.rutgers.edu/archive/pub/challenge/graph/benchmarks/clique/<nome>.clq.b`, junto com a tabela
`contents.tex` do mesmo diretório. O link antigo `iridia.ulb.ac.be/~fmascia/...` devolveu `404`. Os arquivos
ficaram **fora do repositório**, no scratchpad da sessão: são dados de terceiros e se rebaixam pela URL.

O modo novo do script é `CAP=<ops> node experimentos/literatura-bbmc-grande.js dimacs <arquivos>`. Ele lê o
`.clq.b` binário e o `.clq` em texto.

**Conferência do leitor:**

- brock200_2 em binário (Rutgers) e em texto (`mat.tepper.cmu.edu/COLOR04/INSTANCES/brock200_2.clq`) deu as
  mesmas linhas: m = `9876`, ω = `12`, ops idênticos nos 6 métodos.
- O m lido bate com a coluna de arestas de `contents.tex` nas 10 instâncias.
- Nas 6 instâncias em que `contents.tex` traz ω, o ω medido bate: brock200_1 21, brock200_2 12, brock200_4 17,
  san200_0.7_1 30, san200_0.9_1 70, san400_0.7_1 40.
- Para sanr200_0.7 e p_hat300-* a tabela deixa ω em branco. O valor abaixo é o que os 6 métodos acharam (sem
  `DIVERGE`), e não foi conferido com fonte externa.

Medição: `CAP=200000000` nas 10 instâncias. As três que bateram no teto foram refeitas com `CAP=2000000000`
(brock200_1, san400_0.7_1, p_hat300-3), e a tabela usa essa segunda rodada para elas.

| instância | n | ω | nosso BBMC | STD | STD+R | SEL | SEL+X | SEL+XR | nosso / SEL+X |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| brock200_1 | 200 | 21 | 364590542 | 244434471 | 243546194 | 240403787 | **127367673** | 167480704 | 2.86 |
| brock200_2 | 200 | 12 | 1815153 | 1807970 | 1898666 | 1734169 | **1343541** | 1427419 | 1.35 |
| brock200_4 | 200 | 17 | 34931651 | 32333333 | 33143317 | 30717329 | **18847972** | 22212684 | 1.85 |
| sanr200_0.7 | 200 | 18 | 96677975 | 90190254 | 92293884 | 86377520 | **50627308** | 62429882 | 1.91 |
| san200_0.7_1 | 200 | 30 | 12038573 | 6362451 | 4931660 | 5102469 | 2942064 | **2140937** | 4.09 |
| san200_0.9_1 | 200 | 70 | 96192538 | 156281445 | 100070459 | 86820191 | **23546629** | 37411293 | 4.09 |
| san400_0.7_1 | 400 | 40 | 223297396 | 257709349 | **141343165** | 344967216 | 182500311 | 156026752 | 1.22 |
| p_hat300-1 | 300 | 8 | 701515 | 868021 | 932761 | 827119 | **698780** | 718761 | 1.00 |
| p_hat300-2 | 300 | 25 | 5553165 | 7634201 | 9079583 | 7564361 | **4796880** | 6815166 | 1.16 |
| p_hat300-3 | 300 | 36 | 1070517920 | 1033593547 | 1234490220 | 1012923498 | **530672164** | 902888649 | 2.02 |

(Razões: `node -e` na mesma sessão.)

Leitura:

- **O resultado do §6 se repete nas instâncias padrão.** SEL+X é o melhor em 8 das 10 instâncias. O nosso BBMC
  gasta de `1.00`× (p_hat300-1) a `4.09`× (san200_0.7_1 e san200_0.9_1) o que o SEL+X gasta.
- **As duas exceções são grafos san**, que têm uma clique plantada. Em san200_0.7_1 ganha o SEL+XR, e o SEL+X
  gasta `1.37`× o que ele gasta. Em san400_0.7_1 ganha o STD+R, e o SEL+X gasta `1.29`× o que ele gasta.
  Nos dois, a recoloração ajuda. Nos grafos G(n, p) do §6, ela não ajudava.
- **O nosso BBMC não é o melhor em nenhuma das 10.**

Limites: uma instância de cada tipo e tamanho; n ≤ 400; os ω de sanr200_0.7 e p_hat300-* não foram conferidos com
fonte externa. Reimplementação nossa: X14 continua pendente, e o §5 do artigo (onde os autores dão os números deles
para estas instâncias) não foi lido.
