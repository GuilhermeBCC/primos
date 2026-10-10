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

## 1. Candidato e instrucao de aplicacao (para o `revisor-integrador`, depois do parecer)

Arquivos na outbox (sha256 com LF, `tr -d '\r' < f | sha256sum`; nenhum dos `.js` tem CR,
`grep -c $'\r'` = 0):

| arquivo | sha256 (LF) | papel |
|---|---|---|
| `codigo/portao-precedencia.js` | `91eb894baf842c216149ea54e5274fcbd73341747293e57ea37dde0e0a0a5499` | ferramenta corrigida, arquivo inteiro |
| `codigo/portao-precedencia-comparadores.test.js` | `293305187c9dcaca105d627922a278257616d815257bd67bfc3329f524f4e7b5` | teste novo (planta os dois casos) |
| `tabelas/instalacao-diff.txt` | `d20dae8d29e4a5efd137a8ddaef84e64575b889f6133ad029f6d3858a9874558` | `diff -u` congelado -> candidato (50 linhas, `wc -l`) |

Aplicacao exata, so depois de conferir que o vivo ainda e o congelado:

1. `sha256sum research/ferramentas/portao-precedencia.js` tem de dar
   `ad1fba36b2cd49288b45b2764438c67e48adcff4e86a213c110bb3fd4e176dc9` (o congelado; conferido
   igual no vivo em 2026-10-09 ~23:20Z). Se divergir, NAO aplicar: alguem mudou a ferramenta e o
   candidato tem de ser refeito sobre a nova base.
2. `cp research/tarefas/T-230/outbox/codigo/portao-precedencia.js research/ferramentas/portao-precedencia.js`
3. `cp research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js research/testes/portao-precedencia-comparadores.test.js`
   (o `require("../ferramentas/portao-precedencia.js")` do teste resolve no destino).
4. Em `test/run.js` (sha256 `255aa239...21f7`), na lista `ARQUIVOS`, inserir depois da linha 26
   (`"research/testes/busca-literal.test.js",`) a linha
   `  "research/testes/portao-precedencia-comparadores.test.js",`.
5. Conferir: `node --test research/testes/portao-precedencia-comparadores.test.js` (4/4) e
   `node research/testes/operacao.test.js` (197/197 medido aqui pelo gancho), depois `npm test`.
6. Historico: se o portao de historico exigir entrada para os dois arquivos (existencia de
   companheiro para `.js` nao foi conferida nesta etapa, fora do bundle), o motivo e
   "OP-880/T-230: comparador preservado na consulta efetiva; teste planta sigma > 1/2 x sigma = 1/2".

Mudanca, lida do diff: um bloco antes de l.21 canoniza comparadores LaTeX (`\geq`, `\le`,
`\neq`, `\ngeq`...; comando inteiro, `(?![A-Za-z])`), entidades HTML (`&gt;`...) e protege os
negados unicode (`≠ ≮ ≯ ≰ ≱`) com marcador de uso privado atraves do NFKD; depois do NFKD,
descarta setas (`=>`, `->`, `<=>`, `==>`, `<--`...), canoniza `>=`, `<=`, `!=`, `==`, `⩾`, `⩽` e
separa cada comparador por espaco; o filtro final passa a manter `<>=≤≥≠≮≯≰≱`. Interface,
CLI, `GREGAS`, l.24 (LaTeX colado) e fronteira de token inalterados. Cabecalho
`atualizado_em` -> 2026-10-09.

## 2. Resultados contra o pre-registro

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

Estado de execucao: **passou** (P1-P4 satisfeitas, criterio de morte nao disparou). Rigor R1:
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

## 5. Digests da outbox (sha256 com LF)

| arquivo | sha256 |
|---|---|
| `codigo/conferir-cru-t230.js` | `85bf02650670d21073746ea02cb1b29bb3ec71b5cb7e5ba96302b7bcee472418` |
| `codigo/gancho-portao.js` | `5f66882b5fa2ae481c748dd3d38f9b37fc7bae884d64bd3d2b03658325c7d813` |
| `codigo/medir-t230.js` | `dc30abe32101c5121799680a7e1e2f26c48d494186fd390c59f637abd1a51f58` |
| `codigo/portao-precedencia-comparadores.test.js` | `293305187c9dcaca105d627922a278257616d815257bd67bfc3329f524f4e7b5` |
| `codigo/portao-precedencia.js` | `91eb894baf842c216149ea54e5274fcbd73341747293e57ea37dde0e0a0a5499` |
| `codigo/resumir-varredura-t230.js` | `ac855caba02589bbdb7c2784697fa8b3b01f9243d6901dfc0b1e61920d6d5e23` |
| `tabelas/conferencia-cru-consulta2.json` | `069079ae8bd7f5ed2c7bf5c550e879fe644e71efffa6ffab3b4c76b880d8ec7a` |
| `tabelas/instalacao-diff.txt` | `d20dae8d29e4a5efd137a8ddaef84e64575b889f6133ad029f6d3858a9874558` |
| `tabelas/operacao-test-candidato.txt` | `6581122922f1c6b8b0b1085dff5456cbb1fb74d4db62c98fe83036373fc16722` |
| `tabelas/operacao-test-congelado.txt` | `f24e1f61f2990da4d0fffcd2980bb35c9aacf951726fb5786f83835c736597b6` |
| `tabelas/regressao-consulta2.json` | `ceca89adb10fd929345b3d0583cbf35bd123c0d209d2d8c1db9d6eaeb9b9d7c3` |
| `tabelas/regressao-consulta2.txt` | `a0a7966bc094c299c511b5eab8412aaa69cbeff61bd1ff2b23f946e5ecaf033f` |
| `tabelas/regressao-varredura.json` | `92e5c672272e2eca51d9cc33038e70d21145a3c1122c8b4b02f1e14f52497a99` |
| `tabelas/regressao-varredura.txt` | `9969133396e832c76b2d6d5fec4ceb75931135b03b7b15628dbc29d3ab052790` |
| `tabelas/teste-novo-contra-candidato.txt` | `2d909e70e06d87eef717a15540dc803f48290fbf83d6074458425e8138c5940d` |
| `tabelas/teste-novo-contra-congelado.txt` | `9f4a27af7a61718a06fcd237e5ac6d59f6eda96e007d532945c6d048ea8744a6` |

Comandos de regeneracao (raiz do repositorio; `V` = `research/tarefas/T-230/bundle/arquivos/research/ferramentas/portao-precedencia.js`, `N` = `research/tarefas/T-230/outbox/codigo/portao-precedencia.js`, `C` = `research/tarefas/T-230/outbox/codigo`):

    node $C/medir-t230.js consulta2 $V $N research/tarefas/T-230/bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt <saida.json>
    node $C/medir-t230.js varredura $V $N research/tarefas/T-230/bundle/arquivos/research/tarefas/T-216/outbox/tabelas/termos-varredura.txt <saida.json>
    node $C/conferir-cru-t230.js <regressao-consulta2.json> <saida.json>
    node $C/resumir-varredura-t230.js <regressao-*.json> <saida.txt>
    node --test-reporter=tap $C/gancho-portao.js $V $C/portao-precedencia-comparadores.test.js
    node --test-reporter=tap $C/gancho-portao.js $N research/testes/operacao.test.js
