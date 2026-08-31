---
id: CCL-motor-primorial-v2
tipo_documento: publicacao.preprint
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/motor_binario/motor_primorial_v2.md`
> - **digest da origem:** `75626f700034b433…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Motor Primorial V1: Arquitetura Cache-Bound para Crivo Segmentado com Rodas Primoriais

## Resumo

Este artigo documenta uma sequência de experimentos computacionais realizados para investigar uma arquitetura alternativa de crivo de primos baseada em rodas primoriais, compressão de resíduos coprimos, tabelas de saltos pré-computadas e paralelismo por blocos independentes. A pesquisa partiu da hipótese de que a distribuição dos candidatos primos poderia ser tratada como uma matriz binária estruturada, na qual múltiplos compostos são removidos por máscaras periódicas derivadas de congruências modulares. Ao longo dos testes, a arquitetura evoluiu de uma versão linear ímpar, passou por uma versão totalmente comprimida em torno da roda primorial (P_6=30030), identificou gargalos de tradução e cache, e convergiu para uma versão baseada na roda (P_4=210), com tabelas de saltos unrolled e paralelismo OpenMP.

Os resultados mostram que o Motor V1 é matematicamente correto nos limites testados, incluindo (\pi(10^{10})=455.052.511), e atinge tempo mediano de 0,588 s para contar primos até (10^{10}) usando 12 threads em um processador Intel i5-13420H. Em comparação direta, o `primesieve` permanece mais rápido em tempo absoluto, com mediana de 0,916 s em single-thread e 0,231 s em 12 threads, contra 3,610 s e 0,588 s do Motor V1. Entretanto, o Motor V1 apresentou melhor escalabilidade relativa no ambiente testado: 6,14x de speedup contra 3,97x do `primesieve`.

A conclusão central é que a escolha ótima de uma roda primorial não é determinada pela maior compressão matemática possível, mas pelo equilíbrio entre três custos físicos: tamanho da fita principal, tamanho da tabela auxiliar de saltos e comportamento de cache. Nos testes realizados, (P_4=210) foi o melhor ponto observado entre (P_3=30), (P_4=210), (P_5=2310) e (P_6=30030). A pesquisa sugere que o Motor V1 evoluiu de uma exploração matemática para uma arquitetura de engenharia cache-bound, cujo próximo avanço depende menos de novas ideias abstratas e mais de perfilamento de hot loop, bucket sieve, afinidade de threads e otimizações comparáveis às de crivos industriais.

---

## 1. Introdução

Crivos de primos modernos são frequentemente avaliados como problemas de aritmética eficiente: encontrar múltiplos, marcar compostos, contar sobreviventes. Entretanto, à medida que a implementação se aproxima do hardware, a questão deixa de ser apenas matemática e passa a ser física: quais dados cabem no cache, quantos bytes são tocados por ciclo, quantos saltos imprevisíveis a CPU precisa executar e como o trabalho é dividido entre núcleos.

A pesquisa descrita aqui investigou uma arquitetura chamada **Motor Primorial V1**, construída sobre a ideia de que os candidatos a primos podem ser representados como uma fita binária comprimida por uma roda primorial. Em vez de representar todos os inteiros, ou apenas os ímpares, a fita representa os resíduos coprimos com um primorial (P_k). Assim, múltiplos óbvios dos pequenos primos são removidos a priori.

A hipótese inicial era que uma compressão primorial mais forte reduziria o trabalho do crivo e melhoraria a performance. Os experimentos mostraram que essa hipótese é parcialmente correta, mas incompleta: rodas maiores reduzem a fita principal, porém aumentam fortemente as tabelas auxiliares necessárias para navegar no domínio comprimido. O custo economizado em memória principal reaparece como custo de LUT, cache misses ou tradução de índices.

A descoberta central foi uma curva em U: rodas pequenas comprimem pouco, rodas grandes comprimem muito mas tornam a navegação cara, e uma roda intermediária fornece o melhor equilíbrio. No hardware testado e na implementação desenvolvida, essa roda foi (P_4=210).

---

## 2. Fundamentos matemáticos usados no motor

### 2.1 Roda primorial

Um primorial é definido como:

[
P_k = \prod_{i=1}^{k} p_i
]

onde (p_i) é o (i)-ésimo primo.

A roda primorial usada inicialmente foi:

[
P_6 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 = 30030
]

Os resíduos permitidos são aqueles coprimos com o primorial:

[
r \in (\mathbb{Z}/P_k\mathbb{Z})^\times
]

A quantidade desses resíduos é dada pela função totiente de Euler:

[
\varphi(P_k)=P_k\prod_{p\mid P_k}\left(1-\frac{1}{p}\right)
]

Para (P_6=30030):

[
\varphi(30030)=5760
]

Logo, um ciclo completo da roda (P_6) pode ser representado por 5760 bits, isto é:

[
5760\text{ bits}=720\text{ bytes}
]

A densidade inicial de candidatos é:

[
\frac{5760}{30030}\approx 19,18%
]

Portanto, aproximadamente 80,82% dos inteiros são eliminados antes do crivo principal.

### 2.2 Domínios envolvidos

