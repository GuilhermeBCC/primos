---
id: CCL-pesquisa
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md`
> - **digest da origem:** `74983e3b1f001591…`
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
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Pesquisa — Domínios Primoriais Amplos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computação formado pela Universidade Federal do Pará.
> Frente criada em 2026-05-08.
> Validação inicial: `codigos/validar_taxonomia_dominios.py`.

---

## 1. Pergunta central

Quais regiões dentro dos números primos possuem características próprias, previsíveis e exploráveis quando observadas por domínios aritméticos além da roda primorial clássica?

A pesquisa parte de três famílias já usadas no projeto:

1. roda fixa;
2. roda da base primorial;
3. roda da elevação quadrática.

O objetivo agora é ampliar o conceito de domínio: não apenas "resíduos coprimos módulo uma roda", mas qualquer região aritmética com invariantes mensuráveis, relação previsível com domínios próximos e possível utilidade para geração, verificação, fatoração ou análise espectral.

---

## 2. Definição operacional de domínio

Um domínio, nesta pesquisa, é uma tripla:

$$
\mathcal{D} = (\Omega, \pi, I)
$$

onde:

- $\Omega$ é o conjunto observado: intervalo, bloco, roda, mapa quadrático, produto de residues ou outra região aritmética;
- $\pi$ é a projeção usada para enxergar o número: módulo, elevação, decomposição primorial, SPF, gap, par de residues;
- $I$ é o conjunto de invariantes mensuráveis: densidade, residues possíveis, intrusos, zonas seguras, fibras, simetrias, transições e erros.

Um domínio só entra como candidato útil se tiver pelo menos um dos itens abaixo:

- propriedade previsível;
- relação explícita com domínio vizinho;
- redução de espaço de busca;
- separação de primos e compostos intra-domínio;
- conexão com alguma frente bloqueada.

---

## 3. Famílias conhecidas de partida

### 3.1. Domínio de roda fixa

Para um módulo fixo $M$, o domínio é:

$$
U_M = \{r \in [0,M): \gcd(r,M)=1\}
$$

Cada bloco adjacente:

$$
[kM,(k+1)M)
$$

tem exatamente os mesmos residues candidatos $U_M$. O que muda entre blocos não é o esqueleto da roda, mas quais residues são atingidos por intrusos e compostos.

**Previsível:**

- $|U_M|=\varphi(M)$;
- a translação por $M$ preserva residues;
- produtos de fatores dentro de $U_M$ permanecem em $U_M$.

**Risco:** roda fixa mod 30 com 8 bits/byte é território do primesieve quando vira implementação de crivo. Aqui a roda fixa é objeto de pesquisa de domínios, não proposta de clonagem.

### 3.2. Domínio da base primorial

Para $P_k\#$:

$$
U_{P_k\#} = \{r \in [0,P_k\#): \gcd(r,P_k\#)=1\}
$$

A passagem para o próximo nível:

$$
P_{k+1}\# = P_k\# \cdot p_{k+1}
$$

cria uma relação de lifting:

$$
U_{P_{k+1}\#} \to U_{P_k\#}
$$

Cada residue antigo possui exatamente $p_{k+1}-1$ preimagens coprimas no domínio novo.

**Previsível:**

- $\varphi(P_{k+1}\#)=\varphi(P_k\#)(p_{k+1}-1)$;
- zona segura até $p_{k+1}^2$;
- intrusos $p_k < p \le \sqrt{P_{k+1}\#}$;
- bootstrap: os intrusos necessários ao próximo domínio já ficam abaixo do domínio anterior.

### 3.3. Domínio de elevação quadrática

Para um módulo $M$, a elevação quadrática observa:

$$
Q_M = \{r^2 \bmod M : r \in U_M\}
$$

Ela colapsa a roda em classes quadráticas. Isso cria um domínio menor, com fibras:

$$
F(q)=\{r \in U_M : r^2 \equiv q \pmod M\}
$$

**Previsível:**

- se $\gcd(p,M)=1$, então $p^2 \bmod M \in Q_M$;
- $Q_{P_{k+1}\#}$ projeta para $Q_{P_k\#}$ por redução modular;
- a elevação quadrática é candidata a revelar regiões onde compostos e primos têm padrões diferentes de fibra.

---

## 4. Relação entre domínios próximos

### 4.1. Blocos adjacentes da roda fixa

Domínios:

$$
B_k=[kM,(k+1)M), \quad B_{k+1}=[(k+1)M,(k+2)M)
$$

Relação:

$$
n \mapsto n+M
$$

Preserva o residue. O que muda é a incidência de compostos por intrusos.

### 4.2. Bases primoriais vizinhas

Domínios:

$$
U_{P_k\#}, \quad U_{P_{k+1}\#}
$$

Relação:

$$
r \mapsto r \bmod P_k\#
$$

Cada residue antigo recebe $p_{k+1}-1$ filhos. Essa é a relação estrutural que conecta domínios próximos na cascata primorial.

### 4.3. Elevações quadráticas vizinhas

Domínios:

$$
Q_{P_k\#}, \quad Q_{P_{k+1}\#}
$$

Relação:

$$
q \mapsto q \bmod P_k\#
$$

A projeção de um quadrado do domínio maior permanece quadrado no domínio menor.

### 4.4. Elevação de escala

Domínios:

$$
[1,X] \to [1,X^2]
$$

Relação:

Conhecer primos até $X$ cobre divisores necessários para classificar compostos até $X^2$. O expoente 2 é o limite natural da auto-suficiência porque compostos até $X^a$ precisam de fatores até $X^{a/2}$.

---

## 5. Novos domínios candidatos

### 5.1. Domínio de potências

Generalização:

$$
P^{(a)}_M = \{r^a \bmod M : r \in U_M\}
$$

Começar com $a=2,3,4$. Medir tamanho, fibras e colisões.

### 5.2. Domínio de produtos

Para semiprimos:

$$
\Pi_M(t)=\{ab \bmod M : a,b \in U_M,\ ab \equiv t \pmod M\}
$$

Este domínio formaliza portais como os de `30k+1`.

### 5.3. Domínio de gaps entre residues

Em cada roda fixa ou primorial:

$$
G_M=\{r_{i+1}-r_i : r_i,r_{i+1}\in U_M\}
$$

Medir gaps locais, transbordos e relação com pares de primos.

### 5.4. Domínio de SPF dos compostos intra-vazio

Para compostos sobreviventes à base:

$$
\text{SPF}(n)=\min\{p : p \mid n\}
$$

O objetivo é detectar quando poucos intrusos determinam muitos compostos do domínio.

### 5.5. Domínio matriz Giro × Casa

Representar cada número por:

$$
(giro, casa)
$$

onde giro é o bloco da roda e casa é o residue. Compostos viram trajetórias ou diagonais. Esta frente está marcada no LOG como não explorada.

---

## 6. Métricas iniciais

Para cada domínio candidato, medir:

| Métrica | Pergunta |
|---|---|
| Tamanho | Quantos pontos sobrevivem? |
| Densidade | Que fração do universo o domínio ocupa? |
| Fibras | Quantos residues diferentes colapsam no mesmo ponto? |
| Intrusos | Quais primos externos governam compostos internos? |
| Transição | Como o domínio $k+1$ projeta em $k$? |
| Estabilidade | O que permanece igual em blocos adjacentes? |
| Separação | O domínio separa primos, compostos ou SPF? |
| Custo | A propriedade é útil sem clonar técnica conhecida? |

---

## 7. Protocolo de descoberta

1. Definir o domínio formalmente.
2. Enumerar em escala pequena.
3. Medir invariantes.
4. Testar relação com domínio vizinho.
5. Procurar previsibilidade.
6. Verificar contra o LOG para não repetir território bloqueado.
7. Criar prova computacional.
8. Só depois promover a hipótese para documento canônico.

---

## 8. Validação inicial

Execute:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_dominios.py
```

