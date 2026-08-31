---
id: IPR-exp04
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md`
> - **digest da origem:** `efbe0b49d1f1de41…`
> - **o original declara:** *"status: REFUTADO"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp04_null_grau_preservado.js

---
# Exp04 — Null grau-preservado: o excesso de cliques é k-ádico ou de graus?

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — **critério de morte atingido, com reversão de sinal**: o null grau-preservado tem MAIS cliques que o TCG_n

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: O excesso de cliques do TCG_n e k-adico (aritmetico), nao redutivel a sequencia de graus.
arquivo_teorico: hipoteses/H5b_null_grau_preservado_beta.md
arquivo_teste: codigo/exp04_null_grau_preservado.js
metodo: double-edge swap (Maslov-Sneppen), alvo de 20*m swaps ACEITOS, 20 realizacoes
entrada: n=30,40,50; seeds=20
ground_truth: PASSOU
graus_preservados: true
resultado_esperado: razao ~ 1 em k=2,3 (absorcao); razao > 1 e z > 2 em k>=5 (sobrevivencia).
resultado_obtido: predicao do Exp03 REFUTADA com REVERSAO DE SINAL: o null grau-preservado tem MAIS cliques que o TCG em todo k>=3 (ratio 0.000..0.732 em k>=5 significativos; z ate -18.2) em 3/3 escalas. Criterio de morte atingido: o excesso do Exp01/02 e atribuivel a sequencia de graus; dado os graus, a restricao aritmetica AGE COMO DEFICIT de cliques.
status: REFUTADO
nivel_rigor: R1
node: v22.20.0; runtime: 8.02s
```

## Controle interno (§30)

- Ground truth (K4=[4,6,4,1], ω(TCG_n)=π(n)+1): **PASSOU**
- Sequência de graus do null idêntica ao TCG_n em todas as escalas/seeds: **true**

| n | m (arestas) | alvo de swaps aceitos | aceitos (min–max) | tentativas (min–max) | graus preservados |
|---:|---:|---:|---:|---:|:---:|
| 30 | 277 | 5540 | 5540–5540 | 372989–393464 | ✓ |
| 40 | 489 | 9780 | 9780–9780 | 447943–469244 | ✓ |
| 50 | 773 | 15460 | 15460–15460 | 892111–926474 | ✓ |

## Robustez — convergência de mistura (§32)

O ratio TCG/null é estável ao variar a profundidade de mistura em n=30 (5 seeds por linha);
se o resultado fosse artefato de sub-mistura, o ratio derivaria com o número de swaps aceitos:

| swaps aceitos (×m) | ⟨total null⟩ | ratio TCG/null |
|---:|---:|---:|
| 0.5m (139) | 61759 | 0.506 |
| 1m (277) | 67161 | 0.465 |
| 5m (1385) | 70207 | 0.445 |
| 20m (5540) | 62847 | 0.497 |
| 100m (27700) | 70463 | 0.443 |

## Resultado por escala

| n | total TCG | ⟨total null⟩ ± σ | ratio | zTotal |
|---:|---:|---:|---:|---:|
| 30 | 31231 | 68808.6 ± 6327.3 | 0.454 | -5.94 |
| 40 | 214271 | 784731.8 ± 72401.9 | 0.273 | -7.88 |
| 50 | 2815999 | 16742578.2 ± 2302921.1 | 0.168 | -6.05 |

## Perfil por k (a resposta à pergunta central)