Uma das conclusões importantes da pesquisa foi a necessidade de separar três domínios:

1. **Domínio real dos inteiros:**

[
n\in\mathbb{N}
]

2. **Domínio primorial dos resíduos:**

[
r=n\bmod P_k,\quad \gcd(r,P_k)=1
]

3. **Domínio comprimido dos bits:**

[
i\in{0,1,\ldots,\varphi(P_k)-1}
]

O motor precisa mapear corretamente:

[
n \rightarrow r \rightarrow i \rightarrow (\text{byte},\text{bit})
]

Grande parte dos erros e gargalos apareceu justamente na tradução entre esses domínios.

### 2.3 Porosidade e teorema de Mertens

A densidade de sobreviventes após remover múltiplos de primos até um limite (z) é modelada por:

[
\prod_{p\le z}\left(1-\frac{1}{p}\right)
]

Pelo teorema de Mertens:

[
\prod_{p\le z}\left(1-\frac{1}{p}\right)\sim\frac{e^{-\gamma}}{\ln z}
]

Essa relação foi validada numericamente nos testes de densidade. Para (z=10.000.000), a densidade real e a predição por (e^{-\gamma}/\ln z) coincidiram com erro aproximado de 0,0010%.

### 2.4 Máscaras quadráticas e (6/\pi^2)

Ao apagar apenas múltiplos de quadrados de primos, a densidade dos sobreviventes é a dos inteiros livres de quadrados:

[
\prod_p\left(1-\frac{1}{p^2}\right)=\frac{1}{\zeta(2)}=\frac{6}{\pi^2}
]

O teste até 100.000.000 inteiros obteve densidade real próxima de 60,79269%, compatível com:

[
\frac{6}{\pi^2}\approx60,79271%
]

Essa etapa confirmou a distinção entre dois regimes:

[
p^1\Rightarrow\text{regime logarítmico/Mertens}
]

[
p^2\Rightarrow\text{regime geométrico/}\zeta(2)/\pi^2
]

---

## 3. Fase 1: validação da fita e clonagem de memória

A primeira etapa validou a construção do molde primorial.

Para (P_6=30030), o motor gerou exatamente:

[
5760
]

resíduos coprimos, representáveis em:

[
720\text{ bytes}
]

A clonagem desse molde em uma janela cache-local demonstrou throughput de aproximadamente:

[
14,02\text{ GB/s}
]

copiando 3,017 GB em 215,17 ms.

A conclusão correta não é que a geração de candidatos tem custo zero, mas que ela deixa de ser dominada por aritmética e passa a ser dominada por cópia sequencial de memória:

[
\boxed{\text{geração de candidatos }\approx\text{ bandwidth de memória}}
]

---

## 4. Fase 2: cálculo modular do pouso

A segunda etapa testou a substituição da busca linear pelo cálculo direto da posição de impacto de um primo dentro de uma janela.

No cenário testado:

- início da janela: 10.000.000.000;
- primo atacante: 1.000.003;
- múltiplo relevante: 10.001.030.003;
- índice comprimido calculado: bit 197.563.

O cálculo modular levou:

[
0,0131\text{ ms}
]

A força bruta levou:

[
246,4975\text{ ms}
]

Ganho aproximado:

[
18.817x
]

A conclusão arquitetural foi:

[
\boxed{\text{endereçamento modular substitui busca linear}}
]

---

## 5. Fase 3: máscaras cíclicas versus LUT

A expectativa inicial era que o método bitwise por máscaras cíclicas venceria a iteração por tabela de saltos. O teste mostrou uma realidade mais sutil.

Em JavaScript, os resultados para 100 mil janelas foram:

| Método            |      Tempo |
| ----------------- | ---------: |
| Iteração LUT      | 2928,93 ms |
| Carimbo com `%`   | 4789,18 ms |
| Carimbo otimizado | 3137,10 ms |

A LUT venceu porque não varria a janela inteira: ela tocava apenas os pontos onde havia compostos a marcar. A máscara tinha custo mais fixo por janela.

A conclusão foi:

[
\boxed{\text{bitwise rápido ainda perde se tocar memória demais}}
]

Isso levou à ideia de um motor híbrido, no qual máscaras são usadas apenas quando a densidade de lixo é alta, e LUTs são usadas para primos maiores.

---

## 6. Fase 4: constantes de densidade

A Fase 4 validou duas predições matemáticas.

### 6.1 Mertens

Para primos até (z=10.000.000):

| Medida                        |    Valor |
| ----------------------------- | -------: |
| Densidade real (\prod(1-1/p)) | 0,034834 |
| Predição (e^{-\gamma}/\ln z)  | 0,034834 |
| Erro                          | ~0,0010% |

Conclusão:

[
\boxed{e^{-\gamma}/\ln z\text{ prediz bem a densidade média da fita após máscaras lineares}}
]

### 6.2 Square-free

No teste dos livres de quadrados até 100.000.000:

| Medida             |     Valor |
| ------------------ | --------: |
| Densidade real     | 60,79269% |
| Predição (6/\pi^2) | 60,79271% |

Conclusão:

