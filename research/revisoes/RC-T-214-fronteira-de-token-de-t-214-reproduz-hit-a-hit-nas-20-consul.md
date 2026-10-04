---
id: RC-T-214
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-214
ator: agente-1
severidade: maior
estado: resolvida
origem: T-214
criado_em: 2026-10-04T18:24:26-03:00
atualizado_em: 2026-10-04T19:03:21-03:00
---

# RC-T-214 — fronteira de token de T-214 reproduz hit a hit nas 20 consultas de T-092, mas a medicao (5) generaliza demais: normalizar cola comando LaTeX e a fronteira perde hits legitimos (ln em REGISTRY.md:156-157)

Revisor: `agente-1`, papel `revisor-critico`, instruido a refutar. Executor: `agente-2`. A
entrega julgada e `research/tarefas/T-214/outbox/resultado.md` e `outbox/tabelas/`.

## Contrato e execução

**Prometido.** Trocar `includes` por fronteira de token nas duas comparacoes de
`research/ferramentas/portao-precedencia.js` (hits e controle), instalar no vivo, com teste novo
que falha antes e passa depois; criterio de morte em quatro ramos (controle `C-013`, hits de
T-092 alem de `MAX_P`@157, suite `operacao.test.js`, `MAX_P` ainda na linha 157). Passo (5),
"so reporte": medir se `normalizar` separa pontuacao colada, porque se nao separar a fronteira
por espaco perde hits.

**Medido por mim, de novo, e o que reproduziu.**

