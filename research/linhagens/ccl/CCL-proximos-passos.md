---
id: CCL-proximos-passos
tipo_documento: operacao.roadmap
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/proximos_passos.md`
> - **digest da origem:** `e884512253960602…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Próximos Passos — Pesquisa Quadrado-Primo

> Atualizado: 2026-05-09
> Baseado em 7 provas computacionais (P3, P5, P6, P7, P8, P9, P12)

---

## Estado Atual — O que sabemos

### Fatos estabelecidos (com prova computacional)

| # | Fato | Prova |
|---|---|---|
| F1 | 6/π² é o fundo squarefree, confirmado com erro < 10⁻⁵ | P3, P7 |
| F2 | Primos = 10.93% dos squarefree em N=10⁷, diminuindo como 1/ln(N) | P7 |
| F3 | Camada dominante dos squarefree: ω=3 (triplos pqr), não primos | P7 |
| F4 | Q2310 não separa primos de compostos squarefree (TV=0.002) | P5 |
| F5 | mod p² não adiciona info além de mod p | P8 |
| F6 | Nenhum dos 33 domínios testados separa sem usar crivo | P8 |
| F7 | **Primos moldam o fundo squarefree: gaps menores → menos sqfree** | P9-deep |
| F8 | A correlação gap↔sqfree é previsível por restrições modulares (erro <1%) | P9-deep |
| F9 | O crivo de Selberg opera exclusivamente no universo squarefree | P12 |

### Tese refinada

> 6/π² é o fundo quadrático. Primos vivem sobre esse fundo, selecionados pelo crivo linear.
> Mas primos NÃO são independentes do fundo — gaps pequenos criam zonas de contaminação
> quadrática aumentada. A estrutura dos primos MOLDA o fundo localmente.

---

## Direções de pesquisa — Ranking por potencial

### 🔥 Prioridade 1: Aprofundar P9-deep (gap↔sqfree)

| ID | Investigação | Abordagem |
|---|---|---|
| P13 | **Inverter P9**: dado que uma região tem alta contaminação p², primos são mais prováveis nas bordas? | Computacional |
| P14 | **P9 em escala**: a correlação gap↔sqfree muda com N? | C++ para N grande |
| P15 | **P9 + Hardy-Littlewood**: C₂ contém a correção 3/π² implicitamente? | Teórico |

### ⚡ Prioridade 2: Convolução squarefree (Goldbach quadrático)

| ID | Investigação | Abordagem |
|---|---|---|
| P11 | R_sq(n) = #{a+b=n : a,b squarefree} | Computacional |
| P16 | Comparar R_sq(n) com convolução do vazio primorial | Computacional |

### 🔬 Prioridade 3: Selberg + fundo quadrático

| ID | Investigação | Abordagem |
|---|---|---|
| P18 | Constante G(z)/ln(z) → C em termos de ζ(2) | Teórico |

## Recomendação: sequência

```
P13 (inverter P9) → P15 (Hardy-Littlewood) → P11 (Goldbach sqfree) → P18 (Selberg)
```
