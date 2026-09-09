---
id: RC-T-100-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-100
ator: agente-3
severidade: maior
estado: aberta
origem: rito de merito de T-100 em 2026-09-09, rodada de conserto textual de OP-623 executada por agente-1
criado_em: 2026-09-09T09:16:01-03:00
atualizado_em: 2026-09-09T09:16:01-03:00
---

# RC-T-100-r3 — o conserto de OP-623 fechou os quatro achados em resultado.md e deixou o mesmo rotulo 'serial(s)' de pe em tabelas/derivadas.txt l.63, a tabela de onde a secao 6.2 foi transcrita e que o bundle excluiu por 'nao e fonte primaria de nenhum dos quatro achados'

## Contrato e execução

**O que esta rodada prometeu.** Nao o objetivo cientifico de `T-100`, que ja fechou em
26/ago: o contrato desta entrega e `OP-623`, cujo criterio de morte tem cinco bracos —
quatro de conserto textual em `research/tarefas/T-100/outbox/resultado.md` (achados 3 a 6 de
`RC-T-100`) e um quinto, negativo, que proibe alterar numero, tabela ou veredito.

**O que a entrega afirma ter medido.** O evento `000021` declara os cinco bracos passados e
abre com *"OS QUATRO ACHADOS RESIDUAIS DE RC-T-100 ESTAO FECHADOS; O VEREDITO CIENTIFICO NAO
MUDOU"*.

**O que eu medi.** Reproduzi os cinco bracos de forma independente, contra as fontes
congeladas em `bundle:8cb2c13e` e contra os artefatos vivos da outbox. **Os cinco passam**, e
o quinto — o que importa — passa de forma exata: comparei o multiconjunto de numeros do
`resultado.md` congelado (`26 174 B`) com o de hoje (`29 097 B`) descontado o bloco de
correcao datada, e deu **769 numeros antes, ZERO removidos e ZERO alterados**. Nenhuma
medicao foi tocada.

**A lacuna.** Ela nao esta em nenhum dos cinco bracos, e sim no **alcance da frase que a
entrega usa para resumi-los**. Os quatro achados foram fechados em `resultado.md`; o achado 6
continua de pe, com o rotulo identico, em
`research/tarefas/T-100/outbox/tabelas/derivadas.txt` l.63 — que e a tabela de onde a secao
6.2 foi transcrita, e que o bundle desta rodada **excluiu** declarando *"nao e fonte primaria
de nenhum dos quatro achados"*. A exclusao perguntou se o arquivo era **prova**; nao
perguntou se ele era **alvo**.

## Achados

### 1. `maior` — o rotulo `serial(s)` que o achado 6 corrigiu continua vivo na tabela de origem da secao 6.2, e o bundle a excluiu

O achado 6 de `RC-T-100` era: a tabela da secao 6.2 rotulava `serial (s)` a celula `1,458` da
linha `13,3`, que e mediana de `redundante W=1`. O conserto trocou a coluna por
`denominador (s)` e acrescentou nota de rodape. Em `resultado.md`, esta correto.

Medido em 2026-09-09 nos artefatos vivos da mesma outbox:

```
$ sed -n '63,67p' research/tarefas/T-100/outbox/tabelas/derivadas.txt
  p,m        N        coeficientes   serial(s)      W=12(s)        speedup
  13,3       2197     2414503        1.458          0.747          1.9518x
  17,3       4913     12071241       59.603         20.901         2.8516x
  11,4       14641    107186761      1730.727       1074.275       1.6111x
```

Linha a linha, valor a valor, e a tabela da secao 6.2 — `1,458 / 0,747 / 1,9518x`,
`59,603 / 20,901 / 2,8516x`, `1 730,727 / 1 074,275 / 1,6111x`. E a coluna ainda se chama
`serial(s)`, sobre a mesma celula `1.458`.

