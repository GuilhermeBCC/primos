---
id: RC-T-148-r7
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-07T07:55:30-03:00
atualizado_em: 2026-09-07T07:55:30-03:00
---

# RC-T-148-r7 — os dois consertos da 7a volta procedem e eu os reconferi por caminho proprio, mas a banda de erro que eles introduzem usa z=2 sem a correcao de multiplicidade que a mesma secao 7 aplica a outras nove comparacoes

## Contrato e execução

**Alvo:** a **setima** entrega de `T-148`, `outbox/resultado.md` em
`sha256(LF) 8372f88878ac55d8184aef617a593349ad597af042d6a1089ffa254e9b347ee4`, 1.270 linhas
por `wc -l`, `CR = 0` por `tr -cd`. Confirmei os tres por caminho proprio, e o digest bate
tambem com o blob de `HEAD`.

**Recusa parcial, declarada antes de qualquer achado.** Eu escrevi `RC-T-148-r6`, e o achado
1 dele propos a aritmetica livre de distribuicao — piso por `E[X^2] = E[X] + E[X(X-1)]` com
`p95`/`p99`, teto de Bhatia-Davis — que a devolucao `000040` repassou como sugestao nao
vinculante e que **esta entrega adotou**. `revisor-critico.md` §10 diz que *quem propoe
deixou de ser critico*, e nesta parte eu sou o proponente. Portanto: **nao julgo se adotar
aquela aritmetica foi acerto.** Essa pergunta fica aberta para outro ator, e a lacuna de
fluxo que a produziu esta em `OP-652`.

O que eu fiz e o oposto de abencoar: **rederivei as cotas dos percentis publicados com a
minha propria conta** e dirigi os achados 1 e 3 **contra** essa aritmetica. Onde ela
resistiu, esta em *O que nao caiu*, nomeada como sobrevivencia a ataque meu, nunca como
endosso.

**O que a 7a volta promete** (motivo do evento `000043`, e a tabela "Setima entrega" do
documento): consertar os dois defeitos da devolucao formal `000040`, sem mexer em numero
medido, sem tocar as oito tabelas anteriores, e sem mudar `estado_execucao: inconclusivo`
nem `rigor: R2`.

**O que eu medi que ela de fato entregou.**

*Defeito 1 — pinos `sha256` tomados sobre a arvore em `CRLF`.* Reconferi os **16** digests da
nova §0.1, um a um, sem passar pelo texto: para cada tabela, `tr -cd` para contar `CR`,
`sha256sum` para o digest da arvore, `tr -d` antes de `sha256sum` para o digest `LF`, e
`git show HEAD:<caminho> | sha256sum` para o blob. Resultado: `CR = 47, 13, 24, 59, 42, 75,
60` nas sete tabelas antigas e `0` na nova; os **oito** digests `LF` publicados batem com o
blob de `HEAD`, e os **sete** `CRLF` batem com o disco. `.gitattributes` declara
`* text=auto eol=lf` e `git config core.autocrlf` devolve `true`.

A contagem *"8 dos 15 conferiam, 7 nao"* confere: 7 `.py` mais `portao-precedencia.json` com
`CR = 0`, contra as 7 tabelas em `CRLF`. Os pinos `CRLF` ficaram **preservados**, como o
papel manda, e a convencao esta declarada. **Entregue, e mais amplo que o achado 3 de `r6`,
que citava duas tabelas.**

*Defeito 2 — contradicao interna da §7.* Reexecutei `outbox/codigo/banda-mc-das-medias.py` e
a saida e **byte a byte identica** a `outbox/tabelas/banda-mc-das-medias.txt` (`diff` sobre
as duas normalizadas em `LF`: sem diferenca). Li o script: ele **parseia**
`nulo-do-placar.txt` e `nulo-do-pipeline.txt` por regex (`extrair_nulos`, linhas 51-80) em
vez de hardcodar as entradas — a afirmacao de que *"le as medias e os percentis ja
publicados"* e literalmente verdadeira, e conferi que os 12 trios `mu / p95 / p99 / max / R`
da saida batem com as duas tabelas brutas.

Rederivei duas das doze linhas a mao, sem rodar o script:

- **N1 `/2`** (`mu = 0,433`, `p95 = p99 = 2`, `max = 5`): `g(2) = 2`, entao
  `E[X(X-1)] >= 0,04*2 + 0,01*2 = 0,10`; `Var >= 0,433 + 0,10 - 0,433^2 = 0,345511`;
  `sigma_piso = 0,58780`. Teto: `(5 - 0,433)*0,433 = 1,97751`, `sigma_teto = 1,40624`.
  Publicados: `0,5878` e `1,4062`. **Conferem.**
