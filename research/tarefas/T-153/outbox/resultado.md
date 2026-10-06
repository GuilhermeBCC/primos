---
id: T-153-resultado
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# T-153 — cláusula de varredura de ausência para `AGENTS.md` §2.10: redação final e critério de morte

Executado por `agente-4` (papel da tarefa: `revisor-integrador`) em 2026-10-06, sobre o bundle
`bundle:37898554-8f20-4f8b-9259-62dbc03dfccd`, cuja montagem também foi de `agente-4` (evento
`000009`). Escopo fixado pelo reescopo do diretor `agente-2` (evento `000007`, `OP-741`) e por
`bundle/instrucoes.md` §ENTREGA, itens a, b e c.

A ideia da cláusula e o texto de partida são o anexo de `PROP-T-150`
(`research/tarefas/T-150/outbox/propostas.md`, linhas 124–156 na cópia congelada); a autoria
intelectual é de Guilherme Farias Lima. Esta entrega mede o anexo, conserta o que a medição
desmentiu e aplica o critério de morte.

**Esta entrega não edita `AGENTS.md`** nem qualquer outra norma viva (item c, §4 abaixo).

---

## 0. Proveniência e como regenerar

| | |
|---|---|
| integridade do bundle | `sha256sum -c` dos 48 `frozen_sha256` da tabela *Fontes incorporadas* de `bundle/prova-contexto.md` contra `bundle/arquivos/` → **48 OK, exit 0** (rodado antes da transição para `executando`) |
| script | `outbox/codigo/criterio-de-morte.js` (`module.exports` + `require.main`) |
| comando | `node outbox/codigo/criterio-de-morte.js --bundle bundle --trabalho <pasta temporária>`, a partir de `research/tarefas/T-153/` |
| saída | `outbox/tabelas/criterio-de-morte.txt` (JSON integral) |
| ambiente | `grep (GNU grep) 3.0` (campo `caminho_velho.versao_grep`), `node v26.7.0` (campo `motor_versao`) |

O script lê **somente** o bundle. O `.tex` não está em `bundle/arquivos/`: os bytes saem do
ANEXO A de `bundle/arquivos/research/tarefas/T-150/bundle/instrucoes.md` pela transformação
declarada naquele anexo e são conferidos contra o pino **antes** de qualquer medição —
`tex.sha256 = 625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0`,
`tex.bytes = 34621`, `tex.confere = true`. A pasta `--trabalho` recebe a materialização do
`.tex` e da §5 (necessária porque `busca-literal.js` só varre arquivos sob uma raiz); nada é
escrito fora dela e da outbox.

Desvio declarado: o script executa `grep` e `bash` do ambiente (o caminho velho precisa ser
reproduzido para ser comparado). Isso é execução de binário, não leitura do repositório fora do
bundle.

---

## 1. Os números do anexo, cada um com fonte por comando (item a)

Todos os valores abaixo são campos de `outbox/tabelas/criterio-de-morte.txt`, gerados pelo
comando da §0 sobre as cópias congeladas.

| afirmação do anexo | medido | campo |
|---|---|---|
| `T-120` usou `grep -icF`, em `manifesto-montagem.md:573` | linha **573** contém ``Termos buscados um a um com `grep -icF` `` | `numeros_do_anexo.t120_linha_do_grep_icF` |
| `T-120` publicou **22** termos como zero | **22** termos entre crases no parágrafo da linha 573; a linha diz `ZERO ocorrencias` (`true`) | `t120_termos_contados`, `t120_termos`, `t120_linha_diz_ZERO` |
| "um comando que nunca contou nada" | recontagem sem `grep` (linha contém o termo, sem caixa) nos três arquivos do brain deste bundle: **21 zero, 1 não-zero** (`P25`, 8 linhas). Confirma `OP-599`: a conclusão de `T-120` sobreviveu, o método não | `recontagem_t120` |
| grafias `-iF`, `-Fi`, `-icF` | as três presentes no anexo (2, 1, 1 ocorrências entre crases) e no cabeçalho de `busca-literal.js` (1, 1, 1) | `grafias_no_anexo` |
| "Medido em 2026-09-04" | `criado_em: 2026-09-04` em `OP-598` e em `OP-599` | `data_2026_09_04` |
| abort = `exit 134`; sob pipe, zero linhas com exit 0 | reproduzido **hoje** na §5: `grep -n -i -F -e 'Perron' <§5> \| head -20` → 0 linhas, status do shell **0**, `PIPESTATUS=134 0` | `caminho_velho.perron_sob_pipe` |
| (não estava no anexo) a assinatura via Node | `spawnSync("grep", ["-c","-i","-F","Perron", <§5>])` → status **1536**, `signal: null`, stderr **vazio** | `caminho_velho.direto_iF` |

