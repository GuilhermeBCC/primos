---
id: research.tarefas.T-332.outbox.resultado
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

# T-332 — árvore primeiro-vértice com theta certificado em C500.9, alvo ω ≤ 72: medição do critério (a) e piloto de 25 minutos

**Executor:** `sub-wf1221-15`, papel `agente-cientifico` (montou o bundle e executou). **Estado de execução:**
`inconclusivo`. O critério de morte (a) foi medido e fica **indeterminado**: a projeção vai de 82.1 h a 723 h conforme o desenho do custo e a
margem DELTA, e a faixa cruza 400 h (§5, §6); os critérios (b) e (c) **não foram medidos**, porque a rodada completa não foi executada (§6). Nada aqui afirma que ω(C500.9) ≤ 72, afirma originalidade
(`AGENTS.md` §2.12), promove claim ou toca C-114. O teto de C500.9 continua 73 (Krpan e Povh, arXiv:2607.11726 §9.2,
`[LIDO — texto completo]` por `literatura-krpan-povh-2026-11-24.md`, no bundle).

Ambiente: Node v26.7.0; CPU i5-13420H, 8 núcleos físicos e 12 lógicos, `LoadPercentage` 12 no início
(`Get-CimInstance Win32_Processor`). Comandos rodaram de `outbox/codigo/`. A instância é
`bundle/arquivos/fontes/fontes-t332/C500.9.clq` (`sha256sum`: `333fd5b53f980fdf531c653d81fc31315cc8e0161ab6914010e869a561926cd0`,
igual ao `alvo_sha256` do sidecar). Digests de artefatos textuais novos são sobre bytes LF (nenhum arquivo tem `\r`).

## 0. Definição, hipótese, predição, critério

- **Definição.** Árvore primeiro-vértice de `arvore-c1000-2026-12-03.md` §2: ordem de degenerescência; nó de vértice
  (N⁺(v), a = 71); nó que não sai ramifica em S_w = {x ∈ S depois de w, adjacente a w} com a − 1; sai se |S| ≤ a, ou
  dsatur ≤ a, ou theta certificado com λ_max < a + 1.
- **Hipótese.** Se a árvore de C500.9 com alvo 73 custa menos de 400 h de relógio em 11 workers, vale tentar a rodada;
  porque o theta de N⁺ de vértices de C500.9 é pequeno o bastante para fechar em tamanhos moderados.
- **Predição.** A contagem sem theta, com custo medido por nó, projeta menos de 400 h.
- **Critério de morte** (o da tarefa, copiado): (a) projeção acima de 400 h; (b) 72 h de rodada sem fechar; (c) nó
  certificado que falha na conferência estrutural ou na reexecução. Qualquer um mata a tarefa.
- **Rigor pretendido:** R1.
- **O que não foi escrito antes de medir (declaração).** Não gravei um pré-registro separado das constantes EST0/EST1 antes
  da calibração. A ordem real foi: `medir` com as constantes de C1000.9 (§2), calibração do theta por tamanho (§3), escolha de
  EST0/EST1 por reta pelos pontos 240 e 360 da calibração, contagem, amostra de custo, piloto. As constantes só decidem o que
  **tentar**; nenhuma entra em certificado (como em `arvore-c1000.js`).

## 1. Instância (ground truth antes de interpretar)

Comando: `node c500-contar.js` (primeira linha de `tabelas/contar-delta0.saida.txt`): `n 500, arestas 112332, densidade 0.9005`.
Bate com a Tabela da `fronteira.md` §1 (500 vértices, 112332 arestas, densidade 0.9005, relato do lab; aqui conferido por
contagem no arquivo congelado).