[
\boxed{\frac{6}{\pi^2}\text{ prediz a densidade dos sobreviventes livres de quadrados}}
]

---

## 7. Fase 5 e 6: motor funcional em JS e C++

A primeira versão funcional em JavaScript contou primos até (10^9) com resultado correto:

[
\pi(10^9)=50.847.534
]

Tempo:

[
1,163\text{ s}
]

Throughput:

[
860\text{ milhões de números/s}
]

A versão C++ nativa melhorou significativamente:

[
0,4041\text{ s}
]

Throughput:

[
2,4748\text{ bilhões de números/s}
]

Ganho C++ versus JS:

[
\frac{1,163}{0,4041}\approx2,88x
]

Conclusão:

[
\boxed{\text{a arquitetura não dependia do JavaScript; ela se beneficia fortemente de compilação nativa}}
]

---

## 8. Fase 7: perfil de cache

A Fase 7 variou o tamanho da janela para observar o comportamento do hardware.

| Janela |   Tempo |       Throughput |
| -----: | ------: | ---------------: |
|  31 KB | 0,409 s |  2,444 bilhões/s |
|  47 KB | 0,388 s |  2,580 bilhões/s |
|  65 MB | 2,725 s | 366,95 milhões/s |

A queda entre o melhor caso e a janela de 65 MB foi aproximadamente:

[
85%
]

Conclusão:

[
\boxed{\text{o motor é fortemente cache-bound}}
]

Quando a janela permanece no regime de cache rápido, a performance é bilionária. Quando cresce demais, o custo de memória domina.

---

## 9. Fase 8: limiar entre máscara e LUT

A Fase 8 mediu o ponto em que a máscara cíclica deixa de vencer a LUT.

| Primo |  (W/p) |       LUT |   Máscara | Vencedor |
| ----: | -----: | --------: | --------: | -------- |
|     7 | 4680,0 | 1640,5 ms | 1216,3 ms | Máscara  |
|    11 | 2978,2 |  993,7 ms | 1166,3 ms | LUT      |
|    17 | 1927,1 |  640,0 ms | 1146,2 ms | LUT      |
|    31 | 1056,8 |  349,8 ms | 1131,3 ms | LUT      |
|   101 |  324,4 |  117,8 ms | 1246,7 ms | LUT      |
|  5003 |    6,5 |    3,4 ms |  961,8 ms | LUT      |

Conclusão:

[
\boxed{\text{máscara vence apenas para primos muito pequenos; LUT vence a partir de }p=11\text{ no hardware testado}}
]

---

## 10. Fase 9: teste espectral exploratório

A Fase 9 calculou o erro de contagem por janelas e aplicou uma transformada discreta de Fourier.

Picos detectados:

[
14,65,\quad21,40,\quad25,70
]

Primeiros zeros não triviais da zeta:

[
14,134725,\quad21,022040,\quad25,010858
]

A proximidade é interessante, mas a interpretação deve ser moderada. O teste ainda não isola efeitos de aliasing, periodicidade da janela, periodicidade da roda ou distorções por amostragem linear em (x). Como os termos da fórmula explícita oscilam em função de (\ln x), o teste correto deve reamostrar em:

[
u=\ln x
]

Conclusão:

[
\boxed{\text{o resultado é compatível com a estrutura espectral da zeta, mas ainda não constitui prova estatística conclusiva}}
]

---

## 11. Fases 10 a 12: compressão total (P_6) e tabelas unrolled

A versão totalmente comprimida em (P_6=30030) com mapeamento runtime foi correta, mas lenta.

| Motor                            |  (10^9) | (10^{10}) |
| -------------------------------- | ------: | --------: |
| Linear ímpar                     | 0,401 s |   4,395 s |
| (P_6) com branch/runtime mapping | 2,040 s |  23,471 s |

O problema estava no hot loop:

- cálculo de resíduo;
- consulta `residue_to_index`;
- branches;
- tradução runtime do domínio real para o comprimido.

A versão (P_6) unrolled removeu esses custos por meio de uma tabela de gaps pré-computada.

| Motor            |  (10^9) | (10^{10}) |
| ---------------- | ------: | --------: |
| Linear ímpar     | 0,401 s |   4,395 s |
| (P_6) com branch | 2,040 s |  23,471 s |
| (P_6) unrolled   | 0,364 s |   4,855 s |

O (P_6) unrolled venceu em (10^9), mas perdeu em (10^{10}). A causa identificada foi o tamanho da tabela de gaps.

Para (P_6):

[
\varphi(30030)=5760
]

Cada primo atacante exige uma sequência de gaps de tamanho 5760. Conforme (N) cresce, o número de primos base até (\sqrt{N}) também cresce:

[
\pi(\sqrt{10^9})\approx3401
]

[
\pi(\sqrt{10^{10}})=\pi(100000)=9592
]

Assim, o custo auxiliar cresce aproximadamente como:

[
M_{gaps}\sim\varphi(P_k)\cdot\pi(\sqrt{N})\cdot\text{bytes por gap}
]

Conclusão:

[
\boxed{\text{compressão primorial reduz a fita principal, mas infla a tabela auxiliar de navegação}}
]