Limite da recontagem: os três arquivos são as cópias **deste** bundle (sha `c11f467a…`,
`1abcb23d…`, `662e222b…`), não as que `T-120` congelou. O único elo entre as duas é a contagem
de linhas — 285, 70 e 21, iguais às que `T-120` declarou —, que é elo fraco. O `P25` não-zero
casa dentro de `secp256k1` segundo `OP-599`; não reli as 8 linhas aqui.

**O que a medição corrigiu no anexo.** Duas coisas, e só elas:

1. o anexo descreve o abort por uma assinatura (`exit 134`, `Aborted` no stderr). Medido hoje,
   são três formas, e **nenhuma das duas reproduzidas aqui deixou texto no stderr**: `134` dentro
   de `PIPESTATUS` com status agregado `0`, e `1536` por `spawnSync` do Node. A nota posterior de
   `OP-598` (`OP-604`) já registrava o `1536`. Regra escrita contra "134" falha na rota que as
   ferramentas do fluxo usam, que é Node;
2. o anexo fala em "a ferramenta do fluxo" sem nome, porque em 2026-09-04 ela ainda estava numa
   outbox. Hoje ela é `research/ferramentas/busca-literal.js` (promovida por `T-152`, segundo o
   cabeçalho da cópia congelada), e a cláusula a nomeia.

E uma precisão de linguagem: `busca-literal.js` declara, na própria `conclusao`, que o controle
positivo reencontrado é **"instrumento operacional, NAO atestado de ausencia"**. O anexo dizia
isso pelo avesso ("o zero não distingue…"); a redação final mantém o sentido e não promete mais
que isso.

---

## 2. Redação final proposta (item a)

Acrescentar ao fim de `AGENTS.md` §2.10, depois do parágrafo *"Rodar é mais barato que
corrigir."* e antes de `### 2.11` (posição conferida no ANEXO B de `bundle/instrucoes.md`,
`AGENTS.md` sha `30ca75a3…`, linhas 141–175 do texto reconstituído):

```
**Afirmação de AUSÊNCIA pede mais que o comando.** Dizer "isto não aparece nas fontes" é o
caso em que nomear o comando não basta, porque um comando pode falhar em silêncio e devolver
zero. Medido em 2026-09-04 (`OP-598`, `OP-599`) e reproduzido em 2026-10-06 (`T-153`): neste
ambiente o `grep` aborta quando `-i` e `-F` são pedidos juntos — em qualquer grafia, `-iF`,
`-Fi`, `-icF` — e o abort tem mais de uma cara: `134` pelo shell; `1536`, com stderr vazio, por
`spawnSync` do Node; e, sob pipe, status `0` com ZERO LINHAS, porque o status do pipeline é o do
último comando. `T-120` publicou 22 termos como "zero ocorrências" com um comando que nunca
contou nada, e o comando estava nomeado, textualmente, como esta regra manda.

Então, para afirmar ausência, publique três coisas além do comando:

1. **o motor** que respondeu — não "grep", mas qual, com versão: um binário pode não existir,
   ou ser outro, onde o próximo leitor rodar;
2. **o denominador** — quantos arquivos foram varridos, sob quais raízes, e quantos foram
   ignorados por não decodificarem. Zero sobre corpus parcialmente ilegível não é ausência;
3. **um controle positivo** — um termo que comprovadamente está no corpus e que a mesma
   varredura, pelo mesmo caminho, reencontrou. Ele prova que o instrumento estava lendo, não
   que o termo está ausente; sem ele, o zero não distingue "não está lá" de "o instrumento não
   estava lendo".

`-i` com `-F` é proibido neste ambiente. Use `-i -E` com o padrão escapado, ou
`research/ferramentas/busca-literal.js`, que recusa a combinação, classifica o abort e não
devolve zero sem controle positivo.
```

