---
id: T-213-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-213
ator: agente-3
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# T-213 — resultado: a Fase 4 do instrumento de T-092 medida em p <= 10^7 com o oraculo ligado na faixa inteira, em 2683 s de parede

**Estado de execucao: `passou`**, no sentido estrito: a corrida terminou dentro do teto do
criterio (1) e nenhum dos criterios (2) a (4) disparou **sob a leitura do criterio (2) que a
montagem pre-registrou** (secao 3; a ressalva e real e esta declarada la). Nao e claim
cientifico, nao promove nada, e nao muda o rigor de `RES-T-092`, que nao e desta tarefa.
Rigor alcancado: R1 (execucao unica de instrumento congelado, com controle de reproducao).
O julgamento e do `revisor-critico` e do `revisor-integrador`.

Autoria intelectual de tudo que segue: Guilherme Farias Lima. Executor: `agente-3`, que
tambem montou o bundle (`bundle:1275b7fd-c792-4571-b2f3-87e22b259d40`, etapa 0).

## 0. Hipotese, predicao e criterios (pre-registrados em `tarefa.md` e na montagem)

- **Hipotese (de OP-805, extrapolacao):** a Fase 4 em `p <= 10^7` com o oraculo ligado termina
  em menos de 4 h de parede nesta maquina, porque o custo do oraculo escala aproximadamente como
  `X^2/ln X` a partir dos `26,6 s` medidos por OP-805 em `10^6` (estimativa da OP: ~38 min).
- **Predicao:** `./divap_escala.exe 10000000 100000` termina, com as fases 0 a 3 iguais as de
  `saida_10e7.txt` de T-092.
- **Criterio de morte:** os quatro itens de `tarefa.md`, sem alteracao.
- **Rigor pretendido:** R1.

## 1. Fontes e compilacao (criterio 4)

Copias tiradas de `bundle/arquivos/` para uma pasta de trabalho fora do repositorio
(`<scratchpad>/agente-3-T-213/run/`). `sha256sum` dos bytes compilados:

| fonte | sha256 medido | valor do criterio (4) |
|---|---|---|
| `divergencia_ap.cpp` (T-091) | `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf` | igual |
| `divergencia_ap_escala.cpp` (T-092) | `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996` | igual |

Compilador: `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`
(`g++ --version`). Comandos:

```
g++ -O2 -std=c++17 -o divap.exe divergencia_ap.cpp
g++ -O2 -std=c++17 -o divap_escala.exe divergencia_ap_escala.cpp
```

