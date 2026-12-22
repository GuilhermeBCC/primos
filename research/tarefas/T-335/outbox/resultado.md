---
id: research.tarefas.T-335.outbox.resultado
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-21
atualizado_em: 2026-12-21
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# T-335 — estimador de dois estágios da árvore de C500.9: o gate reprovou no braço que reproduz o regime de C500.9

**Executor:** `sub-wf1221-30`, papel `agente-cientifico` (montou o bundle e executou). **O critério de morte (a) do contrato disparou** e a medição está entregue para o revisor praticar a transição terminal (o papel manda entregar em `resultado_entregue`). **Não há estimativa principal**: C500.9 não foi rodada, como o pré-registro e o contrato mandam. Nada aqui afirma ω(C500.9) ≤ 72, afirma originalidade (`AGENTS.md` §2.12), promove claim ou toca C-114. A faixa de T-332 (82 a 723 h) segue como única medição do relógio.

Ambiente: Node v26.7.0 (`node -v`), 12 núcleos lógicos (`nproc`), 11 workers no gate. `LoadPercentage` (`Get-CimInstance Win32_Processor`) lido em 48, 50, 100, 45 e 43 em instantes diferentes da sessão: **a máquina tinha carga de outros processos o tempo todo**, então tempos absolutos abaixo são parede de uma sessão só (`agente-cientifico.md` §5). CPU somada sobre parede (`node -e`, soma de `custo_ms` do estágio 1 e `ms reais` do estágio 2 dividida pela parede): braço A 6,46 (546289 ms / 84,5 s), braço B 10,89 (18165468 ms / 1668,0 s).

## 0. Hipótese, predição, critério, rigor

- **Hipótese.** Se o topo da árvore é processado exatamente por `processaNo` e cada unidade da fronteira tem a subárvore abaixo estimada por réplicas estratificadas independentes, então a soma topo + Σ médias estima o tamanho de uma árvore enumerável com erro ≤ 10 % e o exato cai no IC95, porque o estimador é não viesado (derivação em `tabelas/preregistro.txt`, não fonte) e enumerar o topo remove a variância entre raízes que matou o estimador de T-334.
- **Predição.** No gate, 22983 nós dentro do IC95 normal e |erro relativo| ≤ 0,10, nos dois braços.
- **Critério de morte** (do contrato, copiado): o estimador erra o exato de 22983 nós por mais de 10 % ou o deixa fora do IC95 com orçamento de parede igual ao de T-334 (2550 s em 11 workers); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 %.
- **Rigor pretendido:** R1.
- **Pré-registro:** `tabelas/preregistro.txt`, gravado antes de qualquer réplica contada do gate. O gate tem **dois braços, os dois obrigatórios**, definição minha, escrita antes da rodada: braço A (TETO 500, unidades profundas) e braço B (TETO 100, unidades = as raízes, o regime que C500.9 usaria). Declaro que essa exigência dupla é mais estrita que o contrato literal (que fixa só o grafo e o exato); com só o braço A o gate teria passado.

## 1. Código e proveniência

