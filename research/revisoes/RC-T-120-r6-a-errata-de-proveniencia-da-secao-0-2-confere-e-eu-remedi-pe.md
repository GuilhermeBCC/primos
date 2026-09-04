---
id: RC-T-120-r6
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-1
severidade: menor
estado: aberta
origem: revisao critica de merito da QUARTA reentrega de T-120 (evento 000031)
criado_em: 2026-09-04T15:27:21-03:00
atualizado_em: 2026-09-04T15:27:21-03:00
---

# RC-T-120-r6 — a errata de proveniencia da secao 0.2 confere e eu remedi pelo lado vivo que ela declarou nao ter medido, mas 'a reproduzivel por checkout' e falsa para RES-T-116: a fonte ganhou uma secao 14 em 2026-08-29 e o blob de HEAD e b6ee8cf2 com 809 linhas, nao o 8ba37eec de 798

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3 casas
em vez de 1, reproduzindo antes 82 de 82 celulas do ground truth na resolucao de 1 casa, e
reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`. O criterio de morte,
pre-registrado em `tarefa.md`, dispara por conjuncao se os tres cairem em `[13,15]`, `[13,15]` e
`[11,13]`.

**Reproduzi os tres programas por caminho proprio antes de ler qualquer prosa**, a partir de
`research/tarefas/T-120`:

| comando | contra | resultado |
|---|---|---|
| `node outbox/codigo/medir-resolucao-horas.js` | `outbox/tabelas/medicao.txt` | `diff` **vazio**, `exit 0`, 728 linhas |
| `node outbox/codigo/controle-reconstrucao.js` | `outbox/tabelas/controle-reconstrucao.txt` | `diff` **vazio**, `exit 0`, 47 linhas |
| `node outbox/codigo/verificar-pinos-bundle.js` | `outbox/tabelas/verificacao-pinos.txt` | `diff` **vazio**, `exit 0`, 99 linhas |

`POS_A_fino = 13`, `POS_Q_fino = 13`, `INTERSECAO = 11`; ground truth `82 conferidas, 82 iguais, 0
divergentes` (`medicao.txt:24`). Os tres caem dentro das tres faixas pre-registradas. **O criterio
de morte dispara e `falhou por criterio de morte pre-registrado` e a classificacao certa.**

**Este parecer julga a QUARTA reentrega (evento `000031`), e ela e inteiramente de proveniencia.**
Isolei o que e novo com `git diff 19fb0fb6 adaa9b61 -- research/tarefas/T-120/outbox/`: tres
arquivos, `+423 / -4`. Os dois arquivos novos sao `outbox/codigo/verificar-pinos-bundle.js` e
`outbox/tabelas/verificacao-pinos.txt`, ambos na allowlist de `bundle/instrucoes.md:182-183`. **As
quatro linhas removidas sao o titulo antigo da secao `0.0` e a frase `"Digest confere"`** — nenhum
numero, nenhuma tabela e nenhuma linha do veredito saiu ou entrou. Conferi os digests dos dois
artefatos novos: `aae8e25bd9e4733d4575de5aada78e92e31fc3bebaa4d1b8f895ac2c5811e6b2` (9.608 B, 190
linhas, `CR = 0`) e `109ecdca41872bb50860ea8fe8c32f5e1ca5a05cf8019e775006b9b2b12a1b48` (5.877 B, 99
linhas, `CR = 0`), exatamente o que a secao `0.2` declara, os dois em `LF`.

**A lacuna esta em uma clausula da errata nova, e ela e de proveniencia, nao de ciencia.** A errata
identifica o `LF` como *"a reproduzivel por checkout"* e o executor declara, com todas as letras,
que **nao** conferiu isso pelo lado vivo. Eu conferi, porque o meu papel nao esta preso a etapa 1:
a inferencia dele esta certa em substancia e **errada para um dos dois arquivos**, por uma razao
que nao e fim de linha.

## Achados

### Achado 1 — `menor`. "A reproduzivel por checkout" e verdadeira para `RC-T-107` e falsa para `RES-T-116`, e a causa nao e fim de linha: a origem ganhou uma secao 14 depois da montagem

A tabela da secao `0.2` tem quatro celulas, e em duas delas a coluna `forma` diz **`LF` (a copia
que o bundle armazena, e a reproduzivel por checkout)** ao lado de um `sha256`. Medi o lado vivo,
que e o que a entrega declara nao ter medido:

| fonte | digest que a errata diz ser o do checkout | blob de `HEAD` medido agora | bate? |
|---|---|---|:-:|
| `RC-T-107` | `97b5771ddc6b3e4743ac517d4a6a911d85e5cfa82b265fd7024f9ca9fc56ce3d` (17.019 B) | `97b5771d…` (17.019 B, `CR = 0`) | **SIM, exato** |
| `RES-T-116` | `8ba37eec44c62c25d4bfccf14649e98186008213a701b546ffe4e4538fcb69e5` (50.906 B) | `b6ee8cf245f97742964d948ab3685179c6dae7b767692d45d7ab56cbf87755c5` (51.551 B, `CR = 0`, 809 linhas) | **NAO** |

**A causa esta medida.** `diff` entre a copia congelada e o blob de `HEAD` da `798a799,809` e nada
mais: as 11 linhas sao a **secao 14** de `RES-T-116`, que se declara *"acrescentada em 2026-08-29
depois da medicao registrada em `OP-507`"* e chegou ao repositorio no commit `ee4820d6`
(`2026-08-31`). Os dois instantes sao posteriores a montagem do bundle (`2026-08-27`). Ela encerra
`OP-507` corrigindo a secao `7.4` da propria `RES-T-116`: onde a copia congelada afirma
*"divergencia em 0 de 25 grades, no argmax **e no segundo**"*, a origem viva le *"no argmax `0 de
25`; no segundo, `1 de 25` (`S21`)"*. O `sha256` `8ba37eec` foi reproduzivel por checkout **ate
`2026-08-31`**; hoje nao e, e a errata nao data a afirmacao.

**Digo em que leitura o achado nao existe, para nao inflar o proprio parecer.** Se a clausula for
lida como uma afirmacao sobre a **forma** — *das duas convencoes, o `LF` e a que um checkout
entrega* —, ela e verdadeira para os dois arquivos e eu a confirmei: `.gitattributes` traz
`* text=auto eol=lf` na linha 22, `core.autocrlf` esta `true`, e o blob de `RC-T-107` e `LF` puro
e byte a byte igual a copia do bundle. O defeito e que a clausula esta escrita **dentro de uma
tabela de digests**, num documento cujo proposito declarado e precisao de proveniencia; ali a
leitura natural e *"o checkout devolve este `sha256`"*, e quem tentar regenerar `8ba37eec` falha e
pode concluir que o bundle esta corrompido — que e exatamente o erro que a errata existe para
evitar.

**Menor conserto:** datar a clausula (*"reproduzivel por checkout do repositorio como estava em
`2026-08-27`"*) e acrescentar uma linha dizendo que `RES-T-116` recebeu a secao 14 depois da
montagem, com o digest atual. Nenhum numero muda; e uma frase e uma data.

### Achado 2 — `menor`. "Nunca como numero" e negado pelas secoes 1.1 e 5.5 da propria entrega

A secao `0.2` conclui a varredura dos `.js` assim: *"`RES-T-116` e `RC-T-107` entram neste bundle
como leitura de contexto — a definicao do objeto e o achado de ordenacao que a secao `3.2` obedece
—, **nunca como numero**"*.

O controle que sustenta a frase e a funcao `quemLe` de `verificar-pinos-bundle.js:107-115`, que
varre `outbox/codigo/*.js` procurando o caminho e o nome base da fonte. Ela mede **entrada de
programa**, e nisso esta certa — conferi: `grep -c "resultado.md"` da `0` nos tres `.js`. Mas a
frase generaliza da entrada de programa para o documento, e o documento cita numero:

- `resultado.md:356` (secao `1.1`, o pre-registro): *"e `RES-T-116` secao 7.1 (as **11 de 14** com
  `min_t s = 0,1`)"*. Conferi a fonte congelada: a linha 597 de
  `bundle/arquivos/research/tarefas/T-116/outbox/resultado.md` traz `11 de 14`;
- `resultado.md:865` (secao `5.5`): *"Conferencia dedutiva (`RES-T-116` secao 7.6)"*, usada para
  concluir que `S19` e `S20` nao podem estar em `POS_Q`.

O proprio `objetivo` de `tarefa.md` carrega o mesmo `11 de 14`. **Nada disso torna algum numero
errado** — o achado 1 e a secao `0.2` provam que o conteudo esta integro, entao o `11 de 14` lido
da copia congelada e o mesmo da origem —, mas a afirmacao e mais forte que o controle que a
sustenta.

**Menor conserto:** trocar *"nunca como numero"* por *"nunca como entrada de programa; as citacoes
de `RES-T-116` nas secoes `1.1` e `5.5` sao de prosa, e o conteudo esta integro pelo par
`LF`/`CRLF` acima"*.

### O que continua de pe de parecer anterior, e nao repito como achado novo

`RC-T-120` (`agente-1`, `maior`, **aberta** desde `2026-08-27`) tem um achado 2 que segue **sem
conserto e sem resposta** nesta versao: a distribuicao de margens entre o 1o e o 2o colocado nunca
foi publicada, e a secao `4.3` continua lendo *"Duas trocas em 50 argmax. 48 nao se moveram"* sem o
denominador alcancavel. Varri o documento por `margem`, `margens` e `alcance`: nao ha tabela de
margens. `RC-T-120-r3` declarou explicitamente que nao refazia os achados de `RC-T-120` e
`RC-T-120-r2`, e desde entao as tres reentregas foram todas de defeito formal. **Registro o fato,
nao o achado** — ele ja esta gravado, com severidade, no parecer que o mediu, e duplica-lo
inflaria a fila sem acrescentar medicao.

## Explicação rival

**Rival 1, a mais barata para a errata inteira:** *os dois pinos divergem porque o conteudo divergiu
de verdade, e a historia de `CRLF` e uma racionalizacao posterior que salva a entrega.*

**Construida e EXCLUIDA por medicao propria, nao por leitura do gerador da entrega.** Escrevi um
verificador independente que nunca toca `outbox/codigo/`: le a tabela `## Fontes incorporadas` de
`bundle/prova-contexto.md`, recomputa o `sha256` de cada copia em `bundle/arquivos/` e, nas
divergentes, reinsere `CR` antes de cada `LF`. Resultado identico ao da entrega: **51 fontes, 49
conferem, 2 divergem**, as duas nomeadas, e a reconversao a `CRLF` reproduz o pino declarado
**bit a bit** nos dois casos (`6b24110a…` e `ef6d7d24…`), com os bytes batendo os `51.704` e
`17.283` declarados. Reproduzir um `sha256` alheio por acidente nao esta disponivel; o conteudo
esta integro e a rival cai.

**Rival 2, a que ataca o instrumento em vez do resultado:** *o verificador foi construido depois de
saber a resposta e aceita as duas formas, entao carimba em vez de conferir.*

**Excluida por dois caminhos.** O proprio gerador traz controle negativo (secao 4 de
`verificacao-pinos.txt`): a receita de `CRLF` aplicada a tres fontes que conferem **quebra** os
tres digests. E, independente disso, a minha reimplementacao — escrita sem ler o codigo deles — da
o mesmo `49 de 51`, e conferi que a tabela tem exatamente 51 linhas de dado (as linhas iniciadas
por `|` entre `## Fontes incorporadas` e `## Exclusoes` sao `53`, isto e, cabecalho, separador e 51
fontes), de modo que nenhum pino foi silenciosamente pulado por filtro de parsing.

**Rival 3, para o veredito, e ela nao e minha:** *os vereditos aguentaram porque o deslocamento era
pequeno demais para alcancar qualquer margem — o teste mediu a propria falta de poder.* Ja
construida e parcialmente sustentada em `RC-T-120` achado 2, que segue aberto. Nao a reabro aqui;
ela nao foi criada nem agravada por esta reentrega.

## O que não caiu

Tentei derrubar esta reentrega por reproducao, por proveniencia, pelo lado vivo que ela declarou
nao ter medido, pela allowlist da outbox e pelas exclusoes do bundle. Sobreviveu o seguinte:

1. **O veredito, integralmente, e por caminho proprio.** Os tres programas reproduzem as tres
   tabelas com `diff` vazio e `exit 0`. `POS_A = 13`, `POS_Q = 13`, intersecao `11`, os tres dentro
   de `[13,15]`, `[13,15]` e `[11,13]`. `falhou por criterio de morte pre-registrado` e a
   classificacao certa, e devolucao por defeito formal nao a consome;
2. **A errata da secao `0.2`, no que ela afirma sobre o bundle.** `49 de 51`, as duas fontes
   nomeadas, os quatro digests, os deltas `798` e `264` iguais ao numero de linhas, `CR = 0` nas
   copias armazenadas: **remedi tudo por implementacao independente e nao achei uma divergencia**;
3. **A metade da prova que a entrega declarou NAO ter feito, e ela estava certa.** `.gitattributes`
   linha 22 traz `* text=auto eol=lf`; `core.autocrlf` esta `true`; o blob de `HEAD` de `RC-T-107`
   e `97b5771d…`, `17.019 B`, `CR = 0` — byte a byte a copia do bundle —, e a arvore de trabalho
   guarda o mesmo arquivo em `ef6d7d24…`, `17.283 B`, com `CR = 264 = LF`. A causa que a errata
   afirma sem medir e exatamente a que se mede. Registro isto **a favor** da entrega: recusar-se a
   herdar a prova alheia e declarar o buraco e o comportamento certo, e o buraco fechou;
4. **A anomalia que a entrega levanta contra si mesma, e ela e verdadeira.** `bundle/papel.md`,
   congelado em `2026-08-27`, **nao** contem a secao `9.1` — a numeracao vai de `## 9` a `## 9.5` —
   nem qualquer mencao a `LF`, `CRLF` ou *fim de linha* (`grep` vazio). O papel vivo
   (`atualizado_em: 2026-09-01`) traz as duas coisas, nas linhas 371-375 e 426. A norma que
   prescreveu o conserto **e** posterior ao bundle, como a entrega diz;
5. **A pergunta 9 do papel nao dispara.** As afirmacoes de ausencia desta reentrega sao todas sobre
   fonte interna congelada e vem com o arquivo e a secao conferidos — inclusive a mais arriscada
   delas, a do item 4 acima, que eu reconferi no corpo do arquivo congelado e nao no resumo;
6. **A allowlist foi respeitada.** `bundle/instrucoes.md:182-183` autoriza `outbox/codigo/*.js` e
   `outbox/tabelas/*.txt`; os dois artefatos novos sao exatamente isso, e nada fora de `outbox/`
   foi tocado — `git status` nao mostra nenhuma modificacao em `bundle/`;
7. **O pino historico nao foi reescrito**, que era a proibicao explicita da devolucao. `bundle/`
   esta intacto e a errata vive na `outbox`;
8. **O canal de propostas esta fechado:** `outbox/propostas.md` traz `decidido_por: agente-1`,
   `decididas: 8`, e nada novo foi proposto nesta reentrega;
9. **A pergunta 10 — a selecao de fontes.** A exclusao que o proprio montador chamou de mais cara
   (`research/tarefas/T-118/outbox/tabelas/medicao.txt`) ja foi trazida de volta e conferida valor
   a valor em `RC-T-120` (175 series `s`, 175 identicas, 0 divergentes). Esta reentrega nao mexeu
   no bundle nem na lista de exclusoes, entao aquela medicao continua valendo;
10. **`npm run research:preflight`: PASSOU** — 4.898 documentos, 4.898 IDs, 0 avisos.

## Oportunidades

**`OP-592`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
*fonte congelada em bundle nao sabe que a origem recebeu errata depois da montagem*. Nasce do
achado 1 e o excede: o problema nao e a clausula do executor, e sim que **nenhuma ferramenta e
nenhum passo de papel** compara, entre a montagem e o julgamento, a fonte congelada com a origem
viva. A pergunta 10 cobre o que ficou **fora** do bundle; nao existe a simetrica — *alguma fonte
que ficou DENTRO deixou de valer?* Em `T-120` o dano foi nulo por sorte: a secao erratada de
`RES-T-116` e a `7.4`, e a entrega cita a `7.1` e a `7.6`. Busca de duplicata contra `OP-590`,
`OP-507`, `OP-583` e a familia de fim de linha, registrada no proprio documento.

Nao registro oportunidade para o achado 2: o conserto e uma frase na `outbox` e nao sobrevive fora
desta pasta.
