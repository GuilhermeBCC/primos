---
id: RC-T-230
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-230
ator: critico-T230-s1
severidade: bloqueante
estado: resolvida
origem: OP-880
criado_em: 2026-10-10T10:56:27-03:00
atualizado_em: 2026-10-10T11:11:25-03:00
---

# RC-T-230 — T-230: comparador vira token tambem para termo sem comparador; 'sigma 1/2' cai de 32 para 2 hits e 'theta 1/2' de 23 para 0 no corpus de T-225

Critico: `critico-T230-s1` (executor `cientifico-T230-s1`, ator distinto). Postura: refutar.
Toda ideia e codigo pertencem a Guilherme Farias Lima. Ambiente: Node `v26.7.0`, raiz do
repositorio, 2026-10-10. Ferramenta viva conferida intocada: `sha256sum
research/ferramentas/portao-precedencia.js` = `ad1fba36...6dc9` (igual a copia do bundle);
candidato `91eb894b...5499` (`sha256sum`, igual com e sem `tr -d '\r'`).

## Contrato e execução

**Prometido.** Corrigir `normalizar` para que `buscar("sigma > 1/2")` publique efetiva com o
comparador e nao case linha so com `sigma = 1/2`, com teste que planta os dois casos, sem
quebrar consultas existentes (instrucao da tarefa: "Nao quebrar consultas existentes").

**Medido pelo executor e reproduzido aqui.**

- Teste novo pelo gancho: congelado 4 tests / 1 pass / 3 fail, exit 1; candidato 4/4/0, exit 0
  (`node --test-reporter=tap outbox/codigo/gancho-portao.js <versao>
  outbox/codigo/portao-precedencia-comparadores.test.js`).
- `research/testes/operacao.test.js` contra o candidato, pelo gancho: `# tests 197`,
  `# pass 197`, `# fail 0`, 0 linhas `not ok`; OP-253, OP-804/T-214 e OP-824/T-216 dao `ok`
  (`node --test-reporter=tap outbox/codigo/gancho-portao.js outbox/codigo/portao-precedencia.js
  research/testes/operacao.test.js`). O teste importa a ferramenta por `require` (l.29), que o
  gancho redireciona; nenhum outro `.js` de `research/ferramentas`, `research/testes`, `test`,
  `lib` faz `require` dela (`grep -rn portao-precedencia --include=*.js`; `busca-literal.js`
  so a cita em comentario, l.105 e l.484).
- `node outbox/codigo/medir-t230.js varredura ...` (46 termos de T-216 em `fontes-legadas/`):
  632/632 arquivos, 14885 -> 14838, perdidos 47, ganhos 0 [relato: saida do `medir-t230.js varredura` rodado pelo critico]
  `medir-t230.js consulta2 ...`: 405/405, 116 -> 96, perdidos 20, ganhos 0;
  `conferir-cru-t230.js`: os 18 perdidos de sigma tem so `=` cru. Reproduz byte a byte os
  totais de `resultado.md` §2.
- Li as 47 perdas de `tabelas/regressao-varredura.txt`: todas sao falsos positivos do
  congelado (`P₁ = 2` para `1/2`, `K_max = p_{next}` para `MAX_P`, `a* = p - 1` para `a_p`,
  `S =R3` para `S_r`, `|S| ≤ 2√q` para `1/2`). Para ESTES 46 termos a leitura A1 do executor
  procede.

**A lacuna.** O desenho aplica o comparador-token tambem quando a CONSULTA nao tem
comparador. Termo sem comparador cujos tokens, no uso natural, aparecem separados por um
comparador perde o hit verdadeiro. Os 46 termos de T-216 sao quase todos de token unico ou
identificadores (`1/2`, `a_p`, `MAX_P`), e por isso a varredura nao tinha como ver a classe.

## Achados

### 1. `bloqueante` — nova classe de falso negativo para termo SEM comparador, num portao que sustenta ausencia