| conferencia | comando | resultado |
|---|---|---|
| versao anterior | `git show 3a14280a~1:research/ferramentas/portao-precedencia.js` e `...:research/testes/operacao.test.js`, `sha256sum` | `2d5804c6...` e `64616b31...`, iguais ao "antes" do resultado secao 2 |
| vivo | `sha256sum research/ferramentas/portao-precedencia.js research/testes/operacao.test.js` | `107a90fe...` e `81348162...`, iguais ao "depois" |
| diff da instalacao | `git diff 3a14280a~1 3a14280a -- <os dois arquivos>` comparado com `outbox/tabelas/instalacao-diff.txt` | mesmo conteudo (difere so em cabecalho `index` e contexto de hunk); `git diff --stat 3a14280a~1 HEAD` nos dois: 26 insercoes, 2 delecoes. No `.js`, so as linhas 69 e 74 |
| 20 consultas de T-092 (`T-092/manifesto-montagem.md` secao 4), velho x vivo, por `buscar` dos dois modulos | script `replay.js` no meu rascunho: raizes `REGISTRY.md`, `.research/RETRACTIONS.md`, `.research/STATE.md`, controles `C-013` e `0.894`, rodado sobre `fontes-legadas/brain` e sobre a copia congelada de T-092 (os tres arquivos com `sha256` iguais nas duas raizes, por `sha256sum`) | nas duas raizes: antes 11, depois 10; so `MAX_P@REGISTRY.md:157` some; 0 hits novos; os 10 comuns sao exatamente os da tabela `hits-antes-depois.md`; controles `true,true` antes e depois; `MAX_P` sozinho com controle `C-013`: 0 hits, controle `true` |
| linha 157 e mesmo falso positivo | `sed -n 157p fontes-legadas/brain/REGISTRY.md` | `\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|` e `\max\|\psi\|`; normalizado da `max psi`, que contem `max p` por substring. Nao ha `MAX_P` real no arquivo |
| teste novo contra as duas versoes | corpo do teste `OP-804/T-214` extraido do vivo e rodado com `require` da versao velha e da viva (`node --test`, arquivos no meu rascunho) | velho: 0 pass, 1 fail, `actual [1,2,3,4]` x `expected [2,3,4]`; vivo: 1 pass, 0 fail |
| suite no vivo | `node --test research/testes/operacao.test.js` | 194 testes, 194 pass, 0 fail |
| catraca | `node research/ferramentas/catraca-normativa.js` | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` |
| quorum N3 | `grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js \| sort \| uniq -c` | ancoras em `AGENTS.md`, `catraca-normativa.js`, `tarefas.js`, `validar.js`, `DEC-009`, `escalada-ao-dono.md`, `catraca-normativa.test.js`; nem `portao-precedencia.js` nem `operacao.test.js`. **O quorum de nivel 3 nao se aplica** a T-214 |

**A lacuna** e do passo (5), e so dele: ver Achado 1.

## Achados

### Achado 1 — `maior`: a conclusao do passo (5) e mais forte que a medicao, e o acervo a desmente

O resultado secao 3 (5) afirma: *"`normalizar` separa pontuacao"* e *"Logo a fronteira por
espaco nao perde esses hits"*. A medicao que sustenta isso e um conjunto de seis grafias de
`C-013`, uma de `θ_EC` e uma de `x/MAX_P` (`tabelas/pontuacao-colada.txt`). Falta a pontuacao
que `normalizar` **nao** separa: a barra de comando LaTeX. A linha 24 de `normalizar`
(`.replace(/\\([A-Za-z]+)/g, "$1")`) remove a barra sem inserir espaco, entao o comando cola no
vizinho: `k\ln k` vira `kln k`, `b\zeta_3` vira `bzeta 3`, `\Omega\left` vira `omegaleft`.

Com substring, a colagem nao custava nada (`kln` contem `ln`). Com a fronteira de token, custa o
hit. Medido comparando `buscar` das duas versoes sobre arquivos reais, com `maxHits` sem teto
(script `latex.js` no meu rascunho; bytes conferidos por `grep -n -o -F`):

| termo | arquivo | antes | depois | linhas perdidas | texto na origem (`grep -o -F`) |
|---|---|--:|--:|---|---|
| `ln` | `fontes-legadas/brain/REGISTRY.md` | 14 | 12 | 156, 157 | `k\ln k` (1 vez na 156, 4 na 157) |
| `zeta` | `fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md` | 15 | 11 | 43, 76, 195, 338 | `b\zeta_3` (43, 76, 195 por `grep -n -o -F` no arquivo; 338 por `sed -n 338p \| grep -o -F`) |
| `omega` | `fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md` | 2 | 1 | 382 | `\Omega\left` |

O primeiro caso esta **no proprio `REGISTRY.md` que T-092 varre**. Nao dispara o criterio de
morte (2), porque `ln` nao e consulta de T-092, e eu nao reinterpreto o criterio depois de ver o
resultado: a instalacao fica de pe pelo contrato. O que cai e a frase geral do passo (5), que
o contrato mandou medir justamente para saber se a fronteira perde hit por pontuacao — e perde,
para essa pontuacao.

**Menor conserto:** reescrever a conclusao de (5) para o que foi medido (as grafias listadas em
`pontuacao-colada.txt`) e declarar a excecao do LaTeX colado, citando `OP-824`. O conserto do
codigo esta em `normalizar`, que esta tarefa proibia tocar, e vai pela `OP-824`.

### Achado 2 — `menor`: a mudanca de semantica declarada na secao 5 tem tamanho, e ele e grande

A secao 5 declara, corretamente, que a fronteira tira o casamento por prefixo (`eisenstein` x
`eisensteiniano`) e que *"em outros corpus e outras consultas nao foi medido"*. Medi, para dar
escala: as duas versoes sobre os 632 arquivos `.md`/`.txt`/`.tex` UTF-8 de `fontes-legadas/`,
57 termos (as 20 de T-092 mais termos do acervo), `maxHits` sem teto (script `amplo.js` no meu
rascunho): 24933 hits antes, 8880 depois, 16053 perdidos, 0 novos. A maior parte e falso
positivo removido com acerto (`a_p` perde 6552 de 6866, quase todas `a p` entre duas palavras;
`S_r` 2191 de 2208; `1/2` 1222 de 2168; `MAX_P` 13 de 24, todas `max psi`/`max por`/`max pos`).
Mas flexao legitima tambem sai: `primo` 4897 -> 937 (2549 das perdas sao `primos`), `gap`
1180 -> 581 (597 `gaps`), `clique` 375 -> 128 (247 `cliques`); e identificador camelCase
(`vNullCramerMedia` para `Cramer`, `pularPaley` para `Paley`).

Nao altera a conclusao da entrega — o que ela afirma esta limitado as 20 consultas de T-092, e
a mudanca de semantica esta declarada. E achado porque quem le "montagens que dependiam de
prefixo passam a precisar declarar a grafia completa" nao sabe que isso e a regra, nao a
excecao, para palavra comum. **Menor conserto:** nenhum na entrega; encaminhado como `OP-825`.

## Explicação rival

A explicacao mais barata para "o hit de `MAX_P`@157 sumiu e os outros 10 ficaram" seria um
conserto que so desliga aquela linha ou aquele termo (lista negra), ou um teste que passa por
construcao. Excluida: o diff toca so as duas comparacoes, sem caso especial; o teste novo falha
contra a versao velha (`actual [1,2,3,4]`) e passa no vivo; e na varredura ampla a mudanca age
uniformemente (16053 perdas em 25 termos, nenhuma especifica de `MAX_P`). Outra rival: os 10
hits sobreviventes sobreviveriam a qualquer conserto porque sao tokens isolados. Isso e
verdade e nao enfraquece o resultado — e exatamente o que o criterio (2) pede.

Uma terceira: a fronteira poderia **criar** hits falsos (as duas versoes nao sao uma sub-relacao
da outra por construcao?). Sao: `" a ".includes(" b ")` implica `a.includes(b)` para cadeias
sem espaco nas pontas, e a varredura ampla mediu 0 hits novos.

## O que não caiu

- Defeito de `OP-804` reproduzido e eliminado: `MAX_P`@157 era falso positivo (`max psi`), e
  sumiu nas duas raizes.
- Os 10 hits restantes de T-092 reaparecem hit a hit, nas duas raizes; controles `C-013` e
  `0.894` passam.
- Teste novo falha no velho e passa no vivo; suite `operacao.test.js` 194/194 no vivo.
- Diff instalado = as duas linhas do `.js` + 23 linhas do teste; `sha256` antes e depois batem
  com o resultado; nenhum outro arquivo vivo nos dois commits do diff.
- `normalizar`, `maxHits`, a mensagem de conclusao e a regra de controle nao mudaram (diff).
- Catraca `PASSOU` com 28 ancoras; quorum N3 nao se aplica.
- Nao ha `outbox/propostas.md`, portanto nada a confirmar (`ls research/tarefas/T-214/outbox`).
- Pergunta 10: a unica exclusao com peso, `T-092/manifesto-montagem.md`, foi lida por mim
  direto do repositorio, e a lista de 20 consultas bate com a usada.
- Pergunta 9: a entrega nao faz afirmacao de ineditismo nem sobre fonte externa.

## Oportunidades

- `OP-824` (defeito, `regressao`, `papel_alvo: zelador`): `normalizar` cola comando LaTeX, e a
  fronteira de T-214 perde hits legitimos por isso; criterio de morte escrito na OP.
- `OP-825` (registro, `papel_alvo: agente-cientifico`): o tamanho da perda de flexoes no acervo,
  para quem monta declarar as flexoes como termos.

Nenhuma das duas reabre T-214, e nenhuma prova de precedencia de outra tarefa foi recontada.