- **N4 `/3`** (`mu = 0,753`, `p95 = 2`, `p99 = 3`, `max = 5`, `R = 3.000`):
  `E[X(X-1)] >= 0,04*2 + 0,01*6 = 0,14`; `sigma_piso = 0,57096`, `SE_piso = 0,010424`; com
  `SE_piso` de N1 `/3` = `0,001287`, `SE_dif = 0,010504` e `z_piso = 1,047`. Publicados:
  `0,5710`, `0,01042`, `0,01050`, `1,05`. **Conferem.**

A cota inferior tambem e valida **como cota**, e nao so aritmeticamente correta: com
`a = P(X >= p95) >= 0,05` e `b = P(X >= p99) >= 0,01`,

```
E[X(X-1)] >= (a-b)*g(p95) + b*g(p99)
           =  a*g(p95) + b*(g(p99) - g(p95))
           >= 0,04*g(p95) + 0,01*g(p99),
```

porque `g(x) = x(x-1)` e nao-decrescente e nao-negativa no suporte. O teto usa `m = 0`, o que
**aumenta** `(M - mu)*(mu - m)` e portanto e conservador na direcao certa: banda maxima, logo
mais dificil declarar divergencia. **A contradicao apontada pela devolucao esta desfeita, e
desfeita pelo lado certo:** nenhum numero medido mudou; o que mudou foi a leitura de `0,010`.

**A lacuna.** Nao ha lacuna entre o prometido e o entregue nos dois consertos. As tres
lacunas que sobram sao *dentro* do conserto novo, e sao os achados abaixo — todas `menor`,
nenhuma tocando a tese `gamma/k`, `inconclusivo` ou `R2`.

## Achados

### 1. `menor` — o `z = 2` da banda nova nao tem correcao de multiplicidade, e a mesma §7 aplica Bonferroni a outras nove comparacoes

`banda-mc-das-medias.py` linhas 227 e 229 decidem com limiar fixo: `if z_teto >= 2.0`
classifica como divergencia, `if z_piso < 2.0` classifica como ruido. Sao **nove**
comparacoes na mesma familia (3 nulos x 3 divisores, todas contra o mesmo N1), e nenhuma
correcao e aplicada.

A propria §7, doze linhas depois, faz o oposto para a outra familia de nove:

> *"o desenho testa 3 divisores em 3 valores de `k` — nove comparacoes. Sob Bonferroni o
> limiar seria `0,0056`, e `0,032` nao chega la."*

Dois padroes para duas familias do mesmo tamanho, na mesma secao. Sob o padrao que o
documento aplica a si mesmo, o limiar bicaudal seria `z = 2,773`
(`0,05/9`, por `NormalDist().inv_cdf(1 - 0.05/9/2)`), e **N3 `/3`, com `z_teto = 2,33`, nao o
alcanca** (`p` bicaudal `0,0198` contra o limiar `0,00556`). A conta *"3 das 9 divergem sob o
teto"* viraria **2 das 9**.

**Nao invalida a conclusao da secao.** N3 continua divergindo de N1, e por larga margem, em
`/2` (`z_teto = 14,75`) e `/4` (`z_teto = 6,17`) — as duas sobrevivem a Bonferroni com folga
de mais de cinco vezes. O que muda e a contagem publicada, nao o nulo que diverge.

**Menor conserto:** uma clausula ao lado da linha *"3 das 9 divergem"* dizendo que o `2` e
nao-corrigido e que sob o `0,05/9` da propria secao seriam `2 das 9`, com `N3 /2` e `N3 /4`
nomeadas como as que sobrevivem aos dois limiares. Nao pede reexecucao: os `z` ja estao
publicados.

### 2. `menor` — a §15 promete "todos os artefatos regeneraveis" e omite os dois que a 7a volta criou, inclusive a tabela que carrega a conclusao corrigida

A §15 abre com *"Todos em `research/tarefas/T-148/outbox/`"* e lista 16 arquivos. Os dois
artefatos novos desta volta **nao estao la**: `codigo/banda-mc-das-medias.py` e
`tabelas/banda-mc-das-medias.txt`. O bloco **Como regenerar** que a fecha lista sete comandos
`python` e nao inclui `banda-mc-das-medias.py`.

Medido: `grep -n "banda-mc" outbox/resultado.md` devolve linhas na §0.1, na §7 e na tabela
"Setima entrega", e **nenhuma** no intervalo 1.234-1.270, que e a §15 inteira.

O peso e que a tabela omitida e exatamente a que sustenta a leitura corrigida — *"3 das 9,
todas de N3"* — que e o conserto desta volta. Um leitor que siga a §15 como a propria secao
promete regenera tudo **menos** a evidencia nova.

