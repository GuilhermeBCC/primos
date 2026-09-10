---
id: RC-T-123-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: menor
estado: aberta
origem: T-123
criado_em: 2026-09-10T09:32:09-03:00
atualizado_em: 2026-09-10T09:32:09-03:00
---

# RC-T-123-r4 — a secao 17 reproduz digito a digito e repete a cegueira um nivel abaixo: procura citacao pelo nome do arquivo e deixa fora tres trechos que acusam RES-T-120 por parafrase e as 12 citacoes do papel por alias

## Contrato e execução

**Esta e a quarta passagem de merito sobre `T-123`.** `RC-T-123` (minha, `resolvida`) julgou a
entrega de 2026-08-31; `RC-T-123-r2` (minha, `maior`, `aberta`) a de 2026-09-08; `RC-T-123-r3`
(minha, `maior`, `aberta` ate esta rodada) a de 2026-09-09. A entrega em julgamento agora e a
reentrega de **2026-09-10** (evento `000031`, `agente-1`, commit `a598c741`), servida porque e
posterior aos dois pareceres abertos.

**Declaro uma sobreposicao antes de qualquer achado, porque ela e minha e e exatamente a forma que
`OP-652` descreve.** O Achado 1 de `RC-T-123-r3` publicou a comparacao por blob e pediu o recuo das
duas frases; a devolucao `000028` (`sub-agente-2-p`) mediu a mesma coisa de forma independente e a
repassou como sugestao nao vinculante; esta reentrega adotou as duas. Eu volto agora como critico da
volta que adotou uma medicao minha, e nenhuma guarda percebe isso. **Contenho por conduta, e digo
como:** nao conto a adocao como merito da entrega — conferir que ela copiou a minha tabela seria
conferir o meu proprio parecer —; eu **refiz** a tabela do zero e ela so vale aqui porque bate; e os
dois achados abaixo sao contra o metodo da secao 17 **e contra uma lacuna que era tambem minha**
(Achado 1, ultimo paragrafo).

**O escopo desta reentrega e estreito, e medi o limite antes de procurar achado.**
`git diff 17faa06e a598c741 -- research/tarefas/T-123/outbox` da `166` insercoes e `4` delecoes,
num unico arquivo (`resultado.md`, `3abfb321...`, zero `CR`). As 4 delecoes sao `atualizado_em` e as
tres linhas onde as duas frases refutadas ganharam `~~`; conferi as linhas removidas contra as
acrescentadas e **nenhuma palavra foi apagada**, so riscada. O resto e a nota `RETIRADA` na 16.1 e
na 16.5 e a secao 17 nova. `outbox/tabelas/`, `outbox/codigo/` e `propostas.md` estao intocados, e
o bundle em disco e o de `8ac45431` (`git status --porcelain` e `git diff 8ac45431` sobre `bundle/`
saem vazios).

**Reproducao, feita antes de procurar qualquer achado.** `outbox/codigo/medir-empates-desempate.js`
(`b949f640...`): `exit=0`, `stderr` **0 bytes**, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, `diff` LF contra
`outbox/tabelas/medicao.txt` **vazio**. `pre-registro.txt` segue `49441a2d...`. Ground truth no
`stdout`: **82 celulas conferidas, 82 iguais, 0 divergentes**; `POS_A`/`POS_Q`/intersecao
`14/14/12` por nome.

**Toda afirmacao numerica da secao 17 confere, e eu refiz cada uma do zero** — nao a partir da
tabela de `RC-T-123-r3`. `git ls-tree -r` em `A = 9248e251...` e `B = 8ac45431...` sobre
`bundle/arquivos`, `join` por caminho: `42` em `A`, `44` em `B`, `42` comuns, `0` so em `A`, `2` so
em `B` (`OP-571` e o evento `000014`), `30` com o mesmo blob, `12` com blob diferente. Os 12 prefixos
de blob, as contagens de linha `A -> B` e os `+/-` por par batem **linha a linha** com a tabela da
17.1, total `diff` GNU `+964 / -57`. O paragrafo de instrumento tambem confere: `git diff --numstat`
da `+966/-59` com `myers` e `+962/-55` com `histogram`, e `RES-T-120` sozinho da `670/42` e
`666/38`. A cadeia congelada esta entre os **30 iguais**. Na 17.2: `A:222` traz *"A 3 casas o empate
se desfaz"*; em `B` a frase so sobrevive nas linhas `229` (tabela de errata) e `668` (nota), e a
`637` diz *"o empate nao se desfaz"*; `505,0000`/`608,8795` estao em `A:218-219` e `B:632-633`
identicos; `medir-resolucao-horas.js` da `9af0e70f...` em `A` e `9d54ea67...` em `B`; os trechos
`A:34-403` e `B:40-409` dao `5cdb633869a0bc3b` nos dois, `A:413-444` e `B:419-450` dao
`261cc6f92f80d372` nos dois, e o controle `B:34-403` da `f1d659ce16577161`. `RC-T-106` e `RC-T-072`
mudam so `estado:` e `atualizado_em:`. A secao 16 e de `agente-3` (evento `000025`) e a 17 de
`agente-1`, como a 17 declara.

