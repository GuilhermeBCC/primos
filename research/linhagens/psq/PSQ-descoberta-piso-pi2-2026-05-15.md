---
id: PSQ-descoberta-piso-pi2-2026-05-15
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md`
> - **digest da origem:** `7bcedb0a104272c5…`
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
> - **verificação pendente:** corpo cita 7 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
<!-- RETRATADO: A afirmação disp_min = 1-6/π² foi retratada (R-08). Ver .research/RETRACTIONS.md -->

# Descoberta: O Piso π²/6 e a Dualidade Crivo-Espectro
# C-030, C-031, C-032, C-033, ~~C-034~~ (RETRATADO R-08): Análise Profunda do Gap de Circularidade
> Documento base para os claims da Ponte Mat ↔ CS (F-04).
## Pesquisa de Guilherme Farias Lima — 15/mai/2026

---

## Resultado Principal

> **O piso de dispersão dos primos é 1 - 6/π² = 0.3921 (erro 0.4%).**
> Este valor é a densidade de números não-squarefree — a fração de inteiros
> divisíveis por algum p². A dispersão mínima conecta a pair correlation
> de Hardy-Littlewood (lado espectral) com a contaminação quadrática
> (lado algébrico), unificando zeros de ζ(s) e estrutura CRT.

---

## Cadeia de Descobertas (cronológica, esta sessão)

### 1. O Paradoxo de Simpson (teste_simpson)

| H | disp[0,10M] | disp[30M,60M] | disp[60M,100M] | disp[0,100M] |
|:---:|:---:|:---:|:---:|:---:|
| 210 | 0.633 | 0.607 | 0.626 | 0.633 |
| 2310 | **1.353** | **0.496** | **0.509** | 1.100 |
| 10000 | **4.450** | **0.475** | **0.473** | 2.974 |
| 50000 | **20.6** | **0.661** | **0.539** | 13.1 |

**A "transição em H=2310" era um artefato.** A X fixo (>10M), TUDO é sub-Poisson
até H=50000. A super-dispersão vinha de misturar X pequeno (primos densos) com X
grande (primos raros) — Paradoxo de Simpson clássico.

### 2. O Perfil disp(H) a X fixo (dois_lados_moeda)

A X fixo em [50M,70M], o perfil disp(H) tem um **MÍNIMO**:

```
H=50:     disp=0.712   ← alto (poucas amostras)
H=1000:   disp=0.538   ↓ CRT domina
H=10000:  disp=0.419   ↓ CRT ainda domina
H=20000:  disp=0.390   ← MÍNIMO ≈ 1 - 6/π²
H=50000:  disp=0.416   ↑ zeros começam a dominar
H=200000: disp=0.512   ↑ zeros acumulam
H=500000: disp=0.905   ↑ zeros dominam
```

### 3. A Lei de Scaling (scaling_law)

| Métrica | Valor | Fit |
|---------|-------|-----|
| **disp_min** | **0.3905 ± 8%** | **Constante** (CV=8.3%) |
| H_min | ~ X^0.68 | Power law (R²=0.53) |

**O piso de dispersão NÃO depende de X** — é uma constante universal.

### 4. Identificação Teórica (conexao_teorica)

| Constante | Valor | Erro vs medido |
|-----------|-------|:--------------:|
| **1 - 6/π²** | **0.3921** | **0.4%** ✅ |
| 1 - C₂ | 0.3398 | 12% |
| 2C₂ - 1 | 0.3204 | 17% |
| 1/e | 0.3679 | 5% |
| C₂² | 0.4358 | 13% |

**Concordância com 1 - 6/π² a 0.4%** — vastamente superior a qualquer alternativa.

### 5. Verificação pela Pair Correlation (Hardy-Littlewood)

A fórmula de dispersão teórica (via S₂(d)):

```
disp = 1 + (2/(H·ln X)) × Σ_{d=1}^{H-1} (H-d)(S₂(d) - 1)
```

produz valores com **8-9% de erro** em relação aos medidos — o modelo correto.

Decomposição par/ímpar (H=10000):
- Σ d ímpar: **-25.000.000** (S₂=0, primos nunca diferem por ímpar)
- Σ d par:   **+24.951.882** (S₂≈2, quase cancela)
- **Ratio |even/odd| = 0.998** — cancelamento 99.8%!

O resíduo de 0.2% após cancelamento é o que gera a dispersão.

---

## Significado Teórico

### Por que 1 - 6/π²?

$$\frac{6}{\pi^2} = \prod_p \left(1 - \frac{1}{p^2}\right) = \text{Prob}(n \text{ squarefree})$$

A fração **1 - 6/π²** é a densidade de números com pelo menos um fator quadrado.
Estes números criam uma "rugosidade irredutível" na distribuição dos primos porque:

1. **Squarefree compostos** são eliminados por hiperplanos LINEARES (mod p) — o CRT controla
2. **Não-squarefree compostos** envolvem estrutura QUADRÁTICA (mod p²) — o CRT NÃO controla completamente
3. O piso de dispersão é exatamente a fração que escapa ao controle linear do CRT

### A Dualidade

```
     LADO ALGÉBRICO (CRT)              LADO ESPECTRAL (zeros)
     ─────────────────────             ────────────────────────
     Hiperplanos mod p                 S₂(d) = pair correlation
     ∏(1-1/p) = φ(P#)/P#              ∏(1-1/p²) = 6/π²
     Elimina compostos lineares        Descreve correlação de pares
     Sub-Poisson até H_min             Mínimo = 1 - 6/π²
     
     Ambos convergem para o MESMO piso: 1 - 6/π² = 0.3921
```

### Conexão com pesquisas anteriores

| Pesquisa | Resultado | Conexão |
|----------|-----------|---------|
| `dominios_primoriais_amplos` | residual = gaps + p² + carries | **p²** é exatamente 1-6/π² |
| `ponte_mat_cs/resultado_fit` | R(x) → 0.99 | Var/mean² satura, disp não |
| `coordenadas_primoriais` | disp = 0.752 | Medido a escala fixa, não no mínimo |
| `ponte_mat_cs/fase1` | R_crivo → -0.034 | Assinatura irredutível do crivo |
| `ponte_mat_cs/perspectivas` | H/primo decresce exp. | CRT fica mais forte, mas nunca elimina p² |

---

## Implicações para RH

### O que isso diz

1. **O CRT elimina toda a irregularidade LINEAR** (mod p) — confirmado
2. **O resíduo é QUADRÁTICO** (mod p²) e vale exatamente 1-6/π²
3. Os **zeros de ζ(s)** codificam esse resíduo via pair correlation
4. Se os zeros estivessem FORA da reta crítica, o cancelamento par/ímpar
   (ratio 0.998) seria perturbado, e o piso mudaria

### O que NÃO diz

- Não prova RH (a medição confirma consistência, não implica)
- Não fecha o gap de circularidade (o piso 1-6/π² é uma CONSEQUÊNCIA dos zeros, não uma causa)

### O que abre de novo

- A constante **1-6/π²** como invariante da dualidade crivo-espectro é resultado NOVO
- A conexão direta com a camada p² de `dominios_primoriais_amplos` é resultado NOVO
- O Simpson's Paradox na medição de dispersão de primos é resultado NOVO

---

## Programas desta sessão

| Programa | Resultado |
|----------|-----------|
| [[variancia_crt_rh.cpp]] | Medição inicial (com artefato Simpson) |
| [[porque_2310.cpp]] | 2310 não é especial, é o tamanho H |
| [[hcrit_scaling.cpp]] | H_crit > 50000 para X fixo |
| [[test_simpson.cpp]] | Prova do Paradoxo de Simpson |
| [[dois_lados_moeda.cpp]] | Perfil disp(H) com mínimo |
| [[scaling_law.cpp]] | disp_min = constante ≈ 0.39 |
| [[conexao_teorica.cpp]] | disp_min = 1 - 6/π² (0.4% erro) |
## Atualiza��o 10? (15/mai/2026, 19h40)

### Parte B: disp_min CONVERGE para 1-6/p� conforme X cresce
- Erro de 27% em X=20M cai para 1% em X=725M
- Converg�ncia logar�tmica confirmada
- H_min ~ X^0.79 (escala maior que X^0.68 anterior)

### Parte C: Prova anal�tica parcial
- <S2(d)>_{d par} = 1.9998 (� 2 exato)
- Var(S2) = 0.601
- S(S2-1)/H� ? 0 (cancelamento quase perfeito)
- O mecanismo do piso � via pondera��o (H-d), n�o soma simples

### Parte D: Gap de circularidade revisitado
- Para X > 500M: dispers�o SUB-POISSON para TODO H at� 107
- A dispers�o NUNCA cruza 1.0 a X fixo
- O "gap de circularidade" era ilus�o do Paradoxo de Simpson

### Parte E: Tri�ngulo de equival�ncia
- frac(n�o-squarefree) = 0.391996 (erro 0.02% vs 1-6/p�)
- TR�S caminhos para o mesmo n�mero: pair corr, CRT, squarefree