---

## 12. Fase 13: motor (P_4=210) unrolled

A hipótese seguinte foi testar uma roda menor, (P_4=210):

[
P_4=2\cdot3\cdot5\cdot7=210
]

[
\varphi(210)=48
]

Densidade:

[
\frac{48}{210}\approx22,86%
]

Comparação com (P_6):

| Roda        | Resíduos | Densidade | LUT relativa |
| ----------- | -------: | --------: | -----------: |
| (P_4=210)   |       48 |    22,86% |           1x |
| (P_6=30030) |     5760 |    19,18% |         120x |

A troca de (P_4) para (P_6) reduz a densidade da fita em apenas 3,68 pontos percentuais, mas aumenta a LUT em 120x.

No benchmark de (10^{10}):

| Motor            |   Tempo |
| ---------------- | ------: |
| (P_6) com branch | 23,47 s |
| (P_6) unrolled   |  4,85 s |
| Linear ímpar     |  4,39 s |
| (P_4) unrolled   |  3,58 s |

Conclusão:

[
\boxed{P_4=210\text{ atingiu melhor equilíbrio entre compressão da fita e tamanho da LUT}}
]

---

## 13. Fase 14: duelo das rodas primoriais

Para testar se (P_4) era realmente o melhor ponto observado, foi construído um motor genérico para rodas (P_3), (P_4), (P_5) e (P_6).

Resultado até (10^{10}):

| Roda  | Primorial | Primos encontrados |    Tempo |
| ----- | --------: | -----------------: | -------: |
| (P_3) |        30 |        455.052.511 | 5,0579 s |
| (P_4) |       210 |        455.052.511 | 4,1815 s |
| (P_5) |      2310 |        455.052.511 | 4,8678 s |
| (P_6) |     30030 |        455.052.511 | 5,7497 s |

Todos retornaram corretamente:

[
\pi(10^{10})=455.052.511
]

Essa fase revelou uma curva em U:

- (P_3): pouca compressão;
- (P_4): melhor equilíbrio;
- (P_5): LUT já começa a pesar;
- (P_6): compressão maior, mas LUT excessiva.

Conclusão:

[
\boxed{P_4=210\text{ foi o melhor ponto empírico entre as rodas testadas}}
]

A formulação geral do custo é:

[
C(P_k)=\alpha\frac{\varphi(P_k)}{P_k}+\beta\varphi(P_k)\pi(\sqrt{N})+\text{penalidades de cache}
]

Essa expressão qualitativa sintetiza o trade-off entre fita principal e LUT auxiliar.

---

## 14. Fase 15: paralelismo OpenMP

A versão (P_4) unrolled foi paralelizada com OpenMP. O intervalo até (10^{10}) foi dividido inicialmente em 120 blocos. Todas as contagens retornaram corretamente:

[
455.052.511
]

Resultados:

| Threads |    Tempo | Speedup | Eficiência |
| ------: | -------: | ------: | ---------: |
|       1 | 3,5815 s |   1,00x |       100% |
|       2 | 1,7387 s |   2,06x |       103% |
|       4 | 1,0211 s |   3,51x |      87,7% |
|       8 | 0,6883 s |   5,20x |      65,0% |
|      12 | 0,6034 s |   5,94x |      49,5% |

Conclusão:

[
\boxed{\text{o motor paraleliza corretamente, mas satura parcialmente após 8 threads}}
]

A saturação é compatível com competição por cache, banda de memória e características da arquitetura híbrida P-core/E-core do processador testado.

---

## 15. Fase 15b: ajuste de schedule e número de blocos

A Fase 15b refinou o paralelismo.

### 15.1 Schedule com 120 blocos

| Schedule   |    Tempo |
| ---------- | -------: |
| Dynamic, 1 | 0,6135 s |
| Static, 1  | 0,6525 s |
| Static, 10 | 0,6093 s |
| Guided, 1  | 0,5967 s |

O `guided` foi o melhor entre os schedules testados com 120 blocos.

### 15.2 Quantidade de blocos com dynamic, 1

| Blocos |    Tempo |
| -----: | -------: |
|     24 | 0,5882 s |
|     48 | 0,5950 s |
|     96 | 0,6428 s |
|    192 | 0,6258 s |
|    480 | 0,6921 s |

O melhor resultado foi:

[
0,5882\text{ s}
]

para (10^{10}) com 24 blocos.

Speedup final contra single-thread:

[
\frac{3,5815}{0,5882}\approx6,09x
]

Eficiência em 12 threads:

[
\frac{6,09}{12}\approx50,8%
]

Conclusão:

[
\boxed{\text{poucos blocos grandes reduzem overhead de agendamento e recalibração}}
]

---

## 16. Fase 16: comparação com primesieve

A comparação final foi realizada em modo count-only até (10^{10}), com 7 execuções por configuração, reportando melhor tempo e mediana. Todas as versões validaram:

[
\pi(10^{10})=455.052.511
]

