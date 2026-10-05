---
id: RES-T-218
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-218
ator: agente-2
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# T-218 — resultado: a linha `o original declara:` das linhagens `validada` omite declaracao da origem?

**Estado de execucao: `passou`** — a execucao satisfez o criterio pre-registrado (tarefa.md e
Instrucoes M3 do bundle). Isto **nao** e claim confirmado nem promove nada: diz que nenhum dos dois
ramos do criterio de morte disparou. Rigor: R2 (censo exaustivo por script + leitura humana
exaustiva dos 56 alvos, um leitor).

A hipotese e da OP-819 (projeto de Guilherme Farias Lima); esta entrega so mede.

## 1. Como reproduzir

```
T218_TMP=<pasta descartavel> node research/tarefas/T-218/outbox/codigo/censo-declara.js \
  > research/tarefas/T-218/outbox/tabelas/censo-saida.txt
```

Saida integral em `outbox/tabelas/censo-saida.txt` (45 linhas). O script le **so** a lista fechada
M2 do bundle, por objeto git no pino `03af18d1529443b5eaaf6c298e8ab193a7c4f71c`, e aborta se: a
arvore `research/linhagens` do pino nao for `391d2115…` ou a de `fontes-legadas` nao for
`c2158edc…`; o scanner congelado nao tiver sha256 `acad415e…df82`; `lib/legado.js` nao tiver
`718a8bad…`; `propriedade.md` (pino e copia congelada) nao tiver `c7a5753f…`; o ground truth do
`transcrever` falhar. Na corrida publicada todas as conferencias passaram e o ground truth deu
3 de 3 (linhas `[0]` da saida). Tempo de parede ~65 s (`time`), maquina compartilhada com outros
agentes, estado de carga nao medido — o tempo e informativo e nao entra em criterio.

## 2. Censo — fase `validada` (passo 1 da tarefa)

Linhas `[validada]` de `censo-saida.txt`:

| medida | valor |
|---|---|
| linhas `validada` em propriedade.md (pino) | 374 |
| destino ou origem ausente no pino | 0 / 0 |
| origem recomposta por `relativoLegado` diferente da coluna | 0 |
| destinos com exatamente uma linha declarada (antes do bloco) | 374 |
| destino termina byte a byte com a origem | 374 de 374 |
| `transcrever(corpo do destino)` == `transcrever(origem)` | 374 de 374 |
| **valor gravado != valor que o scanner vivo produziria** (convencao de T-133 [10]: nulo normalizado para `nada sobre status ou rigor`) | **149 de 374** |
| **cabecalho nulo em que o scanner vivo acha ≥1 declaracao** | **56 de 248** |
| cabecalho nao nulo em que o scanner vivo nada acha | 0 |
| linha INTEIRA gravada != linha inteira que o scanner vivo escreveria (M3 literal, com a negativa viva) | 340 de 374 |

Os numeros sao identicos rodando o scanner sobre o corpo do destino (convencao de T-133) e sobre a
origem no pino (convencao de agente-4 na OP-819) — consequencia do 374 de 374 acima.

**Ramo (1) do criterio de morte: nao dispara.** 149/374 e 56/248 reproduzem exatamente os numeros
da OP-819. Lista nominal das 149 em `tabelas/divergentes-validada.csv`.

**Sobre os 340 (M3 literal).** O pre-registro M3 pediu comparar a linha inteira com a forma que o
scanner vivo escreveria. Nessa comparacao todo cabecalho nulo diverge, porque as 248 nulas estao
gravadas na forma antiga `o original declara: nada sobre status ou rigor` e o scanner vivo escreve
`nenhum rotulo de status ou rigor reconhecido ...` (linhas 299-311 da copia congelada).
Decomposicao medida por `outbox/codigo/decomp-340.js` (saida em `tabelas/decomp-340.txt`):
340 = 149 (valor diverge) + 191 (valor igual, so a redacao da negativa difere); 34 iguais nas duas.
Dos 149, 56 sao nulos com declaracao achada, 92 sao nao nulos com valor diferente, e **1 e
divergencia so de redacao**: `CTB-ANALISE-CUN` tem gravado `nao declara rigor nem status`, que a
convencao de T-133 conta como nulo mas nao normaliza no lado do scanner, e o scanner vivo nada
acha nele. Logo, das 149 de T-133, 148 sao divergencia de conteudo e 1 e de redacao; e das 248
nulas, 192 = 191 + `CTB-ANALISE-CUN` nao tem declaracao achada. O numero que mede a OP e o de
valor (149, reproduzido como relatado); o de linha inteira mede tambem a troca de redacao da
negativa.