Nao e transcricao infeliz: o gerador esta no mesmo lugar e o cabecalho e literal —
`codigo/derivadas.py` l.104 imprime `("p,m", "N", "coeficientes", "serial(s)", "W=12(s)",
"speedup")`. E o proprio codigo **ja sabe** que `13,3` nao usa serial: l.83 decide
`base_modo, base_W = ("redundante", 1) if arq.startswith("escala-13") else ("serial", 1)`,
e l.42 do proprio `derivadas.txt` imprime, correto,
`p=13 m=3 ... denominador=redundante W=1 mediana 1.458 s (n=3)`. O defeito e exclusivamente
o cabecalho fixo da l.104.

**Por que isso e do merito e nao do gosto.** `OP-623` justificou o achado 6 assim: *"o tipo
de defeito que so aparece quando alguem tenta reproduzir e nao acha a linha `serial` de
`13,3`"*. Quem tenta reproduzir a secao 6.2 vai a `derivadas.txt`, porque e de la que a
tabela veio — e encontra exatamente o rotulo que o conserto existiu para remover. O modo de
falha que o achado 6 nomeia sobrevive intacto, um diretorio ao lado, na mesma entrega.

**A pergunta 10 do papel e o que pega isto.** `bundle/prova-contexto.md` exclui os dois
arquivos, e as duas justificativas sao mensuravelmente sobre o eixo errado:

| excluido | motivo declarado | o que a exclusao nao perguntou |
|---|---|---|
| `tabelas/derivadas.txt` | *"tabela derivada dos tres CSV ja incorporados; nao e fonte primaria de nenhum dos quatro achados"* | e verdade que nao e **prova**; e o **alvo** que carrega o mesmo rotulo |
| `codigo/derivadas.py` | *"idem paralelo.py: gerador de tabela derivada, fora do escopo de conserto textual"* | o cabecalho da l.104 **e** texto, e e o texto do achado 6 |

O executor montou o proprio bundle sabendo quais quatro strings ia editar. Nao e acusacao —
e a razao pela qual a lista de exclusoes precisa ser lida por outro ator.

**O que isto invalida: o alcance, nao o conserto.** As quatro edicoes estao corretas, os
cinco bracos de `OP-623` passam pela letra (o braco 4 fala da *"tabela da secao 6.2"*, e ela
foi consertada), o veredito cientifico nao se move e nenhum numero mudou. O que nao se
sustenta como escrito e *"OS QUATRO ACHADOS RESIDUAIS ESTAO FECHADOS"* sem qualificador:
eles estao fechados **em `resultado.md`**.

**Menor conserto** (uma linha, sem experimento e sem tocar em medicao): em
`research/tarefas/T-100/outbox/codigo/derivadas.py` l.104, trocar `"serial(s)"` por
`"denominador(s)"` e regerar `derivadas.txt`; ou, se a outbox nao deve ser regerada, anexar
a `derivadas.txt` a mesma nota de rodape ja escrita na secao 6.2. E, no registro da entrega,
qualificar a frase de fechamento para *"em `resultado.md`"*.

### 2. `menor` — o numero `11 acrescimos`, publicado como evidencia do braco *"nenhum digito muda"*, nao declara o que conta como numero e nao reproduz

O evento `000021` sustenta o quinto braco com: *"a multiplicacao dos numeros deu ZERO
removidos e ZERO alterados. Os 11 acrescimos sao todos referencia cruzada e nao medicao"*.

A parte que carrega o peso — **ZERO removidos e ZERO alterados** — reproduz exatamente. A
contagem dos acrescimos nao: com um tokenizador numerico simples (`\d+(?:[.,]\d+)*`) sobre
os mesmos dois textos, contei **17**, nao 11 —
`1 x2, 3 x3, 4 x1, 9 x1, 11 x1, 13 x1, 17 x1, 6.1 x1, 13,3 x2, 17,3 x2, 11,4 x2`. A
diferenca e inteiramente de tokenizacao: a entrega enumera sete referencias cruzadas e nao
conta os nomes de arquivo da nota de rodape (`alvo-11-4.csv`, `escala-13-3.csv`,
`escala-17-3.csv`), que um tokenizador ingenuo le como `11, 4, 13, 3, 17, 3`.