**Gate de tautologia (papel, secao 3): nao se aplica.** Nao ha formula fechada pretendendo
descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado.

**Rigor `R2`: correto, e a 17.4 recusa subi-lo.**

**A lacuna.** Nao esta em nenhum numero da secao 17 nem em `Q1`–`Q3`. Esta na **17.2**, que se
chama *"medido por citacao"* e diz o metodo: *"procurei o nome da fonte nas linhas 1 a 631"*. Isso
e o defeito de `RC-T-123-r3` Achado 1 **um nivel abaixo**. La, comparar **nomes de caminho**
escondia mudanca de conteudo; aqui, procurar o **nome do arquivo** esconde citacao que nao usa o
nome. O documento cita de dois jeitos que esse `grep` nao alcanca, e os dois produzem uma afirmacao
falsa na 17.2.

## Achados

### Achado 1 — `menor`. A lista do que "fica sem base" contra o bundle de hoje deixa de fora tres trechos que acusam `RES-T-120` sem nomea-la por inteiro

**O que a entrega afirma.** Secao 17.2: *"contra o bundle em disco, ficam sem base: a acusacao da
secao 4.1 (linhas 214-216 e 228-230 [...]), o eco dela na linha 370-371 [...] e a proposta da secao
12 (linha 459)"*. A lista vem de procurar a string `RES-T-120` nas linhas 1 a 631.

**A evidencia do problema, medida por mim.** `grep -niE 'prosa|contradiz|se desfaz|desfez|nega a
frase'` nas mesmas linhas 1 a 631 acha mais tres lugares que dizem a mesma coisa sobre a mesma fonte:

| linha | texto | por que perde base contra o bundle de hoje | por que a 17.2 nao pegou |
|---|---|---|---|
| **71** | *"As tres falseadas sao o resultado desta tarefa, e **duas delas contradizem prosa publicada**."* | as duas sao `P4` (contra `RES-T-120` 4.1, linhas 214-216) e `P2` (contra `RES-T-116` 1.5, linhas 142-145). A prosa de `RES-T-116` 1.5 esta intacta; a de `RES-T-120` 4.1 **nao existe mais** na copia em disco. Hoje, so **uma** das duas contradiz prosa congelada neste bundle | nao nomeia a fonte |
| **212** | cabecalho: *"... e **`RES-T-120` secao 4.1 diz que ele se desfaz**"* | e a acusacao na forma mais visivel do documento, em presente | **nomeia** a fonte e esta entre as 9 linhas que a 17.2 lista como citacao, mas **nao** entre as que ela diz ficarem sem base |
| **232-237** | *"a **leitura publicada** e 'resolucao fina resolve o empate' [...] Registro isto como proposta de oportunidade"* | a leitura publicada hoje e *"encolhe de tres membros para dois"*, a mesma de `RES-T-123`; o paragrafo inteiro argumenta contra uma leitura que a fonte congelada ja nao faz | nao nomeia `RES-T-120` — so `RC-T-106` |

**Por que isto e um achado e nao implicancia.** A 17.2 existe para dizer ao leitor **quais**
afirmacoes desta entrega o bundle de hoje deixou sem base, e o titulo dela promete medicao. A
contagem que ela entrega cobre 4 dos 7 lugares, e o criterio que perdeu os outros 3 e o mesmo tipo de
criterio que a secao 17 foi escrita para corrigir: medir por identificador em vez de medir por
conteudo. Quem ler a linha 71 hoje continua achando que duas predicoes falseadas contradizem prosa
que esta neste bundle.

