---
id: RES-T-325
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-325
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# RES-T-325 — rascunho da emenda de C-114 (H1 trocada por (E) e proveniência do `true`) com reexecução de `choleskyOk` em 44 nós reais

**Autoria.** O delta alvo, a árvore, o theta certificado, a Proposição e o rascunho da prova são de **Guilherme Farias Lima**. O agente `sub-cient-u` (papel `agente-cientifico`) montou o bundle, sorteou, reexecutou, recalculou `B` e redigiu a emenda. Nada aqui edita `C-114`, cria `C-NNN`, afirma que a Proposição é teorema ou que a prova está correta (mérito do `revisor-critico`), nem afirma originalidade (`AGENTS.md` §2.1, §2.5, §2.12).

**Estado de execução: `passou`** (só estado de execução, `AGENTS.md` §2.2). O critério de morte da tarefa foi lido assim: (1) nenhum nó reexecutado deu `certificado false` ou Cholesky refeita `false` (**0** de 44); (2) `folga/B ≥ 1` nos dois níveis sobre `m` e `a` reais (mínimo `1.3850e+4` e `1.5248e+4`); (3) refutação pelo `revisor-critico`: **não medido aqui**, aguarda o parecer. **Rigor da execução: R1**; o rigor **proposto** para o dossiê emendado é R3 pela letra, em `evidencia-emenda.md`.

## 0. Hipótese, predição, critério (escritos antes de medir)

- **Hipótese.** Se o `true` de cada nó theta do TSV veio de `choleskyOk`, com `t` e `M` do código e a aritmética do Node, então reexecutar `arvore-c1000-reexecutar.js` (que refaz a Cholesky da `M` devolvida) devolve `certificado true`, Cholesky refeita `true`, `λ` e iterações iguais às do TSV.
- **Predição.** Nos nós sorteados, 100% dos nós não interrompidos dão `true`/`true`.
- **Critério de morte:** o da tarefa (acima). `false` num nó é só gatilho; a interpretação causal fica para a leitura.
- **Rigor pretendido:** R1 de execução.

## 1. A amostra, declarada antes de rodar

`outbox/tabelas/declaracao-amostra.txt`, escrita antes de qualquer sorteio ou reexecução, horário `2026-12-08T15:18:46-03:00` (`date -Iseconds`); semente `325`; script `outbox/codigo/amostrar.js`, que gerou `tabelas/amostra.tsv` (44 nós). A declaração tem um erro de redação ("antes de existir ser executado"); não foi editada depois (pré-registro).

| regra | o que sorteia | nós |
|---|---|---|
| A | os 2 de maior `m` de cada nível (desempate: menor `idx`) | 4 |
| B | 5 dos 8 theta entre as 96 primeiras linhas (código denso) | 5 |
| C | 15 de `a = 113` fora das 96 primeiras | 15 |
| D | 5 de `a = 112` em cada faixa `m` `[1,400]`, `[401,600]`, `[601,700]`, `[701,2000]` | 20 |
| total | `a = 113`: 22; `a = 112`: 22; ambiente denso 5; esparso 39 | **44** |

População: 48438 theta (619 com `a = 113`, 47819 com `a = 112`; `tabelas/amostra.stderr.txt`). Elegíveis em `a = 112` por faixa: `12385`, `20142`, `10335` e `4955` (mesmo arquivo; a faixa `[701,2000]` tem 4955 depois de a regra A tomar 2 nós).

**Coincidência com os 72 já reexecutados em C-114** (`ja72.json`, uniao de `reexecutar-denso`, `reexecutar-novo` e `amostra.tsv` de `T-320`): **7** dos 44 (coluna `ja_em_C114` de `amostra.tsv`; `tabelas/resumo.saida.txt`): `131` e `916` (regra A, nível 113) e os cinco da regra B. Os 8 theta das 96 primeiras linhas já estavam **todos** nos 72, então qualquer sorteio de 5 entre eles repetiria nós. Nós distintos reexecutados, `72 + 44 − 7 = 109` (`0.2250 %` de 48438); **37** novos.

## 2. A reexecução, um nó por linha