Conferi item a item: **os 17 sao todos referencia cruzada, rotulo `p,m` ou nome de arquivo,
e nenhum e valor medido**. A afirmacao substantiva esta certa; o numero que a acompanha e
que nao e reproduzivel sem conhecer a regra de contagem, e o papel e explicito — *"numero sem
fonte vira suspeito"* — ainda mais numa entrega cujo criterio de morte inteiro e fidelidade
no nivel do digito.

**Menor conserto:** declarar a regra de contagem ao lado do numero, ou remover a contagem e
manter a afirmacao qualitativa, que e a que sustenta o braco.

## Explicação rival

A explicacao mais barata que produziria este mesmo resultado — cinco bracos verdes, veredito
intacto, nenhum digito movido — e: **o criterio de morte foi escrito sobre quatro strings de
um arquivo, entao editar exatamente aquelas quatro strings o satisfaz sem que a entrega fique
consistente.** Um criterio ancorado em `grep` de literal mede a ausencia do literal naquele
caminho, nao a ausencia do defeito na entrega.

**Ela nao foi excluida, e o achado 1 e evidencia direta a favor dela**: o mesmo rotulo, sobre
a mesma celula, sobrevive no arquivo do qual a tabela consertada foi transcrita, e o bundle o
excluiu. Isto **nao** derruba o conserto — as quatro edicoes sao corretas e verificaveis —,
mas e por isso que o achado 1 e `maior` e nao `menor`: o que a rival ataca com sucesso e a
palavra *"fechados"*, nao as edicoes.

O que a rival **nao** explica, e por isso ela nao vai alem: os quatro consertos nao sao
cosmeticos nem circulares. O achado 3 trocou uma afirmacao de superlativo absoluto por uma
verdadeira e mais estreita, e o achado 4 trocou uma citacao falsa por uma negativa
corretamente qualificada ao bundle. Isso e conserto de conteudo, nao satisfacao de `grep`.

## O que não caiu

Tentei derrubar cada braco contra as fontes congeladas e contra os CSV vivos. Sobreviveram
todos, e alguns com folga:

1. **Bracos 1 e 2 (`grep` literal).** `grep -n "forma mais forte" resultado.md` → nenhuma
   linha; `grep -n "aparecem em .REGISTRY.md. com paralelismo declarado"` → nenhuma linha.
2. **Braco 5, o que importa (`nenhum digito muda`).** Multiconjunto de numeros do congelado
   (`26 174 B`) contra o de hoje descontado o bloco de correcao: **ZERO removidos, ZERO
   alterados** sobre 769 numeros. Nenhuma tabela, portao ou valor foi tocado. Este era o
   braco com que a entrega mais podia se trair, e ele passa limpo.
3. **Achado 4 — a negativa sobre `REGISTRY.md`, que e afirmacao de ausencia e portanto
   pergunta 9.** O corpo esta no bundle (`fontes-legadas/brain/REGISTRY.md` congelado), entao
   a negativa e conferivel e eu a conferi: `grep` dos tres `.cpp` em `bundle/arquivos/` da
   **uma** ocorrencia fora de `resultado.md`, do parecer e da propria `OP-623` — em
   `RES-T-065` l.609, exatamente a linha declarada —, e `grep` dos tres nomes em
   `REGISTRY.md` da **0**, assim como `grep -i` de `paralel|thread|openmp|nucleo`. O texto
   substituto — *"nao localizei paralelismo declarado dentro do bundle"* — e a forma que a
   pergunta 9 exige: declara a profundidade e nao extrapola para fora do que foi lido.