| Motor          | Threads | Melhor tempo | Mediana | Validação |
| -------------- | ------: | -----------: | ------: | --------- |
| Motor V1 (P_4) |       1 |      3,560 s | 3,610 s | OK        |
| primesieve     |       1 |      0,900 s | 0,916 s | OK        |
| Motor V1 (P_4) |      12 |      0,582 s | 0,588 s | OK        |
| primesieve     |      12 |      0,226 s | 0,231 s | OK        |

### 16.1 Distância absoluta

Single-thread:

[
\frac{3,610}{0,916}\approx3,94
]

O `primesieve` foi cerca de 3,94x mais rápido em single-thread.

Multithread:

[
\frac{0,588}{0,231}\approx2,55
]

O `primesieve` foi cerca de 2,55x mais rápido em 12 threads.

### 16.2 Escalabilidade relativa

Motor V1:

[
\frac{3,610}{0,588}\approx6,14x
]

Eficiência:

[
\frac{6,14}{12}\approx51,2%
]

primesieve:

[
\frac{0,916}{0,231}\approx3,97x
]

Eficiência:

[
\frac{3,97}{12}\approx33,1%
]

Conclusão:

[
\boxed{\text{o Motor V1 escalou melhor relativamente, mas o primesieve permaneceu mais rápido em tempo absoluto}}
]

---

## 17. Principais descobertas da pesquisa

### 17.1 Compressão primorial tem custo oculto

A compressão da fita principal reduz candidatos, mas aumenta o custo de navegação no domínio comprimido.

[
\boxed{\text{o custo economizado na fita reaparece na LUT}}
]

### 17.2 Rodas maiores não são automaticamente melhores

(P_6) comprime mais que (P_4), mas sua LUT é 120x maior.

[
\boxed{\text{a roda ótima não é a maior; é a que minimiza custo total}}
]

### 17.3 (P_4=210) foi o melhor ponto observado

Entre (P_3,P_4,P_5,P_6), a roda (P_4=210) venceu no motor unrolled genérico até (10^{10}).

[
\boxed{P_4=210\text{ foi o melhor equilíbrio empírico entre fita e LUT}}
]

### 17.4 Cache domina a performance

A queda de 2,58 bilhões/s para 366 milhões/s ao aumentar a janela para 65 MB mostrou que o motor é cache-bound.

[
\boxed{\text{localidade de memória é o teto real da arquitetura}}
]

### 17.5 LUT vence quando a matriz é esparsa

Máscaras cíclicas só venceram para primos muito pequenos. A partir de (p=11), a LUT venceu no hardware testado.

[
\boxed{\text{minimizar escritas é mais importante que maximizar bitwise}}
]

### 17.6 Paralelismo por blocos grandes funciona bem

O Motor V1 atingiu speedup relativo de 6,14x com 12 threads, superior ao speedup relativo do `primesieve` no mesmo teste.

[
\boxed{\text{estado isolado por thread e poucos blocos grandes reduzem overhead}}
]

### 17.7 O primesieve continua superior em tempo absoluto

Mesmo com boa escalabilidade, o Motor V1 ficou 3,94x atrás em single-thread e 2,55x atrás em 12 threads.

[
\boxed{\text{o Motor V1 é competitivo como protótipo, mas ainda não supera o estado da arte}}
]

---

## 18. Limitações dos experimentos

1. Os testes foram realizados em uma única classe de hardware, um Intel i5-13420H.
2. A comparação com `primesieve` usou binário externo, mas não incluiu perfilamento interno equivalente.
3. O Motor V1 ainda não implementa bucket sieve industrial para primos grandes.
4. O teste espectral de Riemann é exploratório e precisa ser refeito em escala logarítmica.
5. A conclusão de (P_4) como melhor roda vale para esta implementação e hardware testados, não como teorema universal.
6. Métricas como cache misses, branch misses, CPI e LLC misses ainda precisam ser coletadas com ferramentas como `perf`, Intel VTune ou AMD uProf.

---

## 19. Próximos passos de pesquisa

### 19.1 Perfilamento do hot loop

Medir:

- ciclos;
- instruções;
- CPI;
- L1/L2/L3 misses;
- branch misses;
- bandwidth;
- custo por primo atacante;
- custo por segmento.

### 19.2 Bucket sieve

A maior distância para o `primesieve` provavelmente está no tratamento de primos grandes. Um bucket sieve reduziria o custo de manter e percorrer estados de primos que atacam esparsamente cada segmento.

### 19.3 Separação por classes de primos

Criar três regimes:

1. primos pequenos: tratamento especial/máscaras;
2. primos médios: LUT unrolled;
3. primos grandes: bucket sieve.

### 19.4 Afinidade de threads

Testar:

- apenas P-cores;
- apenas E-cores;
- todos os cores;
- afinidade fixa;
- blocos por tipo de núcleo.

### 19.5 Repetição em outros hardwares

Testar em:

- Ryzen desktop;
- Intel desktop com mais P-cores;
- Apple Silicon;
- ARM;
- servidores Xeon/Epyc.

### 19.6 Teste espectral logarítmico

Refazer a Fase 9 com:

[
u=\ln x
]

usando janela de Hann/Blackman, controle de aliasing e modelos nulos.

---