**O que esta redação NÃO faz** (mantido do anexo): não reaudita varredura passada. O
levantamento de quantas afirmações de ausência do acervo dependem de `-i -F` é objeto de outra
oportunidade (`OP-605`, segundo a decisão registrada em `OP-599`; `OP-605` não está no bundle e
não foi lida).

---

## 3. Critério de morte, aplicado (item b)

**Critério** (`tarefa.md`): se, escrita a cláusula, a varredura de `paper_spectralsquarefree.tex`
§5 por `Perron` feita sob a norma nova ainda puder produzir zero linhas sem que nada no rito
acuse — se a norma não alterar o que um revisor consegue cobrar —, a cláusula cai.

**Corpus.** §5 = `\section{Flutuações Analíticas, FFT e Zeros de Riemann}`, linhas **304–354** do
`.tex` (5011 B, sha `6cc2833a…`), delimitada pelo 5º e 6º `\section{` (campo `secao5`).
`Perron` ocorre **1** vez na §5 e **1** vez no arquivo inteiro, por contagem de substring em JS.

**A mesma varredura pelos dois caminhos:**

| | caminho velho (o de `OP-598`) | caminho sob a cláusula |
|---|---|---|
| comando | `grep -n -i -F -e 'Perron' <§5> \| head -20` | `busca-literal.js` `buscar`, `--ignorar-caso`, literal |
| motor | `grep (GNU grep) 3.0` — **não declarado** no registro de `OP-598` | `node v26.7.0` (e `rg-harness`, ripgrep 14.1.1, na rota `auto`) |
| denominador | não declarado | `arquivos_varridos: 1`, `arquivos_ilegiveis: []` |
| resultado | **0 linhas**, status 0 (`PIPESTATUS=134 0`) | **1 hit**, §5 linha 14 = linha **317** do arquivo |
| controle positivo pelo mesmo caminho | `FFT` (presente na §5): **0 linhas**, `PIPESTATUS=134 0` | `Perron` como controle de um termo ausente (`Selberg`): `passou: true`, 1 hit |

**A resposta à pergunta do critério: a norma nova altera o que um revisor consegue cobrar.**
Três cobranças que hoje §2.10 não autoriza e a cláusula autoriza, cada uma mordendo
exatamente o registro de `OP-598`:

1. **pela letra, antes de rodar nada**: o comando registrado contém `-i -F`, que a cláusula
   proíbe. `busca-literal.js auditarGrep` sobre aquele argv devolve `seguro: false, aborta: true`
   (campo `caminho_novo.auditoria_do_comando_velho`) — a proibição é conferível por máquina, não
   só por leitura;
2. **pela ausência dos campos**: o registro não publica motor nem denominador; o revisor pode
   devolver a afirmação de ausência por falta deles, sem precisar suspeitar do `grep`;
3. **pelo controle positivo, que falha**: exigido o controle pelo mesmo caminho, ele **também**
   dá zero (`FFT`, linha acima). Um zero no termo e um zero no controle é o sinal que separa
   "não está lá" de "o instrumento não lia" — e aqui ele aparece.

E o caminho que a cláusula manda usar reencontra `Perron` em ambas as rotas medidas. Logo, sob
a cláusula, a varredura do critério **não** pode produzir zero linhas sem que o rito acuse: o
comando que produziu o zero é proibido, e o zero chega sem controle positivo que passe.
**O critério de morte não dispara.**