## 3. Censo — fase `preparada` (passo 3; so contagem e lista)

Linhas `[preparada]` de `censo-saida.txt`:

| medida | valor |
|---|---|
| linhas `preparada` | 261 |
| destinos sem linha declarada | 89 |
| destinos com uma linha | 172 (1 deles com a negativa viva) |
| destino termina byte a byte com a origem | 173 de 261 |
| valor gravado != scanner vivo (convencao T-133) | 37 de 172 |
| cabecalho nulo com declaracao achada | 1 de 30 |
| cabecalho nao nulo em que o scanner vivo nada acha | 3 |
| linha inteira != scanner vivo (M3 literal) | 64 de 172 |

**Anomalia registrada, nao interpretada.** Dos 89 sem linha declarada, 88 sao
`research/evidencias/brain/C-*/evidencia.md` (dossies de evidencia, outro formato de cabecalho, com
`rigor:` no front matter) e 1 esta em `research/linhagens/grc/` (comando: script de leitura do pino
nesta sessao, contagem por prefixo de caminho). O mesmo grupo explica, por leitura e nao por
medicao, os 88 que nao terminam com a origem. Os 3 "nao nulo e o scanner vivo nada acha" sao o
caso inverso (regressao de reconhecimento ou declaracao antiga hoje rejeitada) e **nao foram lidos**.
Lista das 37 em `tabelas/divergentes-preparada.csv`. Nenhum corpo de `preparada` foi lido (a tarefa
manda deixar para quem decidir).

## 4. Leitura dos 56 corpos (passo 2)

Tabela integral em `tabelas/leitura-56.tsv` (entidade, linha no blob da origem no pino, classificacao,
nota); localizacao mecanica das 84 declaracoes achadas em `tabelas/alvos-leitura-validada.csv`.
Lidos todos os 56, sem amostra, por `git show 03af18d1:<origem>` com numero de linha.

Contagem (`tail -n +2 leitura-56.tsv | cut -f3 | sort | uniq -c`): **REAL 55, FALSO_POSITIVO 1.**

- **Os 55 REAL** declaram status e/ou nivel de rigor do proprio documento: `## Status` / `## Nivel de
  Rigor` como secao (C34-C74, H5b-H5g, H1, R3_MOTOR, zeros_LE, compilado teoria_rh), `Nível de
  Rigor: R3` ou `Nível: R3` na linha de data do cabecalho (13 resultados de uniformidade tensorial e
  6 de padroes nao lineares) ou `**Status:**` na linha de identificacao da frente (5 RESUMO). Exemplo:
  `PSQ-RESULTADO-CANCELAMENTO-FULL-DFT`, linha 3 do blob: `## Data: 14 de Maio de 2026 | Nível de Rigor: R3`.
- **Limitrofes contados como REAL, e por que:** `IPR-COMPILADO-LITERATURA` (linha 5, `Nível:
  Referência bibliográfica`, autodeclaracao de nivel sem escala R); os 5 `RESUMO` (status da frente
  que o documento resume, na linha de identificacao dele). Contar os 6 como falso positivo deixaria
  49 REAL; o veredito do ramo (2) nao muda.
- **O FALSO_POSITIVO:** `SHD-CONTRIBUICOES-ORIGINAIS-V1` — os dois `### Status` (linhas 40/42 e 79/81)
  sao de contribuicoes listadas no documento, nao do documento.