## 20. Fases 18 a 21: micro-unroll, buckets e gaps por classe modular

As fases posteriores à comparação com `primesieve` deslocaram o foco da roda primorial para o layout dos estados de crivo. A pergunta deixou de ser “qual roda comprime melhor?” e passou a ser “qual informação precisa estar em cache para cada classe de primo?”.

### 20.1 Fase 18 — Micro-unroll 8x e primeira infraestrutura de Bucket Sieve

A versão OpenMP anterior do Motor V1 P4 havia atingido 0,588 s em 10¹⁰. Com micro-unroll de 8 passos, o tempo caiu para 0,483 s.

Ganho relativo:

0,588 / 0,483 ≈ 1,217x

ou aproximadamente 21,7%.

Esse resultado mostrou que ainda havia custo relevante de controle no hot loop, principalmente em branches e atualização de posição. O micro-unroll parcial foi melhor que uma tentativa de unroll completo porque reduziu o custo de controle sem criar uma tabela auxiliar excessiva.

Na mesma fase, uma primeira versão de Bucket Sieve foi implementada usando `std::vector<vector<SieveHit>>`. Em 10¹¹, a versão retornou corretamente:

π(10¹¹) = 4.118.054.813

Porém, o tempo foi 14,22 s, contra 2,98 s do `primesieve` em 12 threads. A conclusão foi que bucket sieve correto não basta: bucket sieve eficiente é principalmente problema de layout de memória.

### 20.2 Fase 19 — Bucket Sieve com memory pool fixo

Para eliminar alocações dinâmicas durante o crivo, a estrutura `std::vector<vector<SieveHit>>` foi substituída por um memory pool fixo. Cada primo grande passou a ser representado por um nó em lista encadeada indexada, e cada bucket armazenava apenas a cabeça da lista.

| Versão                                     | Tempo em 10¹¹ |
| ------------------------------------------ | ------------: |
| Bucket com `std::vector<vector<SieveHit>>` |       14,22 s |
| Bucket com memory pool fixo                |     11,8953 s |

Ganho:

14,22 / 11,8953 ≈ 1,20x

ou cerca de 19,5%.

A melhora confirmou que alocação dinâmica era um gargalo real. Contudo, o ganho limitado mostrou que o problema não estava apenas no heap. Mesmo com pool fixo, ainda havia acesso irregular ao estado dos primos grandes, especialmente às tabelas de gaps armazenadas fora dos nós do bucket.

Conclusão: memory pool é necessário, mas não suficiente.

### 20.3 Fase 20 — Perfilamento interno e descoberta do gargalo real

A Fase 20 separou o tempo do motor por etapas e testou diferentes thresholds para decidir quais primos deveriam ir para o Bucket Sieve.

| Configuração         | Wall time | Small Loop | Bucket Loop |
| -------------------- | --------: | ---------: | ----------: |
| Sem bucket           |   13,15 s |    12,17 s |      0,00 s |
| Threshold 1/4 janela |   11,76 s |     5,63 s |      4,97 s |
| Threshold 1/2 janela |   12,01 s |     7,69 s |      3,10 s |
| Threshold 1x janela  |   12,86 s |    11,37 s |      0,26 s |
| Threshold 2x janela  |   13,07 s |    11,93 s |      0,00 s |

O melhor threshold observado foi 1/4 da janela.

O dado mais importante foi o custo por apagão estimado:

| Loop        | Custo aproximado por apagão |
| ----------- | --------------------------: |
| Small Loop  |                 ~7,7 ciclos |
| Bucket Loop |                  ~80 ciclos |

Isso revelou que o Bucket Loop não era lento por apagar bits. Ele era lento por buscar estado. O caminho de acesso era indireto:

hit → prime_idx → large_states[prime_idx] → gaps

Essa cadeia causava acesso irregular à memória e prováveis cache misses ao buscar tabelas de gaps dos primos grandes.

Conclusão: o bucket atual não era lento por marcar bits; era lento por buscar estado.

### 20.4 Fase 21 — Bucket autocontido com gaps por classe p mod 210

A Fase 21 implementou a solução derivada do perfilamento: remover as LUTs individuais dos primos grandes e substituí-las por uma tabela global pequena indexada pela classe de congruência do primo módulo 210.

A observação matemática central foi que, na roda P4 = 210, a variação do salto na fita comprimida depende da classe p mod 210, não da identidade completa do primo.

Como todo primo maior que 7 é coprimo com 210, ele pertence a uma das 48 classes permitidas. Assim, em vez de armazenar uma tabela de gaps para cada primo grande, o motor passou a usar uma tabela global por classe da roda.

| Versão                   | Wall time | Small Loop | Bucket Loop |
| ------------------------ | --------: | ---------: | ----------: |
| Fase 20, threshold 1/4   |   11,76 s |     5,63 s |      4,97 s |
| Fase 21, gaps por classe |  6,3486 s |   4,4904 s |    1,4320 s |

A contagem permaneceu correta:

π(10¹¹) = 4.118.054.813

Ganho total:

11,76 / 6,3486 ≈ 1,85x

Ganho no Bucket Loop:

4,97 / 1,432 ≈ 3,47x

O custo por apagão no Bucket Loop caiu aproximadamente de 80 ciclos para cerca de 20 ciclos.

A distância contra o `primesieve` em 10¹¹ passou a ser:

6,3486 / 2,98 ≈ 2,13x

Essa fase validou uma descoberta importante: para primos grandes, cálculo compacto com tabela global em L1 vence LUT individual por primo.

A arquitetura final observada passa a ser naturalmente dividida em três regimes:

| Classe de primo | Estratégia                                                  |
| --------------- | ----------------------------------------------------------- |
| Primos pequenos | máscaras vetoriais/bitmasks, ainda a implementar plenamente |
| Primos médios   | array flat com micro-unroll 8x                              |
| Primos grandes  | Bucket autocontido com gaps globais por classe p mod 210    |

Conclusão arquitetural:

O estado dos primos grandes deve ser autocontido e dependente da classe modular, não de LUT individual.

---

## 21. Descobertas consolidadas após a Fase 21

1. A roda ótima observada continua sendo P4 = 210. Ela equilibra compressão da fita e tamanho da estrutura auxiliar.

2. Compressão excessiva desloca o gargalo para a LUT. P6 comprime mais, mas infla a tabela de gaps em 120x em relação a P4.

3. Micro-unroll parcial é melhor que unroll completo para o regime médio. O micro-unroll de 8 passos reduziu 10¹⁰ de 0,588 s para 0,483 s.

4. Buckets precisam de layout compacto. `std::vector` foi correto, memory pool melhorou, mas a grande virada veio de remover LUT individual dos primos grandes.

5. Gaps de primos grandes podem ser organizados por classe p mod 210. Isso reduziu o Bucket Loop de 4,97 s para 1,432 s em 10¹¹.

6. O gargalo voltou para os primos pequenos e médios. Após a Fase 21, o Bucket Loop ficou em 1,432 s, enquanto o Small Loop ficou em 4,4904 s.

---

## 22. Próximos passos de pesquisa após a Fase 21

### 22.1 Máscaras vetoriais para primos pequenos

A principal distância restante contra `primesieve` em 10¹¹ parece estar no tratamento dos primos pequenos e médios. O próximo passo é implementar bitmasks vetoriais para primos pequenos, marcando múltiplos em blocos de 64 bits ou mais, em vez de apagar bit a bit.

### 22.2 Separação formal em três regimes

O motor deve consolidar três caminhos:

1. pequenos primos: bitmasks vetoriais;
2. médios: micro-unroll 8x;
3. grandes: bucket autocontido por classe p mod 210.

### 22.3 Perfilamento com contadores de hardware

A próxima validação deve usar contadores de hardware para medir L1 misses, L2 misses, LLC misses, branch misses, CPI, bandwidth e instruções por apagão.

### 22.4 Repetição em outros hardwares

A conclusão P4 = 210 é empírica para a implementação e hardware testados. A pesquisa deve ser repetida em CPUs AMD, Intel desktop, Apple Silicon e servidores.

---

## 23. Fase 23: tuning do threshold médio/bucket e limite prático da L2

A Fase 23 refinou o corte entre o regime médio e o regime de bucket. Até a Fase 22, o motor já operava em três regimes: bitmasks para pequenos primos, micro-unroll para médios e bucket autocontido para grandes. O perfil mostrava, porém, que o Medium Loop ainda era dominante.

A fase identificou três pontos relevantes de correção e microarquitetura:

1. O Bucket Loop continha uma forma `do while` que podia executar um apagão mesmo quando o índice já estava fora do segmento. A substituição por `while (idx < current_seg_bits)` removeu a possibilidade de um strike extra no último segmento do chunk.
2. Manter primos muito esparsos no Medium Loop causava degradação por falhas rápidas de condição e branch prediction ruim.
3. O uso de `__builtin_prefetch` na lista de bucket piorou o resultado, sugerindo que o working set relevante já estava suficientemente próximo da L2 e que o prefetch manual apenas aumentava pressão no cache.

O ponto ótimo observado foi o threshold de 1/8 da janela. Os resultados em 10¹¹ foram:

| Threshold do Bucket |     Wall |     Mask |   Medium |   Bucket |
| ------------------- | -------: | -------: | -------: | -------: |
| 1/4 janela          | 5,4419 s | 0,2683 s | 3,1683 s | 1,4394 s |
| 1/6 janela          | 4,9939 s | 0,2590 s | 2,5383 s | 1,6744 s |
| 1/8 janela          | 4,9625 s | 0,2505 s | 2,2155 s | 2,0163 s |

O ganho sobre a Fase 22 foi:

5,4419 / 4,9625 ≈ 1,0966x

ou cerca de 9,7%.

A distância contra o `primesieve`, que havia sido medida em 2,98 s para 10¹¹ em 12 threads, caiu para:

4,9625 / 2,98 ≈ 1,66x

A interpretação técnica é que o melhor threshold é aquele que balanceia Medium Loop e Bucket Loop dentro do orçamento efetivo de cache. Com threshold de 1/8 da janela, o Medium Loop ficou em 2,2155 s e o Bucket Loop em 2,0163 s, indicando equilíbrio de carga entre as duas estruturas principais.