O script valida:

- invariantes da roda fixa;
- relação entre blocos adjacentes;
- lifting entre bases primoriais vizinhas;
- domínio de elevação quadrática;
- projeção de quadrados entre bases vizinhas;
- primeiros domínios candidatos por potência.

---

## 8.1. Atlas inicial de comportamento

Execute:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/atlas_dominios.py 1000000
```

O atlas gera:

```text
resultados/atlas_inicial_N1000000_2026-05-08.md
```

Ele mede, para `M=30,210,2310`:

- viés de residues para primos e compostos;
- classes de potência `a=2,3,4,5`;
- fibras da elevação quadrática;
- concentração por SPF;
- pares de produto `SPF mod M × cofactor mod M`;
- gaps e transições entre residues primos;
- estatística de blocos na matriz Giro × Casa.

---

## 9. Frentes imediatas

1. Mapear `D_30`, `D_210`, `D_2310` por blocos adjacentes e intrusos.
2. Medir fibras de $r^2 \bmod P_k\#$ e comparar com compostos reais.
3. Criar domínio de produtos para semiprimos por módulo `30`, `210`, `2310`.
4. Medir SPF dos compostos intra-vazio e sua previsibilidade por poucos intrusos.
5. Formalizar matriz Giro × Casa em escala pequena.

---

## 10. Resultado inicial sobre fibras quadráticas

Relatório:

```text
resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_fibras_quadraticas.py 1000000
```

Leitura inicial:

- Em `M=30` e `M=210`, a elevação quadrática comprime muito, mas praticamente não separa semiprimos.
- Em `M=2310`, surge um spread mensurável no share de semiprimos por fibra: `0.0138`.
- Isso sugere que o domínio quadrático isolado ainda é fraco como separador, mas pode ganhar força quando cruzado com produto ou SPF.

---

## 11. Resultado inicial do cruzamento quadrático × produto

Relatório:

```text
resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_cruzada_quadratico_produto.py 1000000
```

Leitura inicial:

- O cruzamento é mais informativo que a fibra quadrática isolada.
- Em `M=30`, o share base de semiprimos é `0.647558`; algumas células sobem para `0.837329` e outras caem para `0.480559`.
- Em `M=210`, há células com `1.000000` de share semiprimo na janela, mas isso precisa ser testado em escala maior.
- Em `M=2310`, as células ficam muito fragmentadas; as células de baixo share podem ser mais úteis que as de alto share.

Hipótese operacional:

> A combinação `fibra quadrática + portal de produto` pode classificar regiões boas e ruins para busca de semiprimos melhor que qualquer um dos dois domínios isolados.

---

## 12. Estabilidade 1M → 10M

Relatórios:

```text
resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md
resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md
```

Comandos:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_cruzada_quadratico_produto.py 10000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_estabilidade_cruzamento.py
```

Resultado:

| M | high estáveis | low estáveis | dominantes estáveis | leitura |
|---:|---:|---:|---:|---|
| 30 | 12/12 | 12/12 | 12/12 | Melhor módulo para primeiro ranking operacional. |
| 210 | 0/12 | 9/12 | 12/12 | Melhor para filtros negativos do que para promessas positivas. |
| 2310 | 0/12 | 0/12 | 12/12 | Exige threshold maior ou agregação por família de SPF. |

Leitura atual:

- O módulo `30` preserva a ordenação das células extremas ao subir de `1M` para `10M`.
- O módulo `210` preserva células ruins e dominantes, mas as células boas de share `1.000000` mudam entre as janelas.
- O módulo `2310` ainda fragmenta demais no limite `10M`; o sinal mais estável está no volume das células, não nos extremos.

Próxima frente:

