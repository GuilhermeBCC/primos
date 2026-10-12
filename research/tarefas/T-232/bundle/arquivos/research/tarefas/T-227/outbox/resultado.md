---
id: RES-T-227
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-227
ator: cientifico-T227-s1
bundle_id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# RES-T-227 — `K_crit ≈ 0.43·π(B)²` não estava declarado como ajuste em faixa finita em nenhum dos quatro textos da OP-877; nota datada pronta

**Estado de execução: `passou`.** O critério de morte não disparou, e a nota está pronta em
`nota-datada.md`. Rigor alcançado: **R1** (leitura com trechos conferidos por script; contas de
conferência, nenhuma medição nova). `passou` quer dizer só isto: a hipótese do Guilherme registrada em
`OP-877` sobreviveu ao critério pré-registrado. Não promove nem retrata claim.

Fonte de todo número e de toda conferência verbatim: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`,
saída integral em `tabelas/verifica-t227.txt` (motor `node v26.7.0`; 0 falhas; lê só
`research/tarefas/T-227/bundle/arquivos/`).

## 1. Hipótese, predição, critério

- **Hipótese (de `OP-877`, aceita em `RC-T-225` como proposta 2 de T-225):** os textos da OP-877
  apresentam `K_crit ≈ 0.43·π(B)²` como escala validada analiticamente (Iwaniec 1978), sem declarar a
  faixa finita em que foi ajustada.
- **Predição.** Escrita depois de ter lido os textos na etapa 0, então **não serve de teste**: nenhum
  dos quatro textos declara faixa; o draft da Frente C, que não carrega o 0,43, declara a faixa
  `n = 6..25` para a razão.
- **Critério de morte (de `tarefa.md`, sem reescrita):** a tarefa falha se a leitura das fontes mostrar
  que a escala 0.43 pi(B)^2 já estava declarada como ajuste em faixa finita (B <= 97) no próprio texto,
  sem pretensão assintótica.
- **O que conta como "o próprio texto".** Os quatro lugares que a OP-877 nomeia:
  `complexidade_np_bacias_crt/RESUMO.md` l.22 e l.37, `primos_gaps/RESUMO.md` l.22 e a célula de C-020
  (`REGISTRY.md:116`, repetida no dossiê `research/evidencias/brain/C-020/evidencia.md`). Os demais
  textos do mesmo dossiê são **vizinhos**: aparecem no §3 porque podem ter declarado a faixa por eles,
  e o veredito diz isso à parte.

## 2. Veredito por texto — os quatro da OP-877

| texto | o que diz (verbatim, conferido) | declara faixa finita? | pretensão assintótica? |
|---|---|---|---|
| `complexidade_np_bacias_crt/RESUMO.md:22` | `**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP \| Validado analiticamente ✅` | não | sim: "escala", "validado analiticamente" |
| `complexidade_np_bacias_crt/RESUMO.md:37` | `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)` | não | sim: alinhamento com um teorema assintótico |
| `primos_gaps/RESUMO.md:22` | `**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) \| Analítico ✅` | não | sim: "Analítico" |
| `REGISTRY.md:116` (célula de C-020) | `Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)` | não | não explícita; cita a escala sem faixa |

**Como "não declara faixa" foi medido** (`verifica-t227.js`, seção C): seis famílias de qualificador
(`B<=97 / B=97 / até B=97`, `faixa / range / intervalo`, `finito / finite`, `ajuste / fit`,
`escala testada / tested`, `n = 6..25`), procuradas numa janela de ±3 linhas em torno de cada linha
com 0,43 e no arquivo inteiro. Resultado: **zero hits na janela, para estas consultas, nos quatro
textos** (denominador: 4 arquivos, 61 + 76 + 286 + 151 linhas lidas pelo script). No arquivo inteiro
há hits que não são qualificador da escala: `B=97` em `complexidade_np_bacias_crt/RESUMO.md:45` e
`primos_gaps/RESUMO.md:52` (a prova de UNSAT de K = 258), e termos de faixa no REGISTRY em linhas de
outros claims (130, 150, 151 e outras). Controles positivos, mesma rotina e mesmos regex: `escala
testada` reencontrado em `resultados_np_cm_transition_2026-05-15.md:69`, `range` e `n = 6..25` em
`draft_artigo_fase1.tex:76`, `testad` no dossiê C-020 — 4 de 4 OK.

**Tentativa de refutar o zero fora do instrumento.** Os dois RESUMO têm 60 e 75 linhas e foram lidos
inteiros [leitura, não comando]: não há declaração em prosa de faixa para o item 0,43. A linha 46 do
RESUMO de complexidade pede *"Escalar B: rodar Grupo D para B=500, B=1000 e mapear K_crit(B)"*, o que
diz que K_crit(B) fora de B = 97 não foi medido, mas não qualifica a linha 22. O 0,43 da célula 116 é
citação do cabeçalho do fonte `np_cm_transition.cpp`, que não está no bundle nem na árvore (ver
dossiê); a saída dele, congelada, aplica a fórmula em B = 5000 (§3).

**O critério de morte não disparou.**

## 3. Textos vizinhos — onde a faixa aparece, e onde não

| texto | o que diz | declara faixa finita para 0,43? |
|---|---|---|
| `draft_artigo_fase1.tex:76` (congelado) | *"The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$"* … *"The ratio has not stabilized to a constant"* | declara a faixa (`n = 6..25`, B de 13 a 97) e diz que a razão **não** é constante, mas **não menciona 0,43** e, na mesma linha, afirma *"confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem"* |
| `LOG_PESQUISA.md` l.5-6 (transcrito em `instrucoes.md` §4, git `329f324e^`) | l.5: dados *"para os limites até B=97"*; l.6: *"se comporta como $K_{crit} \approx 0.43 \cdot \pi(B)^2$, confirmando empiricamente que a transição de fase NP Primorial é quadrática e validando os limites teóricos de Iwaniec"* | não: a faixa está na linha dos dados; a linha do 0,43 tem pretensão ("validando os limites teóricos") |
| `ROADMAP_PROXIMOS_PASSOS.md` l.24 (transcrito, idem) | *"validado analiticamente em alinhamento com a cota do limite de Jacobsthal por Iwaniec (1978)"* | não |
| `resultados_np_cm_transition_2026-05-15.md:72` | *"K_crit ≈ 0.43·π(B)² daria ~192K para B=5000"* | não: **usa** a fórmula fora da faixa |
| `brain/ROADMAP.md:152` | `K~0.43·π²` (diagrama) | não |

O vizinho mais próximo de disparar o critério é o draft, e ele não dispara por duas razões
independentes: não é um dos quatro textos e não carrega o 0,43. O que ele faz é mais forte que o
critério pedia: diz que **não há** constante na faixa.

**Varredura de grafias** (`verifica-t227.js`, seção E, refutação do censo da montagem): `[.,]43` com
qualquer dígito antes, em linha com contexto `K_crit / K~ / K ≈ / π(B)`, sobre os 59 arquivos do bundle
(0 ilegíveis): 22 linhas. Fora de documentos do próprio fluxo (OP-877, RC-T-225, RES-/PROP-T-225, que
citam a escala), sobram exatamente as cinco do legado listadas acima e as duas do dossiê C-020. O
draft não tem nenhuma. Controle positivo: `primos_gaps/RESUMO.md:22` casa os dois padrões.

## 4. As contas que a nota publica

Da tabela `tab:validation` do draft (l.59-68, 10 linhas, conferidas pelo script com `π(B) = n` e
`j = K_crit + 1` em todas):

| B | n = π(B) | K_crit | `K_crit/n²` (razão) |
|---:|---:|---:|---:|
| 13 | 6 | 21 | 0.5833 |
| 17 | 7 | 25 | 0.5102 |
| 19 | 8 | 33 | 0.5156 |
| 23 | 9 | 39 | 0.4815 |
| 29 | 10 | 45 | 0.4500 |
| 31 | 11 | 57 | 0.4711 |
| 43 | 14 | 89 | 0.4541 |
| 47 | 15 | 99 | 0.4400 |
| 71 | 20 | 173 | 0.4325 |
| 97 | 25 | 257 | 0.4112 |

- faixa das razões: [0.4112, 0.5833]; mínimos quadrados `K = c·n²` nas 10 linhas: `c = 0.4246`;
- em B = 97: `0.43 · π(97)² = 0.43 · 625 = 268.75`, contra `K_crit = 257` da tabela do draft (l.68; `j(97#) = 258` citado da OEIS na legenda, l.71 — RC-T-227 A3 diz l.72; o script confere na l.71) — razão `257/625 = 0.4112` (correção de `RC-T-227` A3: a cota inferior `≥ 257` do RESUMO não contradiria 268.75);
- em B = 5000: `π(5000) = 669`, `0.43 · 669² = 192451` — o "~192K" da saída np_cm, B = 5000/97 = 51.5
  vezes o maior B medido;
- ground truth do crivo usado: `π(10⁶) = 78498`, `π(10⁷) = 664579`, ambos conferem.

## 5. Anomalias (reportadas antes de interpretar)

1. **O draft chama de decrescente uma razão que a tabela dele não dá decrescente.** Esperado pela l.76:
   razão monótona de 0.583 a 0.411. Observado: sobe de 0.5102 para 0.5156 (B = 17 → 19) e de 0.4500
   para 0.4711 (B = 29 → 31). Os extremos batem. Distingue erro de texto de erro de dado: conferir os
   K_crit da tabela contra A048670 — é o que o próprio draft diz ter feito (l.50-51), e é objeto de
   `T-226`, não desta. Registrado em `propostas.md`.
2. **O 0,43 não sai de nenhuma leitura natural da tabela.** Não é o valor em B = 97 (0.4112), nem o
   ajuste por mínimos quadrados (0.4246), nem o limite (a razão ainda cai); o ponto mais próximo é
   B = 71 (0.4325). O LOG (l.6) diz que veio da "Consolidação dos dados dos CSVs", que não estão no
   bundle. A origem exata do 0,43 fica **não reconstruída**; isso não muda o veredito, porque a nota
   rebaixa a leitura, não o número.
3. **A atribuição a Iwaniec é contradita pelo manuscrito que a examinou.** O draft (l.178) diz *"The
   quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec"* e cita exatamente a referência
   que 021a lista como [15] (*On the problem of Jacobsthal*, Demonstratio Math. 11, 1978; draft l.203,
   021a l.730). 021a diz que [15] estabeleceu `h(k) ≪ k² log² k` (l.84-85) e que o Teorema 1.1 é que
   alcança a escala quadrática (l.87). [LIDO — excerto: §1–§2 + referências + janelas]; o corpo de
   Iwaniec 1978 não foi lido. Isto sustenta, como atribuição de 021a, o que `RC-T-225` A4 já dizia:
   a "validação analítica" não se apoia no que Iwaniec 1978 provou. Não sustenta ausência de cota
   quadrática anterior a 021: `lean-docs/021.md` l.9 diz *"The earlier quadratic bound is also retained
   as a separate statement"*, e o bundle não diz de que trabalho é esse enunciado (correção de
   `RC-T-227` A1).

