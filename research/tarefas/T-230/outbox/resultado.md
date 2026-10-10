---
id: RES-T-230
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-230
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# T-230 — `portao-precedencia.js` preserva comparadores na consulta efetiva (candidato, OP-880)

Executor: `cientifico-T230-s1`. Bundle `bundle:1865c241-8a0b-4d8d-8318-168985aa5aa3`. Toda a
ideia e o codigo pertencem a Guilherme Farias Lima; este documento organiza, implementa e mede.

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de qualquer medicao

### Regra do candidato, fixada antes de medir

Desenho escolhido: **preservar** (nao avisar). Comparador vira token proprio na consulta
efetiva e na linha, porque as duas passam pela mesma `normalizar`; com a fronteira de token de
`T-214` (l.69/l.74 do congelado) isso basta para `sigma > 1/2` nao casar `sigma = 1/2`.

1. Tokens canonicos: `>`, `<`, `=`, `≥`, `≤`, `≠`.
2. Grafias equivalentes, canonizadas ANTES do NFKD (l.25), porque `≠` (U+2260) decompoe em `=`
   + U+0338 e a remocao de marcas o transformaria em `=`:
   - `≥`, `⩾`, `>=`, `\geq`, `\ge`, `\geqslant`, `&ge;` -> `≥`;
   - `≤`, `⩽`, `<=`, `\leq`, `\le`, `\leqslant`, `&le;` -> `≤`;
   - `≠`, `!=`, `=/=`, `\neq`, `\ne`, `&ne;` -> `≠`;
   - `\gt`, `&gt;` -> `>`; `\lt`, `&lt;` -> `<`; `==` -> `=`.
   Comando LaTeX so casa como comando inteiro (`\le` nao pega `\left`).
3. Setas nao sao comparadores e continuam descartadas: `<=>`, `<->`, `==>`, `=>`, `-->`, `->`,
   `|->`, `<==`, `<--`, `\Rightarrow`, `\to` etc. ja saem como palavra pela l.24 (fora do
   escopo). `<-` NAO e tratado como seta (ambiguo com `x<-1`).
4. Ultima etapa: o filtro de l.28 passa a manter `<>=≤≥≠` e separa cada comparador por espaco.
5. Nada mais muda: `GREGAS` (OP-826, aberta) intacto; LaTeX colado (l.24) intacto; fronteira de
   token intacta; interface e CLI identicos.

### Hipotese, predicao, criterios

- **Hipotese:** se `normalizar` mantiver os comparadores como tokens canonicos, entao
  `buscar("sigma > 1/2")` publica efetiva com `>` e deixa de casar linha que so tem
  `sigma = 1/2`, porque a fronteira de token exige a sequencia `sigma > 1 2` na linha.
- **Predicao:** (P1) efetiva de `σ > 1/2` e de `\sigma > 1/2` = `sigma > 1 2`; (P2) linha
  plantada `$\sigma = 1/2$` da 0 hits e `$\sigma>1/2$` da 1; (P3) os 3 testes existentes da
  ferramenta em `operacao.test.js` passam, e o conjunto de falhas do arquivo inteiro e igual
  com congelado e com candidato; (P4) teste novo reprova contra o congelado e passa contra o
  candidato; (P5) na consulta 2 de T-225 refeita, so os termos com comparador mudam, e todo
  hit que sobra para `σ > 1/2` tem `>` (ou grafia equivalente) entre `σ` e `1/2` na linha crua;
  (P6) na varredura ampla de `fontes-legadas/` com os 46 termos de T-216, todo hit perdido tem,
  na linha crua, comparador entre os tokens do termo; nenhum hit ganho.
- **Criterio de sucesso:** P1, P2, P3, P4 verdadeiras.
- **Criterio de morte (da tarefa, sem alteracao):** falha se a efetiva de `sigma > 1/2` ainda
  descartar o comparador e a linha plantada com `sigma = 1/2` ainda casar, ou se algum teste
  existente da ferramenta passar a falhar. **Acrescido na montagem (item 7):** falha se algum
  hit de termo SEM comparador sumir sem comparador na linha crua entre os tokens do termo.
- **Rigor pretendido:** R1 (teste automatizado + medicao comparativa sobre o corpus do dia).

## 0-bis. Devolucao RC-T-230 / OP-896 (2026-10-10): pre-registro do conserto, ANTES de medir