> Criar um ranking de portais condicionados por módulo, começando por `M=30`, e depois testar se esse ranking melhora busca de semiprimos ou descarte de regiões ruins.

---

## 13. Ranking de portais condicionados

Relatório:

```text
resultados/ranking_portais_condicionados_N10000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/ranking_portais_condicionados.py 10000000
```

Leitura operacional:

| M | linha-base semiprimos | melhor uso inicial | sinal |
|---:|---:|---|---|
| 30 | 0.583272 | Classificador positivo/negativo. | Portais ordenados com `SPF mod 30 = 1` ficam perto de `0.77`; com `SPF mod 30 = 7` ficam perto de `0.42`. |
| 210 | 0.653040 | Filtro negativo. | Famílias com `SPF mod 210 = 11` ficam perto de `0.366`. |
| 2310 | 0.698144 | Família SPF, não célula isolada. | `SPF mod 2310 = 83` sobe até `0.783730`; `SPF mod 2310 = 13` cai perto de `0.381`. |

Conclusão prática:

> O primeiro classificador experimental deve começar por `M=30`, depois testar filtros negativos em `M=210`, e só então usar `M=2310` por agregação de família SPF.

---

## 14. Classificador holdout e score composto beta

Relatórios:

```text
resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md
resultados/score_composto_beta_train5000000_test10000000_2026-05-08.md
resultados/score_composto_beta_comum_train5000000_test10000000_2026-05-08.md
```