## 6. Onde a nota se aplica

Texto pronto, ponto de inserção e entrada de histórico de cada uma em `nota-datada.md`:

1. `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` — bloco de citação datado entre
   a "Classificação proposta" e o `---` do corpo verbatim; `.log.md` entrada 3.
2. `research/linhagens/psq/PSQ-primos-gaps-resumo.md` — idem; `.log.md` entrada 3.
3. `research/evidencias/brain/C-020/evidencia.md` — seção nova antes de `## Limitações`; `.log.md`
   entrada 5.

Nenhuma em `fontes-legadas/` (`FONTES-E-ESCRITA.md` §2: legado é "sem reescrita; apenas
overlay/relacao"). Quem aplica é o `revisor-integrador`, depois da barra §2.5.

## 6-bis. Reentrega após RC-T-227 (2026-10-10)

O veredito do critério não mudou. Mudou o texto da nota: A1 — retirada a frase "antes de 021 não
havia cota quadrática publicada", requalificada como atribuição de 021a §1–§2 [LIDO — excerto], e
confrontada com `lean-docs/021.md` l.9; as três notas declaram que o corpo de Iwaniec 1978 não foi
lido. A2 — o 0,43 passa a "ajuste em dados com B ≤ 97 (LOG_PESQUISA l.5); origem exata não
reconstruída", e "os únicos pares publicados no dossiê" passa a "os pares no bundle congelado de
T-227". A3 — 268,75 contrastado com `K_crit = 257` da tabela do draft (l.68). Bundle reaproveitado
sem alteração. Novos trechos conferidos verbatim pelo script (seção B).

## 7. Limitações

- 021a lido por excerto (o mesmo congelado em T-225), nunca texto completo; toda afirmação sobre 021 é
  condicional à correção do manuscrito (`review: status: unchecked`).
- O qualificador de faixa foi procurado por regex numa janela de ±3 linhas; a leitura integral dos dois
  RESUMO cobre a prosa, mas é leitura, não comando. Para o REGISTRY, só a célula 116 e a janela
  foram examinadas.
- LOG_PESQUISA e ROADMAP_PROXIMOS_PASSOS entram por transcrição de linhas escolhidas na montagem, não
  por arquivo congelado; o LOG tem 12 linhas e as três que importam estão transcritas.
- `K_crit = j(P_k) − 1` é a relação que o draft declara (l.23) e que `RES-T-225` usou; não foi medida
  aqui.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: uma constante ajustada em faixa finita, escrita com "≈" e um selo de validação
analítica que cita um teorema de **cota** (não de assintótica), e propagada para resumos que perdem a
faixa. Frentes candidatas: qualquer resumo do acervo com "≈ c·f(x)" e ✅ "analítico" ao lado de uma
referência de cota. Nenhum caso concreto foi conferido nesta tarefa: o bundle não contém outros RESUMO. Custo real: uma varredura por
`≈ <número> ·` com selo ✅ sobre `fontes-legadas/brain/pesquisas/*/RESUMO.md`, mais leitura de cada
hit. Risco de falsa analogia: alto quando a referência citada for de fato assintótica; a estrutura só
vale onde o teorema citado é cota.
