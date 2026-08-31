---
id: SHD-serie-geometrica-primorial-v3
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
> - **origem legada:** `obsidian/brain/shared/teorias/serie_geometrica_primorial_v3.md`
> - **digest da origem:** `1778b94a2c91630f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_organizacao_teorias.py, verificacao_serie_geometrica.js

---
# A Série Geométrica e a Cascata Primorial — v3

> Autoria da pesquisa: Guilherme Farias Lima.
> Versão organizada a partir de `serie_geometrica_primorial.md` e `serie_geometrica_primorial_v2.md`.
> Validação computacional desta organização: `validar_organizacao_teorias.py`.

---

## 1. Tese central

As bases primoriais da Tabela 4 formam uma escada multiplicativa:

$$2 \to 2 \times 3 = 6 \to 2 \times 3 \times 5 = 30 \to 2 \times 3 \times 5 \times 7 = 210 \to \cdots$$

Cada primo $p$ também gera uma série geométrica:

$$1 + \frac{1}{p} + \frac{1}{p^2} + \frac{1}{p^3} + \cdots = \frac{1}{1 - 1/p} = \frac{p}{p-1}$$

A conexão estrutural é:

$$\boxed{\text{cascata primorial} = \prod_{p \leq P_k}\left(1-\frac{1}{p}\right)}$$

$$\boxed{\text{séries geométricas} = \prod_{p \leq P_k}\left(1+\frac{1}{p}+\frac{1}{p^2}+\cdots\right)}$$

Um lado é filtro; o outro é anti-filtro.

---

## 2. Cascata como filtro

Quando passamos de um nível primorial para o seguinte:

| Transição | Fator | Cópias | Sobrevivem |
|---|---:|---:|---:|
| $2 \to 6$ | $\times 3$ | 3 cópias do domínio 2 | $3 - 1 = 2$ |
| $6 \to 30$ | $\times 5$ | 5 cópias do domínio 6 | $5 - 1 = 4$ |
| $30 \to 210$ | $\times 7$ | 7 cópias do domínio 30 | $7 - 1 = 6$ |
| $210 \to 2310$ | $\times 11$ | 11 cópias do domínio 210 | $11 - 1 = 10$ |

A taxa de sobrevivência do nível associado ao primo $p$ é:

$$\frac{p-1}{p} = 1 - \frac{1}{p}$$

Multiplicando os níveis:

$$\prod_{p \leq P_k} \left(1 - \frac{1}{p}\right) = \frac{\varphi(P_k\#)}{P_k\#}$$

Essa é a fração do vazio: a proporção de candidatos que sobrevivem aos filtros da base.

---

## 3. Série geométrica como anti-filtro

A série de cada primo é o inverso da taxa de sobrevivência daquele nível:

$$\frac{1}{1 - 1/p} = \frac{p}{p-1}$$

Multiplicando as séries:

$$\prod_{p \leq P_k} \left(1 + \frac{1}{p} + \frac{1}{p^2} + \cdots\right)
= \prod_{p \leq P_k} \frac{p}{p-1}
= \frac{P_k\#}{\varphi(P_k\#)}$$

Isso é o inverso do vazio: quantos candidatos, em média, precisam ser examinados para encontrar um sobrevivente.

---

## 4. Identidade filtro × anti-filtro

$$\boxed{
\underbrace{\prod_{p \leq P_k} \left(1 - \frac{1}{p}\right)}_{\text{cascata primorial}}
\times
\underbrace{\prod_{p \leq P_k} \left(1 + \frac{1}{p} + \frac{1}{p^2} + \cdots\right)}_{\text{séries geométricas}}
= 1
}$$

Em forma equivalente:

$$\boxed{
\frac{P_k\#}{\varphi(P_k\#)}
= \prod_{i=1}^{k} \frac{p_i}{p_i - 1}
= \prod_{i=1}^{k} \sum_{a=0}^{\infty} p_i^{-a}
}$$

Tabela de significados:

| Componente | Significado |
|---|---|
| $P_k\#/\varphi(P_k\#)$ | Inverso da fração do vazio; espaçamento médio entre sobreviventes da cascata. |
| $\prod p/(p-1)$ | Produto das densidades inversas de eliminação. |
| $\prod \sum p^{-a}$ | Produto de séries geométricas; cada fator acumula as potências de um primo. |
| $\zeta(1)$ | Limite divergente quando todos os primos entram com $s=1$. |

---

## 5. Tabela 4 como coordenada finita

No domínio de $P_k\# = 210$, um número pode ser decomposto como:

$$N = c_4 \times 210 + c_3 \times 30 + c_2 \times 6 + c_1 \times 2 + 1$$

Cada coluna da base primorial mista corresponde a um nível da cascata. A sequência de frações do vazio é o produto parcial das taxas de sobrevivência:

```text
Base 2:     [1]                                     -> 1 spoke
Base 6:     [1] [5]                                 -> 2 spokes
Base 30:    [1 7 11 13 17 19 23 29]                 -> 8 spokes
Base 210:   [48 spokes]                             -> 48 spokes