Comandos:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/classificador_portais_holdout.py 10000000 5000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/score_composto_beta.py 10000000 5000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/score_composto_beta_comum.py 10000000 5000000
```

Resultado holdout isolado:

| M | feature | baseline coberta | top 10% | bottom 10% | spread |
|---:|---|---:|---:|---:|---:|
| 30 | ordered | 0.566077 | 0.744953 | 0.405798 | 0.339155 |
| 210 | spf | 0.521541 | 0.753087 | 0.351145 | 0.401942 |
| 2310 | spf | 0.452340 | 0.576637 | 0.365046 | 0.211591 |

Resultado `beta_comum`, treinado e testado no universo coprimo a `2310`:

| modo | cobertura | baseline teste | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| combo disponível | 1.000000 | 0.678486 | 0.951204 | 0.363643 | 0.587561 |
| controle M210 spf | 0.989138 | 0.674956 | 0.990474 | 0.410829 | 0.579646 |
| controle M30 ordered | 1.000000 | 0.678486 | 0.793806 | 0.560463 | 0.233343 |

Leitura:

- O `beta_comum` melhora o spread contra os controles isolados, mas por margem pequena frente ao `M210 spf`.
- `M210 spf` é excelente para priorizar topo; o combo é melhor para separar topo e fundo com cobertura total.
- O score ainda deve permanecer `beta` até validação em janelas múltiplas.

Próxima frente:

> Validar o `beta_comum` por k-fold temporal em blocos, antes de promover qualquer versão não beta.

---

## 15. Elevação Cúbica

Relatório:

```text
resultados/elevacao_cubica_N10000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_elevacao_cubica.py 10000000
```

Estrutura:

| M | phi(M) | classes cúbicas | fibras cúbicas | leitura |
|---:|---:|---:|---|---|
| 30 | 8 | 8 | `[(1, 8)]` | O cubo reordena casas; não comprime. |
| 210 | 48 | 16 | `[(3, 16)]` | O cubo cria fibras uniformes de tamanho `3`. |
| 2310 | 480 | 160 | `[(3, 160)]` | Mantém fibras de tamanho `3` e refina por `10`. |
| 30030 | 5760 | 640 | `[(9, 640)]` | A entrada do primo `13` aumenta o colapso cúbico. |

Comportamento isolado da classe cúbica:

| M | baseline semiprimo | share min | share max | spread |
|---:|---:|---:|---:|---:|
| 30 | 0.583272 | 0.582914 | 0.583746 | 0.000832 |
| 210 | 0.653040 | 0.651894 | 0.654264 | 0.002370 |
| 2310 | 0.698144 | 0.691081 | 0.704643 | 0.013562 |

Leitura:

- A Elevação Cúbica isolada comprime de forma interessante em `M=210` e `M=2310`, mas separa pouco os semiprimos.
- O sinal forte aparece em `classe cúbica × SPF`, não na classe cúbica sozinha.
- Em `M=210`, aparecem regiões muito fortes: `(c=167, SPF=137)` com share `0.958454`, e regiões ruins: `(c=71, SPF=11)` com share `0.362978`.
- Em `M=2310`, o sinal positivo fragmenta, mas o filtro negativo com `SPF=13` permanece forte.

Conclusão prática:

> A Elevação Cúbica deve entrar como domínio condicionado por SPF, especialmente em `M=210`. Como domínio isolado, ela é mais uma compressão estrutural do que um classificador forte.

Próxima frente:

> Criar um `beta_cubico` em holdout para comparar Quadrático × SPF, Cúbico × SPF e Produto/SPF no mesmo universo.

---

## 16. Comparativo com Elevação Cúbica incorporada

Relatório:

```text
resultados/comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_dominios_com_cubica_beta.py 10000000 5000000
```

Domínios comparados no universo comum coprimo a `2310`:

- roda × SPF;
- quadrático × SPF;
- cúbico × SPF;
- produto/SPF.

Resultado:

| domínio | cobertura | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|
| `M210 quadratico_spf` | 0.989138 | 0.990474 | 0.410829 | 0.579646 |
| `M210 cubico_spf` | 0.793333 | 0.862782 | 0.410896 | 0.451886 |
| `M210 produto` | 0.660055 | 0.757680 | 0.410815 | 0.346865 |
| `M2310 quadratico_spf` | 0.581238 | 0.670194 | 0.365454 | 0.304740 |
| `M30 cubico_spf` | 1.000000 | 0.793806 | 0.560463 | 0.233343 |
| `M2310 cubico_spf` | 0.254325 | 0.422414 | 0.369250 | 0.053164 |

Leitura:

- A Elevação Cúbica foi incorporada à análise comparativa.
- Em `M210`, `cubico_spf` é forte e supera `produto`, mas não supera `quadratico_spf`.
- Em `M30`, a Elevação Cúbica equivale à roda/SPF porque o cubo é permutação das casas.
- Em `M2310`, a Elevação Cúbica fragmenta demais no threshold testado.
- O melhor domínio isolado continua sendo `M210 quadratico_spf`.

Conclusão operacional:

> A Elevação Cúbica deve permanecer como domínio auxiliar. O controle obrigatório para próximos domínios passa a ser `M210 quadratico_spf`, porque ele venceu o comparativo beta no mesmo universo.

---

## 17. Natureza dos primos sem SPF

Relatório:

```text
resultados/comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_natureza_primos_beta.py 10000000 5000000
```

Esta análise proíbe `SPF`, cofactor e qualquer característica baseada em fatoração. O objetivo é medir apenas domínios intrínsecos de `n`.

Domínios testados:

- roda;
- quadrático;
- cúbico;
- assinatura `(r^2, r^3)`;
- extensões `2`-ádicas;
- quadrático/cúbico com extensão `2`-ádica;
- Giro × Casa com fase `16`.

Resultado:

| domínio intrínseco | top 10% | bottom 10% | spread |
|---|---:|---:|---:|
| `2adico32` | 0.304730 | 0.303966 | 0.000764 |
| `M210 quadratico` | 0.304460 | 0.303956 | 0.000504 |
| `M30 cubico_2adico16` | 0.304910 | 0.304431 | 0.000479 |
| `M210 cubico` | 0.304276 | 0.304186 | 0.000090 |
| `M2310 giro_casa_16` | 0.299241 | 0.309924 | -0.010683 |

Leitura:

- Sem `SPF`, os domínios modulares intrínsecos quase não separam primos de compostos.
- O que eles revelam melhor é simetria/equidistribuição, não um seletor forte de primalidade.
- Os sinais fortes vistos antes pertencem a domínios de composição, porque dependem de `SPF`, cofactor ou produto.
- Domínios muito refinados podem inverter no teste, indicando ruído de janela.

Conclusão provisória:

> Para compreender a natureza dos primos, precisamos separar formalmente domínio de primalidade e domínio de composição. A primalidade mostra simetria nos domínios intrínsecos; a composição mostra estrutura forte nos domínios com `SPF`.

Próxima frente:

> Criar uma taxonomia formal: `domínios de primalidade`, `domínios de composição` e `domínios mistos`.

---

## 18. Taxonomia primalidade/composição V1

Documento:

```text
documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_primalidade_composicao.py
```

Classes:

| Classe | Usa fatoração? | Pergunta |
|---|---:|---|
| primalidade | não | Como os primos se distribuem antes da fatoração? |
| composição | sim | Como os compostos se organizam no vazio primorial? |
| misto | sim, condicionado por geometria | Como a geometria primorial organiza resíduos de fatores? |

Controles atuais:

| Controle | Classe | Spread |
|---|---|---:|
| `2adico32` | primalidade intrínseca | 0.000764 |
| `M210 quadratico_spf` | misto/composição | 0.579646 |

Razão validada:

```text
0.579646 / 0.000764 = 758.70
```

Leitura:

> A pergunta “qual domínio revela a natureza dos primos?” agora precisa ser separada em duas: natureza intrínseca dos primos e natureza dos compostos no vazio primorial. A primeira mostra simetria; a segunda mostra forte estrutura por fatoração.

---

## 19. K-fold temporal por classe de domínio

Relatório:

```text
resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_temporal_dominios.py 10000000 2000000
```

Resultado por classe:

| Classe | Melhor domínio | Média spread | Vitórias | Inversões |
|---|---|---:|---:|---:|
| primalidade | `M210 quadratico` | -0.000749 | 1/4 | 3/4 |
| composição/misto | `M210 quadratico_spf` | 0.572458 | 4/4 | 0/4 |

Resultado dos domínios mistos:

| domínio | média spread | vitórias | inversões |
|---|---:|---:|---:|
| `M210 quadratico_spf` | 0.572458 | 4 | 0 |
| `M210 cubico_spf` | 0.408233 | 0 | 0 |
| `M210 produto` | 0.311045 | 0 | 0 |
| `M2310 quadratico_spf` | 0.270465 | 0 | 0 |

Conclusão:

> O k-fold temporal reforça que os domínios intrínsecos não funcionam como seletores estáveis de primalidade nessa escala. O domínio dominante estável é `M210 quadratico_spf`, que revela a organização dos compostos no vazio primorial.

Próxima frente:

> Explicar por que `M210 quadratico_spf` vence: decompor classe quadrática, família SPF e granularidade do módulo `210`.

---

## 20. Por que Quadrática e Cúbica se comportam diferente

Relatório:

```text
resultados/porque_quadratica_cubica_N10000000_2026-05-08.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_porque_quadratica_cubica.py 10000000
```

Hipótese testada:

> A Elevação Cúbica descobre semiprimos e a Elevação Quadrática descobre primos.

Resultado estrutural:

| M | phi(M) | classes q=r² | classes c=r³ |
|---:|---:|---:|---:|
| 30 | 8 | 2 | 8 |
| 210 | 48 | 6 | 16 |
| 2310 | 480 | 30 | 160 |
| 30030 | 5760 | 180 | 640 |

Resultado comportamental em `N=10M`:

| M | primos por q spread | primos por c spread | semiprimos por q spread | semiprimos por c spread | semiprimos por q×SPF spread | semiprimos por c×SPF spread |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 0.000228 | 0.000447 | 0.000407 | 0.000832 | 0.349532 | 0.352830 |
| 210 | 0.000620 | 0.001477 | 0.001136 | 0.002370 | 0.633708 | 0.595476 |
| 2310 | 0.002801 | 0.009086 | 0.004977 | 0.013562 | 0.604360 | 0.304446 |

Leitura:

- A formulação literal não é sustentada para primos: sem `SPF`, a Quadrática não funciona como seletor forte de primalidade.
- A Cúbica isolada também não descobre semiprimos com força; o sinal aparece quando ela é cruzada com `SPF`.
- Em `M=210`, a Quadrática comprime `48` casas em `6` classes; a Cúbica comprime em `16`. Essa diferença explica por que `M210 quadratico_spf` reduz mais ruído e vence como domínio misto.
- A Cúbica preserva uma organização mais fina de ordem `3`, útil para semiprimos, mas menos estável que a Quadrática em `M=210`.

Formulação corrigida:

> A Quadrática organiza melhor o domínio misto `classe × SPF` em `M=210`; a Cúbica cria uma organização auxiliar útil para semiprimos, mas menos estável que a Quadrática. Para primos sem fatoração, ambas revelam simetria, não seleção forte.

Próxima frente:

> Decompor `M210 quadratico_spf` para medir quanto do ganho vem das seis classes quadráticas e quanto vem das famílias `SPF mod 210`.

---

## 21. Topo cúbico e fundos semiprimos em zeta(3)

Documento:

```text
documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_topo_cubico_zeta3.py 10000000
```

Formulação corrigida:

> Em `zeta(3)`, o topo geométrico é `X^3`; os semiprimos são os fundos próprios da lente cúbica, isto é, a camada `Omega=2`.

Regra validada:

```text
Depois de crivar por p <= X, a bolha X^k contém apenas camadas Omega <= k-1.
```

Casos cúbicos medidos:

| X | primos herdados `Omega=1` | semiprimos próprios `Omega=2` | `Omega>=3` |
|---:|---:|---:|---:|
| 7 | 64 | 13 | 0 |
| 11 | 212 | 64 | 0 |
| 20 | 999 | 367 | 0 |
| 47 | 9901 | 4523 | 0 |
| 100 | 78473 | 42286 | 0 |
| 200 | 539731 | 295740 | 0 |

Conclusão:

> A Cúbica total ainda contém primos como herança de `zeta(2)`. A Cúbica própria de `zeta(3)` é a projeção `Omega=2`; nesse recorte, os primos desaparecem por definição.

Próxima frente:

> Decompor os domínios cúbicos em `cubica_total`, `cubica_herdada` e `cubica_propria`, e medir qual deles melhor revela a estrutura dos semiprimos.

---

## 22. Reanálise das Elevações por domínios zeta

Documento:

```text
documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/refazer_elevacoes_dominios_zeta.py 10000000
```

Motivo:

> A análise anterior comparava `r^2 mod M` e `r^3 mod M` no intervalo inteiro. Para Elevação, a análise precisa usar bolhas `X^2` e `X^3` depois de crivar por `p <= X`.

Resultado quadrático:

| X | M | topo `X^2` | próprios `Omega=1` | proibidos |
|---:|---:|---:|---:|---:|
| 47 | 210 | 2209 | 314 | 0 |
| 100 | 210 | 10000 | 1204 | 0 |
| 200 | 210 | 40000 | 4157 | 0 |

Resultado cúbico:

| X | M | topo `X^3` | herdados `Omega=1` | próprios `Omega=2` | proibidos `Omega>=3` |
|---:|---:|---:|---:|---:|---:|
| 47 | 210 | 103823 | 9901 | 4523 | 0 |
| 100 | 210 | 1000000 | 78473 | 42286 | 0 |
| 200 | 210 | 8000000 | 539731 | 295740 | 0 |

Conclusão:

> A Quadrática é pureza de `Omega=1` no topo `X^2`. A Cúbica é decomposição `Omega=1` herdado + `Omega=2` próprio no topo `X^3`. A camada própria de `zeta(3)` é `cubica_propria = Omega=2`.

Próxima frente:

> Comparar `cubica_propria` contra `quadratico_spf`, `cubico_spf` e `produto`, medindo qual domínio revela melhor os semiprimos dentro de `zeta(3)`.

---

## 23. Comparativo da Cúbica própria por domínios

Documento:

```text
documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_cubica_propria_dominios.py 10000000
```

Pergunta:

> Dentro da bolha cúbica `X^3`, qual domínio separa melhor a camada própria `Omega=2` dos primos herdados `Omega=1`?

Resultado em `X=200`:

| M | melhor domínio sem `produto` | top 10% | bottom 10% | spread |
|---:|---|---:|---:|---:|
| 30 | `cubico_spf` | 1.000000 | 0.057858 | 0.942142 |
| 210 | `cubico_spf` | 1.000000 | 0.018551 | 0.981449 |
| 2310 | `quadratico_spf` | 1.000000 | 0.000000 | 1.000000 |

Classes puras em `X=200`:

| M | `quadratico_classe` spread | `cubico_classe` spread |
|---:|---:|---:|
| 30 | 0.000491 | 0.001200 |
| 210 | 0.000732 | 0.003280 |
| 2310 | 0.003083 | 0.012907 |

Leitura:

- Classes puras medem geometria da bolha, mas quase não separam `Omega=2` de `Omega=1`.
- Domínios com `SPF` separam muito mais a camada própria.
- `produto` foi tratado como limite superior diagnóstico, porque usa cofactor e separa primos herdados por `cofactor=1`.
- `M2310` mostra grande impacto, mas precisa de k-fold entre bolhas porque a granularidade pode saturar o teste.

Próxima frente:

> Rodar k-fold por bolhas, excluindo `produto`, para verificar se `M210 cubico_spf`, `M210 quadratico_spf` ou `M2310 quadratico_spf` mantém separação fora da bolha medida.

---

## 24. K-fold por bolhas da Cúbica própria

Documento:

```text
documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_bolhas_cubica_propria.py 10000000
```

Protocolo:

| Treino | Teste |
|---|---:|
| `20` | `47` |
| `20,47` | `100` |
| `20,47,100` | `200` |

Resultado agregado:

| domínio | média spread | min spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|
| `M30 quadratico_spf` | 0.790413 | 0.757765 | 0.988792 | 1 |
| `M2310 quadratico_spf` | 0.660974 | 0.000000 | 0.628515 | 1 |
| `M30 cubico_spf` | 0.628078 | 0.017623 | 0.907561 | 0 |
| `M210 quadratico_spf` | 0.622852 | -0.020160 | 0.888369 | 0 |
| `M210 cubico_spf` | 0.605095 | -0.026333 | 0.814084 | 0 |
| `M2310 cubico_spf` | 0.339769 | -0.000557 | 0.539833 | 1 |

Melhor classe pura:

| domínio | média spread |
|---|---:|
| `M2310 cubico_classe` | 0.008861 |

Leitura:

- `SPF` continua sendo o fator que separa fortemente `Omega=2` de `Omega=1`.
- Classes puras ficam estáveis, mas com spread pequeno.
- `M2310` tem picos altos, mas sofre com cobertura/suporte em folds pequenos.
- `M30 quadratico_spf` foi o mais estável neste k-fold; `M210/M2310` precisam de bolhas maiores ou janelas internas para decidir robustez real.

Próxima frente:

> Criar k-fold com janelas internas dentro da bolha `X=200`, mantendo suporte mínimo por célula, para separar robustez real de efeito de suporte baixo.

---

## 25. K-fold interno da bolha `X=200`

Documento:

```text
documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_interno_bolha200_cubica.py 8
```

Objetivo:

> Fixar a escala `X=200` e testar estabilidade por janelas internas, reduzindo o viés de treinar em bolhas pequenas.

Resultado agregado:

| domínio | média spread | min spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|
| `M210 cubico_spf` | 0.958927 | 0.843382 | 0.958349 | 0 |
| `M210 quadratico_spf` | 0.941878 | 0.933078 | 0.995424 | 1 |
| `M30 cubico_spf` | 0.937211 | 0.930563 | 1.000000 | 0 |
| `M2310 quadratico_spf` | 0.888103 | 0.225731 | 0.819086 | 6 |
| `M30 quadratico_spf` | 0.789562 | 0.769198 | 1.000000 | 0 |
| `M2310 cubico_spf` | 0.085915 | 0.006485 | 0.636381 | 0 |
| `M2310 cubico_classe` | -0.007795 | -0.013459 | 1.000000 | 0 |

Leitura:

- `M210 cubico_spf` teve o melhor equilíbrio geral.
- `M210 quadratico_spf` teve a melhor regularidade/cobertura.
- `M2310 quadratico_spf` venceu mais folds, mas teve mínimo baixo e cobertura menor.
- `M2310 cubico_classe` falhou como seletor, reforçando que classe cúbica pura é controle geométrico, não revelador forte da camada `Omega=2`.

Conclusão:

> Para revelar a camada própria de `zeta(3)`, o melhor candidato atual é `M210 cubico_spf`; o controle mais regular é `M210 quadratico_spf`.

Próxima frente:

> Testar suporte mínimo adaptativo entre `M210 cubico_spf`, `M210 quadratico_spf` e `M2310 quadratico_spf` para decidir o controle final de `zeta(3)`.

---

## 26. Ajuste de suporte adaptativo `zeta(3)`

Documento:

```text
documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/ajuste_suporte_adaptativo_zeta3.py 8
```

Score robusto:

```text
media_spread * max(min_spread, 0) * cobertura_media
```

Melhor ajuste por domínio:

| domínio | min_total | média spread | min spread | cobertura média | células médias | score robusto |
|---|---:|---:|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 3 | 0.998401 | 0.996389 | 0.960606 | 6581.9 | 0.955607 |
| `M210 cubico_spf` | 10 | 0.978960 | 0.975945 | 0.998468 | 760.3 | 0.953947 |
| `M210 quadratico_spf` | 10 | 0.941802 | 0.933078 | 1.000000 | 288.0 | 0.878775 |

Conclusão:

> Para a camada própria de `zeta(3)`, o melhor ajuste estatístico é `M2310 quadratico_spf` com `min_total=3`; o melhor ajuste compacto e conceitualmente alinhado à Cúbica é `M210 cubico_spf` com `min_total=10`.

Próxima frente:

> Rodar os dois controles (`M2310 quadratico_spf` e `M210 cubico_spf`) em uma bolha maior ou janela externa para testar extrapolação fora de `X=200`.

---

## 27. Extrapolação externa dos controles `zeta(3)`

Documento:

```text
documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/extrapolar_controles_zeta3.py
```

Treino:

```text
Bolha X=200, topo 8.000.000
```

Teste externo:

```text
(200^3, 220^3]
(220^3, 240^3]
(240^3, 250^3]
```

Resultado agregado:

| controle | média spread | min spread | max spread | cobertura média |
|---|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 0.997802 | 0.997117 | 0.998882 | 0.985766 |
| `M210 cubico_spf` | 0.972459 | 0.970620 | 0.974496 | 1.000000 |

Conclusão:

> O controle que melhor extrapola fora de `X=200` é `M2310 quadratico_spf`, `min_total=3`. `M210 cubico_spf`, `min_total=10`, permanece como controle compacto de alta cobertura.

Próxima frente:

> Investigar por que o controle ótimo de `zeta(3)` é quadrático em `M2310`, mesmo a camada sendo cúbica.

---

## 28. Por que o ótimo `zeta(3)` é quadrático em `M2310`

Documento:

```text
documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/investigar_quadratico_m2310_zeta3.py
```

Relatório:

```text
resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md
```

Hipótese validada:

```text
Para n=p*q e SPF(n)=p:
n^e * p^(-e) = q^e mod M
```

Portanto, o par `(n^e mod M, SPF(n) mod M)` codifica a classe de potência do cofactor. Para primos herdados, o cofactor é `1`.

Resultado de suporte no treino `X=200`:

| expoente | classes potência | classes cofactor atingidas | células | média/célula | mediana | cobertura sup>=3 | cobertura sup>=20 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 30 | 30 | 10009 | 83.47 | 21 | 0.999446 | 0.945554 |
| 3 | 160 | 160 | 48638 | 17.18 | 4 | 0.972879 | 0.702800 |

Resultado de extrapolação externa:

| expoente | suporte | células | média spread | min spread | cobertura média | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 3 | 1 | 48638 | 0.999415 | 0.999362 | 0.976447 | 0.975253 |
| 2 | 20 | 5276 | 0.997802 | 0.997117 | 0.893798 | 0.889262 |
| 3 | 20 | 2505 | 0.508188 | 0.395784 | 0.634054 | 0.127529 |

Leitura:

- A Cúbica define o topo `X^3` e a camada própria `Omega=2`.
- O controle `M2310 quadratico_spf` não troca a natureza da camada; ele projeta o cofactor `q` na classe `q^2 mod 2310`.
- Em `M2310`, a Quadrática tem `30` classes de cofactor e preserva suporte por célula.
- A Cúbica tem `160` classes de cofactor, aumenta a fragmentação e perde estabilidade quando o suporte mínimo cresce.

Conclusão:

> A Cúbica define a camada; a Quadrática em `M2310 quadratico_spf` organiza melhor a fronteira estável do cofactor.

Próxima frente:

> Mapear as `30` classes quadráticas de cofactor em `M2310` e medir quais classes sustentam a separação entre camada herdada `Omega=1` e camada própria `Omega=2`.

---

## 29. Mapa das classes quadráticas de cofactor em `M2310`

Documento:

```text
documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/mapear_classes_quadraticas_cofactor_m2310.py
```

Relatório:

```text
resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md
```

Identidade validada:

```text
Para n=p*q e SPF(n)=p:
n^2 * p^(-2) = q^2 mod 2310
```

Resumo por janela:

| janela | registros | Omega=2 | Omega=1 | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 |
|---|---:|---:|---:|---:|---:|---:|
| `X=200` | 835471 | 295740 | 539731 | 0.018423 | 0.965747 | 1.000000 |
| `200^3..220^3` | 275206 | 110221 | 164985 | 0.022803 | 0.965070 | 1.000000 |
| `220^3..240^3` | 323183 | 128551 | 194632 | 0.021645 | 0.966504 | 1.000000 |
| `240^3..250^3` | 182390 | 73309 | 109081 | 0.021827 | 0.966798 | 1.000000 |

Resultado principal:

```text
classe 1:
  ancora herdada, recebe 100% dos Omega=1;

