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
