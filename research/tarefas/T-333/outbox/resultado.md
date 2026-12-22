---
id: research.tarefas.T-333.outbox.resultado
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

# T-333 — sondas de Knuth sobre a árvore de C500.9 (alvo 73): o gate (c) reprovou o estimador

**Executor:** `sub-wf1221-26`, papel `agente-cientifico` (montou o bundle e executou). **Estado de execução:** `falhou` por critério de morte (c), pré-registrado e lido do contrato. **Não há estimativa principal**: o pré-registro (`outbox/tabelas/preregistro.txt`) manda parar no gate, e a estimativa de 20000 sondas sobre C500.9 **não foi rodada**. Nada aqui afirma ω(C500.9) ≤ 72, afirma originalidade (`AGENTS.md` §2.12), promove claim ou toca C-114. O critério (a) (limite superior do relógio contra 400 h) e o critério (b) **ficam não medidos**.

Ambiente: Node (`node` do `PATH`), 12 núcleos lógicos (`nproc`), 11 workers. `LoadPercentage` lido por `Get-CimInstance Win32_Processor` antes das sondas: 64 (primeira leitura) e 39 (segunda); outras sessões usam a máquina. A instância de C500.9 não chegou a ser lida pelas sondas.

## 0. Hipótese, predição, critério, rigor

- **Hipótese.** Se o estimador de sonda simples de Knuth, com as decisões reais de nó (`processaNo`), é aplicado à árvore primeiro-vértice, então a média de 20000 sondas estima o tamanho e o custo da árvore com meia largura de IC95 abaixo de 50 % da média, porque o estimador é não viesado.
- **Predição.** No gate (grafo enumerável), o valor exato cai dentro do IC95 e o erro relativo da média é ≤ 10 %.
- **Critério de morte** (do contrato, copiado): (a) limite superior do IC95 do relógio em 11 workers > 400 h; (b) meia largura relativa do IC95 do tamanho > 50 % com 20000 sondas; (c) o estimador num exemplo enumerável erra o tamanho conhecido por mais de 10 % ou deixa o exato fora do IC95.
- **Rigor pretendido:** R1.
- **Pré-registro.** `tabelas/preregistro.txt`, gravado antes das sondas do gate (`date -u` impresso na primeira linha). Declara o que já existia: enumerações exatas exploratórias de G(120; 0,9) para escolher o `aRaiz` do gate (34 e 33, e tentativas interrompidas por tempo com 22, 24, 26, 31, 32), e que nenhuma sonda de Knuth havia sido rodada.

## 1. Código e cópias

- `codigo/theta-escala.js`: cópia de `bundle/.../T-332/outbox/codigo/theta-escala.js`; `diff` mostra **só a linha 2** (o `id` do cabeçalho, de `t-332` para `t-333`, para não duplicar `id`). `sha256` da cópia (bytes LF, 0 CR por `grep -c`): `9cbedaba0884a08286065cce25259a6fe944559a425d9d795e7b38458d81801d`; o original: `922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50`.
- `codigo/sonda.js` (`sha256` da versao RODADA `ea5dfc8f12eb8e099eceafb01af56666a3b900c7853608e988d22cbb1e822258`, a do pre-registro; **errata:** a porta de entrega exigiu que o artefato exporte interface, e eu acrescentei duas linhas, `else if (require.main === module) principal();` e `module.exports`, sem tocar a logica; sha256 final `ef23912af3e0fc7d02d23d3f30f52ff5dfbf223bdbde1dc9775e530530cf87d0`, e a enumeracao exata de aRaiz 34 foi reconferida com o arquivo final: 26868 nos, o mesmo valor; `conferir-copia.js` ganhou uma funcao `conferir` e `module.exports`, sha256 `67923bb0090057c0b5b184b0de8d4546f67bc8f61af8145fa093d05541c0d062`): `processaNo` é cópia de `arvore-c500.js` de T-332; `codigo/conferir-copia.js` usa o extrator canônico (`extrair-declaracao-js.js`) e imprime `processaNo original 586 chars | copia 586 chars | IGUAIS true`.
- **Erro da montagem, declarado.** `c500-amostra-custo.js` de T-332 **não entrou no bundle** (a linha do manifesto continha `|S|` na finalidade e quebrou a coluna); a tarefa não o usou. E a linha de `Exclusões` do manifesto de montagem diz que `theta-escala.js` do lab ficou de fora, mas ele **está** no bundle (`bundle/arquivos/research/labs/clique-maximo-espacos/experimentos/theta-escala.js`, exigido por `arvore-c1000-conferir.js`). Exceção de texto no manifesto; o bundle é o que vale.

## 2. Gate (c): G(120; 0,9), `aRaiz` 33

Grafo: `gerarAleatorio(120, 0.9, 20261221)`, imprimido `n 120 arestas 6415 densidade 0.8985`. Constantes: `EST0=0 EST1=0` (theta tentado em todo nó que o dsatur não corta, para o gate exercitar theta e `falhou`), `ITMAX 3000 R 40 K 140 MARGEM 0.5`.

**Exato** (`node sonda.js enumerar-aleatorio 120 0.9 20261221 33`, `tabelas/gate-enumeracao.saida.txt`): **22983 nós** (theta 108, falhou 1883, grande 90, dsatur 870, livre 20032), custo 140560 ms.

