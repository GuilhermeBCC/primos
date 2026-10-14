---
id: RES-T-260
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-260
gerado_por: agente-cientifico
---

# RES-T-260 — `compute_ap_fast_v3` iguala a contagem de pontos O(p) em 2100 de 2100 primos 1 mod 3 em [4e5, 1e9]; o criterio de morte NAO dispara

## 0. Estado e rigor

Estado de execucao: **passou** (apenas: a execucao satisfez o criterio pre-registrado em `manifesto-montagem.md`; nao e a formula provada). Rigor **R2**. Autoria da hipotese: Guilherme Farias Lima. Pre-registro (amostra, seed, estratos, gates, leitura do criterio) gravado e congelado no bundle antes de qualquer chamada a v3; nada foi alterado depois de ver resultado.

## 1. O que foi medido

Fonte: `outbox/codigo/teste-v3-escala.cpp` (sha256 LF `eeab483efb607e8464aa85ca6fd33ebfff3089db834543e734dca853e1b43f68`), v3 incluida dos bytes de `bundle/arquivos/research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp` (sha256 `e9426b30...`). Comando: `g++ -O2 -std=c++17 -pthread -I<bundle/arquivos/.../T-246/outbox/codigo> -o teste teste-v3-escala.cpp` e `./teste tabelas/resultados.tsv 8` (g++ 15.2.0 MinGW-W64). Saidas: `tabelas/saida.txt`, `tabelas/resultados.tsv` (sha256 `8c876f23dc317d2a0133283d1f10bb1437127b2fdf5c6633f643411beb66a77f`; 2100 linhas de dados; `awk` conta 2100 com coluna `igual`=1).

Ground truth impresso antes da contagem (`tabelas/saida.txt`): pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455, pi(10^9)=50847534 (crivo, todos OK); a_13=7, a_181=-26 OK.

| estrato | faixa | n | divergencias (v3 zero / nao nulo errado) | max abs a_p |
|---|---|---|---|---|
| A | [4e5, 1e7) | 500 | 0 (0/0) | 6217 |
| B | [1e7, 1e8) | 500 | 0 (0/0) | 19819 |
| C | [1e8, 5e8) | 500 | 0 (0/0) | 43667 |
| D | [5e8, 1e9] | 500 | 0 (0/0) | 62672 |
| E (borda) | 100 maiores p=1 mod 3 <= 1e9 | 100 | 0 (0/0) | 63238 |

Total: 2100 primos (2000 principais, seed 20261014, + 100 de borda), 0 divergencias, 0 abstencoes. Gates do oraculo: G1a Euler=bitset em 1609 primos 13..30000, 0 discordancias; G1b nos 20 menores de A (max p=756253), 0; G2 Hasse, 0 violacoes; G3 (4p-a^2)/3 quadrado perfeito, 0 falhas; G4 a_p=0, 0.

## 2. Criterio de morte

Pre-registrado: qualquer divergencia v3 != forca bruta nos 2000 primos (abstencao conta). Observado: nenhuma, nem na borda. **Nao dispara.** O desempate de T-257 passa a ter sustentacao numerica em 2100 primos ate 1e9 (nao so ate 4e5); a clausula "valor de v3 entre os sobreviventes de v2" continua sendo a guarda formal.

## 3. Limites

Amostra com seed fixa, nao prova; so D=7; so p <= 1e9 (< ~3e9 de overflow de `ez_norm`, margem de 9x em p^2 = 1e18 vs 9,22e18; acima disso nada foi medido). O oraculo e a contagem direta; sua confiabilidade em p~1e9 vem de G3/G2 (independentes de v3) e de G1 em p pequenos. O laco do nao-cubo (`v3_raiz_w`) nao teve o maior g usado medido nesta corrida.

## 4. Custo e carga (OP-440, informativo)

Custo medido antes (scratch, 1 thread): ~25 s por p~1e9. Corrida: parede 3837,9 s, cpu somada 28285,1 s, cpu/parede 7,37 com 8 threads (`tabelas/saida.txt`); por primo ate ~73 s de parede com 8 threads concorrentes (memoria compartilhada), contra 25 s isolado. Carga inicial da maquina 38 % (`Get-CimInstance Win32_Processor`), ~13 GB livres. Tempo de outra sessao nao e denominador.

## 5. Anomalias

Nenhuma. Observacao: o tempo por primo triplicou com 8 threads (banda de memoria), nao ha efeito sobre valores.

## 6. Transferencia

Estrutura abstrata: formula de CM relatada de memoria, validada por amostra estratificada contra oraculo independente com teste de consistencia teorica (G3). Aplica-se a outras formulas de a_p (D != 7, `y^2=x^3+Dx`)? sim; custo do teste: o mesmo harness com D parametrizado (~1 h de parede); risco de falsa analogia: a calibracao de variante de sinal e por D.