O parecer `RC-T-230` (`critico-T230-s1`, bloqueante) mostrou que a primeira entrega
(`portao-precedencia.js` sha256 `91eb894b`) fazia termo SEM comparador perder verdadeiros
positivos: o comparador virava token tambem na linha casada contra consulta sem comparador.
Reproduzido aqui antes de editar (`medir-t230.js lista` com a versao `91eb894b` lida por
`git show e6b16236:research/tarefas/T-230/outbox/codigo/portao-precedencia.js`, sha256
conferido): `sigma 1/2` 34 -> 2, `theta 1/2` 23 -> 0, `Re(s) 1/2` 4 -> 0, `k 4` 20 -> 6,
`geq` 53 -> 0 sobre as 405 raizes da consulta 2 de T-225 (tabela da secao 6). O congelado da
34 e nao os 32 do parecer: o corpus vivo mudou entre as medicoes (`git log --since` mostra
commits de 2026-10-10 em `research/linhagens/psq/`, `artigos/` e `research/evidencias/brain/`).

**Regra do conserto (fixada antes de medir):**

1. Casamento assimetrico. A consulta e normalizada com comparadores; se a forma resultante nao
   tem token comparador, a consulta INTEIRA (efetiva publicada e linha) usa
   `normalizarSemComparador`, que e o corpo byte a byte de `normalizar` da versao congelada
   (conferido pelo extrator canonico, `comparar-declaracao-t230.js`). So consulta com
   comparador e casada contra a linha com comparadores.
2. Cada consulta publica o campo novo `casamento: "com_comparador" | "sem_comparador"`.
3. Achado 2 sai pela mesma regra: `geq` digitado e consulta sem comparador, entao casa a
   palavra `geq` que a normalizacao antiga produz para `\geq`.
4. Achado 3: a instrucao de aplicacao confere sha256 do candidato, do teste e de `test/run.js`
   imediatamente antes de cada escrita.

**Predicao e criterio (acrescidos):** (Q1) para todo termo sem comparador, hits do candidato
== hits do congelado, nao so contidos, porque o caminho e o mesmo codigo — medido sobre os 46
termos de T-216 em `fontes-legadas/` e sobre 20 termos com comparador implicito
(`tabelas/termos-comparador-implicito.txt`) nas raizes da consulta 2 e em `fontes-legadas/`;
(Q2) `σ > 1/2` continua sem casar `σ = 1/2`; (Q3) `operacao.test.js` 197/197; (Q4) teste
novo passa no candidato e reprova no congelado. **Morte (OP-896, sem alteracao):** falha se
`buscar("sigma 1/2")` sobre as raizes da consulta 2 der menos hits que o congelado, se
`σ > 1/2` voltar a casar `σ = 1/2`, ou se algum teste de `operacao.test.js` falhar.

## 1. Candidato e instrucao de aplicacao (para o `revisor-integrador`, depois do parecer)

Versao vigente: a da devolucao (2026-10-10). Arquivos na outbox (sha256 com LF,
`tr -d '\r' < f | sha256sum`; nenhum `.js` tem CR, `grep -c $'\r'` = 0):

| arquivo | sha256 (LF) | papel |
|---|---|---|
| `codigo/portao-precedencia.js` | `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd` | ferramenta corrigida, arquivo inteiro |
| `codigo/portao-precedencia-comparadores.test.js` | `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4` | teste novo, 5 testes |
| `tabelas/instalacao-diff.txt` | `9d749f1c5f685958169f322f2d39f62a14930fa20c75e680864658cab618c6f1` | `diff -u` congelado -> candidato (118 linhas, `wc -l`) |

Aplicacao exata. Cada `sha256sum` abaixo e conferido IMEDIATAMENTE antes da escrita que ele
protege; qualquer divergencia = parar, nao aplicar:

1. `sha256sum research/ferramentas/portao-precedencia.js` ==
   `ad1fba36b2cd49288b45b2764438c67e48adcff4e86a213c110bb3fd4e176dc9` (vivo = congelado).
2. `sha256sum research/tarefas/T-230/outbox/codigo/portao-precedencia.js` ==
   `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd`; entao
   `cp research/tarefas/T-230/outbox/codigo/portao-precedencia.js research/ferramentas/portao-precedencia.js`.