**Calibração contra C1000.9: não possível no bundle.** O arquivo de C1000.9 e o TSV de 75314 nós não estão no bundle (decisão
da montagem, `prova-contexto.md`). Em vez disso, o piloto (§5) reencontra, em C500.9, as contagens que a enumeração (§4) prevê
no nível de vértice: previsto a=71 `livre 75 dsatur 96 theta 189 ramifica 140`; piloto, linhas `a=71` de `tabelas/piloto-analise.saida.txt`
(livre 75, dsatur 58, theta 196, grande 140 + os que o piloto não terminou). **O dsatur não bate:** a enumeração prevê 96 e o
piloto mediu 58 (`contar-delta0.saida.txt` contra `piloto-analise.saida.txt`), erro de cerca de 40 % no filtro `0.45|S|` usado em
toda a contagem; a direção é conservadora (menos dsatur real deixa mais nós no theta), e a coluna dsatur da §4 não é medida. A comparação é de duas implementações minhas e do
mesmo autor, não de uma independente.

## 2. `medir` com as constantes de C1000.9, e sem elas

Comando: `node arvore-c500.js medir` (`tabelas/medir-a71.saida.txt`), 5 tamanhos 430, 350, 270, 190, 100, um processo, a = 71:

| |S| | destino | λ | iterações | ms |
|---|---|---|---|---|
| 430 | grande (ramifica sem tentar) | – | – | 9 |
| 350 | grande | – | – | 3 |
| 270 | theta | 71.7792 | 96 | 1695 |
| 190 | theta | 71.8287 | 5 | 128 |
| 100 | dsatur (52) | – | – | 0 |

As constantes EST de C1000.9 mandam ramificar sem tentar acima de cerca de 300 vértices. Para ver o que o theta faria, repeti
com `EST0=0 EST1=0 ITMAX=3000` (`tabelas/medir-a71-sem-filtro-est.saida.txt`): em 430, `falhou`, λ 78.8993 em 3000 iterações,
34702 ms; em 350, `falhou`, λ 73.6949, 24652 ms; os demais iguais. Então, no nível de vértice, o theta de C500.9 **não fecha acima
de cerca de 320 vértices** com a = 71.

## 3. Calibração do theta por tamanho (sem parada antecipada)

Comando: `SIZES=120,160,200,240,280,320,360,400,430 IT=1500 node calib-theta.js` (`tabelas/calib-theta-it1500.saida.txt`),
λ_max após 1500 iterações, um processo:

| |S| | 120 | 160 | 200 | 240 | 280 | 320 | 360 | 400 | 430 |
|---|---|---|---|---|---|---|---|---|---|
| λ | 50.1653 | 55.9956 | 60.6008 | 63.9695 | 68.3605 | 71.8423 | 75.0728 | 76.6361 | 78.8993 |

É o λ do otimizador (um teto, que o otimizador ainda poderia baixar), um nó por tamanho, **9 nós, não uma lei**. Serve só para
decidir que tamanhos tentar. A reta pelos pontos 240 e 360 dá EST1 = 0.0925275 e EST0 = 41.7629 (`node -e` com s=(75.0728-63.9695)/120 e EST0=63.9695-s*240, impresso nas duas primeiras linhas de
`tabelas/est0-e-escala5ms.saida.txt`; as três seguintes são as multiplicações da tabela B abaixo). O piloto usou EST0 = 41.77 (arredondado para cima, 0.007 acima da reta) e EST1 = 0.0925, ver
`CONFIG` na primeira linha de `tabelas/piloto-alvo73.saida.txt`; a diferença é de ordem 10⁻² em λ e só decide o que tentar.

## 4. Contagem de nós sem theta (critério (a), parte 1)

Comando: `DELTA=<d> node c500-contar.js` (`tabelas/contar-delta0.saida.txt`, `...0.5...`, `...1...`). Um nó sai se |S| ≤ a, ou
0.45|S| ≤ a (dsatur estimado, a partir de 120→60, 160→74, 200→91 da calibração), ou ϑ̂(|S|) < a + 1 − DELTA, com ϑ̂ a interpolação
linear da tabela da §3; senão ramifica. **Não é a árvore real:** a real decide por theta e dsatur medidos; DELTA é a margem
pessimista para a incerteza de ϑ̂.

| DELTA | nós contados | nós theta | nós que ramificam | nós dsatur |
|--:|--:|--:|--:|--:|
| 0 | 10204197 | 4687761 | 32795 | 3080473 |
| 0.5 | 15655053 | 7031096 | 51356 | 4814259 |
| 1 | 26547337 | 11553815 | 89549 | 8363440 |