- `codigo/theta-escala.js`: cópia de `theta-escala.js` de T-334; `diff` mostra só a linha 2 (o `id`); `sha256` (LF, 0 CR por `grep -c`) `c4ccc3fdc1a679f4cfcdaaf54407f856a43af2882210e8fbf18a5757d30f37c3`, original `f2998b8025169495cc5487699896923ff8b0c2ed0b7aa78945df297560efe73f`.
- `codigo/estrat2.js` (`sha256` `e09a3222fc5fe3b5249486e39bfb73370b0aee61f104a004b1f8a0c020046f96`, a versão rodada nos dois braços, `tabelas/estrat2-sha256-rodada.txt`): `processaNo` verbatim; `node codigo/conferir-copia.js` imprime `processaNo ... IGUAIS true` contra `estrat.js` de T-334 e contra `arvore-c500.js` de T-332 (586 chars nos três), `gerarAleatorio` e `preparar` IGUAIS true contra T-334 (a referência de T-332 não as declara no formato do extrator: não auditada). `conferir-copia.js` `sha256` final `bc78b8445ae4630861edf5ee71b1f716153424a0cd0fd4d8b3eff3a04af54cff` (a versão do pré-registro, `88cc0bcd...3a3a`, só foi embrulhada em função exportada `conferir()` para cumprir a porta `CODIGO_SEM_INTERFACE` de `tarefas.js`; mesma saída, conferida depois). `codigo/diag-gate.js` `sha256` `d99ffff3e9a000423cd721a412050cab8d384f5631a273f14d4b28e4d4cb9de0`; rodado de novo depois do embrulho, a saída é idêntica a `tabelas/diag-gate.saida.txt` (`diff`).
- Tudo o que o gerador do grafo precisou (`gerarAleatorio`) estava no bundle desta vez; o exato foi reproduzido por `node estrat2.js enumerar-aleatorio 120 0.9 20261221 33`: 22983 nós, theta 108, falhou 1883, grande 90, dsatur 870, livre 20032, `custo_ms` 77273, parede 18,1 s (igual a T-334 em contagem e composição).
- Erros de processo meus, declarados. (a) Montagem: o primeiro `build` falhou com `CONTEXT_UNRESOLVED` por dependência estática (`conferir-copia.js` de T-334 requer o extrator pelo caminho do bundle de T-334); movi o arquivo para `Exclusões` e escrevi o meu. (b) Interrompi com `Stop-Process` (PID 10324, processo que eu mesmo lancei) um piloto de C500.9 com RU 1 aos 720 s, 27 de 140 réplicas; o programa só grava o TSV no fim, então nada foi salvo e nada foi usado; o motivo foi liberar a CPU para o gate, cujo orçamento é de parede.

## 2. Estágio 1 e unidades (de `gate-A.saida.txt` e `gate-B.saida.txt`)

| braço | TETO | níveis exatos | nós exatos do topo | unidades | RU | réplicas | semente |
|---|---|---|---|---|---|---|---|
| A | 500 | 10 (0 a 9) | 2636 | 23 | 2000 | 46000 | 20261221 |
| B | 100 | 1 (só o 0) | 120 | 3 (as raízes `falhou`) | 500 | 1500 | 20261222 |

Dois fatos da enumeração exata, vistos antes do pré-registro e declarados nele: o maior nível da árvore do gate tem 1350 nós e a fronteira seguinte nunca passa de 1350, então **qualquer TETO ≥ 1350 enumera a árvore inteira e torna o gate vácuo**; e a árvore é estreita e funda (35 níveis, de 120 a 1350 nós por nível).

## 3. Gate

**Braço A** (`node estrat2.js estimar-aleatorio 120 0.9 20261221 33 500 2000 20261221 tabelas/gate-A.tsv`, `tabelas/gate-A.saida.txt`, parede 84,5 s): estimativa 22952,2 nós, ep 777,9, IC95 normal [21427,5; 24476,9], bootstrap [21420, 24490] (da saída, em notação científica `2.142e+4`, `2.449e+4`), meia largura relativa 0,0664, **erro relativo −0,0013**, exato dentro do IC95 normal e do bootstrap. **Passa.** (`node -e`: (22952,2 − 22983)/22983 = −0,0013.)

**Braço B** (`node estrat2.js estimar-aleatorio 120 0.9 20261221 33 100 500 20261222 tabelas/gate-B.tsv`, `tabelas/gate-B.saida.txt`, parede 1668,0 s, dentro dos 2550 s): estimativa 1789,76 nós, ep 534,4, IC95 normal [742,3; 2837], bootstrap [982,5; 3068], meia largura relativa 0,5853, **erro relativo −0,9221**, exato fora do IC95 normal e do bootstrap. **Reprova.**

Pela regra pré-registrada (os dois braços têm de passar), **o gate reprova e o critério de morte (a) dispara; número medido: −0,9221 no braço B**. Não há estimativa principal.

Diagnóstico das réplicas (`node codigo/diag-gate.js tabelas/gate-A.tsv tabelas/gate-B.tsv`, `tabelas/diag-gate.saida.txt`): no braço B as unidades u0 e u2 dão sempre 97 e 92 nós (determinísticas, `p99` = `max` = mediana), e **toda a variância está na unidade u1** (fração 1,0000 da variância): média amostral 1480,8, mediana 175, `p99` 24127, máximo 238957, `max/média` 161,4, 7,6 % das réplicas com mais de 1000 nós. Se u0 e u2 valem 97 e 92 e o resto da árvore é 22983 − 120 − 97 − 92 = 22674 (`node -e`), a média verdadeira de u1 é 22674 e a amostral é 15,3 vezes menor (`node -e`): **a cauda que carrega a massa não foi amostrada em 500 réplicas**. No braço A a mesma cauda existe (nas oito unidades de maior média, medianas de 27 a 106 por réplica contra médias de 997,1 a 1925,6; `max/média` até 178,8), mas com 2000 réplicas por unidade e 23 unidades ela aparece o bastante para o IC cobrir.

