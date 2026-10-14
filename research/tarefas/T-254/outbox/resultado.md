---
id: RES-T-254
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-254
gerado_por: agente-cientifico
---

# RES-T-254 — contra o nulo FIX (sementes independentes, M=1000), as cinco variantes de T-249 ficam na mesma posicao: orig e so-cornacchia_v2 acima do p95; so-guarda, guarda+corn e v2 indistinguiveis do nulo; nenhuma conclusao de T-249 muda de sentido

## 0. Estado e rigor

- **Estado de execucao: `passou`**. Rigor R2. Criterio de morte pre-registrado NAO disparou (secao 3); controles ok. `passou` nao prova hipotese nem promove claim; "dentro do nulo" aqui significa mu indistinguivel do nulo, sem reabilitar o a_p de nenhuma variante.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `fa03050e705e80623dc2c4fcf2736e02579d7d0985525543ad6481b0a6742b2f` (comando: `tr -d '\r' < tabelas/preregistro.txt | sha256sum`, reconferido ao entregar, igual; `tabelas/preregistro.sha256.txt`). Calculado antes da primeira compilacao e corrida. Antes do hash, o texto foi editado uma vez para marcar `[relato]` nos numeros vindos de leitura (gancho de numeros sem fonte); nenhuma mudanca depois do hash.
- Montagem (etapa 0): os 5 `.cpp` (m2_ec_fast legado; T-235 concluida; T-239 `origem_estado=falhou`; T-211 logdetrend; comp-main de T-249) declarados em `manifesto-montagem.md` ANTES do primeiro build (OP-921); `find bundle -name '*.cpp'` -> 5 arquivos; `totalBytes` 636626 < 1000000 (saida do `build`). **Defeito de montagem declarado:** entre o `plan` e o `build` a tarefa T-253 passou de `devolvida` a `resultado_entregue`; o `build` recusou as 4 linhas de T-253 (origem_estado envelhecida, registradas em `bundle/prova-contexto.md` linhas 99-111) e publicou o bundle sem elas. Por isso o nulo FIX foi **re-executado** (era a opcao declarada de reuso, nao usada) e os numeros de T-253 abaixo sao **leitura da etapa 0**, nao fonte do bundle. O lancador `roda-t253.ps1` tambem ficou fora; `codigo/roda-t254.ps1` e a adaptacao escrita aqui.
- Instrumento: g++ 15.2.0 (MinGW-W64 ucrt; `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`. `gera-copias.js` (T-249) e `gera-copias-t252.js` (T-252) verbatim do bundle: diffs 2/92/94/170 linhas +/- (`tabelas/gera-copias-comp.log`), identicos aos de T-249; `nulo.cpp` sha256(LF) `40ab25d646b36e6a4a51ecc1c742e0ddb63d67ec4c7e7c55fb62367d5c34d901` (`tabelas/gera-copias-nulo.log`), o mesmo de T-253 (leitura da etapa 0). `comp.cpp` sha256(LF) `e1bad9b182707344bcc407a1f05593fd78aa371974f8ae17f7c8c4e18a2b8fc0`.
- Comandos: `comp_k.exe` (sem argumentos; cinco variantes no mesmo laco) e `nulo_k.exe cache_k.bin 40 10000 1000` (LEG 40, FIX 10000, MT 1000), via `codigo/roda-t254.ps1`; analise por `node codigo/analisa-t254.js <tmp> <bundle/arquivos> tabelas` (chama `stats-t252.js` verbatim, uma vez por variante, sobre FIX seeds 1..1000 = primaria e 1..10000 = secundaria) -> `tabelas/analise.txt`.

## 1. Controles (todos passaram; fonte `tabelas/analise.txt`)

- Ground truth: `GT pi(10000000)=664579` e `GT pi(100000000)=5761455` no comp e no nulo; Hasse violado 0 e zeros de v2 em p=1 mod 3 igual a 3 nas duas escalas (colunas das linhas `VAR` de `out_comp_k.txt`, e linha `APV2` de `out_nulo_8.txt`; a 10^7 o nulo leu `V` do cache e nao imprimiu `APV2`: o campo aparece como `undefined` em analise.txt, so formatacao).
- mu das cinco variantes RE-MEDIDOS reproduzem `out_comp_7.txt` e `out_comp_8.txt` de T-249 (bundle) em 8 decimais: **10 de 10** (linhas `CONTROLE mu(...)` de analise.txt).
- SEED0 do nulo = mu(v2) do comp: 10^7 `-0.00074189`, 10^8 `0.00013127`, iguais.
- Controle de replicacao (substituto, pois T-245 esta fora do bundle): p95 tipo 7 LEG M=40 desta tarefa 2.27564e-3 (10^7) e 8.34466e-4 (10^8) contra o p95 correlacionado de `stats.txt` de T-249, 0.00227564 e 0.000834463 (igual a 6 algarismos a 10^7; a 10^8 diferenca de 3e-9 na ultima casa impressa, o mesmo 8.34466e-4 contra 8.34463e-4 que T-253 viu): o driver reproduz o nulo correlacionado de T-249.
- Ancoramento: GT e Hasse cobrem a leitura de a_p; SEED0 e mu das variantes cobrem mu. Nada disso exercita o sorteio de sinais do FIX; este so e coberto pelo fato de o FIX deste driver reproduzir exatamente os p95/ranks que T-253 publicou para v2 (p95 FIX 2.06718e-3 e 6.66908e-4; replicas acima de mu(v2) 734 e 392 de 1000; z -0.655 e 0.317; leitura de T-253, e aqui medidos de novo em analise.txt).

## 2. Resultados (primaria FIX M=1000; fonte `tabelas/analise.txt`)

Nulo FIX (v2 preservado em |a_p|): 10^7 media 5.31872e-5, sd 1.21422e-3, **p95 tipo 7 2.06718e-3**, IC95 bootstrap [1.8979e-3 ; 2.2457e-3]; 10^8 media 1.16983e-6, sd 4.10521e-4, **p95 6.66908e-4**, IC95 [6.2651e-4 ; 7.3263e-4]. p95 correlacionado de T-249 / p95 FIX = 1.1008 (10^7) e 1.2512 (10^8) (analise.txt). Secundaria M=10000: p95 2.04320e-3 [1.9918e-3 ; 2.0881e-3] e 6.99617e-4 [6.7960e-4 ; 7.2109e-4].

| X | variante | mu | classe em T-249 (p95 correlacionado) | replicas FIX com mu maior (de 1000) | z no FIX | acima do p95 FIX | acima do IC sup |
|---|---|---|---|---|---|---|---|
| 10^7 | orig | 0.12569862 | fora | 0 | 103.478 | sim | sim |
| 10^7 | so guarda | -0.00072766 | dentro | 732 (73.20 %) | -0.643 | nao | nao |
| 10^7 | so cornacchia_v2 | 0.11572808 | fora | 0 | 95.267 | sim | sim |
| 10^7 | guarda+corn | -0.00072766 | dentro | 732 (73.20 %) | -0.643 | nao | nao |
| 10^7 | v2 | -0.00074189 | dentro | 734 (73.40 %) | -0.655 | nao | nao |
| 10^8 | orig | 0.12655748 | fora | 0 | 308.282 | sim | sim |
| 10^8 | so guarda | 0.00013291 | dentro | 390 (39.00 %) | 0.321 | nao | nao |
| 10^8 | so cornacchia_v2 | 0.11669095 | fora | 0 | 284.248 | sim | sim |
| 10^8 | guarda+corn | 0.00013291 | dentro | 390 (39.00 %) | 0.321 | nao | nao |
| 10^8 | v2 | 0.00013127 | dentro | 392 (39.20 %) | 0.317 | nao | nao |

Secundaria (FIX 1..10000, mesma conclusao em todas as linhas; `analise.txt`): so guarda 72.94 % (10^7) e 36.71 % (10^8) das replicas acima; v2 73.34 % e 36.86 %; orig e corn 0 de 10000. Leitura bilateral (|mu| contra o p95 de |mu|, `p95_abs`): a mesma classificacao, orig e corn acima, as tres restantes abaixo.

Distancia ao p95 (aritmetica sobre as tabelas, [juizo]): orig e corn ficam a ~56 (10^7: 0.11572808 / 2.06718e-3) e ~175 (10^8: 0.11669095 / 6.66908e-4) vezes o p95 FIX; a classificacao nao depende do p95 nem do IC. so guarda fica a 0.35 do p95 em modulo a 10^7 (|-0.00072766| / 2.06718e-3) e 0.20 a 10^8 (0.00013291 / 6.66908e-4).

## 3. Criterio de morte (aplicado como escrito)

(i) variante fora do nulo em T-249 (orig, corn) cair dentro do p95 FIX: nao, nas duas escalas (mu > p95 FIX e > limite superior do IC). (ii) variante dentro do nulo em T-249 (so guarda, guardacorn, v2) ficar acima do p95 FIX: nao, nas duas escalas. (iii) mu de T-249 nao reproduzido em 8 decimais: reproduzido, 10 de 10. Linha final de analise.txt: `CRITERIO DE MORTE ... DISPARA: false`. Nao dispara. Estado: `passou`.

Predicoes do pre-registro: H (classificacao mantida) confirmada; P1 (orig e corn com 0 de 1000 replicas acima) confirmada; P2 (guarda/guardacorn/v2 abaixo do p95; ranks ~73 e ~39 %) confirmada (73.20/73.40 e 39.00/39.20 %); P3 (p95 FIX igual ao de T-253) confirmada: 2.06718e-3 e 6.66908e-4; P4 (p95 correlacionado de T-249 acima do FIX) confirmada, razoes 1.1008 e 1.2512.

## 4. Alguma conclusao de T-249 muda?

Conferidas as conclusoes de T-249 que dependem do nulo de mu (`RES-T-249` §0, §3 no bundle):

1. **"so guarda dentro do nulo a 10^7 e 10^8"** — NAO muda: abaixo do p95 FIX, sem chegar ao IC. A leitura a 10^7 era z=-1.84 no nulo correlacionado e passa a z=-0.643; a 10^8 era z=-0.31 e passa a **+0.321** (o sinal inverte, como em T-253 para v2). Muda o numero auxiliar, nao a posicao.
2. **"so cornacchia_v2 fora do nulo (100+ sd acima)"** — NAO muda de sentido: z=114.24 e 318.66 em T-249 viram 95.267 e 284.248. 0 de 1000 replicas FIX tem mu maior.
3. **"orig fora do nulo", "guarda+corn = guarda em mu", "v2 reproduz T-245"** — nao mudam; o mu de cada variante e o mesmo (reproduzido).
4. **Decomposicao guarda 99.99 % da queda orig->v2 e residuo de interacao** (T-249 §3) — **NAO reavaliada**: depende so dos mu (reproduzidos), nao do nulo; e a ressalva "nao aditivo" fica como esta.
5. **Dependencias do p95 correlacionado (criterio de morte de T-249)**: o criterio de T-249 era (a) mu(guarda) > p95 e (b) mu(corn) <= p95; ambos continuam falsos com o p95 FIX (menor que o correlacionado) — a margem de (a) e ampla, a de (b) enorme.
6. **Os "z" de T-249** medem a distancia a media/sd do nulo correlacionado (media deslocada); com FIX a media e ~0 (5.3e-5; 1.2e-6). Os z de T-249 devem ser lidos como tais (ja tinha sido dito para v2 em T-253 §5). Nao altera "dentro/fora".

Resumo: **nenhuma conclusao de T-249 muda de sentido**; mudam p95 e z (e o sinal do z da guarda a 10^8). Isso vale para o modelo nulo condicionado em |a_p| de v2, para `m2_ec_fast`, a 10^7 e 10^8; nao vale para 10^9 (nao medido), nem prova que a_p da guarda seja exato (T-249 §4: 6 primos em que guarda difere de v2).

## 5. Anomalias (§7 do papel) e desvios declarados

- **Primeira corrida do nulo descartada por erro do lancador.** `roda-t254.ps1` v1 declarava `[string[]]$a`; com `-File`, so o primeiro argumento posicional foi ligado e `nulo_k.exe` rodou com os padroes (LEG 400, FIX 1000, MT 400, nao `40 10000 1000`). Percebido ao ver `MT 400` e `Tempo total` de 32 s no `out_nulo_7.txt`; o `nulo_8.exe` dessa rodada foi interrompido (`taskkill`) e as saidas movidas para um subdiretorio de scratch (fora da outbox, nao entregue; a allowlist nao admite subpasta). v2 do lancador (`[string]$a` dividido por espaco) corrigiu; as duas escalas do nulo foram reexecutadas com `40 10000 1000` (`out_nulo_7.txt` tem 11040 linhas LEG/FIX/MT = 40+10000+1000, conferido por `grep -c`). `comp_7`/`comp_8` nao tem argumentos e nao foram afetados. Consequencia: `tabelas/tempos_nulo_8.txt` tem duas linhas, a primeira (102.7 s) e a da rodada interrompida, a segunda (562.5 s) e a valida.
- **Defeito de montagem** (secao 0): `build` recusou, silenciosamente quanto ao resultado final (a recusa esta so em `prova-contexto.md`), as linhas de T-253 quando T-253 mudou de estado entre `plan` e `build`. Nenhum numero deste resultado depende delas.
- Sem outra anomalia: nenhuma variante perto do p95; controles todos iguais.

## 6. Custo e carga (OP-440)

Estado da maquina antes: `LoadPercentage=19`, memoria livre 12354408 KB (`tabelas/carga_comp_8.txt` etc.; 12 nucleos). Rodada valida: `comp_7` e `comp_8` lancados juntos com a rodada descartada do nulo (4 processos monothread), depois `nulo_7` e `nulo_8` relancados (3-4 processos simultaneos). Parede do lancador (`tabelas/tempos_*.txt`): comp 10^7 92.6 s, comp 10^8 950.3 s, nulo 10^7 41.3 s, nulo 10^8 562.5 s; `Tempo total` impresso: 85.0 s, 940.9 s, 33.6 s, 557.7 s. CPU somada lida DURANTE a execucao: comp 10^8 908.2 s na ultima leitura (~30 s antes do fim); nulo 10^8 545.2 s na ultima leitura (~11 s antes do fim); a leitura final gravou `cpu_s=0` (mesmo defeito do `Refresh` depois do fim registrado em T-250/T-252/T-253), entao razao cpu/parede e ~0.96 e ~0.97 pelas ultimas leituras (908.2/950.3 e 545.2/562.5, limite inferior, [juizo]). LoadPercentage amostrado de 7 a 94. `APV2 tempo_s` 277.6 s a 10^8. Parede de uma sessao so; nao e denominador de custo para outra tarefa.

## 7. Limites

Um unico modelo nulo (sinais independentes, |a_p| de v2 preservado; orig/corn tem outros |a_p|, entao o nulo e "condicionado em v2" para as cinco variantes, como em T-249); so `m2_ec_fast`; sem 10^9; theta nao reavaliado; M=1000 resolve o p95 com IC bootstrap de 15 a 17 por cento de largura (nao ha variante perto do p95, entao a largura nao decide nada); criterio unilateral em p95, bilateral reportado a parte. Nao foi lido nada fora do bundle depois do congelamento; os numeros de T-253 sao leitura da etapa 0 (secao 0). Nao promove claim nem retrata C-012/C-013.

## 8. Transferencia

**Sim.** Estrutura abstrata: "reavaliar toda tabela de posicao-no-nulo publicada com o nulo defeituoso (replicas correlacionadas) trocando so o gerador de replicas, com o mesmo codigo das variantes e controle de reproducao a 8 decimais". Frentes candidatas: qualquer tarefa que herdou `nulo-main.inc` (T-245, T-250 e, por T-249, o nulo desta ablacao); a coluna `theta` do nulo (hoje sem replica, T-253 propostas). Custo real: aqui 15 minutos de parede a 10^8 (secao 6). Risco de falsa analogia: o sinal do erro de semente nao e fixo (T-252 a 10^9 foi para o outro lado), entao cada escala precisa ser medida e nao extrapolada.