Comando por nó: `node arvore-c1000-reexecutar.js <chave>`, cwd `experimentos/` do lab (script não copiado, roda como está), ambiente da época (`DENSO=1 REORT=2 JACOBI=1 ITMAX=1500` para `idx ≤ 96`; `REORT=1 ITMAX=3000` nos demais, cabeçalho do script), 10 processos em paralelo (`codigo/rodar-amostra.js`), teto de parede de 4 h por nó (ninguém estourou). **Uma linha por nó, com chave, `|S|`, `a`, certificado, Cholesky refeita, `λ` contra TSV, iterações contra TSV e tempo:** `outbox/tabelas/reexec.saida.txt` (44 linhas `NO ...`); o cabeçalho traz Node, CPU, `sha256` do script, de `theta-escala.js`, do TSV e do `.clq`.

Resumo (`node codigo/resumir.js tabelas/amostra.tsv tabelas/reexec.saida.txt`, `tabelas/resumo.saida.txt`):

| grupo | nós | certificado `true` | certificado `false` | Cholesky refeita `true` | Cholesky refeita `false` | `λ` igual ao TSV (4 casas) | iterações iguais ao TSV | não concluídos |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| total | 44 | 44 | 0 | 44 | 0 | 44 | 44 | 0 |
| `a = 113` | 22 | 22 | 0 | 22 | 0 | 22 | 22 | 0 |
| `a = 112` | 22 | 22 | 0 | 22 | 0 | 22 | 22 | 0 |
| regra A | 4 | 4 | 0 | 4 | 0 | 4 | 4 | 0 |
| regra B (denso) | 5 | 5 | 0 | 5 | 0 | 5 | 5 | 0 |
| regra C | 15 | 15 | 0 | 15 | 0 | 15 | 15 | 0 |
| regra D | 20 | 20 | 0 | 20 | 0 | 20 | 20 | 0 |

**Resultado:** 44 `true`, 0 `false` (certificado e Cholesky refeita), 0 interrompidos, 0 erros. O gatilho (1) do critério de morte **não disparou**.

**Código fora do git.** `RC-T-324` achado 1(i): `theta-escala.js` tem um commit (2026-12-03 21:02) posterior a retomadas às 20:06 e 20:34. O número de linhas theta anteriores a ele é **tamanho não medido pelo executor**; existe fonte rastreada fora do bundle (`rodada-alvo115-log.txt` na pasta `arvore-c1000/` do lab; `RC-T-325` achado 2: indício por mtime, 106 linhas iniciais, **a confirmar**), que `T-325` não pôde ler. Contar as linhas anteriores a 20:34:40 e gravar no `.meta.md` do TSV segue como oportunidade (`propostas.md`). O `.log` da rodada estar fora de commit (`.gitignore:24`) não diz que o conteúdo dele esteja fora. Pelo `.meta.md` do TSV, as 96 primeiras linhas são "da época do código denso": 8 theta, todos reexecutados (5 de novo agora). **Nenhuma afirmação de identidade de código** é feita para esses nós; reproduzir `λ`, iterações e certificado em 5 de 5 nós densos é compatível com o mesmo caminho numérico, e não prova que o código era o mesmo.

**Ambiente da medição.** Node v26.7.0, Intel Core i5-13420H, 12 processadores lógicos, Windows 10.0.26300 (cabeçalho de `reexec.saida.txt`). Carga de CPU 94 % medida uma vez no meio da execução (`Get-CimInstance Win32_Processor`); depois de terminarem os 44 nós, 38 (medição única, sem processos desta tarefa ativos; carga de outras sessões, não identificada). Tempo de parede por nó em `reexec.saida.txt`; **a máquina não estava quiescente** e CPU somada por processo não foi medida; o tempo é informativo, não denominador (`OP-440`).

## 3. A conta de B sobre o `m` e o `a` reais

`LAB=<lab> node codigo/recalcular-B-tsv.js` (`tabelas/recalcular-B-tsv.saida.txt`), racionais exatos em `BigInt`; **reaplica a fórmula de `B` de `T-324`** (a linha de `eps`, `Y`, `lmax` de `recalcular-B-tsv.js` coincide verbatim com `T-324/outbox/codigo/recalcular-B.js`), que é a do rascunho do lab §2: cobertura dos pares `(a, m)` do TSV real, **não** fórmula independente; `d̂ = fl(−1 + t)`:

| nível | nós theta | pares `(a, m)` | `m` | folga `L − (d̂+1)` | `B` em `m` máximo | `folga/B` mínimo |
|---|--:|--:|---|---|---|---|
| `a = 112` | 47819 | 515 | 253 a 771 | `1.130000e-4` | `7.410742e-9` | `1.5248e+4` (`m = 771`) |
| `a = 113` | 619 | 540 | 269 a 809 | `1.140000e-4` | `8.231095e-9` | `1.3850e+4` (`m = 809`) |

Pares com `folga/B < 1`: **0** nos dois níveis. Reproduz `7.410742e-9` e `8.231095e-9` de `T-324` (`recalcular-B.js`, que não está no bundle; os valores estão em `T-324/outbox/resultado.md` §1). O gatilho (2) do critério de morte **não disparou**. Controle: B é função de `(n, a)` só; usei todos os pares presentes, não só o `m` máximo.

## 4. O que a entrega afirma

1. Em 44 nós theta reais sorteados com regra declarada antes, a reexecução de `choleskyOk` no Node v26.7.0 desta máquina devolveu `true`, a Cholesky refeita `true`, `λ` e iterações iguais ao TSV, 44 de 44; com os 72 anteriores, **109 nós distintos de 48438** (`0.2250 %`).
2. Sobre o `m` e o `a` reais de todos os 48438 nós theta do TSV, `folga/B` mínimo é `1.3850e+4` (`a = 113`) e `1.5248e+4` (`a = 112`); nenhum par com `folga/B < 1`.
3. Uma redação de emenda de `C-114` em que H1 de Higham é trocada por H1-a (Proposição com `Ã` finita) e H1-b (E), com a estrutura de `Ã` e a proveniência do `true` como reforço de H2 (uma condição, uma base: 109 nós), cada uma classificada em `evidencia-emenda.md` como conferida por reexecução, por leitura ou não conferida; o enunciado `ω(C1000.9) ≤ 114` fica inalterado; `tipo_mudanca` proposto: `correcao`.

## 5. O que ficou condicional, ou não foi medido

- **A Proposição** é prova de rascunho, sem parecer de mérito. **Condicional ao `revisor-critico`**: se refutar um passo da Proposição ou da troca, o critério de morte (3) dispara e H1 de Higham volta a ser a condição.
- **(E) para a época da rodada**: só conferida no ambiente de hoje (herdado de `T-324`); TSV e `.meta.md` não registram Node, CPU nem threads.
- **Código da época**: número de linhas anteriores ao commit é tamanho não medido pelo executor (fonte rastreada fora do bundle, a confirmar); identidade de código não afirmada.
- **Reforço de H2 (estrutura de `Ã`)** (`Ã` finita; `M_ii = M_ij = 1`): por leitura de código; `T-325` **não** conferiu a estrutura de `M` nos 44 nós (o script só refaz a Cholesky de `R.M`).
- **Reforço de H2 fora da amostra**: 48329 nós theta não reexecutados. **A amostra não é taxa**: contém de propósito os nós de maior `m` e os 5 do código denso; 44 de 44 e 72 de 72 não estimam a proporção de `true` verdadeiros na população.
- **Underflow/overflow** nos nós reais: não medido.
- **Higham, Rump–Jeannerod 2014**: não lidos; `OP-1066` (`sem_desfecho`) não é tocada. Nada nesta entrega conclui sobre eles.
- Não houve execução da árvore inteira nem mudança de número, escopo ou do enunciado 114.

## 6. Anomalias (`papel` §7)