**Sondas** (`node sonda.js sondar-aleatorio 120 0.9 20261221 33 1 20000`, `tabelas/gate-sondas.saida.txt`, 20000 sondas, parede 2909,2 s):

| quantidade | valor |
|---|---|
| média de nós (estimador) | 812,340 |
| IC95 normal | [542,7; 1082] |
| IC95 bootstrap (diagnóstico) | [563,3; 1127] |
| exato | 22983 |
| erro relativo da média (`node -e`, (812,340 − 22983)/22983) | **−0,9647** |
| mediana de nós por sonda / p99 / máximo | 120 / 11400 / 925080 |
| meia largura relativa do IC95 normal | 0,3319 |

**O exato está fora do IC95 e o erro é de −96 %: o gate (c) reprova. A tarefa morre por (c), número medido: −0,9647.** Dois fatos que a leitura do IC engana: a meia largura relativa de 33 % **passaria** o critério (b) se lido sozinho, e é falsa precisão (o erro real é de 96 %); e o desvio-padrão amostral subestima a variância porque a contribuição dominante vem de caminhos que 20000 sondas quase não visitam.

**Ressalva de execução (declarada).** Por engano meu o gate de sondas rodou **duas vezes ao mesmo tempo** (dois `node` com a mesma linha de comando, `CreationDate` 17:57:50 e 17:58:20 em `Get-CimInstance Win32_Process`), escrevendo no mesmo arquivo; o arquivo ficou intercalado, e a saída final lida é a do processo cujo relatório completo está no fim do arquivo. As sondas são determinísticas por índice e semente, então a **contagem de nós** não depende da concorrência; o **custo em ms** do gate está inflado (duas vezes 11 workers) e **não foi usado**: o custo exato 140560 ms contra 437342 ms estimado não é comparação válida. A rodada exata de 22983 nós foi repetida duas vezes (111990 ms antes do pré-registro, 140560 ms depois, um por vez): o custo varia 25 % só entre repetições, carga de outras sessões.

## 3. Diagnóstico pós-gate (não pré-registrado, não decide nada)

Para separar *estimador com defeito* de *estimador não viesado de variância enorme*, rodei o mesmo código num caso em que nenhum nó vai ao theta (`EST0=41.77 EST1=0.0925`, `aRaiz 34`, `tabelas/diagnostico-a34.saida.txt`): exato 26868 nós; sondas com semente 1 e 20000 sondas: **23476** (IC95 [21700; 25250], erro −12,62 %, que também reprovaria o corte de 10 %); semente 2 e **400000** sondas: **27729** (IC95 [26080; 29370], contém 26868, erro +3,21 %). Leitura: o código parece não viesado (a média converge para o exato) e o defeito é a **cauda**: a maior sonda sozinha chega a 66136440 nós e o máximo sobre a média chega a 2385. Isto é **leitura de uma instância**, não prova de que o estimador não tem viés em C500.9.

## 4. O que a morte por (c) diz e não diz

- **Diz:** a sonda simples de Knuth, com 20000 sondas e este desenho de `processaNo` (que ramifica em `grande` e `falhou`), não estima o tamanho da árvore de um grafo aleatório de 120 vértices e densidade 0,9 com `aRaiz 33`, o exemplo que o próprio contrato nomeia. Segundo o contrato, qualquer estimativa de tamanho/custo de C500.9 obtida por este estimador **não tem validade**, e foi por isso que não foi rodada.
- **Não diz:** nada sobre o custo real de C500.9 ≤ 72. A projeção de T-332 (82,1 h a 723 h) continua sendo a única medição, e continua cruzando 400 h. O prazo de 2027-01-31 do lab continua pendurado nela. A estrutura do gate (o grafo de 120 vértices tem 8,2 % de nós `falhou`, com leque de dezenas) pode diferir da de C500.9 (pelo piloto de T-332, 140 nós `grande` no nível a=71), então a falha do gate **não prova** que a sonda falharia em C500.9; prova que o gate pedido pelo contrato não passa.

## 5. Anomalia

Mediana de nós por sonda = 120 = número de raízes: pelo menos metade das sondas termina na raiz (nó que sai de imediato); o p99 é 11400 e o máximo 925080. A contribuição dominante vem, portanto, de uma pequena fração de sondas que descem (a fração exata não foi medida: o gate não gravou TSV por sonda). O teste que distingue bug de fenômeno foi o §3: a convergência para o exato com 400000 sondas.

## 6. Transferência

**Sim.** Estrutura abstrata: estimativa de tamanho de árvore de busca com poda não uniforme por amostragem de caminho único (Knuth), cuja variância cresce com o leque dos nós que não saem. Frentes candidatas: qualquer lab que projete tempo de busca exaustiva (clique, SAT). Custo de testar: um gate enumerável por frente, minutos. Risco de falsa analogia: a cauda depende do leque e da razão folhas/ramificações de cada árvore; o gate de uma árvore não valida a de outra.

## 7. Propostas

`outbox/propostas.md`: tarefa de estimativa por sonda estratificada (por `a` e por faixa de |S| do nó, ou importância pelo |S|), com o mesmo gate; e a observação de que a contagem T-332 por interpolação de 9 pontos e a sonda divergem em tipo de erro.