4. **Achado 5.** `escala-13-3.csv`: `redundante` tem `n=3` nos 7 valores de `W`; `ipc` tem
   `n=1` nos 4. O cabecalho novo da secao 6.1 descreve exatamente isso.
5. **Achado 6 — a negativa `em CSV nenhum`, medida contra a populacao inteira.** Nos tres
   CSV, as unicas linhas `modo=serial` sao `11,4` (`1730.727`) e as duas de `17,3` (`53.683`,
   `65.524`); para `13,3` nao existe nenhuma. E `1,458` e a mediana exata de
   `[1.482; 1.424; 1.458]` de `redundante W=1`. Negativa sobre populacao conferida contra a
   populacao inteira, como o papel exige.
6. **Achado 3 — o alcance novo e verdadeiro.** `redundante` **e** o mais forte dos dois
   extremos medidos: `ipc` nunca vence o serial (`0,565x`–`0,683x`) e `redundante` chega a
   `2,45x`. E o *"meio do espectro nao foi medido"* confere: os unicos modos existentes nos
   tres CSV sao `serial`, `redundante` e `ipc`, e `shared_memory` nao aparece em nenhum
   arquivo da outbox.
7. **O veredito cientifico nao se moveu.** O braco 1 do criterio de morte de `T-100` segue
   disparado (`1,6111x < 2x`) e a rodada nao o reinterpreta; `T_medido` e `150070250` em
   **todas** as linhas de `alvo-11-4.csv`, unico valor distinto na coluna.
8. **A entrega nao reivindicou o que nao mediu.** O proprio evento declara que *"passou"*
   significa so ter satisfeito `OP-623`, *"nao que a hipotese de T-100 tenha sido salva"*, e
   que o rigor nao sobe por conserto de rotulo. Procurei inflacao de conclusao aqui e nao
   achei: a entrega e mais conservadora do que o proprio resultado permitiria.

Registro tambem, porque e do merito: o achado 3 **estreita** o alcance do veredito em vez de
alarga-lo. Uma rodada de conserto que devolve a entrega mais fraca do que a encontrou e o
oposto do modo de falha que este papel costuma perseguir.

## Oportunidades

1. **Exclusao de bundle justificada por *"nao e fonte primaria"* nunca pergunta se o excluido
   e alvo do mesmo conserto.** E a causa geral do achado 1, e nao e particular desta tarefa:
   `prova-contexto.md` pede *motivo* da exclusao, e o motivo natural de quem monta o proprio
   bundle e evidencial (*"isto nao prova nada do que vou medir"*), enquanto o risco de um
   conserto textual e o inverso (*"isto repete o que vou corrigir"*). Encaminhada como defeito
   de processo com `--papel-alvo revisor-critico`, que e quem le a lista de exclusoes.
   Busca de duplicata feita: `grep` por `derivadas.txt`/`derivadas.py` em
   `research/oportunidades/*.md` nao devolve nada, e nenhuma das oportunidades que citam
   exclusao de bundle (`OP-025`, `OP-043`, `OP-113`, `OP-427`) trata de artefato excluido que
   **carrega o defeito**; todas tratam de fonte ausente que faria falta como prova.

2. **Nao encaminhado, e digo por que:** o achado 2 (contagem `11` vs `17`) fica no parecer.
   Nao e defeito de processo e nao sobrevive a este documento — o menor conserto e uma frase
   na propria entrega.

3. **Reproduzido ao vivo, ja registrado, nao duplico:** durante esta rodada a lease de
   veredito de `T-100` foi adquirida por mim (`agente-3`) enquanto `agente-2` era quem tinha
   **aberto** `em_revisao` minutos antes. E exatamente `OP-624` (*"a lease de veredito nasce
   no ator errado: e adquirida por quem RECEBE a ordem, nao por quem ABRIU a visita"*), que
   ja esta `aberta`. Registro a reproducao aqui e **nao crio oportunidade nova**.