classes != 1:
  29 classes puras para Omega=2 nas janelas testadas.
```

Classes próprias puras:

```text
169, 289, 331, 361, 379, 421, 499, 529, 631, 709,
751, 841, 949, 961, 991, 1159, 1171, 1219, 1369,
1411, 1549, 1621, 1681, 1831, 1849, 2011, 2179,
2209, 2269
```

Conclusão:

> Em `M2310`, o cofactor quadrático transforma `zeta(3)` em uma fronteira `1` contra `29`: classe `1` herdada, demais classes próprias.

Próxima frente:

> Testar se a fronteira `1` contra `classes != 1` permanece em `M30030` e medir se o ganho de resolução compensa a perda de suporte.

---

## 30. Fronteira quadrática do cofactor em `M30030`

Documento:

```text
documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_fronteira_m30030_cofactor.py
```

Relatório:

```text
resultados/fronteira_m30030_cofactor_2026-05-09.md
```

Cardinalidade:

| M | phi(M) | classes `q^2` | classes próprias | raízes por classe |
|---:|---:|---:|---:|---:|
| 2310 | 480 | 30 | 29 | 16 |
| 30030 | 5760 | 180 | 179 | 32 |

Fronteira derivada:

| M | janela | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 | suporte mínimo próprio |
|---:|---|---:|---:|---:|---:|
| 2310 | `X=200` | 0.018423 | 0.965747 | 1.000000 | 8473 |
| 30030 | `X=200` | 0.003651 | 0.993312 | 1.000000 | 511 |
| 2310 | `240^3..250^3` | 0.021827 | 0.966798 | 1.000000 | 2228 |
| 30030 | `240^3..250^3` | 0.004636 | 0.993070 | 1.000000 | 262 |

Controle completo `quadratico_spf`:

| M | suporte | células | média spread | min spread | cobertura média | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2310 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 30030 | 1 | 59342 | 0.999605 | 0.999200 | 0.939433 | 0.938311 |

Conclusão:

> `M30030` confirma e fortalece a fronteira conceitual `classe 1` contra `classes != 1`, mas `M2310` segue como melhor controle operacional para `quadratico_spf` nesta escala.

Próxima frente:

> Usar `M30030` como lente diagnóstica: testar uma hierarquia `M2310 -> M30030`, usando `M30030` para refinar a impureza da classe `1`.

---

## 31. Prioridades atuais por domínio

Documento:

```text
documentos/90_decisoes/prioridades_dominios_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios.py
```

Relatório:

```text
resultados/prioridades_dominios_2026-05-09.md
```

Prioridade principal:

| domínio | papel | métrica | valor | decisão |
|---|---|---|---:|---|
| `M2310 quadratico_spf` | controle operacional | score robusto externo | 0.985637 | padrão para `zeta(3)` |
| `M2310 q2 cofactor` | fronteira estrutural | `Omega=2` fora classe `1` | 0.965747 | explicação da fronteira `1` contra `29` |

Apoio ativo:

| domínio | papel | decisão |
|---|---|---|
| `M30030 q2 cofactor` | lente diagnóstica | refinar impureza da classe `1` |
| `M210 cubico_spf` | controle compacto cúbico | manter como controle alinhado à Cúbica |
| `M210 quadratico_spf` | controle misto estável | manter como baseline de estabilidade |

Observação:

```text
M30030 quadratico_spf
M2310 cubico_spf
quadratico_classe puro
cubico_classe puro
```

Congelados como frentes principais:

```text
2adico32
Giro x Casa
produto/cofactor
```

Fila recomendada:

1. Testar hierarquia `M2310 -> M30030` para refinar a impureza da classe `1`.
2. Usar `M2310 quadratico_spf` como controle operacional padrão de `zeta(3)`.
3. Manter `M210 cubico_spf` como controle compacto cúbico.
4. Usar `M30030 q2 cofactor` apenas como lente diagnóstica até novo teste de suporte.
5. Congelar classes puras, `2adico32`, `Giro x Casa`, `produto/cofactor` e `M2310 cubico_spf` como frentes principais.

Conclusão:

> A Elevação continua definindo a camada, mas a prioridade dos próximos passos volta para a engenharia dos domínios que melhor revelam a estrutura interna dessa camada.

---

## 32. Organização da pasta da pesquisa

Documento:

```text
documentos/90_decisoes/organizacao_dominios_v1.md
```

Índice:

```text
INDICE_PESQUISA.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_organizacao_dominios.py
```

Relatório:

```text
resultados/organizacao_dominios_2026-05-09.md
```

Estrutura validada:

| pasta/arquivo | função |
|---|---|
| `PESQUISA.md` | síntese cronológica e estado atual |
| `LOG_PESQUISA.md` | registro obrigatório de tentativas e resultados |
| `INDICE_PESQUISA.md` | navegação rápida da frente |
| `documentos/00_taxonomia/` | taxonomias |
| `documentos/10_elevacoes_zeta/` | Elevação e camadas |
| `documentos/20_comparativos_validacoes/` | comparativos, k-folds e extrapolações |
| `documentos/30_fronteira_cofactor/` | fronteira quadrática do cofactor |
| `documentos/40_estrutura_natural/` | compatibilidade natural e fundo `pi^2/6` |
| `documentos/90_decisoes/` | prioridades e organização |
| `codigos/` | validações e experimentos |
| `resultados/` | relatórios gerados |

Conclusão:

> A raiz fica reservada para entrada, LOG, índice, código, resultados e documentos organizados por tema. Os documentos versionados saíram da raiz e passaram a viver em `documentos/`.

---

## 33. Compatibilidade natural dos domínios com primos e `pi^2/6`

Documento:

```text
documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md
```

Validação:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_compatibilidade_primos_pi2.py
```

