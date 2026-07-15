# Relatório de Auditoria Orbital de $c_7(P_p)$ - 2026-06-01

## 1. Estabilidade do Rank Espectral (PCA/SVD)

Avaliamos a dimensão do espaço residual após a projeção ortogonal dos 23 termos de base conhecidos (Polinômios, C5/Frobenius de peso 2, e Invariantes Verticais Torcidos). O rank residual estável indica o número de invariantes modulares de peso 4 independentes atuando na contagem:

| N (Primos) | Tolerância | Rank da Base | Dimensão Residual (W5 Invariants) |
| :---: | :---: | :---: | :---: |
| 16 | 1.000000e-08 | 7 | 10 |
| 16 | 1.000000e-10 | 11 | 7 |
| 16 | 1.000000e-12 | 16 | 0 |
| 20 | 1.000000e-08 | 7 | 14 |
| 20 | 1.000000e-10 | 11 | 11 |
| 20 | 1.000000e-12 | 17 | 7 |
| 24 | 1.000000e-08 | 7 | 18 |
| 24 | 1.000000e-10 | 9 | 17 |
| 24 | 1.000000e-12 | 16 | 11 |
| 28 | 1.000000e-08 | 7 | 21 |
| 28 | 1.000000e-10 | 9 | 20 |
| 28 | 1.000000e-12 | 16 | 16 |

## 2. Classificação Geométrica das Top 100 Órbitas Residuais

Distribuição das principais órbitas por categoria geométrica induzida pelas arestas ativas do subgrafo $K_5$:

- **Rankin**: 4 órbitas
- **GSp4/genus2**: 64 órbitas
- **GL2**: 23 órbitas
- **unknown**: 9 órbitas

### Detalhes das Top 30 Órbitas Residuais:

| Rank | Chave da Órbita | Norma do Resíduo | Arestas | Classe | Assinatura Analítica |
| :---: | :--- | :---: | :---: | :--- | :--- |
| 1 | `1130_rep0x4c1b_sz60` | 28473323621.60 | 3 | Rankin | `chi(v_0)chi(v_0-1) · chi(v_1-1) · chi(v_2) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_1-v_2)` |
| 2 | `4421_rep0xdc51_sz60` | 28473323621.60 | 5 | GSp4/genus2 | `chi(v_0) · chi(v_2) · chi(v_3) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 3 | `4452_rep0xdca2_sz60` | 28473323621.60 | 5 | GSp4/genus2 | `chi(v_0-1) · chi(v_2-1) · chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 4 | `4475_rep0xdcf6_sz60` | 28473323621.60 | 5 | GSp4/genus2 | `chi(v_0-1) · chi(v_1) · chi(v_2)chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 5 | `65_rep0x40f_sz10` | 24150059070.76 | 1 | GL2 | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_0-v_1)` |
| 6 | `1126_rep0x4c15_sz10` | 24150059070.76 | 3 | Rankin | `chi(v_0) · chi(v_1) · chi(v_2) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_1-v_2)` |
| 7 | `1132_rep0x4c2a_sz10` | 24150059070.76 | 3 | Rankin | `chi(v_0-1) · chi(v_1-1) · chi(v_2-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_1-v_2)` |
| 8 | `1135_rep0x4c3f_sz10` | 24150059070.76 | 3 | Rankin | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_1-v_2)` |
| 9 | `293_rep0xc3d_sz30` | 14236661810.80 | 2 | GL2 | `chi(v_0) · chi(v_1)chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_0-v_1) · chi(v_0-v_2)` |
| 10 | `294_rep0xc3e_sz30` | 14236661810.80 | 2 | GL2 | `chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_0-v_1) · chi(v_0-v_2)` |
| 11 | `295_rep0xc3f_sz30` | 14236661810.80 | 2 | GL2 | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_0-v_1) · chi(v_0-v_2)` |
| 12 | `7548_rep0x2dc00_sz5` | 12075029535.38 | 6 | unknown | `chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3) · chi(v_2-v_3)` |
| 13 | `7568_rep0x2dc55_sz5` | 12075029535.38 | 6 | unknown | `chi(v_0) · chi(v_1) · chi(v_2) · chi(v_3) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3) · chi(v_2-v_3)` |
| 14 | `7578_rep0x2dcaa_sz5` | 12075029535.38 | 6 | unknown | `chi(v_0-1) · chi(v_1-1) · chi(v_2-1) · chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3) · chi(v_2-v_3)` |
| 15 | `4194_rep0xd855_sz15` | 7118330905.40 | 4 | GSp4/genus2 | `chi(v_0) · chi(v_1) · chi(v_2) · chi(v_3) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 16 | `4209_rep0xd8aa_sz15` | 7118330905.40 | 4 | GSp4/genus2 | `chi(v_0-1) · chi(v_1-1) · chi(v_2-1) · chi(v_3-1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 17 | `4214_rep0xd8ff_sz15` | 7118330905.40 | 4 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 18 | `11732_rep0x7bc00_sz15` | 7118330905.40 | 8 | GSp4/genus2 | `chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_0-v_4) · chi(v_1-v_3) · chi(v_1-v_4) · chi(v_2-v_3) · chi(v_2-v_4)` |
| 19 | `11868_rep0x7bd54_sz15` | 7118330905.40 | 8 | GSp4/genus2 | `chi(v_1) · chi(v_2) · chi(v_3) · chi(v_4) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_0-v_4) · chi(v_1-v_3) · chi(v_1-v_4) · chi(v_2-v_3) · chi(v_2-v_4)` |
| 20 | `11928_rep0x7bea8_sz15` | 7118330905.40 | 8 | GSp4/genus2 | `chi(v_1-1) · chi(v_2-1) · chi(v_3-1) · chi(v_4-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_0-v_4) · chi(v_1-v_3) · chi(v_1-v_4) · chi(v_2-v_3) · chi(v_2-v_4)` |
| 21 | `2223_rep0x5cdb_sz120` | 5274743902.76 | 4 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1-1) · chi(v_2) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 22 | `2227_rep0x5cdf_sz120` | 5274743902.76 | 4 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 23 | `2235_rep0x5cef_sz120` | 5274743902.76 | 4 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1)chi(v_1-1) · chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 24 | `4433_rep0xdc63_sz120` | 5274743902.76 | 5 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_2-1) · chi(v_3) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 25 | `4446_rep0xdc77_sz120` | 5274743902.76 | 5 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1) · chi(v_2)chi(v_2-1) · chi(v_3) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 26 | `4468_rep0xdcbb_sz120` | 5274743902.76 | 5 | GSp4/genus2 | `chi(v_0)chi(v_0-1) · chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2) · chi(v_1-v_3)` |
| 27 | `1667_rep0x54f6_sz120` | 3653019428.90 | 3 | GL2 | `chi(v_0-1) · chi(v_1) · chi(v_2)chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 28 | `1668_rep0x54f7_sz120` | 3653019428.90 | 3 | GL2 | `chi(v_0)chi(v_0-1) · chi(v_1) · chi(v_2)chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 29 | `1670_rep0x54fb_sz120` | 3653019428.90 | 3 | GL2 | `chi(v_0)chi(v_0-1) · chi(v_1-1) · chi(v_2)chi(v_2-1) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_3) · chi(v_1-v_2)` |
| 30 | `2221_rep0x5cd9_sz120` | 3653019428.90 | 4 | GSp4/genus2 | `chi(v_0) · chi(v_1-1) · chi(v_2) · chi(v_3)chi(v_3-1) · chi(v_0-v_1) · chi(v_0-v_2) · chi(v_0-v_3) · chi(v_1-v_2)` |

## 3. Conclusões e Próximos Passos Aritméticos

1. **Validação da Dimensão Residual**: Se o rank residual estabilizar ao aumentar N, os invariantes de peso 4 estão estatisticamente isolados.
2. **Cruzamento de Motivos**: As órbitas classificadas como `GSp4/genus2` e `Rankin` direcionam quais famílias geométricas (Siegel vs. Rankin-Selberg triplo) devem ser calculadas analiticamente.
3. **Busca de Coeficientes**: LLL será disparado utilizando apenas os invariantes construídos com base nestas assinaturas dominantes.
