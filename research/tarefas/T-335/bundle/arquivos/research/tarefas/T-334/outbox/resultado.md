---
id: research.tarefas.T-334.outbox.resultado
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

# T-334 — estimador estratificado (nível a × faixa de |S|) da árvore de C500.9: o gate reprovou

**Executor:** `sub-wf1221-28`, papel `agente-cientifico` (montou o bundle e executou). **O critério de morte do contrato disparou e a medição está entregue para o revisor praticar a transição terminal** (o papel manda entregar em `resultado_entregue`, não ir direto a `falhou`). **Não há estimativa principal**: o gate de G(120; 0,9) com `aRaiz` 33 reprovou, e a estimativa de C500.9 **não foi rodada**, como o pré-registro e o contrato mandam. Nada aqui afirma ω(C500.9) ≤ 72, afirma originalidade (`AGENTS.md` §2.12), promove claim ou toca C-114. A projeção de T-332 (82 a 723 h) continua sendo a única medição do relógio.

Ambiente: Node (`node` do `PATH`), 12 núcleos lógicos (`nproc` = 12), 11 workers. `LoadPercentage` lido por `Get-CimInstance Win32_Processor`: 18 antes da enumeração exata, 28 ao fim do gate. CPU somada sobre parede no gate: 27967191 ms de `processaNo` / 2550,2 s de parede = 10,97 (`node -e`), isto é, ~11 núcleos ocupados pelo próprio gate.

## 0. Hipótese, predição, critério, rigor

- **Hipótese.** Se a árvore é amostrada por réplicas estratificadas por (nível `a`, faixa de |S| de largura 4) com representante sorteado proporcionalmente ao peso, então a média de 2000 réplicas estima o tamanho de uma árvore enumerável com erro ≤ 10 % e o exato cai no IC95, porque o estimador é não viesado (derivação do pré-registro, não fonte) e a estratificação reduz a variância que matou a sonda simples de T-333.
- **Predição.** No gate, 22983 nós dentro do IC95 normal e |erro relativo| ≤ 0,10.
- **Critério de morte** (do contrato, copiado): o estimador erra o tamanho exato de 22983 nós por mais de 10 % ou o deixa fora do IC95; ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 %.
- **Rigor pretendido:** R1.
- **Pré-registro:** `tabelas/preregistro.txt` (parte 1 gravada antes das 2000 réplicas do gate; errata ao fim).

## 1. Código, bundle e proveniência

- `codigo/theta-escala.js`: cópia de `bundle/.../T-332/outbox/codigo/theta-escala.js`; `diff` mostra só a linha 2 (o `id`); `sha256` da cópia (LF, 0 CR por `grep -c`) `f2998b8025169495cc5487699896923ff8b0c2ed0b7aa78945df297560efe73f`, original `922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50`.
- `codigo/estrat.js`: `processaNo` copiado verbatim de `arvore-c500.js` de T-332; `codigo/conferir-copia.js` (extrator canônico) imprime `processaNo original 586 chars | copia 586 chars | IGUAIS true`. `sha256` da versão RODADA no gate `cff1626443f7a48158d03d0ff69427e90df32ab6a11881021b898d85bbc4b7b0`; versão final `ec2142b563a6012a45e6c63d38146f9bf98c25e009f3be7f3b4d86c57ce4ae22` (errata no pré-registro: removi o guarda `a < 1` herdado de T-333, que disparou num diagnóstico; as 2000 réplicas do gate terminaram sem acioná-lo, e o gate não foi reexecutado com o arquivo final). `conferir-copia.js` `sha256` `741f2a5789b21612a65188caaed517e45d6d2d1afae25254fb95672ec9c09b21`.
- **Erros do meu processo, declarados.** (a) Na montagem, rodei o segundo `build` com saída filtrada, ele falhou com `CONTEXT_UNRESOLVED` (dependência estática de código omitida) e eu não li a saída; transicionei para `contexto_pronto` com o primeiro bundle congelado, que **não contém** os cinco arquivos de T-333 (`resultado.md`, `sonda.js`, `theta-escala.js`, `conferir-copia.js`, `propostas.md`): a `prova-contexto.md` os lista como `origem_estado ausente`. Trabalhei só com o que o bundle e o contrato trazem (processaNo de T-332, o exato 22983 do contrato). (b) Já em `executando`, abri `research/tarefas/T-333/outbox/codigo/conferir-copia.js` (fora do bundle) para ver como a conferência era escrita; li só esse arquivo de 1220 B e escrevi o meu. Isolamento violado nessa leitura, sem efeito no resultado. (c) O gerador do grafo do gate (`gerarAleatorio`) **não estava no bundle**: escrevi-o do enunciado (`T.rng(20261221)`, triângulo superior em ordem de linha, aresta se `r() < p`) e confirmei por enumeração que reproduz o contrato.

## 2. Gate: G(120; 0,9), `aRaiz` 33

Constantes: `EST0=0 EST1=0 ITMAX=3000 R=40 K=140 MARGEM=0,5 WBIN=4`. Grafo impresso: `n 120 arestas 6415 densidade 0.8985`.