Relatório:

```text
resultados/compatibilidade_primos_pi2_2026-05-09.md
```

Protocolo:

```text
limite = 10.000.000
corte de estabilidade = 24.000
janela pos-corte = 500.000
sem SPF/cofactor como atributo de dominio
```

Fundo squarefree:

| universo | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|
| todos | 0.607928929 | 0.607927102 | 0.000001828 |
| `U30` | 0.949889222 | 0.949886097 | 0.000003125 |
| `U210` | 0.969680650 | 0.969675390 | 0.000005260 |
| `U2310` | 0.977762437 | 0.977756019 | 0.000006419 |
| `U30030` | 0.983579630 | 0.983575995 | 0.000003635 |

Ranking equilibrado pós-`24000`:

| rank | domínio | células | TV primo vs squarefree | volatilidade | min suporte | score |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `Q2310` | 30 | 0.006768 | 0.010321 | 953 | 0.836092 |
| 2 | `U210` | 48 | 0.007904 | 0.012368 | 591 | 0.807059 |
| 3 | `2adico32` | 16 | 0.003946 | 0.006193 | 1812 | 0.795928 |
| 4 | `C210` | 16 | 0.004242 | 0.006873 | 1800 | 0.787724 |
| 5 | `U30` | 8 | 0.002425 | 0.003939 | 3651 | 0.765478 |