3. `sha256sum research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js` ==
   `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4`; entao
   `cp research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js research/testes/portao-precedencia-comparadores.test.js`
   (o `require("../ferramentas/portao-precedencia.js")` resolve no destino; os testes ficam em
   `registrar()`, chamado sob `require.main === module`, que e o caso de `node --test`).
4. `sha256sum test/run.js` ==
   `255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7`; entao, na lista
   `ARQUIVOS`, inserir depois da linha 26 (`"research/testes/busca-literal.test.js",`) a linha
   `  "research/testes/portao-precedencia-comparadores.test.js",`.
5. Conferir: `node --test research/testes/portao-precedencia-comparadores.test.js` (5/5; medido
   numa arvore temporaria com o mesmo layout) e `node research/testes/operacao.test.js`
   (197/197 medido pelo gancho), depois `npm test`.
6. Historico: se o portao exigir entrada de historico para os arquivos instalados (nao conferido,
   fora do bundle), motivo: "OP-880 + OP-896 / T-230: comparador preservado na consulta com
   comparador; consulta sem comparador casa como antes (casamento assimetrico)".

Mudanca, lida do diff: (a) bloco antes de l.21 canoniza comparadores LaTeX (`\geq`, `\le`,
`\neq`, `\ngeq`...; comando inteiro, `(?![A-Za-z])`), entidades HTML e protege os negados
unicode atraves do NFKD; depois do NFKD descarta setas, canoniza `>=`, `<=`, `!=`, `==`,
`⩾`, `⩽` e separa cada comparador; o filtro final mantem `<>=≤≥≠≮≯≰≱`. (b) OP-896:
`normalizarSemComparador` (corpo da `normalizar` congelada), `temComparador`, `consultaDe`
e `casaLinha`; `buscar` e os controles escolhem a normalizacao da linha pela consulta.
Exporta tambem `consultaDe`, `normalizarSemComparador`, `temComparador`. CLI, `GREGAS`,
l.24 e fronteira de token inalterados.

## 2. Resultados contra o pre-registro (primeira entrega, 2026-10-09; P5/P6 superados pela secao 6)

Ambiente: Node `v26.7.0` (`node --version`), raiz do repositorio, 2026-10-09 ~23:00-23:20Z.

**P1 — verdadeira.** Efetiva publicada pelo candidato: `σ > 1/2` -> `sigma > 1 2`,
`\sigma > 1/2` -> `sigma > 1 2`; congelado: `sigma 1 2` para as duas
(`tabelas/regressao-consulta2.json`, campo `consultas`, gerado por
`node codigo/medir-t230.js consulta2 ...`). O congelado reproduz a evidencia: 116 hits no total
e 32 por termo de sigma, iguais a `t225-portao2.json` (116, `node -e` sobre o JSON congelado).

**P2 — verdadeira.** Teste novo, caso plantado: `$\sigma = 1/2$` e `RH: σ = 1/2` dao 0 hits e
o controle positivo nesse arquivo lanca `controle positivo nao reapareceu`; as 3 linhas com `>`
casam (`tabelas/teste-novo-contra-candidato.txt`).

**P3 — verdadeira.** `research/testes/operacao.test.js` inteiro, rodado por
`node --test-reporter=tap codigo/gancho-portao.js <versao> research/testes/operacao.test.js`:
congelado 197 tests / 197 pass / 0 fail, exit 0, 59 s; candidato 197 / 197 / 0, exit 0, 59 s
(`tabelas/operacao-test-congelado.txt`, `tabelas/operacao-test-candidato.txt`; o gancho imprime
o sha256 da versao carregada na primeira linha de cada log; corrida refeita depois que
`tarefas.js` recusou a primeira entrega por `CODIGO_SEM_INTERFACE` no gancho, que era preload
sem guarda `require.main`, e o teste novo passou a registrar os testes em `registrar()` sob a mesma guarda, exportado, pela mesma recusa; a primeira corrida, com o gancho antigo, deu os mesmos 197/197 nas
duas versoes). Os tres testes da ferramenta
(`OP-253`, `OP-804/T-214`, `OP-824/T-216`) dao `ok` nas duas; `diff` dos nomes e veredictos
das duas listas TAP: vazio. Tempos sao parede de uma sessao, maquina compartilhada com
`T-226..T-229` (informativo, nao criterio).