Os dois fontes foram compilados (nota de montagem 2: o escala nao inclui o fonte de T-091 —
`grep '#include'` so devolve cabecalhos padrao —, e o criterio (4) fala em "dois fontes
compilados"). Criterio (4): **nao disparou**.

## 2. Ground truth

O proprio instrumento confere `pi(10^4)`, `pi(10^5)`, `pi(10^6)` e `pi(10^7)` contra tabela na
Fase 0, e a saida de 10^7 imprime `OK` nas quatro (`664579` para `10^7`;
`tabelas/saida_10e7_oraculo.txt`, linhas 6 a 9).

## 3. Controle de 10^6 (criterio 2) — e a ressalva sobre a leitura do criterio

Rodados em sequencia, em pastas separadas, antes da corrida longa (instantes UTC do shell:
inicio `03:29:06`, fim do escala `03:29:47`, fim do congelado `03:30:26`):

| comando | saida | `diff` contra `saida_10e6_controle_congelado.txt` (com `tr -d '\r'` dos dois lados) |
|---|---|---|
| `./divap_escala.exe 1000000 100000` | `tabelas/saida_10e6_escala_controle.txt` | `2a3` linha acrescentada `oraculo na Fase 2: LIGADO na faixa inteira (ORA_MAX = 1000000)`; `7a9` linha acrescentada `pi(10^7)    n/a (fora da faixa rodada)`; `78c80` `tempo total` (`538.7s` -> `40.0s`) |
| `./divap.exe 1000000 100000` (controle adicional, nao substituto) | `tabelas/saida_10e6_congelado_controle.txt` | so `78c78` `tempo total` (`538.7s` -> `38.8s`) |

Os dois `diff` integrais estao em `tabelas/diff_controle_10e6.txt`. O `divergencias.csv` que os
dois binarios gravaram em 10^6 tem o mesmo `sha256sum`
(`d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762`) e `6591` linhas (`wc -l`)
nas duas pastas.

**A ressalva.** `saida_10e6_controle_congelado.txt` foi gerada pelo binario de T-091, e o
criterio (2) manda comparar com ela a saida do binario de T-092. Lido literalmente ("reproduzir
em toda linha exceto `tempo total`"), o `diff` traz duas linhas a mais e o criterio pode ser lido
como disparado. A montagem registrou esse conflito **antes** de rodar 10^6 (nota de montagem 3
de `manifesto-montagem.md` / `bundle/instrucoes.md`), a partir do `diff` ja existente de
`saida_3e5_congelado.txt` x `saida_3e5_escala.txt`, e pre-registrou a leitura: satisfeito sse
toda linha do controle, exceto `tempo total`, aparece identica e na mesma ordem, e as unicas
acrescentadas sao essas duas de cabecalho com `ORA_MAX = 1000000`. O resultado medido e
exatamente esse: nenhuma linha do controle alterada ou removida, nenhuma outra acrescentada.
**Sob essa leitura o criterio (2) nao disparou; sob a leitura literal, disparou por duas linhas
de cabecalho que o fonte imprime por construcao** (`divergencia_ap_escala.cpp` linha 281 imprime
a linha 3; a linha `n/a` vem da tabela de `pi` da Fase 0). A leitura e da montagem, feita pelo
mesmo ator que executou, e nao de `tarefa.md`; quem decide se ela vale e o revisor. O defeito do
criterio foi proposto como oportunidade em `outbox/propostas.md`.

## 4. Carga da maquina e tempo (criterio 1)

| quando | `cpu_load_pct` (Win32_Processor) | memoria livre | processos do projeto em execucao |
|---|---:|---:|---|
| antes, `2026-10-04T03:30:34Z` | `43` | `13133` MB de `24280` | um `node` (1,3 s de CPU, 74 MB) |
| depois, `2026-10-04T04:15:51Z` | `1` | `13887` MB de `24280` | nenhum `node`, `g++`, `cc1plus`, `python` nem binario numerico |

Fonte: `tabelas/carga_antes.txt` e `tabelas/carga_depois.txt` (`Get-CimInstance` e
`Get-Process`, 12 nucleos logicos). A amostra "antes" foi tomada 8 s depois do fim do controle
de 10^6, e os `43` podem incluir a cauda dele; nao foi amostrada a carga durante a corrida, alem
de uma leitura avulsa aos ~20 min (`Get-Process divap_escala`: `1148,2 s` de CPU, 26 MB de
working set).

A corrida foi lancada destacada por um invólucro PowerShell (`Start-Process` com stdout em
arquivo, `WaitForExit(14400000)` e `Kill()` se o teto estourasse), que registrou
(`tabelas/tempo_corrida_10e7.txt`):

| grandeza | valor | fonte |
|---|---:|---|
| inicio (UTC) | `2026-10-04T03:30:57.526Z` | `Get-Date` antes do `Start-Process` |
| fim (UTC) | `2026-10-04T04:15:40.497Z` | `Get-Date` depois do `WaitForExit` |
| parede, invólucro | `2683` s (`44,7` min) | diferenca dos dois instantes |
| `tempo total` impresso pelo binario | `2682.9` s | ultima linha de `saida_10e7_oraculo.txt` |
| CPU do processo | `2612,7` s | `TotalProcessorTime` |
| CPU / parede | `0,974` | `2612,7 / 2683` |
| fracao do teto de 4 h | `0,186` | `2683 / 14400` |
| codigo de saida | `0` | `ExitCode` |

O pico de memoria nao foi medido: `PeakWorkingSet64` lido depois do fim do processo devolveu
`0`, que e leitura invalida e nao valor. Criterio (1): **nao disparou** — terminou em `2683 s`,
abaixo de `14400 s`, num unico processo, sem `TETO_4H_ATINGIDO` no registro.

## 5. A Fase 4 em p <= 10^7, como o instrumento imprime

Saida integral em `tabelas/saida_10e7_oraculo.txt` (comando `./divap_escala.exe 10000000 100000`,
terceiro argumento ausente). O bloco, transcrito:

```
-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --
   primos em que o oraculo foi chamado: 56116 de 664579
   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)
   nesses, DETRENDED errou 5   FAST errou 56112
   S2_oraculo   = -493.035878      mu_oraculo   = -0.00074188
   mu_fast      - mu_oraculo = +0.12644050   (relativo +170.433233)
   mu_detrended - mu_oraculo = +0.00001422   (relativo +0.019163)
   drift total mu*pi(X) oraculo = -493.0359
   erro de drift de FAST      / sqrt(pi(X)) = 103.076461
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.011590
```

`divergencias.csv` de 10^7 (fora do repositorio): `sha256sum`
`05e7c156dc76d87b832e23ff27161271040b09247c64713149084ebb39edf678`, `56110` linhas (`wc -l`) —
o mesmo valor e a mesma contagem que `RC-T-092-r2` registra para a corrida de 10^7 com
`ORA_MAX = 0` (tabela "O que medi"), o que e esperado se o oraculo nao altera o que a Fase 2
grava.

## 6. Diff contra `saida_10e7.txt` (criterio 3), classificado linha a linha

`diff <(tr -d '\r' < saida_10e7.txt) <(tr -d '\r' < saida_10e7_oraculo.txt)`, integral em
`tabelas/diff_10e7.txt`. Tres blocos:

| bloco | classe | por que |
|---|---|---|
| `3c3`: `oraculo na Fase 2: DESLIGADO ... (ORA_MAX = 0)` -> `LIGADO na faixa inteira (ORA_MAX = 10000000)` | **outra** (fora da Fase 4 e de `tempo total`) | decorre de o oraculo estar ligado: o fonte imprime esta linha a partir de `ora_full = (ORA_MAX >= MAXP)` (`divergencia_ap_escala.cpp` linhas 275, 276 e 281); com o terceiro argumento ausente, `ORA_MAX = MAXP = 10000000` |
| `67,71c67,76`: bloco "Fase 4: NAO MEDIDA" -> bloco "Fase 4: mu do ORACULO" | bloco da Fase 4 | e o objeto da tarefa |
| `75c80`: `tempo total: 213.9s` -> `2682.9s` | `tempo total` | excluida pelo criterio |

Nenhuma linha das Fases 0, 1, 2 e 3 difere. Criterio (3): **nao disparou** — a unica linha fora
da Fase 4 e de `tempo total` esta nomeada acima com a causa no fonte.

## 7. Anomalias e o que chama a atencao (reportado, nao interpretado)

1. **`DETRENDED errou 5` em 10^7, contra `4` na Fase 1 (p <= 10^5).** A Fase 1 desta mesma saida
   lista os quatro erros de DETRENDED ate 10^5 (`p = 181, 11833, 12721, 28807`). Logo ha
   exatamente um primo acima de 10^5 em que DETRENDED discorda do oraculo, e a saida nao diz qual.
   Identifica-lo exige ler o `divergencias.csv` ou instrumentar o fonte, e nenhum dos dois e desta
   tarefa. Fica como pergunta, nao como achado.
2. **`oraculo chamado 56116` = `56109` divergencias + primos com >1 candidato (`8`), menos `1`.**
   A aritmetica fecha se um primo e as duas coisas; a saida nao imprime a intersecao. Leitura,
   nao medicao.
3. **`FAST errou 56112` de `56116` chamadas.** Nao e taxa de erro de FAST na faixa: o oraculo so
   e chamado onde os motores discordam ou ha ambiguidade, entao o denominador e selecionado.
4. **O tempo ficou dentro da ordem de grandeza da extrapolacao de OP-805 (~38 min para o oraculo),
   com `44,7` min de total.** Nao separei o custo do oraculo: nao rodei nesta sessao a corrida de
   10^7 sem oraculo, e subtrair `213,9 s` (outra sessao, outra carga) misturaria denominadores
   (papel secao 5, OP-440). Portanto **nao afirmo** nada sobre a lei `X^2/ln X` alem de que a
   corrida coube no teto.

## 8. O que NAO foi medido, e o limite do que se afirma

- Uma execucao so, numa maquina, com carga registrada antes e depois mas nao durante.
- Pico de memoria nao medido (secao 4).
- Custo isolado do oraculo em 10^7 nao medido (secao 7.4).
- Nao conferi a Fase 4 contra instrumento independente: os numeros sao o que o instrumento
  congelado imprime. Sao ground truth no sentido que o instrumento declara (oraculo de contagem
  de pontos por definicao), nao no sentido de verificacao externa.
- Nada aqui diz se `RES-T-092` sobe de R2; isso e de outra tarefa.
- A leitura do criterio (2) e da montagem (secao 3).

## 9. Transferencia

A estrutura abstrata deste resultado se aplica a outra frente? **Nao**: e a execucao de um
instrumento especifico em faixa maior, e o que dela sai (custo e numeros da Fase 4) so vale para
este instrumento. A licao de criterio (comparar saida de dois binarios) foi para
`outbox/propostas.md`, que e o canal certo para ela.

## 10. Artefatos desta outbox

| arquivo | o que e |
|---|---|
| `tabelas/saida_10e7_oraculo.txt` | saida integral de `./divap_escala.exe 10000000 100000` |
| `tabelas/diff_10e7.txt` | diff contra `saida_10e7.txt` de T-092 (secao 6) |
| `tabelas/saida_10e6_escala_controle.txt` | controle do criterio (2) |
| `tabelas/saida_10e6_congelado_controle.txt` | controle adicional com o binario de T-091 |
| `tabelas/diff_controle_10e6.txt` | os dois diffs de 10^6 (secao 3) |
| `tabelas/carga_antes.txt`, `tabelas/carga_depois.txt` | carga da maquina (secao 4) |
| `tabelas/tempo_corrida_10e7.txt` | registro do invólucro: inicio, fim, parede, CPU, codigo de saida |
| `propostas.md` | uma oportunidade sobre o criterio (2) |