- **Defeitos de transcricao vistos na leitura** (nao mudam a classificacao): corte no separador em
  `PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO` (linha 3) e `PSQ-PONTE-MAT-CS-RESUMO` (linha 3); marcacao
  ```` ```text ```` levada junto em `CCL-ORGANIZACAO-DOMINIOS-2026-05-09`; rigor em prosa nao pego em
  `CCL-C72-SINTESE-PUBLICAVEL-R3-FULL-DATA-AGREGADO` (linha 11). Anomalia **do original**, nao do
  scanner: `IPR-H5E-BETA-MODEL-CORE-BETA` declara "CONFIRMADA — R2" no status e "R1" no rigor.

**Ramo (2) do criterio de morte: nao dispara.** 55 documentos (49 no recorte estrito) trazem
declaracao real que a linha gravada omite.

## 5. Versao do scanner que gravou as linhas (passo 4)

Linhas `[versao]` e `[antigo]` da saida; por documento em `tabelas/versao-scanner-validada.csv`.
Metodo: `git log --reverse -S <linha gravada> 03af18d1 -- <destino>`, primeiro commit; blob de
`research/ferramentas/preparar-linhagem.js` nesse commit.

| blob do scanner | documentos | commit(s) que introduziram a linha |
|---|---|---|
| `637da746…` | 334 | `f5e2cb09` (2026-08-11T19:26-03:00) |
| `82ba968f…` | 35 | `56575149`, `def672af` (2026-08-10) |
| scanner ausente no commit | 5 | `006e821b` (2026-08-10T22:24-03:00) |
| vivo (`hash-object` da copia congelada) | — | `5683ef18…` |

Rodando o `transcrever` de cada blob antigo (carregado com `./metadata` e `./historico` substituidos
por stubs; `transcrever` nao os usa, por leitura) sobre a origem: `637da746` reproduz o valor gravado
em 334 de 334 e acha declaracao em 0 dos 49 alvos gravados sob ele; `82ba968f` reproduz 35 de 35 e
acha 0 dos 7. **A divergencia e de versao do scanner, nao de corpo** — coincide com o que a OP-819
relata para `f5e2cb09`/`50f9cc8c`/`e5a3e074`; os dois ultimos commits nao aparecem como introdutores
de nenhuma linha neste metodo, e nao foram testados separadamente.

## 6. O que esta entrega NAO afirma, e o que nao mediu

- Nao afirma nada sobre os 192 cabecalhos nulos em que o scanner vivo nada acha: ali "zero" e zero do
  scanner, nao ausencia no corpo (a leitura de C72-SINTESE mostra que o scanner perde rigor em prosa).
- Nao leu os corpos de `preparada`, nem os 3 casos "nao nulo, scanner nada acha", nem o destino de
  `research/linhagens/grc/` sem linha.
- Nao identificou a ferramenta que gravou as 5 linhas do commit `006e821b`.
- Classificacao por um unico leitor; criterio de REAL/FALSO_POSITIVO pre-registrado em M3, limitrofes
  declarados acima.
- Nao escreveu em `research/linhagens/`, `research/migracao/` nem `fontes-legadas/`; nao regenerou
  cabecalho; nao alterou o scanner. Nenhum git que altere arvore ou historico foi rodado.

## 7. Recomendacao

Em `outbox/propostas.md`: **regenerar so a linha**, aplicada pelo `revisor-integrador`, via fila de
oportunidades. `propriedade.md` nao nomeia autoridade sobre `research/linhagens/` (lacuna declarada).
Duas oportunidades acompanham (falso positivo e cortes do scanner vivo; proveniencia das 5 linhas).

## 8. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: afirmacao de ausencia gravada por ferramenta versionada, que envelhece quando a
ferramenta melhora e nunca e regravada. Frentes candidatas: os dossies `research/evidencias/brain/`
(cabecalho proprio gerado por ferramenta) e qualquer projecao com negativa gravada. Custo: um censo do
mesmo molde, minutos. Risco de falsa analogia: dossie tem `rigor:` atribuido por pessoa, nao
transcrito, e ai a divergencia seria de juizo, nao de versao.