(colunas de `tabelas/projecao.saida.txt`, que soma as faixas de cada `contar-delta*.saida.txt`). O nível a = 68 concentra a maior
parte dos nós theta (3867015 com DELTA 0). O ramo mais profundo tem a = 67.

## 5. Custo por nó (critério (a), parte 2)

**Amostra.** `SEMENTE=20261221 POR_CELULA=6 ITMAX=3000 WORKERS=11 node c500-amostra-custo.js` (`tabelas/amostra-custo.saida.txt`):
sorteio por reservatório de 6 nós por célula (a, faixa de 50 em |S|) entre os nós que a enumeração DELTA 0 manda ao theta, 108 nós
em 18 células, custo REAL com a decisão de `processaNo` (livre, dsatur ≤ a, `tetoTheta` com limiar a + 1, R 40, K 140,
`checaCada` 10), 11 workers em paralelo (o ms inclui a contenção). Resultado: **108 de 108 nós saíram** (dsatur ou theta); nenhum
`falhou`. Custo médio por célula, em ms: de 212 (a 68, 150 a 199 vértices) a 9848 (a 71, 300 a 349 vértices); a célula
dominante (a 68, 200 a 249) custou 835 ms, em 1639021 nós (DELTA 0).

**Projeção.** `node c500-projetar.js` (`tabelas/projecao.saida.txt`): Σ população × ms médio da célula, mais os nós que ramificam
a 40000 ms cada (**desenho A, "theta em todo nó"**: todo nó que ramifica antes tenta o theta até ITMAX) (um theta que roda ITMAX sem fechar: 7527 a 34193 ms em 1500 iterações em `calib-theta-it1500.saida.txt`, de 120 a 430 vértices, ou o dobro em 3000; 40000 ms é **suposição minha**), mais dsatur a 10 ms (**suposição**), dividido por 11 workers:

| DELTA | total, relógio em 11 workers |
|--:|--:|
| 0 | 115.2 h |
| 0.5 | 170.9 h |
| 1 | 278.2 h |

**Desenho B, "filtro EST" (o do piloto).** O piloto usa EST0/EST1 e os nós grandes ramificam sem tentar theta: 4 a 15 ms em `piloto-analise.saida.txt`
(linhas `grande`, a = 70 e 71, médias de 4 a 15 ms). A projeção A, com 40000 ms por nó que ramifica, cobra
um custo que o piloto não paga: 33.1 h de 115.2 h em DELTA 0 (32795 × 40 s / 11 / 3600, `tabelas/projecao.saida.txt`). Recalculei com
`CUSTO_FALHA_MS=5 node c500-projetar.js` (`tabelas/projecao-ramifica5ms.saida.txt`): DELTA 0, 0.5 e 1 dão **82.1 h, 119.0 h, 187.8 h**.
Nenhum dos dois desenhos mediu a árvore real: no B, os filhos dos nós que ramificam sem theta podem diferir dos que a contagem supõe.
A razão piloto/amostra abaixo foi medida sobre nós theta de a = 70 e 71 e vale para os dois desenhos; o desenho A só difere no termo
de ramificação.

**Piloto real.** `EST0=41.77 EST1=0.0925 ITMAX=3000 WORKERS=11 timeout 1500 node arvore-c500.js rodar 73 ../tabelas/piloto-alvo73.tsv`
(`tabelas/piloto-alvo73.saida.txt`, `tabelas/piloto-alvo73.tsv`, 17421 linhas de dados, `saiu 124` do `timeout`, 1500 s). O
piloto andou em largura e só terminou parte do nível a = 70 e o nível de vértice. Na análise (`tabelas/piloto-analise.saida.txt`,
`node c500-piloto-analise.js`): **nenhum nó `falhou`** entre os nós em que o theta foi tentado nesse trecho; o custo real de
nós theta foi maior que o da amostra em todas as 8 células comparáveis (`node c500-razao-piloto.js`, `tabelas/razao-piloto.saida.txt`):
razão piloto/amostra mínima 1.12, mediana 1.34, máxima 1.90. **As 8 células são só de a = 70 e 71; o nível a = 68, que domina o custo
(§4), não foi tocado pelo piloto, então aplicar 1.12 a 1.90 ao total é extrapolação, sem tendência declarada.** Aplicada à projeção
do desenho A:

| DELTA | × 1.12 | × 1.34 | × 1.90 | × 2.6 (razão projeção/real da rodada de C1000.9, 13.1 h estimadas contra 33.9 h medidas, `arvore-c1000-2026-12-03.md` §4) |
|--:|--:|--:|--:|--:|
| 0 | 129 h | 154 h | 219 h | 300 h |
| 0.5 | 191 h | 229 h | 324 h | 444 h |
| 1 | 311 h | 373 h | 528 h | 723 h |

O mesmo, no desenho B (82.1, 119.0 e 187.8 h; `tabelas/est0-e-escala5ms.saida.txt`, linhas 3 a 5, arredondado a 1 h):

| DELTA | × 1.12 | × 1.34 | × 1.90 | × 2.6 |
|--:|--:|--:|--:|--:|
| 0 | 92 h | 110 h | 156 h | 213 h |
| 0.5 | 133 h | 159 h | 226 h | 309 h |
| 1 | 210 h | 252 h | 357 h | 488 h |

## 6. Leitura do critério de morte

- **(a) projeção acima de 400 h: indeterminado.** Não há estimativa central: a margem DELTA e a razão foram escolhidas depois de ver os
  números (§0), e o desenho do custo (A ou B, §5) também não foi fixado antes. Sem razão aplicada, a projeção vai de 82.1 h (B, DELTA 0)
  a 278.2 h (A, DELTA 1); com razão, de 92 h (B, DELTA 0, ×1.12) a 723 h (A, DELTA 1, ×2.6). A faixa **cruza 400 h**: cruzam, no
  desenho A, DELTA 1 com razão 1.90 e com 2.6 e DELTA 0.5 com 2.6; no desenho B, só DELTA 1 com 2.6 (488 h). Então (a) não está nem
  disparado nem afastado por esta medição. A amostra tem 6 nós por célula e o piloto cobre só o nível de vértice e parte do a = 70, que
  respondem por pouco do custo (o nível a = 68 não foi tocado pelo piloto). **O que decide o lado é a margem DELTA, que não foi
  medida** (só medir a árvore real a diz).
- **(b) 72 h de rodada.** **Não medido.** Todas as 24 células de projeção acima (92 a 723 h, desenhos A e B com razão) ficam acima de 72 h, e as sem razão (82.1 h a 278.2 h) também. Se a projeção
  estiver certa em ordem de grandeza, (b) é o critério provável de morte e dispara antes de a árvore fechar: a rodada exigiria pelo menos duas a quatro vezes as
  72 h do critério `[juízo]`. Ficou fora desta execução: a lease da tarefa é de 4 h e não há processo que sobreviva à sessão
  do executor; lançar 72 h de 11 workers fora da sessão seria decisão de quem gere a máquina (diretor ou dono), não minha.
- **(c) conferência estrutural e reexecução.** **Não medido**, não há TSV completo. Não escrevi a conferência estrutural nem
  reexecutei amostra.

O TSV parcial (`tabelas/piloto-alvo73.tsv`) está no formato de retomada de `arvore-c500.js rodar` e pode ser continuado (a
retomada refaz a árvore pela fila; ver o defeito de memória abaixo). Ele foi gerado com `EXTRA` 0 e `REORT` padrão 2, e os
nós anteriores à retomada não mudam de configuração.

## 7. Anomalias e limites

1. **A fila do driver cresce sem teto prático.** O piloto fechou com `fila 1013544` e 17421 nós feitos (`tail` de
   `piloto-alvo73.saida.txt`); cada item carrega o array S. Uma árvore de 4.7 a 11.6 milhões de nós theta pede busca em
   profundidade ou geração preguiçosa dos filhos antes de qualquer rodada longa. Proposto em `propostas.md` como oportunidade
   `defeito`.