**P4 — verdadeira.** Teste novo contra o congelado: 4 tests, 1 pass, 3 fail, exit 1 (o que
passa e o das setas, que o congelado ja descartava); contra o candidato: 4/4, exit 0
(`tabelas/teste-novo-contra-congelado.txt`, `tabelas/teste-novo-contra-candidato.txt`).
Simulacao da instalacao (scratchpad, fora do repositorio): candidato em
`research/ferramentas/` e teste em `research/testes/` de uma arvore temporaria,
`node --test research/testes/portao-precedencia-comparadores.test.js` -> tests 4, pass 4,
fail 0, exit 0 (o `require` relativo e a guarda `require.main` funcionam no destino).

**P5 — verdadeira, com uma perda fora dos termos de comparador que o desenho explica.**
Consulta 2 de T-225 refeita sobre o corpus vivo (405 arquivos nas duas versoes): 116 -> 96
hits, 0 ganhos, 20 perdidos (`tabelas/regressao-consulta2.txt`). Por termo: `σ > 1/2` 32 -> 23,
`\sigma > 1/2` 32 -> 23, `7/8` 16 -> 14, demais iguais. Oraculo cru independente de
`normalizar` (`node codigo/conferir-cru-t230.js`, regex sobre a linha crua: `σ`/`\sigma`,
comparador, `1/2` ou `\frac{1}{2}`): dos 46 hits que sobram para os dois termos de sigma, 46
tem `>` cru; dos 18 perdidos, 0 tem `>` cru e os 18 tem so `=`
(`tabelas/conferencia-cru-consulta2.json`). Entre os perdidos estao `rh_termometro_espectral.md:36`
(o caso da OP-880), `:92`, `:118`, e os espelhos em `research/linhagens/psq/`. As 2 perdas de
`7/8` sao `C_7 = 8.21` em dois `LOG_PESQUISA` — classe mecanica "atravessa comparador".

**P6 — verdadeira.** Varredura ampla de `fontes-legadas/` (632 arquivos .md/.txt/.tex UTF-8,
0 nao UTF-8), 46 termos de T-216: 14885 -> 14838 hits, 0 ganhos, 47 perdidos, todos na classe
mecanica "atravessa comparador", 0 "NAO EXPLICADA" (`tabelas/regressao-varredura.json`,
`.txt`). Termos afetados: `1/2` 946 -> 906, `MAX_P` 11 -> 8, `a_p` 314 -> 311, `S_r` 17 -> 16.
Nenhum termo da lista tem comparador, entao a efetiva de todos e identica nas duas versoes.

**Criterio de morte:** nao disparou em nenhum dos tres ramos (efetiva preserva o comparador e a
linha `sigma = 1/2` nao casa; nenhum teste existente falha; nenhuma perda nao explicada).

## 3. Anomalias e limites

- **A1 (achado, nao pedido).** As perdas "atravessa comparador" sao, pela leitura das 49
  linhas listadas (47 da varredura + 2 de `7/8`), falsos positivos do congelado que o candidato
  remove: `P₁ = 2` casava `1/2`, `K_max = p_{next}` casava `MAX_P`, `a* = p - 1` casava `a_p`,
  `C_7 = 8.21` casava `7/8`, `S =R3` casava `S_r`. [juizo: classificacao por leitura de cada
  trecho em `tabelas/regressao-varredura.txt`; a classe mecanica so prova que o comparador
  separa os tokens, nao que o hit era espurio.] E a mesma anatomia de OP-804 (casamento que
  atravessa fronteira de sentido), agora pelo lado do comparador.
- **A2.** A mudanca altera a consulta efetiva publicada para qualquer termo com comparador, e a
  recall de termo sem comparador cuja sequencia de tokens so existia atravessando um comparador
  (49 hits nos dois corpora medidos). Provas de precedencia gravadas com o congelado nao se
  recontam sozinhas — mesma ressalva de T-214/T-216.
- **A3.** `<` de comentario HTML (`<!--`) e de tag (`<br>`) vira token `<` na linha. Nao muda
  casamento de termo sem comparador (o token e separado por espaco); medido indiretamente: 0
  ganhos e 0 perdas "NAO EXPLICADA" na varredura.