Frações: 1/2 -> 2/6 -> 8/30 -> 48/210 -> 480/2310
```

Cada passo multiplica pela taxa do próximo primo:

$$\frac{2}{6} = \frac{3-1}{3}\times\frac{1}{2}$$
$$\frac{8}{30} = \frac{5-1}{5}\times\frac{2}{6}$$
$$\frac{48}{210} = \frac{7-1}{7}\times\frac{8}{30}$$

---

## 6. Conexão com zeta

Para $s > 1$, o Produto de Euler é:

$$\prod_{p} \frac{1}{1 - p^{-s}} = \zeta(s)$$

Em $s=1$, o produto parcial é o anti-filtro da cascata:

$$\prod_{p \leq P_k} \frac{1}{1 - 1/p} = \frac{P_k\#}{\varphi(P_k\#)}$$

Hierarquia:

$$
\frac{1}{1-x}
\xrightarrow{x=1/p}
\frac{p}{p-1}
\xrightarrow{\prod_{p \leq P_k}}
\frac{P_k\#}{\varphi(P_k\#)}
\xrightarrow{k\to\infty}
\zeta(1)=\infty
\xrightarrow{s>1}
\zeta(s)
$$

Leitura organizada: a Tabela 4 é uma instanciação finita e combinatória dos fatores do Produto de Euler. A fração do vazio é o inverso do produto parcial.

---

## 7. Verificação computacional preservada

Esta seção preserva a parte de validação que estava em `serie_geometrica_primorial.md` e que não estava em `serie_geometrica_primorial_v2.md`.

Script original citado: `obsidian/brain/verificacao_serie_geometrica.js`.

### 7.1. Série geométrica truncada contra valor exato

| Primo | $\sum_{k=0}^{19} p^{-k}$ | $p/(p-1)$ | Erro | Remove do vazio |
|---:|---:|---:|---:|---:|
| 2 | 1.999998092651 | 2.00000000 | 1.9×10⁻⁶ | 50.0% |
| 3 | 1.499999999570 | 1.50000000 | 4.3×10⁻¹⁰ | 33.3% |
| 5 | 1.250000000000 | 1.25000000 | 1.3×10⁻¹⁴ | 20.0% |
| 7 | 1.166666666667 | 1.16666667 | 2.2×10⁻¹⁶ | 14.3% |
| 11 | 1.100000000000 | 1.10000000 | 2.2×10⁻¹⁶ | 9.1% |

### 7.2. Produto acumulado igual a $P\#/\varphi(P\#)$

| $k$ | $P_k$ | $P_k\#$ | $\varphi(P_k\#)$ | $P\#/\varphi$ | $\prod p/(p-1)$ |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 1 | 2.000000 | 2.000000 |
| 2 | 3 | 6 | 2 | 3.000000 | 3.000000 |
| 3 | 5 | 30 | 8 | 3.750000 | 3.750000 |
| 4 | 7 | 210 | 48 | 4.375000 | 4.375000 |
| 5 | 11 | 2310 | 480 | 4.812500 | 4.812500 |
| 6 | 13 | 30030 | 5760 | 5.213542 | 5.213542 |
| 7 | 17 | 510510 | 92160 | 5.539388 | 5.539388 |
| 8 | 19 | 9699690 | 1658880 | 5.847132 | 5.847132 |

O registro original informa identidade exata em 15 de 15 níveis testados.

### 7.3. Filtro vezes anti-filtro

| Base até | Filtro $\prod(1-1/p)$ | Anti-filtro $\prod p/(p-1)$ | Produto |
|---:|---:|---:|---:|
| 2 | 0.50000000 | 2.000000 | 1.000000000000000 |
| 5 | 0.26666667 | 3.750000 | 1.000000000000000 |
| 11 | 0.20779221 | 4.812500 | 1.000000000000000 |
| 29 | 0.15794722 | 6.331229 | 1.000000000000000 |

O registro original informa identidade em 10 de 10 níveis testados com precisão de 15 dígitos.

### 7.4. Produto geométrico e soma harmônica smooth

| $B$ | Primos | $\prod p/(p-1)$ | $\sum_{n \text{ B-smooth}} 1/n$ | Erro |
|---:|---|---:|---:|---:|
| 2 | {2} | 2.00000000 | 1.99998474 | 1.5×10⁻⁵ |
| 5 | {2,3,5} | 3.75000000 | 3.74918475 | 8.2×10⁻⁴ |
| 7 | {2,3,5,7} | 4.37500000 | 4.37254492 | 2.5×10⁻³ |
| 13 | {2,...,13} | 5.21354167 | 5.20394286 | 9.6×10⁻³ |

A soma smooth converge lentamente quando truncada, mas acompanha a identidade esperada.

---

## 8. Síntese

```text
TABELA 4 / CASCATA                  PRODUTO DE EULER / ZETA

N = c4*210 + c3*30 + c2*6 + c1*2 + 1
                                     zeta(s) = produto_p 1/(1-p^-s)

frac vazio = phi(P#)/P#              anti-filtro = P#/phi(P#)
filtro = produto(1-1/p)              produto parcial = produto p/(p-1)
filtro * anti-filtro = 1             s > 1 converge; s = 1 diverge
```

---

## 9. Alertas e limites

- Esta versão organiza a ponte entre cascata primorial e Produto de Euler; ela não prova a Hipótese de Riemann.
- A interpretação sobre zeros da zeta deve ser lida como hipótese de trabalho conectada ao objetivo 6, não como resultado final.
- A seção de verificação depende do script original `obsidian/brain/verificacao_serie_geometrica.js`; a validação desta organização é feita por `validar_organizacao_teorias.py`.

---

## 10. Referências internas

- `serie_geometrica_primorial.md` — versão com verificação computacional detalhada.
- `serie_geometrica_primorial_v2.md` — versão com exposição conceitual mais limpa.
- `dna_primorial_tabela4_v2.md` — Tabela 4 e DNA primorial.
- `teoria_do_vazio.md` — fração do vazio e Mertens.
- `fundamentos/euler-riemann.md` — Produto de Euler e zeta.