2. **O custo real passou do custo amostrado em 8 de 8 células** (§5). A amostra de 6 por célula subestimou. Tomei a razão
   como faixa, não como correção.
3. **ϑ̂ é uma interpolação de 9 pontos de um nó cada.** A contagem de nós depende dela por DELTA; a margem é a incerteza dominante.
4. **O nível a = 68 não foi tocado por execução real**, e é onde a projeção mais gasta (3867015 nós theta com DELTA 0).
5. **Nenhum teto novo saiu.** O teto de C500.9 continua 73; "até onde o teto desceu" é: não desceu.
6. **Sem busca externa.** A busca de teto publicado menor que 73 depois de 2026-07-13 não foi refeita (sem rede na etapa 1); o
   bundle traz só a busca de 2026-12-02 (`[NÃO LIDO — só resultados de busca]`, `fronteira.md` §1). Isso não estabelece ausência.
7. **Portão de precedência interno** (montagem): 22 ocorrências de "C500.9" nas três raízes consultadas, todas em
   `fronteira.md` e na nota de Krpan e Povh; zero hits para as três consultas nestas três raízes, não ausência de precedente.
8. **Mudei apenas o cabeçalho de `theta-escala.js`** (linhas 2, 6, 7: id, criado_em, atualizado_em) para entrar na outbox; o
   corpo (`diff` do corpo contra a cópia do bundle, a partir da linha 9) é igual.

## 8. A estrutura abstrata aplica-se a outra frente?

**Sim, com custo baixo.** A estrutura é: *um teto relaxado (theta, dsatur) por nó de uma árvore de ramificação, em que o custo
total é Σ (nós por faixa de tamanho) × (custo medido por faixa)*, projetado com contagem exata da árvore e custo amostrado antes
de comprometer horas de máquina. Frentes candidatas: C2000.9 ≤ 167 (alvo secundário da `fronteira.md`), e qualquer instância
DIMACS aberta com vizinhanças em torno de 300 vértices. Custo de testar: o mesmo script (`c500-contar.js` mais
`c500-amostra-custo.js`), minutos. Risco de falsa analogia: a razão projeção/real mudou de 1 para 2.6 em C1000.9, e aqui o
custo por nó cresce acima da amostra, então a projeção é limite inferior de fato (hipótese, não medida).

## 9. Arquivos e digests (`sha256`, bytes LF)

