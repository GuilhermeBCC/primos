---
id: SHD-dominios-primoriais-v2
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/shared/teorias/dominios_primoriais_v2.md`
> - **digest da origem:** `5fa7c076068f29a8…`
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
# Domínios Primoriais e DP — v2

> Autoria da pesquisa: Guilherme Farias Lima.
> Versão organizada a partir de `descobertas_dp.md`, `descobertas_dp2.md` e `dominios_primoriais.md`.
> Validação computacional desta organização: `validar_organizacao_teorias.py`.

---

## 1. Anatomia dos domínios primoriais

Um domínio primorial $P_k\#$ organiza os candidatos por coprimalidade contra a base de primos já incorporada. A roda elimina automaticamente os múltiplos dos primos da base; o restante é o vazio, formado por primos reais e compostos intra-vazio.

Tabela base preservada:

```text
DOMÍNIO          CANDIDATOS    PRIMOS    LIXO    INTRUSOS     PRIMEIRO LIXO
Base 2   [2, 5]         2         2       0     0 primos     nenhum
Base 6   [6, 29]        8         7       1     1: {5}       25 = 5²
Base 30  [30, 209]      48        36      12    3: {7,11,13}         49 = 7²
Base 210 [210, 2309]    480       297     183   11: {11..47}         221 = 13×17
Base 2310[2310, 30029]  5760      2905    2855  35: {13..173}        2323 = 23×101
```

Quantidade de intrusos:

$$\#\text{intrusos} = \pi(\sqrt{P_{k+1}\#}) - \pi(P_k)$$

---

## 2. Construção recursiva por translação

Primos/candidatos do próximo domínio podem ser construídos por adição:

```text
novo_candidato = candidato_anterior + primorial_anterior
filtro: remover se divisível pelo novo primo da base
```

Exemplo para a base $\{2,3,5\}$:

```text
P = Q + 6, onde 6 = 2×3, filtrar por 5

