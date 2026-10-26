---
id: RES-T-268
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
tarefa_id: T-268
gerado_por: agente-cientifico
---

# RES-T-268 — f+(x) do psiE original (0,67004 em x>=1/2) contra v2 (0,50021): o criterio de morte nao dispara; a regra de atribuicao pre-registrada NAO foi satisfeita (A2), logo o texto e de compatibilidade

## 0. Estado e rigor

- **Estado de execucao: `passou`** (controles CTL1-CTL6 ok; criterio de morte nao dispara). Rigor R2. `passou` nao prova hipotese nem atribui causa.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `633c55c2...` em `tabelas/congelamento.txt`, calculado antes da primeira compilacao e corrida (2026-10-14T22:40:51Z), junto com `cmp-t268.cpp`, `gera-copias-t268.js`, `roda-t268.sh`, `roda-orac-t268.sh`, `stats-t268.js`. Conferencia: `tr -d '\r' < arquivo | sha256sum` contra `congelamento.txt`.
- Corrida unica, sem repeticao: `roda-t268.sh <scratch> 6` e `roda-orac-t268.sh` em 2026-10-14; saidas brutas em `tabelas/` (`ap_chunks.txt`, `cmp_chunks.txt`, `orac.txt`); agregacao por `node codigo/stats-t268.js agrega <scratch>` (-> `tabelas/stats_t268.txt`) e `... orac <scratch>` (-> `tabelas/stats_orac_t268.txt`). A sessao ficou interrompida 12 dias entre a corrida e a entrega; as saidas estavam completas (40 de 40 pedacos de ap e de cmp, 25 de 25 primos do oraculo, `tabelas/tempos.txt`), por isso nao se rodou de novo. A lease de execucao venceu e foi readquirida por `lease.js acquire` em 2026-10-26.
- Motor: g++ 15.2.0 (MinGW-W64 ucrt), `-O3 -march=native -ffp-contract=off -std=c++17`; node v26.7.0.
- Um anexo exploratorio (por que 70022 zeros caem na classe -c1; ver 3.3) foi so planejado: NAO foi escrito em arquivo, compilado nem rodado; nada dele esta nas tabelas.

## 1. Controles (fonte: `tabelas/stats_t268.txt`, linhas CTL)

CTL1 primos>=5 lidos 5761453, +2 = 5761455 = pi(10^8): ok. CTL2 original pos=1440485 neg=953387 zeros=3367581 soma a_p=4760770089, igual a T-266: ok. CTL3 mu original 0,12655748 e mu v2 0,00013127 (tol 5e-8 contra T-249): ok. CTL4 original em 10 faixas de 0,1 identico a T-266 `out_perm.txt` DESC (10 de 10): ok. CTL5 `ap_chunks.txt` concorda com o lado original de `cmp`: ok. CTL6 v2: 0 violacoes de Hasse, 0 de 4p-a^2=3b^2, 0 a_p!=0 em p=2 mod 3, cornacchia_v2 sem falha; v3 usado 2 vezes. Ressalva de ancoramento (papel §3): CTL2-CTL4 cobrem contagens e modulos do original, nao o tipo de discordancia nem o sinal de v2; o sinal de v2 vem do oraculo (3.4).

## 2. f+ (fracao de a_p>0 entre a_p!=0) — fonte `tabelas/stats_t268.txt`

Agregados com divisao exata x>=1/2 <=> a^2>=p; IC95 = n/2 +- 1,96*sqrt(n)/2 (aproximacao normal):

| lado | x | n | f+ | IC95 de Binomial(n,1/2) | leitura |
|---|---|---:|---:|---|---|
| original | <1/2 | 960528 | 0,49981 | [0,49900; 0,50100] | dentro |
| original | >=1/2 | 1433344 | 0,67004 | [0,49918; 0,50082] | fora, z=407,16 |
| v2 | <1/2 | 960527 | 0,49981 | [0,49900; 0,50100] | dentro |
| v2 | >=1/2 | 1919989 | 0,50021 | [0,49929; 0,50071] | dentro |
| REC (v2 com a classe -c0 trocada por 0) | >=1/2 | 1439790 | 0,66704 | — | — |