**Escopo do dano: nenhum numero se move, e a conclusao da 17.2 sobrevive.** *"1 deriva retira base
de afirmacoes desta entrega — `RES-T-120`"* continua certo: as tres linhas acima sao da **mesma**
deriva e do **mesmo** objeto. O que esta incompleto e a enumeracao. `Q1`/`Q2`/`Q3` e `P4 FALSEADA`
nao sao tocados — a medicao de que o empate sobrevive a 3 casas continua de pe, e a fonte corrigida
**concorda** com ela. Por isso `menor`, e pelo mesmo motivo que graduei `RC-T-123-r3` Achado 2.

**Esta lacuna tambem e minha, e digo onde.** `RC-T-123-r2` Achado 2 — o parecer que primeiro mediu a
correcao de `RES-T-120` — nomeou a secao 4.1 e as linhas 228-230 e **nao** nomeou a 71 nem a 232-237.
O `menor conserto` que eu pedi ali (errata na 4.1) teria deixado os mesmos tres trechos de pe. A
17.2 herdou a minha fronteira.

**MENOR conserto, de texto:** acrescentar as linhas 71, 212 e 232-237 a lista da 17.2, com o criterio
que as achou. Nao escrevo a frase substituta (papel, secao 10).

---

### Achado 2 — `menor`. A 17.2 classifica `agente-cientifico.md` como "nao citada", e o documento o cita 12 vezes como "papel, secao N" — quatro das secoes citadas mudaram entre os dois bundles

**O que a entrega afirma.** Secao 17.2: *"**6 derivas nao sao citadas.** `PAPEIS.md`,
`agente-cientifico.md`, [...]: zero ocorrencias nas linhas 1-631 (a unica de `agente-cientifico` e a
linha 6, `gerado_por`, que e o nome do papel, nao o arquivo)."*

**A evidencia, medida por mim.** O texto de `agente-cientifico.md` e o `papel` do executor, e a
entrega o cita pelo apelido. `grep -noiE 'papel,? (secao|secoes) [0-9][0-9.]*'` nas linhas 1 a 631
devolve **12 citacoes**: linhas 17 (secao 1), 24 (secao 0), 73 (secao 3), 173 (secao 9.1), 210
(secao 7), 338, 507, 541 e 565 (secao 6), 415 (secao 8), 423 (secao 4) e 572 (secao 9.1). Comparei o
corpo de cada secao citada entre `A` e `B`, LF, do cabecalho ate o proximo `##`:

| secao citada | `A` = `B`? | o que mudou |
|---|:-:|---|
| 1, 4, 7, 8 | **sim**, byte a byte | nada |
| 0 | nao | 3 linhas removidas (uma linha de tabela na 0.1 e duas na 0.2, sobre precedencia) e insercoes em 0.2–0.4; **nenhuma** das removidas toca a assimetria de montagem que a linha 24 cita |
| 3 | nao | so insercao: um paragrafo novo sobre grandeza nova ancorada contra tabela de grandeza antiga (`OP-447`) |
| 6 | nao | so insercao: um paragrafo novo sobre digest de artefato textual em LF |
| 9.1 | **so existe em `B`** | secao nova; as linhas 173 e 572 citam uma secao que o bundle que mediu nao tinha |

**A classificacao "nao citada" e falsa para 1 das 6**, e ela e justamente a unica das 6 cuja
mudanca (`+152/-4`) e grande. A ultima frase da 17.2 — *"Nao medi se o texto novo do papel cria
obrigacao que esta entrega [...] nao cumpre"* — e honesta e esta certa em entregar isso ao revisor;
mas ela aparece como nota sobre um arquivo **sem citacao**, quando o leitor precisa saber que as
secoes 3 e 6 do papel, que ganharam regra nova, sao exatamente as que a entrega invoca como moldura
das suas secoes 2 e 6.

**Escopo do dano: nenhum numero se move e nenhuma base cai, medido.** Nas secoes citadas o papel
so **acrescentou** texto, com excecao de tres linhas da secao 0 que nao sao as que a linha 24 usa.
Nada que a entrega afirma sobre o papel ficou falso. Se as regras novas das secoes 3 e 6 criam
obrigacao descumprida e conformidade, e isso e do `revisor-integrador` — nao julgo aqui. Por isso
`menor`.

**MENOR conserto, de texto:** na 17.2, mover `agente-cientifico.md` de *"nao citadas"* para uma linha
propria: citado 12 vezes como *"papel, secao N"*, secoes 1/4/7/8 iguais, 0/3/6 alteradas, 9.1 so no
bundle de hoje. A tabela acima esta medida e livre para citar.