- **A4.** `<-` nao e tratado como seta (ambiguo com `x<-1`); `\not=`/`\not<` nao sao cobertos
  (`\not` vira palavra `not`, e `=` segue token). `≈`, `~`, `∼`, `≡`, `∈`, `⊂` continuam
  descartados: fora do escopo da OP-880, que nomeia `>`, `<`, `>=`, `<=`, `=`.
- **A5.** OP-826 (grego colado ao vizinho) continua aberta e intocada: `GREGAS` igual ao vivo.
- **A6.** O teste de `operacao.test.js` rodou na arvore viva via gancho de resolucao (nao numa
  copia): so o `require` da ferramenta foi redirecionado; o vivo
  (`ad1fba36...`) e `operacao.test.js` (`e1fb7624...`) continuam com o mesmo sha256 depois das
  corridas (`sha256sum`, 2026-10-09). `npm test` inteiro NAO foi rodado: `operacao.test.js` e o
  unico arquivo de `research/testes`, `test` e `package.json` que importa a ferramenta (grep da
  montagem, item 5); o teste novo entra em `npm test` so depois da linha em `test/run.js`.

## 4. Classificacao

Estado de execucao: **passou** (P1-P4 satisfeitas na primeira entrega; na devolucao, Q1-Q4 satisfeitas e o criterio de morte de OP-896 nao disparou, secao 6). Rigor R1:
teste automatizado mais medicao comparativa no corpus do dia. `passou` nao instala nada e nao
promove nada: o candidato so vale apos parecer do `revisor-critico` e aplicacao pelo
`revisor-integrador`.

**A estrutura abstrata se aplica a outra frente?** Sim. Estrutura: normalizador que apaga
simbolos semanticamente decisivos e depois casa por igualdade de tokens produz falso positivo
"por atravessamento" (OP-804, OP-824, OP-826, OP-880 sao o mesmo genero). Frente candidata:
`busca-literal.js` e `buscar-corpus.js` se tiverem normalizacao propria (nao lido — fora do
bundle). Custo: um teste de propriedade "termo com simbolo X nao casa linha com simbolo Y" por
ferramenta. Risco de falsa analogia: busca-literal e literal por desenho e pode nao normalizar.
Hipotese, nao prova.

## 6. Resultados da devolucao (2026-10-10), contra 0-bis

Ambiente: Node `v26.7.0`, raiz do repositorio, 2026-10-10 ~14:00-14:20Z. Bundle reaproveitado
(`bundle:1865c241-...`, contrato inalterado).

**Q1 — verdadeira.** Recall congelado x candidato x primeira entrega (`91eb894b`), termos sem
comparador, contagem de hits (`medir-t230.js lista` nas 405 raizes da consulta 2 e
`medir-t230.js varredura` nos 632 arquivos de `fontes-legadas/`; colunas de
`tabelas/recall-implicito-consulta2.json`, `tabelas/recall-implicito-fontes-legadas.json`,
`tabelas/recall-implicito-consulta2-candidato-v1.json`):

| termo | consulta 2: congelado | 1a entrega | candidato | fontes-legadas: congelado | candidato |
|---|---|---|---|---|---|
| `sigma 1/2` | 34 | 2 | 34 | 18 | 18 |
| `theta 1/2` | 23 | 0 | 23 | 21 | 21 |
| `Theta 1/2` | 23 | 0 | 23 | 21 | 21 |
| `Re(s) 1/2` | 4 | 0 | 4 | 6 | 6 |
| `Re(rho) 1/2` | 14 | 0 | 14 | 5 | 5 |
| `k 4` | 20 | 6 | 20 | 656 | 656 |
| `omega 1` | 5 | 2 | 5 | 110 | 110 |
| `p 3` | 59 | 55 | 59 | 437 | 437 |
| `\|S\| 2` | 221 | 124 | 221 | 441 | 441 |
| `sigma 1` | 59 | 26 | 59 | 71 | 71 |
| `x 1` | 142 | 135 | 142 | 534 | 534 |
| `n 2` | 64 | 58 | 64 | 276 | 276 |
| `Lambda 0` | 17 | 0 | 17 | 29 | 29 |
| `CV 0.90` | 2 | 0 | 2 | 1 | 1 |
| `N 1` | 59 | 41 | 59 | 345 | 345 |
| `alpha 1/2` | 0 | 0 | 0 | 0 | 0 |
| `geq` | 53 | 0 | 53 | 76 | 76 |
| `leq` | 203 | 0 | 203 | 216 | 216 |
| `sigma geq 1/2` | 0 | 0 | 0 | 0 | 0 |
| `sigma leq 1/2` | 2 | 0 | 2 | 1 | 1 |