Por faixa de 0,1 (soma das de 0,01; `tabelas/faixas01.txt`, gerado por `node -e` sobre `agrega`): original 0,5004 0,4998 0,4998 0,4995 0,4996 | 0,8288 0,8271 0,8996 0,7277 0,5462; v2 0,5004 0,4998 0,4998 0,4995 0,4996 | 0,5009 0,4999 0,5004 0,5006 0,4999. Por faixa de 0,01 (100 faixas, `stats_t268.txt`): n minimo 12964; v2 fica fora do IC95 em 3 de 100 faixas (1 de 50 em x<1/2, 2 de 50 em x>=1/2; P(X>=k | Bin(50; 0,05)) = 0,923 e 0,721), o original em x<1/2 em 1 de 50 (0,923): sem excesso sobre o acaso. O original em x>=1/2 tem f+ entre 0,825 e 1,000 nas faixas 50-89, depois 0,4991 (faixa 90) e 0,5613 (faixa 95); a forma por faixa nao e um 2/3 plano, so o agregado e ~2/3 (dado previo de T-266).

## 3. Criterio de morte e predicoes

### 3.1 Criterio de morte (tarefa.md, como escrito)
(a) f+ original em x>=1/2 = 0,67004, dentro de [0,66; 0,68]: nao dispara. (b) f+ v2 em x>=1/2 = 0,50021, dentro de [0,49929; 0,50071]: nao dispara. (c) zeros de v2 com p=1 mod 3 = 1 (p=7), <= 1000: nao dispara. **O criterio nao dispara.** Predicoes secundarias: P1 ok; P2 ok; P3 ok (1 zero); P4 ok (classe -c0 de v2: 480199 contra 480086,2 esperado, sd 632,5, z=0,18).

### 3.2 Discordancias primo a primo (fonte: linhas DISC e MATRIZ de `stats_t268.txt`)
Total 486649 discordancias entre original e v2, todas em p=1 mod 3 e com o valor nao nulo em x>=1/2:

| tipo | n |
|---|---:|
| sinal trocado (ao = -av != 0) | 4 |
| zero no lugar de valor (ao = 0, av != 0) | 486644 |
| valor diferente | 1 |
| v2 zero onde o original tem valor | 0 |

A contagem 486644 NAO e nova: coincide com o sentinela de falhas de a_p ja registrado em `research/tarefas/T-248/outbox/resultado.md` linha 48 ("orig 10^8 = 486644 falhas de a_p devolvidas como 0", confirmado por `sed -n 48p`) e vizinha de T-259 [relato: T-259/outbox/resultado.md, nao relido nesta entrega]. O que T-268 acrescenta e a classificacao por tipo e por classe de v2 (-c0: 416622; -c1: 70022) e a regra A1-A4. Os 5 nao nulos: p=181 (orig +26, v2 -26), 11833 (+122/-122), 28807 (+260/-260), 3381727 (+3409/-3409), 19399069 (orig -4078, v2 -4723). T-249 (dado previo lido na montagem) contava 6 nao nulos (3 de sinal) contra o v2 sem v3.

### 3.3 Regra de atribuicao pre-registrada
A1 (zero-no-lugar >= 99 por cento das discordancias): 0,999990, ok. **A2 (>= 98 por cento dos zeros-no-lugar tem v2 em -c0): 0,856112 — NAO.** A3 (|f+_REC - f+_ORIG| em x>=1/2 <= 0,005): 0,00300, ok. A4 (nao nulas <= 1000): 5, ok. **Como A2 falhou, a conclusao e "compatibilidade", nao atribuicao.**

Da matriz (p=1 mod 3; v2 em linhas, original em colunas): dos 480199 primos com v2 na classe -c0, o original zera 416622 e acerta 63574 (mais 2 em +c0 e 1 em -c2); dos 479393 com v2 em -c1, zera 70022 (acerta 409369, 2 em +c1). As demais classes o original acerta. O original zera exatamente uma classe por primo, mas nao sempre a -c0 com c0=2s+t de (s,t) ordenados s<=t. **[hipotese, nao medida]** (juizo lendo `m2_ec_psiE.cpp`): a cornacchia original nao garante s<=t; quando devolve s>t, o c[0] do original e s+2t e a classe nunca testada e -c1. A contagem 70022 e a de 63574 acertos em -c0 sao compativeis com isso, mas o (s,t) do original nao foi extraido, entao nada aqui afirma o mecanismo (proposta abaixo).