- **Tempo do código denso:** 5 nós em `7.4855e+6` a `7.5377e+6` ms de parede com 10 processos em paralelo, contra `9.43e+5` a `1.17e+6` ms no TSV (razões `6.47` a `7.94`, `node` sobre `reexec.saida.txt` e `amostra.tsv`). Esperado: tempos próximos ou menores (as reexecuções do lab, isoladas, levaram `4.9e+5` a `5.2e+5` ms `[relato: reexecutar-denso.saida.txt]`). Hipótese (não medida): o caminho denso é limitado por memória e 5 processos densos concorrem. Teste que distingue: reexecutar um nó denso sozinho. Não afeta o resultado de certificado.
- **A regra B repete nós:** os 8 theta das 96 primeiras linhas já estavam todos entre os 72; o sorteio de 5 só podia repetir (declarado antes de ver resultado; a tarefa pedia "nós das 96 primeiras" e não disjunção).
- Nenhum nó deu `false`: não há anomalia de certificado.

## 7. Arquivos e digests

`sha256` dos bytes do disco (LF; 0 CR conferido por `grep -c`), comando `sha256sum codigo/*.js tabelas/* evidencia-emenda.md` a partir de `outbox/`; `resultado.md` e `propostas.md` não entram (este arquivo contém a lista).

| arquivo | sha256 |
|---|---|
| `codigo/amostrar.js` | `aed9c662a081b8e10e18e8d37fc50fd9d5206946113c53ca52df68784810eced` |
| `codigo/recalcular-B-tsv.js` | `bc0341730bbc33d81c0d3937eaee27a3d3af73f3374cbef170b1ec97bc44896e` |
| `codigo/resumir.js` | `2c07d78bdae326cff7008768c35938aad5d7e0e2850cfa7935942fe04c565e6a` |
| `codigo/rodar-amostra.js` | `38777e1c716f790ca24b5d49f4803bf4d90266520a96364051b537cc3867328c` |
| `tabelas/declaracao-amostra.txt` | `eeff66abb6516516cba31076bbd876268438d5095fb7b44d810b05f878d559cb` |
| `tabelas/ja72.json` | `dac000ef9d11a5fe80e2289d05334e76ae8e3b4da970dfef37205467b31869f4` |
| `tabelas/amostra.tsv` | `b055e6b8594398420170563b298673fc160f80a7e1f7557fb7395e49e4caf0ca` |
| `tabelas/amostra.stderr.txt` | `50bfc6cefa90881a8886e1b2aada91859e22c492b7599250d1382a24fe827f56` |
| `tabelas/reexec.saida.txt` | `b64e1091f9b991e679c4c846492c7348e07852c33100034c2f470d5d2ce3e342` |
| `tabelas/resumo.saida.txt` | `578f9f9778462e9a674adc193a66b296015ac2fe67ca08d60c0ff6b5b16f1950` |
| `tabelas/recalcular-B-tsv.saida.txt` | `90c9c14a787d55b5237a2d7abb53904ff8e4a7446c89ec350ea34de8f290a7ff` |
| `evidencia-emenda.md` | `91061ab46c7058f0749e60f5554c40faaecbb835ee45142e63097d73ea2c38df` |

Regenerar (a partir de `outbox/`, `LAB` = pasta do lab): `JA72=tabelas/ja72.json node codigo/amostrar.js > tabelas/amostra.tsv`; `node codigo/rodar-amostra.js tabelas/amostra.tsv tabelas/reexec.saida.txt 10` (cerca de duas horas, por causa dos 5 nós densos); `node codigo/resumir.js tabelas/amostra.tsv tabelas/reexec.saida.txt`; `node codigo/recalcular-B-tsv.js`. O sorteio e o resumo são determinísticos; a reexecução não grava tempo igual.

## 8. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: "um certificado numérico por nó, gravado por um rótulo no TSV, só vale como prova se (i) a função que o devolveu é a que se analisa e (ii) a execução original ocorreu no ambiente que se analisa; isso se mede reexecutando uma amostra estratificada declarada antes, e o que a amostra não cobre se declara". Frentes candidatas: qualquer lab com rodada longa que grava só o rótulo (certificados de SDP, `theta-escala.js` em outros grafos). Custo de testar: o do script de reexecução do lab (aqui, duas horas de parede para 44 nós com 5 densos). Risco de falsa analogia: depende de o rótulo ser determinístico e reproduzível; em rodada com sementes ou concorrência não registrada a reexecução não reproduz.