Q=5  -> 11 -> 11 mod 5 = 1 -> primo
Q=7  -> 13 -> 13 mod 5 = 3 -> primo
Q=11 -> 17 -> 17 mod 5 = 2 -> primo
Q=13 -> 19 -> 19 mod 5 = 4 -> primo
Q=17 -> 23 -> 23 mod 5 = 3 -> primo
Q=19 -> 25 -> 25 mod 5 = 0 -> lixo
Q=23 -> 29 -> 29 mod 5 = 4 -> primo
```

Demonstração curta:

- Se $Q$ é coprimo a $P_{k-1}\#$, então $Q + P_{k-1}\# \equiv Q \pmod r$ para todo primo $r$ da base anterior.
- Assim, a translação preserva a coprimalidade contra a base anterior.
- O único novo risco local é a divisibilidade pelo próximo primo incorporado à base.

Para cobrir o primorial inteiro:

```text
candidato = spoke + c × P_{k-1}#
filtrar pelo novo primo P_k
```

Construção dos spokes:

$$
\text{Spokes}(P_k\#)
= \{s + cP_{k-1}\# : s \in \text{Spokes}(P_{k-1}\#),\ c=0,\ldots,P_k-1\}
\setminus \{\text{múltiplos de }P_k\}
$$

Cada spoke anterior gera $P_k$ cópias e uma é removida. Logo:

$$\varphi(P_k\#)=\varphi(P_{k-1}\#)(P_k-1)$$

---

## 3. Zona segura, filtro por razão e bridge

### 3.1. Filtro por razão

```text
P × (prev_P# / P#) = P / novo_primo
resultado inteiro -> P divisível pelo novo primo -> lixo
```

Esse filtro basta enquanto o domínio inteiro está dentro da zona segura:

```text
Base  6:   6  < 25 = 5²  -> um teste basta
Base 30:  30 < 49 = 7²  -> um teste basta
Base 210: 210 > 121 = 11² -> intrusos escapam
```

### 3.2. Bridge

O gap entre a zona segura e o fim do primorial é tratado pelos intrusos já conhecidos:

```text
2 ------------- P_{k+1}² --------------------------- P_k#
zona segura     ponte
0 divisões      testar apenas contra intrusos
```

Economia medida nas fontes originais:

| Base | Primorial | Gap cand. | Intrusos | Bridge | Ingênuo | Economia |
|---:|---:|---:|---:|---:|---:|---:|
| 210 | 210 | 21 | 2 | 29 div | 540 | 95% |
| 2310 | 2.310 | 445 | 10 | 2.231 div | 32.130 | 93% |
| 30030 | 30.030 | 5.704 | 34 | 91.033 div | 1.189.680 | 92% |

Por que a bridge reduz trabalho:

1. A roda remove os múltiplos da base.
2. A zona segura fornece primos sem divisões.
3. Os intrusos necessários já apareceram no nível anterior.
4. No gap, cada candidato é testado apenas contra intrusos.
5. Parar quando $p^2 > n$ reduz testes restantes.

---

## 4. Primeiro lixo e três regimes

### 4.1. $P\# + 1$

```text
2 + 1 = 3             primo
6 + 1 = 7             primo
30 + 1 = 31           primo
210 + 1 = 211         primo
2310 + 1 = 2311       primo
30030 + 1 = 30031     composto = 59×509
```

$P\# + 1$ é primo em bases pequenas, mas falha em $30030 + 1$.

### 4.2. $P\# + P_{k+1}$

```text
6 + 5 = 11             primo
30 + 7 = 37            primo
210 + 11 = 221         lixo = 13×17
2310 + 13 = 2323       lixo = 23×101
30030 + 17 = 30047     primo
```

Regimes:

| Regime | Bases | $P\#+1$ | $P\#+P_{next}$ | Primeiro lixo |
|---|---|---|---|---|
| Zona segura cobre | 2, 6, 30 | primo | primo | $P_{next}^2$ longe |
| Transição | 210, 2310 | primo | primeiro lixo | $P\#+P_{next}$ |
| $P\#+1$ composto | 30030+ | primeiro lixo | primo | $P\#+1$ |

---

## 5. Intrusos

Para cada domínio $P_k\#$, os intrusos são os primos $p$ tais que:

$$P_k < p \leq \sqrt{P_{k+1}\#}$$

Eles não pertencem à base do primorial, mas ainda são pequenos o suficiente para gerar compostos dentro do domínio.

### 5.1. Menor intruso

O menor intruso é o próximo primo $P_{k+1}$. Ele determina a zona segura:

$$\text{primeiro lixo por quadrado} = P_{k+1}^2$$

Qualquer candidato coprimo à base e menor que $P_{k+1}^2$ é primo, pois um composto menor teria fator primo menor que $P_{k+1}$, e esses fatores já foram removidos pela base.

### 5.2. Maior intruso

O maior intruso é:

$$\max\{p \text{ primo}: p \leq \sqrt{P_{k+1}\#}\}$$

Ele aproxima o teto do lixo, porque seu quadrado fica próximo de $P_{k+1}\#$.

Verificação empírica preservada das fontes:

- Foi testado até $k=24$, onde $\sqrt{P_{25}\#} \approx 1.5 \times 10^{18}$.
- Em cerca de 30% dos casos, o primo logo acima da raiz estava mais perto da raiz do que o maior intruso abaixo dela.
- Para $k=2$ e $k=5$, a parte inteira da raiz do primorial é exatamente prima, produzindo gap zero.
- Para o alvo de $1.5 \times 10^{18}$, o erro registrado foi 67.

### 5.3. Divergência dos intrusos

- Menor intruso: cresce como o próximo primo, aproximadamente $k\ln k$.
- Maior intruso: cresce como $\sqrt{P_{k+1}\#}$.

Consequência: a fração do domínio coberta pela zona segura encolhe.

| Nível | Base | Fração do domínio na zona segura |
|---:|---|---:|
| 3 | {2,3,5} | 23.3% |
| 4 | {2,3,5,7} | 5.2% |
| 5 | {2,3,5,7,11} | 0.56% |
| 6 | {2,...,13} | 0.057% |
| 7 | {2,...,17} | 0.0037% |

---

## 6. Bootstrap auto-suficiente

A cascata de zonas seguras fornece os intrusos necessários antes que o algoritmo precise deles.

```text
Passo 0: 2 é primo.
Passo 1: base {2}, ímpares em [3,8] -> {3,5,7}
Passo 2: base {2,3}, spokes de 6 em [5,24] -> primos até 23
Passo 3: base {2,3,5}, translação por 6 e filtro por 5 -> primos até 47
Passo 4: base {2,3,5,7}, ciclos de spokes-30 e filtro por 7 -> primos até 113
```

Tabela preservada:

```text
Nível   Base             Zona Segura   Conhece até   Cobre intrusos de
1       {2}              até 8         7             —
2       {2,3}            até 24        23            —
3       {2,3,5}          até 48        47            Base 210
4       {2,3,5,7}        até 120       113           —
5       {2,3,5,7,11}     até 168       167           —
6       {2,3,5,7,11,13}  até 288       283           Base 2310
```

Demonstração da auto-suficiência:

1. Para filtrar $P_{k+1}\#$, são necessários primos até $\sqrt{P_{k+1}\#}$.
2. Como $P_{k+1}\# = P_k\#P_{k+1}$ e $P_{k+1} < P_k\#$ para $k \geq 2$, então $\sqrt{P_{k+1}\#} < P_k\#$.
3. O nível anterior já mapeou os primos até $P_k\#$.
4. Logo os intrusos do próximo nível já estão disponíveis.

---

## 7. Aplicações futuras preservadas

| Aplicação | Ideia |
|---|---|
| Construção por translação | Construir candidatos como `spoke + k × prev_P#` em vez de testar coprimalidade desde o zero. |
| Filtro mínimo | Na zona segura, zero divisões; no gap, testar apenas intrusos. |
| Precomputar spokes | Construir recursivamente os spokes de cada nível e reutilizar. |
| Geração direta de lixo | Gerar `p × q` para intrusos e subtrair do conjunto de candidatos. |

---

## 8. DNA primorial conectado

Na Tabela 4, foi registrada a regra:

> É impossível um primo ter a coluna da Base 2 e da Base 30 preenchidas, mas a coluna da Base 6 vazia.

Demonstração:

1. Se a Base 6 está vazia, então o resto que sobra da Base 30 precisa ser menor que 6.
2. Para primos maiores que 5, esse resto precisa ser coprimo a 30.
3. Entre `1,2,3,4,5`, apenas `1` é coprimo a 30.
4. Se o resto é 1, a extração da Base 2 também produz coeficiente 0.

Portanto, a Base 2 não pode estar ativa quando a Base 6 foi pulada nesse caso.

---

## 9. Arquivos de código citados nas fontes

| Arquivo | Papel |
|---|---|
| `primos_dp.js` | Algoritmo DP original. |
| `primos_dp_bridge.js` | Estratégia de bridge. |
| `primos_por_adicao.js` | Geração por adição. |
| `primos_recursivos.js` | Construção recursiva. |
| `primeiro_lixo.js` | Análise de $P\#+1$ e $P\#+P_{next}$. |
| `filtro_razao.js` | Filtro por razão. |
| `estudo_intrusos.js` | Estudo dos intrusos. |
| `estudo_intrusos_grande.js` | Estudo dos intrusos em escala maior. |

---

## 10. Alertas e limites

- A estratégia Bridge pertence à linha DP/primorial, mas qualquer otimização de crivo precisa respeitar o LOG: mod 30 com 8 bits/byte, Duff's device e sub-segmentação L1/L2 são território do primesieve.
- A afirmação sobre Cramér nas fontes deve ser lida como evidência empírica local, não como prova da conjectura.
- A zona segura encolhe rapidamente; para $k \geq 5$, quase todo o domínio exige tratamento por intrusos.
- Esta v2 reduz duplicidade por consolidação, mas os textos integrais continuam preservados nas três fontes.