### 3.4 Oraculo (descritivo, fora do criterio; `tabelas/stats_orac_t268.txt`)
Forca bruta O(p) em 25 primos: os 5 nao nulos + 20 dos 486644 zeros-no-lugar. Resultado: v2 certo em 25 de 25. O "original certo 0 de 25" (`stats_orac_t268.txt`) NAO e segunda medida: decorre da selecao, pois os 25 foram escolhidos entre primos em que original e v2 DISCORDAM (preregistro.txt linha 29), logo "original errado" ja valia pela lista; a informacao do oraculo e so v2 25/25, e nenhum primo em que original e v2 concordam foi tocado. Desvio do pre-registro: previa "ate 80 primos"; a lista tem 25 (`wc -l tabelas/orac_lista.txt` = 25). Motivo, conferido em `stats-t268.js` (`for i<z.length && sel.length<80; i+=10`) e `cmp-t268.cpp` (cap = 5 por pedaco para o tipo 1): o teto de listagem deixou 5 x 40 = 200 zeros-no-lugar listados, 1 de cada 10 da 20, e 5 + 20 = 25 < 80; o "ate completar 80" nao era alcancavel com o teto pre-registrado. `roda-orac-t268.sh` roda a lista que recebe, sem limite proprio. Amostra pequena; nao valida v2 em escala (sidecar de v2 [relato]: forca bruta ate 4e5 e 2100 primos em [4e5,1e9] por T-260).

## 4. Leitura (marcada)

Medido: o original tem f+=0,67004 em x>=1/2 e v2 0,50021 sobre o mesmo conjunto de primos; as duas versoes coincidem em x<1/2; as discordancias sao quase todas "original devolve 0 onde v2 tem valor negativo" em x>=1/2. O viés do original e censura de negativos, nao inversao de sinal. Identidade (fonte: `stats_t268.txt`, negativos em x>=1/2): 959592 - 472943 = 486649 = 486644 + 4 + 1, isto e, negativos de v2 menos negativos do original = zeros-no-lugar (todos com v2 negativo em -c0/-c1) + sinais trocados (4) + valor diferente (1); com pos 960401 do original contra 960397 de v2, ela fecha f+ 0,67004 = 960401/(960401+472943) contra f+ 0,50021 = 960397/(960397+959592). Nao e inversao de sinal (4 sinais trocados contra 2393868 valores concordantes na diagonal da matriz). **Compativel** com um guarda que nunca testa o oposto do primeiro candidato; a atribuicao a "-(2s+t) com s<=t" (RC-T-266) nao se sustenta como escrita (A2). [juizo] O desvio principal em relacao ao juizo de RC-T-266 e a troca de classe (3.3), nao os 6559 zeros a mais.

## 5. Tempo e carga (OP-440, informativo)
Fase ap parede 66 s, cpu somada 345,61 s; fase cmp parede 106 s, cpu 553,13 s; oraculo 40 s (`tabelas/tempos.txt`). Carga antes / depois do ap / depois do cmp: LoadPercentage 42 / 3 / 45; memoria livre 6,70 / 8,00 / 7,85 GB (`tabelas/carga.txt`). 6 processos pedidos; cpu/parede = 345,61/66 = 5,2 (ap) e 553,13/106 = 5,2 (cmp). T-267 corria em paralelo.

## 5b. Ordem pre-registro -> corrida
A ordem se prova por mtime + hash do congelamento, nao por git: `ls -l --time-style=full-iso` deu preregistro.txt 2026-10-14 19:40:44, congelamento.txt 19:40:51 e gera-copias.log 19:40:59, com o codigo escrito antes (19:38-19:39), e `congelamento.txt` pina o sha256 de cada arquivo. O commit do pre-registro (autocommit bd001383, 19:42:10) e posterior ao inicio da corrida e nao prova a ordem. `tabelas/carga.txt` NAO serve de ancora: foi copiado em 2026-10-26 12:17 (mtime atual), os horarios de dentro do arquivo e que contam.

## 6. Limites
Sem 10^9; so D=7; v2 nao validado primo a primo acima de 4e5 alem do oraculo de 25 primos; IC95 por aproximacao normal; sem modelo nulo (contagem exata). Nao se promove claim; a OP-941 nao foi tocada (a movimentacao e do integrador).

## 7. Transferencia
A estrutura abstrata ("comparar uma versao com defeito a uma corrigida primo a primo e classificar a discordancia por tipo antes de atribuir causa") **se aplica sim** a outros defeitos de busca de candidatos que zeram ou trocam valores (outros m2_ec_* com a mesma guarda). Custo: minutos a 10^8 com o driver pronto. Risco de falsa analogia: a classe afetada depende de uma convencao interna (aqui, a ordem de s,t da cornacchia) que a comparacao por valor nao enxerga.