### n=30

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | range null | ratio | z |
|---:|---:|---:|---:|---:|---:|
| 2 | 277 | 277.0 ± 0.0 | [277, 277] | 1.000 | +0.00 |
| 3 | 1285 | 1349.8 ± 4.2 | [1342, 1357] | 0.952 | -15.34 |
| 4 | 3571 | 4156.4 ± 44.6 | [4073, 4233] | 0.859 | -13.12 |
| 5 | 6449 | 8806.4 ± 213.5 | [8408, 9174] | 0.732 | -11.04 |
| 6 | 7859 | 13435.7 ± 608.8 | [12310, 14484] | 0.585 | -9.16 |
| 7 | 6527 | 15119.3 ± 1147.9 | [13028, 17093] | 0.432 | -7.49 |
| 8 | 3640 | 12671.9 ± 1501.2 | [9991, 15248] | 0.287 | -6.02 |
| 9 | 1301 | 7894.9 ± 1388.5 | [5478, 10273] | 0.165 | -4.75 |
| 10 | 268 | 3605.1 ± 908.1 | [2068, 5158] | 0.074 | -3.67 |
| 11 | 24 | 1171.0 ± 411.6 | [488, 1874] | 0.020 | -2.79 |
| 12 | 0 | 255.8 ± 123.2 | [63, 466] | 0.000 | -2.08 |
| 13 | 0 | 33.6 ± 22.0 | [3, 71] | 0.000 | -1.53 |
| 14 | 0 | 2.0 ± 1.8 | [0, 5] | 0.000 | -1.13 |

### n=40

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | range null | ratio | z |
|---:|---:|---:|---:|---:|---:|
| 2 | 489 | 489.0 ± 0.0 | [489, 489] | 1.000 | +0.00 |
| 3 | 2968 | 3163.2 ± 8.2 | [3145, 3176] | 0.938 | -23.86 |
| 4 | 10800 | 13042.8 ± 106.6 | [12800, 13223] | 0.828 | -21.04 |
| 5 | 25860 | 37530.8 ± 647.7 | [36070, 38663] | 0.689 | -18.02 |
| 6 | 42828 | 79309.6 ± 2409.1 | [74018, 83571] | 0.540 | -15.14 |
| 7 | 50310 | 126882.6 ± 6104.6 | [113919, 137672] | 0.397 | -12.54 |
| 8 | 42243 | 156447.2 ± 11130.4 | [133663, 175942] | 0.270 | -10.26 |
| 9 | 25150 | 150009.8 ± 15045.0 | [120356, 175964] | 0.168 | -8.30 |
| 10 | 10339 | 112049.9 ± 15300.7 | [83028, 137907] | 0.092 | -6.65 |
| 11 | 2778 | 64863.5 ± 11748.3 | [43433, 84196] | 0.043 | -5.28 |
| 12 | 436 | 28726.5 ± 6764.0 | [16875, 39475] | 0.015 | -4.18 |
| 13 | 30 | 9511.5 ± 2867.3 | [4698, 13851] | 0.003 | -3.31 |
| 14 | 0 | 2265.8 ± 865.7 | [881, 3572] | 0.000 | -2.62 |
| 15 | 0 | 363.6 ± 176.0 | [94, 657] | 0.000 | -2.07 |
| 16 | 0 | 34.7 ± 21.7 | [4, 75] | 0.000 | -1.60 |
| 17 | 0 | 1.4 ± 1.3 | [0, 4] | 0.000 | -1.14 |

### n=50

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | range null | ratio | z |
|---:|---:|---:|---:|---:|---:|
| 2 | 773 | 773.0 ± 0.0 | [773, 773] | 1.000 | +0.00 |
| 3 | 6106 | 6447.9 ± 14.2 | [6423, 6472] | 0.947 | -24.02 |
| 4 | 29816 | 35026.0 ± 247.7 | [34573, 35417] | 0.851 | -21.04 |
| 5 | 99071 | 135919.3 ± 2020.9 | [132136, 139246] | 0.729 | -18.23 |
| 6 | 236610 | 397548.0 ± 10284.6 | [378165, 415269] | 0.595 | -15.65 |
| 7 | 419661 | 906678.7 ± 36612.3 | [838156, 972539] | 0.463 | -13.30 |
| 8 | 563277 | 1648965.1 ± 96895.3 | [1471018, 1830641] | 0.342 | -11.20 |
| 9 | 577192 | 2427531.4 ± 197718.7 | [2075098, 2813623] | 0.238 | -9.36 |
| 10 | 451649 | 2920934.5 ± 318313.2 | [2375881, 3568210] | 0.155 | -7.76 |
| 11 | 267620 | 2888836.8 ± 410224.2 | [2220802, 3757900] | 0.093 | -6.39 |
| 12 | 117838 | 2353535.6 ± 426798.2 | [1676297, 3296486] | 0.050 | -5.24 |
| 13 | 37271 | 1577937.8 ± 359795.5 | [1007074, 2408200] | 0.024 | -4.28 |
| 14 | 7976 | 866954.0 ± 245629.3 | [480034, 1460119] | 0.009 | -3.50 |
| 15 | 1029 | 387267.2 ± 135158.2 | [177938, 729591] | 0.003 | -2.86 |
| 16 | 60 | 138904.3 ± 59387.7 | [49693, 297008] | 0.000 | -2.34 |
| 17 | 0 | 39261.4 ± 20528.7 | [9932, 96797] | 0.000 | -1.91 |
| 18 | 0 | 8501.9 ± 5458.0 | [1298, 24603] | 0.000 | -1.56 |
| 19 | 0 | 1349.8 ± 1078.3 | [92, 4685] | 0.000 | -1.25 |
| 20 | 0 | 146.0 ± 149.6 | [2, 626] | 0.000 | -0.98 |
| 21 | 0 | 9.3 ± 13.1 | [0, 52] | 0.000 | -0.71 |
| 22 | 0 | 0.3 ± 0.6 | [0, 2] | 0.000 | -0.45 |