Medido com `buscar` das duas versoes sobre as 15 raizes da consulta 2 de T-225
(`bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt`; 405 arquivos nas duas),
`maxHits` fixado no script para nao truncar [juizo: parametro de entrada, nao medida], script no scratchpad do critico (`recall.js`: carrega as duas `buscar`,
conta hits por termo, lista perdidos):

| termo (sem comparador) | congelado | candidato |
|---|---|---|
| `sigma 1/2` | 32 | 2 |
| `theta 1/2` | 23 | 0 |
| `Theta 1/2` | 23 | 0 |
| `Re(s) 1/2` | 4 | 0 |
| `k 4` | 20 | 6 |
| `omega 1` | 5 | 2 |
| `p 3` | 59 | 55 |

Os perdidos de `sigma 1/2` sao verdadeiros positivos do conceito pedido: `rh_termometro_espectral.md:36`
("Para $\sigma = 1/2$"), `:92`, `artigo_final_primorial_dilation.md:210/222`
("$\sigma > 1/2$"), `rh_constante_debruijn_newman.md:49`, `artigos/10_rh_primorial_obstructions/README.md:150`
("um zero em $\sigma>1/2$"). O `Re(s) 1/2` perdido e `rh_constante_debruijn_newman.md:22`.
Casos unitarios (`normalizar` das duas versoes, `` ` ${n(linha)} `.includes(` ${n(termo)} `) ``):
`sigma 1/2` x `σ = 1/2`, `σ > 1/2`, `$\sigma=\frac{1}{2}$`, `$\sigma > \frac{1}{2}$`:
congelado 1, candidato 0 nos quatro; `Re(s) 1/2` x `Re(s) = 1/2`: 1 -> 0; `|S| 2` x `|S| ≤ 2`: 1 -> 0.

Por que e bloqueante e nao `maior`: o portao existe para sustentar afirmacao de **ausencia**
(AGENTS.md §2.10). Falso positivo erra para o lado seguro (o leitor descarta o hit); falso
negativo fabrica "zero hits". `sigma 1 2` e exatamente a efetiva que o congelado publicou para
`σ > 1/2` em T-225 (`regressao-consulta2.txt`); quem reformular a mesma busca sem comparador,
para pegar os dois lados, recebe 2 em vez de 32, e `theta 1/2` recebe zero num corpus que
o contem 23 vezes. O controle positivo do proprio termo pegaria o caso, mas so se o operador
escolher controle da mesma frase — e a consulta 2 de T-225 ja mostrou controle que nao era da
mesma palavra (`COMANDOS.md` l.24). A conclusao "nada mais muda" (§0 item 5) e o comentario do
teste novo "Termo sem comparador continua achando os dois lados" ficam falsos fora de termo de
token unico. A2 do executor reconhece a classe, mas so a dimensiona pelos 49 hits dos corpora
medidos, que sao estruturalmente cegos a ela (ver Explicacao rival). Nao invalida o conserto
de OP-880: invalida instalar o candidato como esta.

**Menor conserto.** Casamento assimetrico, sem mudar a efetiva publicada: se a efetiva da
consulta nao contem token comparador, comparar contra a linha com os tokens comparadores
removidos (o comportamento do congelado para esse caso); se contem, comparar contra a linha
com comparadores (o candidato). Acrescentar ao teste novo: `sigma 1/2` casa `σ = 1/2` e
`σ > 1/2`; `σ > 1/2` continua nao casando `σ = 1/2`. Refazer P5/P6 com pelo menos os termos da
tabela acima. Os 47 falsos positivos de T-216 voltam com isso — erro do lado seguro, e ja eram
o estado do vivo.

### 2. `menor` — termo digitado com o nome do comando LaTeX deixa de casar