Totais: consulta 2, 1004 -> 1004 (1a entrega 449), 0 perdidos, 0 ganhos; `fontes-legadas/`,
3264 -> 3264, 0 perdidos, 0 ganhos. Os 20 termos dao `casamento: "sem_comparador"`
(`consultaDe`). 46 termos de T-216 em `fontes-legadas/`: 14885 -> 14885, 0 perdidos, 0
ganhos (`tabelas/regressao-varredura.json`): os 47 falsos positivos antigos voltam, como o
parecer previu — erro do lado seguro, igual ao vivo.

**Q2 — verdadeira.** Consulta 2 de T-225 refeita hoje: 158 -> 138, 0 ganhos; mudam so
`σ > 1/2` 34 -> 24 e `\sigma > 1/2` 34 -> 24; `7/8` 38 -> 38 (as 2 perdas da 1a entrega
sumiram, termo sem comparador) (`tabelas/regressao-consulta2.json`). Oraculo cru
(`conferir-cru-t230.js`): 48/48 hits que sobram tem `>` cru, 20/20 perdidos so `=`
(`tabelas/conferencia-cru-consulta2.json`). O total do congelado mudou de 116 (ontem) para
158 por deriva do corpus vivo, nao da ferramenta (mesma versao congelada `ad1fba36`).

**Q3 — verdadeira.** `operacao.test.js` pelo gancho: congelado 197/197, exit 0, 100 s;
candidato 197/197, exit 0, 97 s; diff de veredictos vazio (`tabelas/operacao-test-*.txt`;
tempos informativos, maquina compartilhada).

**Q4 — verdadeira.** Teste novo (5 testes): congelado 1 pass / 4 fail, exit 1; candidato 5/5,
exit 0 (`tabelas/teste-novo-contra-*.txt`); layout instalado simulado no scratchpad:
`node --test` 5/5, exit 0. Declaracao: no teste OP-896 eu tinha escrito `sigma 1/2` = 3 na
linha plantada; o candidato deu 2, porque a linha `$\sigma \geq 1/2$` normaliza sem
comparador para `sigma geq 1 2` (comportamento congelado, que e o requisito). Corrigi a
expectativa para 2 depois de ver o resultado, e o caso esta coberto por `sigma geq 1/2` = 1 no
mesmo teste. O requisito duro (igual ao congelado) nao dependeu dessa expectativa.

**Criterio de morte (OP-896):** nao disparou — `sigma 1/2` 34 = congelado; `σ > 1/2` nao
casa `σ = 1/2`; 197/197.

**Limite novo (A7).** Consulta mista nao existe: termo com comparador exige TODOS os
comparadores na linha (`σ > 1/2` nao acha `\sigma \geq 1/2`, e vice-versa; `>` e `≥` sao
tokens distintos). Quem quiser os dois lados busca sem comparador. `geq` digitado como palavra
casa `\geq`, mas `sigma geq 1/2` nao casa `σ ≥ 1/2` unicode (tambem nao casava no
congelado).

## 5. Digests da outbox (sha256 com LF, estado da devolucao de 2026-10-10)