Compatibilidade bruta com squarefree:

| domínio | TV primo vs squarefree | células |
|---|---:|---:|
| `Q30` | 0.000752 | 2 |
| `Q210` | 0.002082 | 6 |
| `U30` | 0.002425 | 8 |
| `C30` | 0.002425 | 8 |
| `2adico32` | 0.003946 | 16 |

Conclusão:

> `pi^2/6` não aparece como seletor direto de primos. A constante entra como normalizador do fundo squarefree; os primos se distribuem com estabilidade crescente sobre esse fundo. O domínio mais equilibrado para estudar a estrutura natural pós-`24000` é `Q2310`.

Próxima frente:

> Testar `Q2310` separando primos, squarefree compostos e não-squarefree para medir o que vem do fundo `6/pi^2` e o que é exclusivo dos primos.

---

## 34. Alertas

- Esta pesquisa não deve virar reimplementação de roda mod 30 do primesieve.
- Qualquer algoritmo que use `sieve[i] &= BIT_CONST`, Duff's device ou sub-segmentação L1/L2 deve ser bloqueado pelo LOG.
- A elevação quadrática é domínio de pesquisa; alegações sobre RH ou fatoração precisam de validação separada.
- "Novo domínio" significa novo objeto mensurável dentro da pesquisa do Guilherme, não ineditismo global verificado.