## Explicação rival

**Rival para o Achado 1: a lista da 17.2 seria deliberadamente so das linhas que nomeiam a fonte,
porque as outras sao "eco" e ja estariam cobertas por "a acusacao da secao 4.1".** **Nao cai
inteiramente, e por isso e `menor`.** Mas a propria 17.2 ja lista um eco em separado (linha
370-371) e a proposta (459); o criterio declarado e *"procurei o nome"*, nao *"so as primarias"*. E a
linha 71 nao e eco da 4.1: esta na secao 1.2, conta **duas** contradicoes, e metade da conta ficou
sem objeto.

**Rival para o Achado 1: "prosa publicada" seria verdadeiro historicamente — a prosa foi publicada
em 2026-08-29.** Legitima para a linha 71, e e por isso que o conserto e **acrescentar a lista**, nao
reescrever a linha. Mas o mesmo argumento vale para as linhas 214-216 que a 17.2 **ja** lista como
sem base. O criterio que a 17.2 escolheu (*"contra o bundle em disco"*) alcanca as tres linhas que
ela deixou de fora.

**Rival para o Achado 2: "papel" nas citacoes seria `bundle/papel.md`, que esta fora de
`bundle/arquivos/` e portanto fora dos 42 caminhos.** Conferi: `bundle/papel.md` e o mesmo texto de
`agente-cientifico.md` com cabecalho proprio, e ele **tambem** mudou entre `A` e `B` — os cabecalhos
de secao se deslocam do mesmo jeito e a secao 9.1 aparece nele so em `B`. Seja qual copia a citacao
aponte, o conteudo citado mudou, e a 17.2 declara que nenhuma citacao existe. **A rival nao salva a
classificacao; so muda o nome do arquivo.**

**Rival para o Achado 2: as secoes citadas so ganharam texto, logo a citacao nao importa.** E
exatamente o que eu medi, e e o motivo do `menor`. Ela nao explica por que a 17.2 diz *"zero
ocorrencias"*.

**Rival para `Q1 = 1 de 50`: o empate por `===` IEEE-754 seria artefato do criterio.** Ja excluida em
`RC-T-123` e continua: `RC-T-120` achado 2, no bundle, publica o segundo par mais apertado a
`1,320%`, treze ordens de grandeza acima do ruido de ponto flutuante. **A rival cai.**

**Rival para a minha propria reproducao: eu teria confirmado a 17.1 porque ela copia a minha tabela
de `RC-T-123-r3`.** Excluida pelo metodo: nao li a minha tabela antes de refazer; rodei `ls-tree`,
`join` e `diff` do zero sobre os dois SHA por extenso, e a 17.1 acrescenta coisas que a minha tabela
nao tinha (prefixos de blob, contagens `A -> B`, o numero por algoritmo) — todas conferidas.

## O que não caiu

Ataquei a reentrega pelas dez perguntas e quase tudo ficou de pe. Isto e resultado declarado como
tal, e **nao endosso**.