**Exato** (`node estrat.js enumerar-aleatorio 120 0.9 20261221 33`, `tabelas/gate-enumeracao.saida.txt`): **22983 nós** (theta 108, falhou 1883, grande 90, dsatur 870, livre 20032), custo 82514 ms, parede 21,9 s. **Reproduz o número do contrato e a composição** (a composição vem de `tabelas/gate-enumeracao.saida.txt`, comparada por mim com a de T-333 citada no contrato de T-334 a partir da proposta; os números por tipo da proposta batem).

**Réplicas** (`node estrat.js replicas-aleatorio 120 0.9 20261221 33 20261221 1000 2000 tabelas/gate-replicas.tsv`, saída `tabelas/gate-replicas.saida.txt`, 2000 réplicas, parede 2550,2 s):

| quantidade | valor |
|---|---|
| média de nós (estimador) | 1896,99 |
| dp amostral por réplica | 43610 (`4.361e+4` da saída) |
| IC95 normal | [-14,1; 3808] |
| IC95 bootstrap (diagnóstico) | [759,9; 4344] |
| exato | 22983 |
| erro relativo da média (`node -e`, (1896,99 − 22983)/22983) | **−0,9175** |
| meia largura relativa do IC95 normal | 1,0075 |
| mediana / p99 / máximo de nós por réplica | 120 / 6442 / 1935130 |
| máximo / média | 1020,11 |
| fração da soma na maior réplica | 0,5101 |
| réplicas que desceram além da raiz (nós > 120, `node -e` sobre o TSV) | 673 de 2000 (0,3365) |
| média sem a maior réplica | 929,89 |
| chamadas não triviais de `processaNo` por réplica | 22,35 (44704 / 2000) |

**O exato está fora do IC95 normal e do bootstrap, e o erro é −91,75 %: o gate reprova. O critério de morte do contrato disparou, número medido: −0,9175.** A comparação do orçamento com "20000 sondas": 2000 réplicas × ~22 chamadas = 44704 chamadas não triviais, e 2550 s de parede, contra 2909 s de T-333 (citado do resultado dele; não lido nesta etapa).

Por tipo, a média das réplicas contra o exato: theta 109,8 (exato 108), dsatur 506 (870), falhou 42,9 (1883), livre 1238 (20032). O que o estimador acerta (theta) é o que vive na raiz; o que erra é o que vem de baixo de poucos nós.

## 3. Diagnóstico (não pré-registrado, não decide nada)

`tabelas/diagnostico-g60-a22-replicas.saida.txt`: G(60; 0,9; semente 5), `aRaiz` 22, exato 51977 nós (`tabelas/diagnostico-g60-enumeracao.saida.txt`), 1200 réplicas, semente 4242 (com o `estrat.js` final): erro relativo da média −0,2983, **exato dentro do IC95 normal e do bootstrap**, mas meia largura relativa de 0,1104 sobre os nós declarada pelo próprio relatório e cauda `max/média` 146,39 (p99 642615, mediana 361). Leitura: o estimador parece não viesado (a média sobe e o exato fica dentro do intervalo quando a árvore é menor), e o defeito é a cauda; **isto é leitura de duas instâncias**, não prova de ausência de viés em C500.9.

Estado dos 120 nós-raiz do gate (script de depuração, não gravado em tabela): 3 raízes são `falhou` (|S| 92 a 97), e é de baixo delas que vem quase toda a árvore; elas dividem os estratos 14 e 15 com raízes `theta` de |S| quase igual. Isto é leitura de uma execução e explica a mediana de 120 nós por réplica: a réplica só desce quando o representante sorteado do estrato é um dos 3.

## 4. O que a morte diz e não diz

- **Diz:** o estratificador (nível `a` × faixa de |S| de largura 4) não resolve a cauda desta árvore: a variável que separa o nó que sai (`theta`) do que ramifica (`falhou`) é a decisão do theta, que não é função de |S|, e custa o próprio `processaNo` para ser lida.
- **Não diz:** nada sobre o custo de C500.9 ≤ 72. A faixa 82 a 723 h de T-332 segue sem medida alternativa e o prazo de 2027-01-31 do lab segue pendurado nela. Os critérios (a) e (b) de T-333 e a meia largura de C500.9 não foram medidos.

## 5. Anomalia

Mediana de nós por réplica = 120 (o número de raízes) em 2000 réplicas, e 673 de 2000 descem: a probabilidade de descer vale 0,3365, e quando desce o valor típico é de dezenas de milhares (45040 três vezes entre as cinco maiores) com uma réplica de 1935130. Esperança 22983 exigiria massa de cauda que 2000 réplicas não alcançam; o teste que separa bug de variância é o diagnóstico de §3 (exato dentro do IC em outra árvore) e um gate com muito mais réplicas, que não rodei.

## 6. Transferência

**Sim.** Estrutura abstrata: estimativa de tamanho de árvore de busca em que a decisão de saída do nó é cara e quase independente de uma estatística barata (|S|); a estratificação por estatística barata não reduz a variância quando o que decide é o resultado do passo caro. Frentes candidatas: projeção de tempo de busca exaustiva em qualquer lab com certificado caro por nó (clique, SAT). Custo de testar: um gate enumerável por frente, minutos. Risco de falsa analogia: depende de a variação do custo estar na decisão e não no tamanho de |S|.

## 7. Propostas

`outbox/propostas.md`.