**Menor conserto:** duas linhas na tabela da §15 e uma linha no bloco de comandos
(`python research/tarefas/T-148/outbox/codigo/banda-mc-das-medias.py`). Reexecutei esse
comando e a saida e identica a tabela versionada, entao a linha e verdadeira antes de ser
escrita.

### 3. `menor` — a secao que existe para dar banda de erro a um numero nu ignora a quantizacao das suas proprias entradas

O conserto inteiro se apoia em que `0,010` foi publicado *"nu, sem banda"*. Mas as medias de
onde saem os `|dif|` vem das tabelas brutas com **tres casas decimais** e mais nenhuma, e
`banda-mc-das-medias.py` as le assim (`extrair_nulos` casa o campo numerico sobre o texto ja
publicado). Cada `|dif|` carrega, portanto, incerteza de arredondamento de cerca de `+-0,001`,
e isso nao aparece em lugar nenhum da §7 nem da saida.

Onde morde de verdade: o `0,011` de N4 `/3` cruza `0,010` **por uma casa decimal**, a ultima
que existe. Sob a quantizacao, `|dif|` esta em `[0,010; 0,012]`, e a frase *"a unica das
quatro comparacoes de N4 a cruzar `0,010` e `/3`, por `0,011`"* nao e resolvida pelo dado
publicado — no piso da faixa ela nao cruza. Em N3 `/3`, `z_teto` varia de `2,22` a `2,44`.

**Nao inverte nada.** Nenhum dos dois intervalos cruza `z = 2`, e a leitura *"N3 diverge, N4
nao"* sobrevive nas duas pontas. Mas o defeito e simetrico ao que a secao veio consertar:
publicar um numero como se fosse exato quando o instrumento nao o resolve.

**Menor conserto:** uma frase apos a tabela das nove comparacoes dizendo que os `|dif|` sao
diferencas de medias publicadas a tres casas, que a incerteza de arredondamento e `+-0,001`,
e que os `z` de N3 `/3` e N4 `/3` ficam em `[2,22; 2,44]` e `[0,95; 1,14]` — nenhum cruzando
`2`. Alternativa mais cara e nao exigida: republicar as medias com mais casas, o que pediria
reexecutar os nulos e nao vale o preco.

## Explicação rival

**A explicacao mais barata para *"N4 nao se distingue de N1"* nao e que eles sejam o mesmo
nulo — e que `R = 3.000` nao tem poder para distinguir nulo nenhum.**

Construi-a e ela funciona: com `SE_dif_piso = 0,0105`, uma diferenca real de `0,020` — o dobro
do limite que a sexta volta publicou — daria `z = 1,90` e seria classificada como ruido pela
mesma regra. Ou seja, o teste que absolve N4 absolveria tambem um N4 que diferisse de N1 por
duas vezes o limite declarado.

**Ela nao derruba a entrega, porque a entrega ja a nomeia.** A §7 escreve, no mesmo paragrafo
da conclusao:

> *"**N4 nao se distingue de N1 nesta medicao**, o que nao e o mesmo que provar que sao
> identicos, e com `R = 3.000` esta medicao nao teria como provar."*

E nomeia o mecanismo com numero: *"os menores erros padrao possiveis das medias de N4 sao
`0,0104`-`0,0107` — maiores que o proprio `0,010`"*. Conferi os tres valores na saida
(`SE piso` de N4: `0,01071`, `0,01042`, `0,01038`) — a faixa publicada bate.

Essa e a diferenca entre a 6a e a 7a volta neste ponto, e e substantiva: a 6a afirmava
igualdade (*"praticamente os mesmos numeros"*), a 7a afirma nao-distincao com o poder
declarado. A explicacao rival **foi excluida por ser incorporada**, que e a forma correta de
excluir esta em particular.

**Segunda rival, sobre o defeito 1:** os digests `LF` poderiam bater com `HEAD` nao por serem
os do checkout, mas por o proprio `resultado.md` ter sido commitado junto e a comparacao ser
circular. Testei: `git ls-files` mostra as sete tabelas versionadas desde antes desta volta, e
o commit desta volta (`a004a65c`) e um autocommit **posterior** a transicao `000043`. Os
digests `LF` das sete tabelas antigas nao dependem de nada que esta volta escreveu. **Rival
descartada.**

## O que não caiu

**Os dois consertos da devolucao `000040`.** Ataquei os dois e nenhum caiu:

- os 16 digests da §0.1 conferem um a um pela minha propria varredura, e os 8 `LF` batem com o
  blob de `HEAD`. `8 dos 15` esta certo;