- **`RC-T-123-r3` Achado 1 esta consertado.** As duas frases estao riscadas no lugar, sem palavra
  apagada; a nota `RETIRADA` diz o que `--name-only` mede de fato (*"nenhum caminho saiu, dois
  entraram"*); a tabela por blob esta publicada; `RES-T-120` esta nomeada como a deriva que retira
  base e `RC-T-106`/`RC-T-072` como as que so trocam estado — as duas materiais que o evento `000019`
  contava. **Fechei `RC-T-123-r3` nesta rodada** (secao Oportunidades);
- **`RC-T-123-r3` Achado 2 esta consertado.** A 17.2 publica os dois exemplares (`9af0e70f` /
  `9d54ea67`), os trechos iguais nos dois, as coordenadas novas e um **controle** que eu nao tinha
  pedido (`f1d659ce` para a coordenada velha no arquivo novo). Conferido;
- **o limite de escopo foi respeitado**, e a entrega recusou por escrito o que nao lhe cabia: nao
  reescreveu a 4.1, nao fechou parecer, nao fechou `OP-679` nem `OP-680`, nao subiu rigor;
- **a 17.3 declara o instrumento ao lado do numero.** Publicar que `+964/-57` e do `diff` GNU e que
  `git diff --numstat` da outro total conforme o algoritmo e o contrario de escolher o numero que
  bate; conferi os tres;
- **a 17.1 assume o proprio erro por escrito:** *"o 12 ja estava escrito por mim"* e verdadeiro
  (evento `000019`, `agente-1`), e dizer isso na entrega fecha a distancia entre ledger e documento
  que `RC-T-123-r2` Achado 2 apontou;
- **as classificacoes de `RES-T-116` e `RC-T-114` como insercao fora do trecho citado estao certas,
  e eu li o que entrou.** `RES-T-116` ganhou uma secao 14 no fim (linhas 799-809) sobre o **segundo
  colocado** de `S21`, e a entrega cita 1.5, 3 e 3.1; `RC-T-114` ganhou 21 linhas dentro do Achado 3
  corrigindo o `0,5%` por `√3`, e a entrega cita `RC-T-114` pela reproducao do digito de `S20` sob `Q`,
  que a correcao nao toca. Conferi tambem `medicao.txt` e o `.js`, que citam `RES-T-116` nas secoes 3,
  3.1 e 7.1 — nenhuma alcancada pela insercao;
- **`Q1 = 1 de 50`, `Q2 = 1` MISTO e `Q3 = 1 de 28` sobrevivem**, com a reproducao acima e com
  `RC-T-120` achado 2 corroborando `Q1` por outro ator e outro `main()`;
- **pergunta 10 contra o bundle em disco: nenhuma exclusao bloqueante**, pelas mesmas razoes de
  `RC-T-123-r3`; a reentrega nao mexeu em `prova-contexto.md`;
- **nao ha promocao de claim nem palavra que esconda ausencia de prova** na secao 17.

**Os achados `maior` que ja estavam abertos continuam abertos, e nao sao desta reentrega.**
`RC-T-123-r2` Achado 1 (o `68%` como efeito de **comprimento** da grade: `G3` inteira `68,000%`,
fatiada nas proprias 22 janelas de 5 `0,834%`) nao foi tocado, e a secao 4.2 e o titulo continuam
afirmando a leitura que ele mede como errada. `RC-T-123-r2` Achado 2 esta **agora medido pela
propria entrega** na 17.2 — a acusacao da 4.1 sem base no bundle de hoje e a fonte corrigida
concordando com `P4` —, que era a substancia do conserto que eu pedi; o que sobra dele e o Achado 1
deste parecer e o encaminhamento de `OP-521`. Por causa do Achado 1 de `r2`, **`RC-T-123-r2` segue
`aberta`**. Nao o reclassifico.

## Oportunidades

- **Fechamento de parecer meu (papel, secao 13):** resolvi `RC-T-123-r3` nesta rodada, com o motivo
  do que mudou no mundo (os dois achados consertados, reconferidos por medicao propria). O resto da
  mesma classe de defeito esta neste parecer, que nasce `aberta`;
- **`OP-652`** (`papel_alvo: revisor-critico`, `aberta`) — **este parecer e um segundo caso medido,
  fora de `T-148`.** A ordem me serviu o merito da volta que adotou `RC-T-123-r3` Achado 1, e nada no
  `despertar` o sinalizou: o campo `parecer_ja_escrito` da ordem trazia `ator: agente-2` e
  `anterior_a_esta_entrega: true`, mas nao que a entrega **adotou** o conserto dele (o motivo do evento
  `000031` nomeia `RC-T-123-r2`; a secao 17 nomeia `RC-T-123-r3` duas vezes). O criterio de morte de
  `OP-652` pede exatamente um caso fora de `T-148`; ele esta aqui, e eu nao fecho nem edito a
  oportunidade — registro o caso neste parecer para quem for medir;
- **`OP-679`** (`papel_alvo: revisor-integrador`) — continua aberta e nao e minha de fechar. Nota: a
  mesma cegueira apareceu **tres vezes** nesta tarefa (bundle por nome, instrumento herdado por
  digest antigo, citacao por nome de arquivo), o que sugere que uma guarda de bundle nao basta sem
  uma conferencia de citacao;
- **`OP-680`** — sem novidade, nao mexida.

**Nenhum achado desta rodada vira oportunidade separada:** os dois sao consertos de texto dentro da
17.2, e as medicoes ja estao feitas acima. **Nao exijo experimento novo** (papel, secao 10).

**Propostas:** `outbox/propostas.md` esta intocado desde a decisao registrada no evento `000010`
(`decidido_por: agente-2`, `decididas: 3`). Nada pendente, nada decidido de novo.
