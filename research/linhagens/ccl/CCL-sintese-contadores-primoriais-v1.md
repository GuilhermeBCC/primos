---
id: CCL-sintese-contadores-primoriais-v1
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md`
> - **digest da origem:** `64f87b51b7482996…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_teoremas_2_3.py, validar_rotacao_hiperplanos.py, validar_complemento_cascata.py

---
# Sintese dos Contadores Primoriais v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10

---

## 1. Tese Consolidada

Os inteiros podem ser representados em coordenadas primoriais:

$$
N=\sum_{i=0}^{m}c_iP_i\#.
$$

Nesta representacao:

- os primeiros coeficientes cristalizam a roda;
- os coeficientes posteriores formam o odometro;
- cada primo posterior `q` define um hiperplano modular;
- compostos sao pontos atingidos por pelo menos um hiperplano relevante;
- primos sao pontos que escapam da uniao dos hiperplanos ate `sqrt(N)`.

Essa construcao e equivalente ao crivo de Eratostenes com roda. A contribuicao desta frente e a linguagem geometrica: hiperplanos, spokes, odometro, rotacao e assinatura parcial.

---

## 2. Cadeia Formal

| Item | Resultado | Arquivo |
|---|---|---|
| T2 | `q | N` vira equacao linear modular nos coeficientes | `teoremas_hiperplano_odometro_v1.md` |
| T3 | `N=r+Wt` separa endereco/spoke e odometro | `teoremas_hiperplano_odometro_v1.md` |
| T4 | cada hiperplano vira `t = -rW^-1 mod q` | `teorema_rotacao_hiperplanos_v1.md` |
| T5 | primos sao complemento da uniao de hiperplanos relevantes | `teorema_complemento_hiperplanos_v1.md` |
| T6 | cascata exata e produto finito de deltas | `teorema_cascata_exata_v1.md` |

Validadores:

- `codigos/validar_teoremas_2_3.py`
- `codigos/validar_rotacao_hiperplanos.py`
- `codigos/validar_complemento_cascata.py`

Todos passaram sem falhas nas escalas registradas no log.

---

## 3. Resultados Aplicados

### C10 -- Assinatura Completa

A assinatura `h(q,r)` reconstruiu exatamente os sobreviventes da roda 30 ate `N=500.000`.

| Medida | Valor |
|---|---:|
| Giros completos | 16.665 |
| Divergencias | 0 |
| Pearson(`load`, primos/giro) | -0.661635 |

Leitura: a geometria dos hiperplanos explica a fertilidade por giro.

### C11 -- Assinatura Parcial

O corte `Q=223` surgiu como zona intermediaria forte.

| Q | #q usados | Giros exatos | Erro medio primos/giro | Melhoria `dead_Q` gaps |
|---:|---:|---:|---:|---:|
| 53 | 13 | 16.57% | 1.5971 | 2.57% |
| 101 | 23 | 31.62% | 1.0874 | 4.15% |
| 223 | 45 | 59.92% | 0.5206 | 6.62% |
| 707 | 123 | 100.00% | 0.0000 | 9.60% |

Leitura: `Q=223` ainda nao e cascata completa, mas ja captura parte grande da estrutura.

### C12--C14 -- Ponte Zeta

O controle por hiperplanos reduziu os picos primarios, mas a hipotese espectral nao sobreviveu ao teste de janelas e significancia.

| Teste | Resultado |
|---|---|
| C12 | `rho1` cresce no residuo global, mas sem familia coerente de zeros |
| C13 | `rho1` nao e estavel entre janelas |
| C14 | nenhum zero passa percentil 95% contra controles pareados |

Leitura: a ponte com zeta permanece teorica via formula explicita; nao ha evidencia computacional robusta nesta escala.

---

## 4. Limites Cientificos

1. **Performance:** transformar a cascata completa em motor de primos converge para crivo com roda, territorio conhecido de ferramentas como primesieve.
2. **Predicao de gaps:** features parciais ajudam, mas a assinatura completa se aproxima do proprio crivo.
3. **Zeta:** sinais espectrais fracos ficam dominados por filtros primarios e nao passaram controle estatistico em `N=2.000.000`.

---

## 5. Direcao Recomendada

Prioridade atual:

```text
C6 revisitado: predicao parcial de gaps com Q explicito.
```

Usar:

- `load_Q(t)`;
- `dead_Q(t)`;
- `collision_Q(t)`;
- `gap_anterior`;
- `log(N)`.

Regra de rigor:

```text
Sempre reportar Q.
```

Sem o corte `Q`, o experimento mistura predicao parcial com crivo quase completo.

---

## 6. Frase de Trabalho

> A assinatura parcial dos hiperplanos mede quanta geometria do crivo ja foi revelada antes da cascata completa.

Essa frase deve guiar C6 daqui em diante.