| arquivo | sha256 |
|---|---|
| codigo/arvore-c500.js | 40dbb755fdd61523cef476009bfcc068d89c5627aee26ede721c462eb6e52805 |
| codigo/theta-escala.js | 922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50 |
| codigo/calib-theta.js | 5a7a1d518b1f15baa72e2acd0373e6fc4db2f51a4feeec3db5c2ce9562d0c262 |
| codigo/c500-contar.js | 4c357d1952611b0bd358f0d6876da714bbba59371cf649daaad473adf03d17cc |
| codigo/c500-amostra-custo.js | 0b91650a50c4738f8a95081b89b84224fc6ed70f0dd772a9e270691bd5fd6314 |
| codigo/c500-projetar.js | d16a0aebdf99f83102f08ce96c40f5e69bdf0cac355a3204fddcb73a85167dd5 |
| codigo/c500-piloto-analise.js | 0683974cb3597301e9ae050618e0799f7973968775a29583f8f13b06575f4b20 |
| codigo/c500-razao-piloto.js | db5f2df5e9dbc21e80f24af67991e1fe7c6beab2c484015854d1264fa658b473 |
| tabelas/medir-a71.saida.txt | a6a88206251ad8ace84c1fedb265eb7a58886aa0388ddd44529dca0b061f6cb1 |
| tabelas/medir-a71-sem-filtro-est.saida.txt | c6f3ed96580f4d3bd09a686b46c2647be2cb627a0b9e7634d44cc809be5d6679 |
| tabelas/calib-theta-it1500.saida.txt | ed140a12c9dedf3185598fa7f32d165235bbf11b671f7572dcdfa7b7a8f9e136 |
| tabelas/contar-delta0.saida.txt | e50449582c8ba12afaf0a1113c4e7446d0db43c48864e5b4d0d8cb4a8b8af1c6 |
| tabelas/contar-delta0.5.saida.txt | eb50e5b65154e1066aeec6354891d816e7cfbf84cd207ed310236d08f6ea65ab |
| tabelas/contar-delta1.saida.txt | 4ba1deb8c30906a55996025db307d081c7214dd14798252f9225703069a116db |
| tabelas/amostra-custo.saida.txt | b7a01aa1b81b80b78f48585218381f58fa0a2feea1c02a75e519c2a0372ed090 |
| tabelas/projecao.saida.txt | e8d1e96963570f6d0adbe3f727f78f13c71af40887c68ce49274c4dfda545a40 |
| tabelas/piloto-alvo73.tsv | 2c59dfd15e457ce0d584bc282fdab227cccfed5b0dad735ebde173becab4e2e0 |
| tabelas/piloto-alvo73.saida.txt | 4bc9201a43eab63ba00f6fd6ca220a078989464a7e0cee06437b9a1f711c32ef |
| tabelas/piloto-analise.saida.txt | 39ae540574f2a9d248afee08308b29b7f50953b74011519e28ec4f839ca13860 |
| tabelas/razao-piloto.saida.txt | be7aed16033c3a6aae942c95be8c52d7eab8f60b5232c1f6034cacade5640f3c |
| tabelas/projecao-ramifica5ms.saida.txt | 5053779e6670dc9e4b379fa06474070603251dcab66b4fa90c3861542db6f877 |
| tabelas/est0-e-escala5ms.saida.txt | 843aaafa539959420795f38713a956ba6c921967eb914f1582161c33a1106087 |

**Errata de embrulho (antes da entrega).** O portão de entrega (`CODIGO_SEM_INTERFACE`) exige `module.exports` e `require.main === module` nos .js de `outbox/codigo`. Depois de todas as execuções acima, embrulhei o corpo dos 7 scripts (todos menos `theta-escala.js`) em `function principal() { ... }`, com `module.exports = { principal }; if (require.main === module) principal();` no fim; nada mais mudou. Os digests da tabela são os dos bytes embrulhados. Os digests dos bytes que de fato produziram as saídas (antes do embrulho) são, por script: arvore-c500.js e175d7517ce9835dd7ed4e3012ece25e5083fa581bf8ae751d410e4229cb994d; calib-theta.js da816101928094535f5386d378dcd3564f2f9aba7efaa0b185f0d4e0647905b4; c500-amostra-custo.js 23e439afde04d39e0caff145690bb8bfa5d0bbf4a0b33240518d94948c58e843; c500-contar.js 35fe0bc7303c2c5f545b3c015a8d7d8139586b5c9e556c1621cbf267e77dba58; c500-piloto-analise.js 4a7eb795dc82d6e63b4ff6ee7f4c8293bb15f3a1e316783521c3db3c8669910f; c500-projetar.js de9df27d7b341e03387ea0c821aa9b86545db48934709e01086bc6b6d7415e04; c500-razao-piloto.js 542f906448f147ad8ade4a7775c33830b84f77d6558c6cf87a8b4b14a536fa54. Conferência da equivalência depois do embrulho: `c500-contar.js` nos três DELTA, `c500-projetar.js`, `c500-piloto-analise.js` e `c500-razao-piloto.js` regeneraram as saídas guardadas byte a byte (`diff`; as linhas `real/user/sys` do `time` ficam de fora no contar); `arvore-c500.js medir` regenerou as linhas MEDIR sem a coluna de ms; `c500-amostra-custo.js` (POR_CELULA=1), `calib-theta.js` (SIZES=120 IT=50) e `arvore-c500.js rodar` (15 s, 3 workers) rodaram, e o que não se regenera por tempo (amostra, calibração, piloto) **não foi regerado depois do embrulho**.

(`propostas.md` e este `resultado.md` ficam fora da tabela: o primeiro é a proposta, o segundo não pode conter o próprio digest.)