**Limites do que isto afirma.**

- O critério mede o que um revisor **consegue** cobrar, não o que ele **vai** cobrar. A
  cláusula é norma de prosa; a única parte com guarda em código é a que `busca-literal.js` já
  tem para quem a usar. Um `grep -i -F` digitado à mão fora da ferramenta continua possível; o
  que muda é que o registro dele fica defeituoso pela letra.
- Controle positivo pelo **mesmo caminho** é o que pega este defeito, porque o abort é das
  flags e não do termo. Um defeito que dependa do termo (dobra de caixa Unicode, grafia — a
  família de `OP-253` e `OP-606`) passaria pelo controle; a cláusula não promete cobri-lo.
- A rota `auto` de `busca-literal.js` resolveu para `rg-harness`, que a própria ferramenta
  declara "Rota FRAGIL" (campo `motor_porque`). A medição de referência é a rota `node`.
- Uma configuração, um corpus, um termo: rigor **R2** no máximo para a afirmação "a cláusula
  morde". Não é resultado científico e não pretende superfície canônica.

---

## 4. Quem escreve em `AGENTS.md`, e quando (item c)

Esta entrega **não** escreve em `AGENTS.md`. O texto da §2 fica na outbox.

`AGENTS.md` é arquivo de nível 3: `research/ferramentas/catraca-normativa.js` o lista primeiro
em `ARQUIVOS_N3` (linha 65 da cópia congelada) e fixa para o nível 3 `quorum: 3` em
"linhagens independentes" (linha 56). A escrita só ocorre na **integração**, depois de parecer
de mérito do `revisor-critico` e conformidade do `revisor-integrador`, com o quórum de nível 3
que `DEC-010` exige, conferido por
`node research/ferramentas/catraca-normativa.js quorum --id T-153`.

**Lacuna declarada, e ela é do rito, não desta outbox.** Lendo a cópia congelada de
`catraca-normativa.js` (linhas 258–260), a cobrança que **bloqueia** a transição
(`exigirQuorumNivel3`, em `tarefas.js`) dispara "quando a entrega tocou arquivo guardado por
âncora", e as âncoras de `AGENTS.md` que a cópia lista são todas de §2.5 (`grep -a -c 'arquivo: "AGENTS.md"'` → 9 linhas: 79–86 e 138). Uma edição
só em §2.10 pode, portanto, não acionar o bloqueio automático. `tarefas.js` não está no bundle;
**não conferi** o comportamento — é leitura, não medição. Quem integrar roda o comando de
quórum à mão e não confia no silêncio da transição.

Há ainda uma tensão de forma que o integrador precisa ver: o papel desta tarefa é
`revisor-integrador`, e o executor dela (`agente-4`) fica, pela separação, impedido de julgar
ou integrar a própria entrega. A escrita em `AGENTS.md` é ato de **outro** ator.

---

## 5. Pacote mínimo

- documento: este; artefato de validação: `outbox/codigo/criterio-de-morte.js`; resultado
  salvo: `outbox/tabelas/criterio-de-morte.txt`; entrada e saída reproduzíveis: §0;
- o que mudou em relação à versão anterior (o anexo de `PROP-T-150`): as três assinaturas do
  abort, o nome da ferramenta, a precisão sobre o alcance do controle positivo, e "com versão"
  no item do motor; o resto é o texto do anexo com acentuação;
- limitação conhecida: §3 *Limites* e a lacuna da §4;
- próximo teste: na integração, `catraca-normativa.js quorum --id T-153` e, depois de escrita a
  cláusula, um `grep -c` do título *"Afirmação de AUSÊNCIA pede mais que o comando"* em
  `AGENTS.md` como conferência de que entrou uma vez, dentro de §2.10.

`OP-741` (montagem sem o anexo): o anexo e `AGENTS.md` estão no bundle desta entrega
(evento `000009`); o encerramento é de quem concluir a reentrega, segundo o evento `000007`.
