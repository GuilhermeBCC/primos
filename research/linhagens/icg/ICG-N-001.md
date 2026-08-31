---
id: ICG-N-001
tipo_documento: sintese.revisao_narrativa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md`
> - **digest da origem:** `1cc8ccd74dad4b7f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# N-001. Precedencia de `mask8` e informacao local de gaps

**Briefing:** `B-001-precedencia-mask8-informacao-gaps.md`  
**Data:** 2026-08-02  
**Tipo:** auditoria bibliografica, sem experimento  
**Faixas tocadas:** nenhuma  
**Postura:** presumir redescoberta; ausencia de fonte nao implica originalidade

## Pergunta auditada

Existe fonte primaria publicada que quantifique a informacao que uma assinatura
parcial de residuos de crivo (`mask8`, `dead_Q` ou objeto equivalente) carrega
sobre a classe local do proximo gap ou primo?

O criterio de equivalencia adotado foi estrito. Uma fonte so seria precedente
exato se tivesse, simultaneamente:

1. uma assinatura parcial local de residuos ou hiperplanos de crivo;
2. o proximo gap, ou sua classe, como variavel-alvo;
3. condicionamento explicito pela assinatura;
4. uma quantidade informacional equivalente a
   `H(G) - H(G | assinatura)`, log-loss excedente ou `B_excesso`.

## Veredito

**Precedente parcial forte. Precedente exato nao encontrado nas fontes
consultadas.**

Kim (2020) fornece o precedente matematicamente mais proximo: um modelo de
Cramer com crivagem inicial por modulo `Q`, inclusive primoriais, e uma
distribuicao explicita para o gap condicional ate o proximo pseudoprimo. Lemke
Oliver--Soundararajan (2016) quantificam as frequencias condicionais das classes
residuais de primos consecutivos. Lacasa et al. (2018) aplicam entropias a
residuos de gaps. Esses trabalhos cobrem separadamente crivo parcial,
condicionamento do proximo gap por residuos e entropia de classes de gaps.

Nao foi localizado, entretanto, um enunciado que aplique diretamente Shannon,
informacao mutua ou log-loss a uma mascara local coarsened como `mask8`, depois
de descontar `spoke` e outras marginais, produzindo a quantidade especifica
`B_excesso` do lab.

Essa ausencia delimita apenas o que nao foi encontrado nesta auditoria. Ela nao
prova originalidade.

## Fontes primarias consultadas

### 1. Lemke Oliver--Soundararajan (2016)

**Referencia:** Robert J. Lemke Oliver; Kannan Soundararajan. *Unexpected
Biases in the Distribution of Consecutive Primes*. Proceedings of the National
Academy of Sciences 113(31), E4446--E4454, 2016.  
**DOI:** <https://doi.org/10.1073/pnas.1605366113>  
**Preprint:** <https://arxiv.org/abs/1603.03720>

**Objeto medido:** frequencia de padroes de classes residuais de primos
consecutivos modulo `q`.

**Condicionamento:** classe de `p_n mod q` e classe de `p_{n+1} mod q`; a
diferenca entre elas restringe a classe do gap modulo `q`.

**Conclusao relevante:** os pares de classes nao sao uniformes. A heuristica,
baseada nas conjecturas de Hardy--Littlewood e em inclusao-exclusao sobre os
inteiros intermediarios, fornece termos secundarios explicitos para os vieses.

**Diferenca para o ICG:** nao usa `mask8` ou `dead_Q`, nao mede bits removidos e
nao separa o ganho adicional da mascara depois de preservar `spoke`. E o
precedente obrigatorio para a massa informacional causada apenas por classes
residuais consecutivas.

### 2. Kim (2020)

**Referencia:** Jaeyoon Kim. *Prime Running Functions*. Experimental
Mathematics, publicado online em 2020.  
**DOI:** <https://doi.org/10.1080/10586458.2020.1786863>  
**Preprint:** <https://arxiv.org/abs/2006.13355>

**Objeto medido:** somas de gaps cujo primo inferior pertence a uma classe
residual; no modelo probabilistico, o gap condicional `W_{n,Q}` ate o proximo
`C_Q`-primo.

**Condicionamento:** crivagem inicial por um modulo fixo `Q`, seguida de
Bernoulli apenas nos inteiros coprimos a `Q`; o artigo considera `Q` percorrendo
primoriais e condiciona tambem pela classe inicial modulo divisores de `Q`.

**Conclusao relevante:** o modelo de Cramer modificado incorpora as restricoes
aritmeticas ignoradas pelo modelo iid. A probabilidade de cada valor do gap
condicional e dada por um produto explicito de sucesso nos extremos e falha nos
candidatos intermediarios. O modelo produz vieses de ordem `x/log x` nas prime
running functions.