Uma observação importante: a soma de `medium_states` (~868 KB) e `pool` (~368 KB) é aproximadamente 1,23 MB, não 1,23 KB. Esse detalhe reforça a interpretação de que o corte ótimo está ligado ao limite prático da L2 nos P-cores do processador testado.

Conclusão da fase:

O Motor V1 passou a ser limitado não apenas pela escolha de algoritmo, mas pelo orçamento de working set no cache L2. O threshold ótimo entre médio e bucket deve ser tratado como parâmetro de hardware.

---

## 24. Fases 24 e 25: saturação do Motor V1 e ótimo local da representação

Após a Fase 23, foram testadas novas abordagens de otimização local sobre a mesma representação do Motor V1. O objetivo era verificar se ainda havia ganhos relevantes dentro da arquitetura atual, baseada em roda P4 = 210, 48 resíduos e bitset comprimido com endereçamento dinâmico.

Resultados em 10¹¹:

| Abordagem                        |   Wall | Resultado contra baseline |
| -------------------------------- | -----: | ------------------------: |
| Fase 23 baseline                 | 4,96 s |                referência |
| PrimeState compacto, 12 bytes    | 4,89 s |                     +1,4% |
| Threshold sweep seg/16           | 4,78 s |                     +3,8% |
| Shared gaps pool                 | 5,18 s |                     -4,4% |
| Parallel strikes com prefix sums | 4,91 s |                     -1,0% |

O melhor resultado foi 4,78 s, obtido com ajuste fino de threshold. O ganho sobre a Fase 23 foi:

4,96 / 4,78 ≈ 1,038x

ou cerca de 3,8%.

Esses resultados indicam saturação local: compactar estruturas ajuda pouco, compartilhar gaps piora a localidade, e paralelizar strikes com prefix sums não compensa o overhead adicional. O motor chegou ao ponto em que a maioria das mudanças locais produz ganhos marginais ou regressões.

A comparação com o código-fonte do `primesieve` revelou a diferença estrutural mais importante. O Motor V1 usa uma representação bit-addressable comprimida em mod 210, com 48 resíduos, e marca bits com operações do tipo:

```cpp
words[idx >> 6] &= ~(1ULL << (idx & 63));
```

Esse padrão exige cálculo dinâmico da word, cálculo dinâmico do bit e shift variável no hot loop.

Em contraste, o `primesieve` usa uma representação baseada em mod 30, com 8 resíduos, byte-addressable e funções `crossOff` especializadas. O hot loop pode usar máscaras constantes, como:

```cpp
sieve[i] &= BIT0;
```

Nessa representação, o bit a apagar é conhecido em compile-time ou por função especializada. O custo por strike é menor, e a CPU executa endereçamento base + offset com menos instruções.

A diferença restante deixa de ser tuning e passa a ser representação:

| Motor V1             | primesieve                    |
| -------------------- | ----------------------------- |
| mod 210              | mod 30                        |
| 48 resíduos          | 8 resíduos                    |
| bit-addressable      | byte-addressable              |
| shift variável       | máscara constante             |
| hot loop genérico    | `crossOff` especializado      |
| otimizado localmente | especializado estruturalmente |

Conclusão da fase:

O Motor V1 atingiu um ótimo local dentro da representação bit-addressable com roda P4 = 210. A diferença restante contra o `primesieve`, agora próxima de 1,60x em 10¹¹, é arquitetural. Para competir diretamente, seria necessário um Motor V2 com representação byte-addressable mod 30, funções `crossOff` especializadas, Duff's device e máscaras constantes.

---

## 25. Conclusão

A sequência experimental mostrou que o Motor Primorial V1 é uma arquitetura correta, funcional e rápida para contagem de primos. O projeto começou com a ideia de compressão primorial agressiva, mas a própria medição revelou que a maior roda não é necessariamente a melhor. A compressão da fita principal deve ser equilibrada com o custo de navegação, tamanho das tabelas auxiliares e comportamento de cache.

O resultado mais importante foi a identificação da roda (P_4=210) como melhor ponto observado entre as rodas testadas. Ela comprime suficientemente a fita, mas mantém a LUT pequena, permitindo bom desempenho single-thread e boa escalabilidade multithread.

O Motor V1 atingiu 0,588 s para contar primos até (10^{10}) com 12 threads, validando corretamente (\pi(10^{10})=455.052.511). Mesmo assim, o `primesieve` permaneceu mais rápido em tempo absoluto, com 0,231 s no mesmo cenário. Portanto, o Motor V1 não supera o estado da arte, mas atingiu um nível sério de desempenho e produziu descobertas relevantes sobre o equilíbrio entre matemática modular e arquitetura de hardware.

A conclusão final é:

[
\boxed{\text{a roda ótima é determinada pelo custo físico total: fita principal + LUT auxiliar + cache + paralelismo}}
]

E a síntese da pesquisa é:

[
\boxed{\text{o crivo deixou de ser apenas uma fórmula matemática e tornou-se um problema de engenharia de memória}}
]