| arquivo | sha256 |
|---|---|
| `codigo/comparar-declaracao-t230.js` | `0c68d5f5d2c9779c244f080663327904ea38d85ae8da26c5a3bc8e09f2af6bb0` |
| `codigo/conferir-cru-t230.js` | `85bf02650670d21073746ea02cb1b29bb3ec71b5cb7e5ba96302b7bcee472418` |
| `codigo/gancho-portao.js` | `5f66882b5fa2ae481c748dd3d38f9b37fc7bae884d64bd3d2b03658325c7d813` |
| `codigo/medir-t230.js` | `5cc28a49435772554949581c58918f9c1c8d354a55471ba1fd53ed27e6b4d602` |
| `codigo/portao-precedencia-comparadores.test.js` | `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4` |
| `codigo/portao-precedencia.js` | `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd` |
| `codigo/resumir-varredura-t230.js` | `2bef0ae14f57feeb37379bd77814b77f9d9a240f66fabe30db58a5aa1966d6e9` |
| `tabelas/conferencia-cru-consulta2.json` | `3065f0c8f8cda0903136b70b2a0c3eb284423675e0dd1a261ee881d25c119643` |
| `tabelas/instalacao-diff.txt` | `9d749f1c5f685958169f322f2d39f62a14930fa20c75e680864658cab618c6f1` |
| `tabelas/operacao-test-candidato.txt` | `c99b4adc65b052450cc5e37d53eb09bba7ca3fa3fc9ed02756045be1b9fe1ffa` |
| `tabelas/operacao-test-congelado.txt` | `f8dc6d5c610b72ca4e1d0ac3e62332b62d6b2b3c606c35ccbe2753813eee860b` |
| `tabelas/recall-implicito-consulta2-candidato-v1.json` | `c5126a8e0120fc19d4fd35b6c27bb3911c879652704e1a52d7711d7bd54a5771` |
| `tabelas/recall-implicito-consulta2.json` | `8952d27371d155b2499efbe21002ac7c6751a3e38e61271957b542514ea44eac` |
| `tabelas/recall-implicito-consulta2.txt` | `f5b59f9ac7f2431b1d10999cccac9bf9c98b5051a0ce0851f1ba25cbf1025f56` |
| `tabelas/recall-implicito-fontes-legadas.json` | `0bd05177c61f7183e546a41c98c0ebaf57184f365dcbdc61eb09d4fa21740134` |
| `tabelas/recall-implicito-fontes-legadas.txt` | `a883252dd93bb11b0fd23b8119a0611619119c9202239bbd7e5b54f4756b1a44` |
| `tabelas/regressao-consulta2.json` | `bb2d462d548254eddd641825787314fcf576b35e4db7bedb3adc025f580a4a0f` |
| `tabelas/regressao-consulta2.txt` | `03d88ab868c6cb7b1613089801467491565da45788bab21594faa91e2a372d2c` |
| `tabelas/regressao-varredura.json` | `60a1cb1b6d869a16e14707f667dc9998e3389e490c8ed44b4ed0e5e8a4c4777a` |
| `tabelas/regressao-varredura.txt` | `e0d3981ed91c88d04c003a679eac28e6135421cd466e80629450fd775859e361` |
| `tabelas/termos-comparador-implicito.txt` | `623ee5db33cf6bf499258bcb2da21c9f051eacc3c04c325367e2a7c44f825528` |
| `tabelas/teste-novo-contra-candidato.txt` | `492651866b57fdbe703e71419c61fbde3e593b257a02e458160976389e854803` |
| `tabelas/teste-novo-contra-congelado.txt` | `817dd96160e922b5a5ef4fdd39265a7ba3ceb91e977cc7ad2558e1048d8007f4` |

Comandos de regeneracao (raiz do repositorio; `V` = `research/tarefas/T-230/bundle/arquivos/research/ferramentas/portao-precedencia.js`, `N` = `research/tarefas/T-230/outbox/codigo/portao-precedencia.js`, `C` = `research/tarefas/T-230/outbox/codigo`):

    node $C/medir-t230.js consulta2 $V $N research/tarefas/T-230/bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt <saida.json>
    node $C/medir-t230.js varredura $V $N research/tarefas/T-230/bundle/arquivos/research/tarefas/T-216/outbox/tabelas/termos-varredura.txt <saida.json>
    node $C/medir-t230.js lista $V $N research/tarefas/T-230/outbox/tabelas/termos-comparador-implicito.txt <saida.json> research/tarefas/T-230/bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt
    node $C/medir-t230.js varredura $V $N research/tarefas/T-230/outbox/tabelas/termos-comparador-implicito.txt <saida.json>
    node $C/comparar-declaracao-t230.js research/tarefas/T-230/bundle/arquivos/research/ferramentas/extrair-declaracao-js.js $V $N
    node $C/conferir-cru-t230.js <regressao-consulta2.json> <saida.json>
    node $C/resumir-varredura-t230.js <regressao-*.json> <saida.txt>
    node --test-reporter=tap $C/gancho-portao.js $V $C/portao-precedencia-comparadores.test.js
    node --test-reporter=tap $C/gancho-portao.js $N research/testes/operacao.test.js