**Diferenca para o ICG:** a distribuicao fornecida permitiria calcular entropia
ou informacao mutua, mas o artigo nao faz esse calculo, nao agrupa o estado em
`mask8`, nao define `B_excesso` e nao valida contra os controles locais do lab.
E o precedente parcial mais proximo e deve servir de baseline teorico.

### 3. Lacasa--Luque--Gomez--Miramontes (2018)

**Referencia:** Lucas Lacasa; Bartolo Luque; Ignacio Gomez; Octavio Miramontes.
*On a Dynamical Approach to Some Prime Number Sequences*. Entropy 20(2), 131,
2018.  
**DOI:** <https://doi.org/10.3390/e20020131>  
**Preprint:** <https://arxiv.org/abs/1802.08349>

**Objeto medido:** sequencias simbolicas de residuos de primos e de residuos de
gaps, seus blocos permitidos e espectros de entropia de Renyi/Kolmogorov--Sinai.

**Condicionamento:** blocos anteriores da propria sequencia simbolica; modulo
fixo escolhido para representar os residuos dos gaps.

**Conclusao relevante:** residuos de gaps possuem blocos proibidos e espectro
entropico nao trivial. As densidades dos blocos sao relacionadas a
divisibilidade e estimadas por Hardy--Littlewood `k`-tuples.

**Diferenca para o ICG:** mede entropia da sequencia de gaps, nao a reducao de
entropia do proximo gap condicionada por uma assinatura parcial do crivo.

### 4. Banks--Ford--Tao (2023)

**Referencia:** William Banks; Kevin Ford; Terence Tao. *Large Prime Gaps and
Probabilistic Models*. Inventiones Mathematicae 233, 1471--1518, 2023.  
**DOI:** <https://doi.org/10.1007/s00222-023-01199-0>  
**Preprint:** <https://arxiv.org/abs/1908.08613>

**Objeto medido:** gaps maximos em um modelo aleatorio de sobreviventes de
crivo e sua relacao com o problema extremal de cobertura por residuos.

**Condicionamento:** uma classe proibida e escolhida aleatoriamente para cada
primo abaixo do corte; probabilidades podem ser condicionadas pelas classes ja
escolhidas para os primos pequenos.

**Conclusao relevante:** um modelo que preserva a estrutura modular do crivo
tem comportamento de gaps diferente do modelo iid de Cramer e reproduz
restricoes que modelos sem residuos perdem.

**Diferenca para o ICG:** o alvo e o gap maximo e a cobertura extremal, nao a
classe local do proximo gap nem a quantidade de informacao de uma mascara
observada.

### 5. Gallagher (1976)

**Referencia:** P. X. Gallagher. *On the Distribution of Primes in Short
Intervals*. Mathematika 23(1), 4--9, 1976.  
**DOI:** <https://doi.org/10.1112/S0025579300016442>

**Objeto medido:** numero de primos em intervalos curtos de comprimento
assintotico `lambda log N`.

**Condicionamento:** posicao do intervalo, com media sobre os inicios; assume a
familia apropriada de conjecturas de Hardy--Littlewood.

**Conclusao relevante:** a contagem converge para uma lei de Poisson com media
`lambda` no regime estudado.

**Diferenca para o ICG:** fornece o baseline Poisson local, mas nao condiciona
por assinatura residual e nao estuda o proximo gap individual.

### 6. Montgomery--Soundararajan (2004)

**Referencia:** Hugh L. Montgomery; Kannan Soundararajan. *Primes in Short
Intervals*. Communications in Mathematical Physics 252, 589--617, 2004.  
**DOI:** <https://doi.org/10.1007/s00220-004-1222-4>  
**Preprint:** <https://arxiv.org/abs/math/0409258>

**Objeto medido:** momentos e distribuicao de
`psi(x+H)-psi(x)` em intervalos curtos.

**Condicionamento:** escala e posicao do intervalo, sob uma forma quantitativa
forte das conjecturas de Hardy--Littlewood.

**Conclusao relevante:** a distribuicao prevista e aproximadamente normal com
variancia `H log(N/H)`, em contraste com a variancia do modelo ingenuo de
Cramer.

**Diferenca para o ICG:** descreve flutuacoes de contagem em mesoescala, sem
assinatura de crivo ou classe do gap seguinte.

### 7. Hardy--Littlewood (1923)

**Referencia:** G. H. Hardy; J. E. Littlewood. *Some Problems of Partitio
Numerorum III: On the Expression of a Number as a Sum of Primes*. Acta
Mathematica 44, 1--70, 1923.  
**DOI:** <https://doi.org/10.1007/BF02403921>

**Objeto medido:** frequencias conjecturais de pares e `k`-tuplas de primos,
com fatores locais reunidos na serie singular.

**Condicionamento:** admissibilidade modular da configuracao de deslocamentos.

**Conclusao relevante:** as frequencias relativas das classes de gaps dependem
dos fatores primos dos deslocamentos e das obstrucoes locais.