## 4. O que a morte diz e não diz

- **Diz:** o estimador de dois estágios funciona quando as unidades estão fundas na árvore (braço A, erro −0,13 %, meia largura 6,6 %) e **falha quando as unidades são as raízes** (braço B, erro −92,2 %), com a mesma réplica de T-334 por baixo. Enumerar o topo removeu a variância entre raízes, como previsto, mas a variância dentro da subárvore de uma raiz `falhou` continua de cauda pesada: a mesma doença de T-334, agora dentro de uma unidade. Isto é leitura de **um** grafo (G(120;0,9)), duas configurações.
- **Não diz:** nada sobre o custo de C500.9. Em C500.9 o estágio 1 só processa o nível 0 (500 nós; fronteira seguinte de 53192 filhos > TETO 500, medido no piloto de custo por `node estrat2.js topo 500`: theta 196, falhou 0, grande 140, dsatur 89, livre 75, 140 unidades), ou seja, C500.9 estaria no regime do braço B, que reprovou. Não afirma que nenhum TETO ≥ 1 serve: não testei TETO intermediário nem enumeração do nível 1 de C500.9 (53192 nós, custo não medido), porque o pré-registro fixa os dois braços e não os ajusto depois de ver o resultado.
- A faixa 82 a 723 h de T-332 segue sem medida alternativa, e o prazo de 2027-01-31 do lab depende dela. A alternativa que já existe é a rodada em profundidade com retomada por TSV (OP-1098), que mede o relógio rodando a árvore.
- Critério (b) (meia largura de C500.9 > 50 %): não avaliado, porque não houve estimativa.

## 5. Anomalia

No braço B a meia largura relativa do IC95 normal (0,5853) é pequena perto do erro (−0,9221): o intervalo é estreito **em torno do número errado**, porque o `ep` vem de réplicas que não viram a cauda. Um IC95 que cobre o exato não é prova de que o estimador mede: o braço A cobre porque amostrou a cauda, o B não. O teste que separa viés de variância é o braço A (mesmo código, mesma réplica, exato dentro do IC com 46000 réplicas), que sugere ausência de viés, e é leitura de um grafo, não prova.

Também: o custo estimado (`custo_ms` 1,90234e5 no B, 1,69976e5 no A) é maior que o `custo_ms` exato de 77273 da enumeração (18,1 s de parede), e o estágio 1 sozinho custou 99942 ms no B e 167908 ms no A. A diferença vem de carga da máquina (LoadPercentage entre 43 e 100) e não de erro do estimador; o gate é só de tamanho, e o custo não decide nada aqui.

## 6. Transferência

**Sim.** Estrutura abstrata: estimar o tamanho de uma árvore de busca quando a massa mora em poucos ramos raros e caros de decidir; a enumeração exata do topo ajuda só até onde as unidades remanescentes ainda têm cauda amostrável com o orçamento disponível. Frentes candidatas: projeção de tempo de busca exaustiva em qualquer lab com certificado caro por nó (clique, SAT). Custo de testar: um gate enumerável por frente e dois braços com unidades em profundidades distintas, minutos. Risco de falsa analogia: o grafo do gate é estreito e fundo, e C500.9 é largo e raso nos primeiros níveis; o braço A passa justamente porque a subárvore das unidades é estreita.

## 7. Propostas

`outbox/propostas.md`.

[relato: todo número deste documento com vírgula decimal foi transcrito, com a vírgula no lugar do ponto, da saída de um comando nomeado na própria seção (`gate-A.saida.txt`, `gate-B.saida.txt`, `diag-gate.saida.txt`, `node -e` citado, `conferir-copia.js`, `preregistro.txt`); os números do exato (22983 e composição) e do contrato vêm do bundle (T-334) e foram reproduzidos por `enumerar-aleatorio`. Nenhum foi derivado de cabeça.]