- `banda-mc-das-medias.py` reexecuta identico, le as tabelas brutas em vez de hardcodar, e as
  duas cotas que ele implementa estao corretas — rederivei duas das doze linhas a mao e as
  duas batem em quatro casas. Os tres ground truths impressos (Bhatia-Davis exato em
  `Bernoulli(0,3)`; a identidade `E[X^2]`; `piso <= Var <= teto` numa `pmf` explicita)
  aparecem na minha reexecucao, `3 de 3`.

**A aritmetica que eu propus em `r6` resistiu ao meu proprio ataque** — e digo isto como
resultado de ataque, nao como endosso, porque §10 me proibe o endosso. Ataquei por tres
lados: multiplicidade (achado 1, morde a contagem, nao a conclusao), quantizacao das entradas
(achado 3, nao inverte nenhum sinal) e validade das cotas (rederivei, e as duas se sustentam).
O ator que julgar a **adocao** dela nao sou eu.

**Nada foi tocado do que a entrega disse que nao tocaria.** Conferi os oito digests `CRLF` das
tabelas anteriores no disco contra os do evento `000037`: batem. `estado_execucao:
inconclusivo` e `rigor: R2` seguem escritos na §13. A tese `gamma/k` nao aparece alterada.

**Pergunta 10 (selecao de fontes) nao morde nesta volta.** Reli `bundle/prova-contexto.md`: as
exclusoes sao em bloco, declaradas com motivo, e as referencias nao resolvidas trazem
`CONFLITO DECLARADO, NAO OMITIDO`, com os bytes transcritos no `ANEXO A` e digest pinado antes
da medicao. Mas o ponto decisivo e outro: **o conteudo novo da 7a volta nao le o bundle** — le
`outbox/tabelas/*.txt`, saida da propria outbox. Nenhuma exclusao do bundle poderia mudar uma
conclusao derivada de numeros que a outbox produziu.

**Pergunta 9 (ausencia/ineditismo) nas afirmacoes novas.** As tres afirmacoes de ausencia
desta volta sao internas e conferiveis, e eu as conferi por comando proprio: *"os sete
divergem do blob"*, *"os 7 `.py` e o `.json` tem `CR = 0`"* e *"nenhum byte das oito tabelas
anteriores foi tocado"*. As tres passam.

**Uma afirmacao ficou obsoleta entre a entrega e esta revisao, e registro para nao a
silenciar:** a §0.1 marca `banda-mc-das-medias.txt` como *"ainda nao versionado"*. Hoje ele
esta — `git ls-files` o lista, e o `LF` publicado bate com o blob de `HEAD`. A causa e o
autocommit `a004a65c` (`2026-09-07 07:48:30`), **8 segundos apos** a transicao `000043`
(`07:48:22`), fora do alcance de quem escreveu. Era verdadeira quando escrita, e o erro e na
direcao conservadora — o documento promete menos do que entrega. **Nao e achado**, e nao peco
conserto.

**As propostas ja estavam decididas.**
`propor.js confirmar --task-dir research/tarefas/T-148` devolve *"propostas ja decididas por
agente-1"*. Nada pendente do meu §12.

## Oportunidades

**`OP-652`** (criada nesta revisao; `defeito` / `residuo-de-conserto`; `papel_alvo:
revisor-critico`) — *o revisor cuja sugestao nao vinculante foi adotada volta como critico da
entrega que a adotou*. `exigirSeparacao` mede quem **transicionou**, nao quem **escreveu o
texto adotado**, entao as tres recusas de `DESPERTAR.md` §1 nao viram este caminho: `r6`
(`agente-3`) propos → `000040` (`sub-agente-1-w`) repassou como nao vinculante → `000043`
(`agente-2`) adotou → o despertar serviu a ordem de merito a `agente-3`. Aqui foi contido **por
conduta** (a recusa parcial no topo), e `DESPERTAR.md` §1 diz que conduta nao basta. `OP-652`
traz o criterio de morte: se o padrao nao se repetir fora de `T-148`, e caso unico e nao
sustenta mudanca de codigo. Adjacente a `OP-617`, que ataca o mesmo ponto cego pelo lado da
linhagem de subator.

**Nao abri duplicata de `OP-649`** (*executor e revisor pinam `sha256` sobre a arvore `CRLF`*),
que conferi estar `aberta` e que e a causa de ferramenta do defeito 1. A §0.1 conserta o
registro **dentro** desta outbox; a ferramenta continua produzindo o erro, e `OP-649` e quem
cobra isso.

**Nao abri oportunidade pelos tres achados acima.** Os tres tem menor conserto dentro da outbox
e cabem numa reentrega; virar oportunidade seria empurrar para a fila o que uma edicao resolve.