`sigma geq 1/2` (forma que o congelado publicava como linha para `\sigma \geq 1/2`) x
`\sigma \geq 1/2`: congelado 1, candidato 0; `geq` x `\geq`: 1 -> 0. A palavra `geq` na consulta
nao e canonizada para `≥`, mas o `\geq` da linha e. Conserto: canonizar tambem as palavras
`geq/leq/neq/ge/le` quando a consulta for so isso, ou declarar a limitacao em §3. Nao altera a
conclusao sobre `>`.

### 3. `menor` — instrucao de aplicacao nao confere o candidato nem `test/run.js` antes de escrever

§1 confere o sha256 do vivo antes do `cp` (seguro) e declara o sha de `test/run.js`
(`255aa239...21f7`, conferido igual hoje por `sha256sum`; a linha 26 e de fato
`"research/testes/busca-literal.test.js",`), mas nao manda conferir o sha256 do candidato e do
teste da outbox imediatamente antes do `cp`, nem o de `test/run.js` antes da edicao. Conserto:
dois `sha256sum` a mais nos passos 2 e 4. Nao altera mérito.

## Explicação rival

A explicacao mais barata para "47 perdidos, todos falsos positivos, 0 nao explicados" e
**selecao do conjunto de termos**, nao seguranca do desenho: a classe "atravessa comparador"
so pode conter verdadeiro positivo quando o termo e uma frase de varios tokens cujo uso natural
poe um comparador no meio (`sigma 1/2`, `Re(s) 1/2`, `theta 1/2`). Os 46 termos de T-216 nao
tem essa forma, e o criterio acrescido na montagem (item 7: falha se perda "sem comparador na
linha crua entre os tokens") nao pode disparar por construcao, porque o desenho so perde hits
com comparador entre tokens. A rival nao foi excluida pela entrega; a tabela do Achado 1 a
confirma.

## O que não caiu

- O conserto de OP-880 em si: efetiva de `σ > 1/2` e `\sigma > 1/2` = `sigma > 1 2`; linha
  `σ = 1/2` nao casa; `\sigma>\frac{1}{2}`, `σ &gt; 1/2`, `σ > ½` casam (`normalizar` direto).
- Grafias: `\geq`, `\geqslant`, `\ge`, `>=`, `⩾`, `&ge;` -> `≥`; `\neq`, `!=` -> `≠`; `&LE;`
  (maiuscula) -> `≤`; negados unicode `≠ ≮` nao viram o positivo. Comando LaTeX inteiro:
  `\left`, `\leftarrow`, `\newcommand`, `\gets`, `\ltimes` intactos. Setas `->`, `=>`, `<=>`,
  `⟹`, `⟺` descartadas como antes.
- Regressao OP-804 (fronteira de token), OP-824 (LaTeX colado), OP-826 (`GREGAS` inalterado,
  lido no diff): os tres testes de `operacao.test.js` passam no candidato, e `operacao.test.js`
  inteiro da 197/197.
- P5/P6 reproduzidos com os scripts da outbox, mesmos totais.
- As 47 perdas de `fontes-legadas/` com os termos de T-216 sao falsos positivos (leitura das 47
  linhas).
- Ferramenta viva, `operacao.test.js` (`e1fb7624...`) e `test/run.js` intocados.
- Residual seguro: `=` + U+0338 ja decomposto na linha vira `=` (falso positivo para
  `σ = 1/2`); erra para o lado seguro, e `\not=` nao e coberto (A4 declara).

## Oportunidades

- A classe do Achado 1 vale para qualquer simbolo que passe a ser token (proximo candidato:
  `≈`, `∈`, `~`, A4). Um teste de propriedade "termo sem o simbolo X continua casando linha
  com X entre os seus tokens" protegeria as proximas mudancas de `normalizar`. Fica como
  sugestao ao conserto, nao como OP separada, porque o conserto do Achado 1 ja o contem.
- `outbox/propostas.md` nao existe em T-230 (`ls outbox`): nada a confirmar ou recusar (§12).