**Diferenca para o ICG:** fornece a intensidade aritmetica de base, nao uma
medida informacional condicionada por uma assinatura parcial observada.

### 8. Liao (2026)

**Referencia:** Jinhua Liao. *Prime Event Languages: An Information-Theoretic
Investigation of Twin-Prime Event Structure*. Preprint, 2026.  
**URL:** <https://arxiv.org/abs/2606.08395>

**Objeto medido:** cross-entropy fora da amostra e informacao mutua em linguagens
simbolicas de eventos de gaps e primos gemeos.

**Condicionamento:** historia de eventos, especialmente o evento anterior.

**Conclusao relevante:** o modelo de primeira ordem reduz a cross-entropy em
aproximadamente `0,0054` bit no alvo de primos gemeos; a dependencia medida se
concentra no lag 1.

**Diferenca para o ICG:** o preditor e a historia de eventos, nao uma assinatura
de residuos ou hiperplanos. E um preprint recente, nao evidencia de precedencia
publicada para `mask8`.

## Correspondencia com os objetos do ICG

| Fonte/linha | Objeto mais proximo | `mask8` | `dead_Q` | `B_excesso` | Grau de sobreposicao |
|---|---|:---:|:---:|:---:|---|
| Lemke Oliver--Soundararajan | transicao `(p_n mod q, p_{n+1} mod q)` | nao | nao | nao | parcial forte para `spoke` e classe residual do gap |
| Kim | estado crivado por `Q` e gap condicional `W_{n,Q}` | coarsening nao estudado | analogo estrutural | derivavel, nao calculado | parcial muito forte |
| Lacasa et al. | entropia de residuos e blocos de gaps | nao | nao | nao | parcial informacional |
| Banks--Ford--Tao | classes aleatorias do crivo e intervalos vazios | analogo de alta dimensao | analogo | nao | parcial estrutural |
| Gallagher | contagem Poisson local | nao | nao | nao | baseline |
| Montgomery--Soundararajan | flutuacao de contagem em intervalos | nao | nao | nao | baseline |
| Hardy--Littlewood | serie singular das classes de gaps | nao | nao | nao | fundamento aritmetico |
| Liao | ganho em bits por historia de eventos | nao | nao | outro alvo | parcial metodologico |

## Diferenca especifica restante

Sem alegar originalidade, a diferenca que permaneceu apos a auditoria e:

> medir, em primos reais e fora da amostra, a reducao de log-loss ou entropia da
> classe local do proximo gap produzida pela **coarsening especifica** `mask8`,
> acima do que ja e explicado por `spoke`, gap anterior, densidade local e pelos
> baselines derivados de Hardy--Littlewood, Lemke Oliver--Soundararajan e do
> Cramer crivado de Kim.

O enunciado geral "residuos do crivo informam gaps" nao e uma diferenca: ele ja
esta presente, em formas probabilisticas e aritmeticas, nas fontes acima. A
diferenca potencial precisa estar no residual quantitativo, no mapeamento
especifico da mascara e nos controles.

## Recomendacao

**Reformular.**

Nao encerrar automaticamente H2/H3, porque o precedente exato exigido pela
pergunta de morte nao foi localizado. Tambem nao manter a formulacao ampla de
que `mask8` revela informacao sobre gaps, pois ela tem precedencia parcial forte
e pode ser uma transformacao informacional de distribuicoes ja descritas.

A proxima formulacao deve exigir:

1. baseline sem parametro livre para `P(classe do gap | mask8)`, derivado do
   Cramer crivado de Kim ou da heuristica Hardy--Littlewood/LOS;
2. comparacao do `B_excesso(y)` previsto e medido em toda a curva, nao em um
   ponto isolado;
3. ganho residual depois de preservar `spoke`, janela, gap anterior e densidade
   local;
4. linguagem de verificacao ou diferenca experimental ate uma busca de
   precedencia mais especializada demonstrar o contrario.

## Limitacoes da auditoria

- Foram usadas oito fontes primarias, dentro do teto do briefing.
- A busca cobriu os descritores `mask8`, assinatura parcial de crivo, entropia e
  informacao mutua de gaps, residuos de primos consecutivos, Cramer crivado,
  crivo aleatorio e Hardy--Littlewood/Poisson.
- Nomenclatura diferente pode ocultar fonte adicional.
- Parte dos resultados relevantes e conjectural ou baseada em modelos
  probabilisticos; precedencia conceitual nao equivale a prova para primos reais.
- Nao encontrar uma formulacao literal nao sustenta alegacao de originalidade.

## Desfecho

arquivada em 2026-08-02 como levantamento concluido: precedente parcial forte,
sem precedente exato localizado. H1 foi fechada e H2 reformulada para exigir
baseline derivado de Kim + Hardy--Littlewood/LOS antes de interpretar qualquer
residuo de `mask8`.