## Veredito da predição (Exp03 §5)

- **n=30:** k≤3 → k2=1.00 (z=+0.00), k3=0.95 (z=-15.34); k≥5 (|z|>2) → ratio 0.000..0.732, z mínimo -11.04 → **REVERTIDO**
- **n=40:** k≤3 → k2=1.00 (z=+0.00), k3=0.94 (z=-23.86); k≥5 (|z|>2) → ratio 0.000..0.689, z mínimo -18.02 → **REVERTIDO**
- **n=50:** k≤3 → k2=1.00 (z=+0.00), k3=0.95 (z=-24.02); k≥5 (|z|>2) → ratio 0.000..0.729, z mínimo -18.23 → **REVERTIDO**

**Conclusão:** predicao do Exp03 REFUTADA com REVERSAO DE SINAL: o null grau-preservado tem MAIS cliques que o TCG em todo k>=3 (ratio 0.000..0.732 em k>=5 significativos; z ate -18.2) em 3/3 escalas. Criterio de morte atingido: o excesso do Exp01/02 e atribuivel a sequencia de graus; dado os graus, a restricao aritmetica AGE COMO DEFICIT de cliques.

## Red Team / Contra-auditoria da refutação (§29)

- **O código do null está correto?** Ground truth PASSOU (K4, ω=π(n)+1) e a sequência de graus do null é verificada idêntica à do TCG_n em todas as 60 realizações.
- **Sub-mistura?** Não — a tabela de Robustez mostra ratio estável (~0.45–0.51 em n=30) de 0.5m a 100m swaps aceitos. Sondagem externa independente foi até 250m com o mesmo resultado.
- **Uma realização atípica?** Não — 20 seeds por escala, com min–max reportados (§28); o TCG fica fora do range do null em todo k=3..12.
- **Benchmark injusto?** O null grau-preservado é um controle *mais forte* que o G(n,p) do Exp02; a reversão é conservadora, não inflada.
- **Interpretação da reversão:** dado o mesmo conjunto de hubs (vértice 1 universal, primos de grau alto), o grafo aleatório empilha cliques livremente sobre as interseções de hubs; a restrição aritmética "no máximo 1 elemento por primo" **proíbe** parte dessas combinações. O excesso do Exp01/02 era efeito da sequência de graus; a aritmética, condicionada aos graus, é um **déficit**.

## Limitações

- n <= 50 (enumeracao exata); nao testa regime assintotico.
- double-edge swap amostra ~uniformemente o espaco de grafos com dada sequencia de graus.
- Se k>=5 sobrevive, ainda cabe controle de 2a ordem (assortatividade) como follow-up.

## Próximo Teste

Reenquadrar o H5: o objeto interessante passa a ser o DÉFICIT δ_graus(k,n) = N_k(TCG)/⟨N_k(null grau-preservado)⟩ < 1 — quantificar como escala com n e derivá-lo da restrição "1 por primo" condicionada aos graus. O excesso vs G(n,p) do Exp01/02 fica reinterpretado como propriedade da sequência de graus do TCG (que É aritmética na origem — via φ e distribuição de primos — mas não é a restrição k-ádica).
