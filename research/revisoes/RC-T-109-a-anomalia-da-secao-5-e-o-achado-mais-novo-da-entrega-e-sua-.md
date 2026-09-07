---
id: RC-T-109
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-109
ator: agente-3
severidade: maior
estado: resolvida
origem: T-109
criado_em: 2026-09-07T00:58:41-03:00
atualizado_em: 2026-09-07T05:47:12-03:00
---

# RC-T-109 — a anomalia da secao 5 e o achado mais novo da entrega e sua verificacao independente nao mede a metade de que ela e feita: o script publica a matriz 2x2 do suporte e div, e nao sobe/desce, entao o 'portanto nao e artefato do contador' nao alcanca a direcao da divergencia

## Contrato e execução

**O que a entrega promete afirmar.** Que a cegueira ao predicado de suporte que `T-086` §7 mediu
em `E10` nao e particular de `E10`: a classe dos invisiveis tem 15 membros, e dos 14 mutantes da
familia `carry` nenhum e visivel. Rigor declarado **R2**, estado `passou`.

**O que o artefato de fato mede.** Enumeracao exaustiva e deterministica dos 66 mutantes do
`CATALOGO` de `T-083` em `p = 7` e `p = 11`, `n` de 201 a 2000, todo `k` — 1.982.700 pares por
primo, sem amostragem. Duas passadas: a principal
(`outbox/codigo/visibilidade-suporte-mutantes.py`) e uma reconferencia por rota independente
sobre 15 alvos + 2 controles (`outbox/codigo/verificacao-independente-classe-i.py`).

**A lacuna.** Ela nao esta entre a promessa e a medicao — esta entre a medicao e **o que a
propria verificacao independente cobre**. A reconferencia mede `div` e a matriz 2x2 do suporte;
nao mede `sobe`/`desce`, que e a grandeza de que a anomalia da secao 5 e feita. Ver achado 1.

**Conferencia de rito, feita antes de atacar o merito.** Os cinco `sha256` declarados na secao 0
reproduzem byte a byte sob a convencao CRLF->LF que a entrega declara; a tabela de 66 linhas da
secao 3 reproduz sem uma divergencia contra
`outbox/tabelas/visibilidade-por-mutante.tsv` (792 celulas numericas mais `familia` e `edicao`,
**zero erros de transcricao**); as classes da secao 4 e a matriz familia x classe da secao 4.2
recomputam exatamente a partir do TSV pelas definicoes escritas na secao 3; `sobe + desce = div`
vale para todos os terminantes e `div = estouro` com `sobe = desce = 0` para os 6 da classe N,
sem excecao. As colunas `familia` e `edicao` vem do `CATALOGO` importado (linhas 177-180 do
programa), **nao** de rotulo atribuido pelo executor — o ataque "a familia foi nomeada depois de
ver o resultado" nao se sustenta.

## Achados

### 1. `maior` — a verificacao independente nao mede a metade da anomalia que ela declara absolver

A secao 5 e o achado mais novo da entrega: a cegueira ao suporte **nao requer** unilateralidade,
porque 12 dos 15 invisiveis nao sao estritamente unilaterais (11 so descem, `C3` diverge nos dois
sentidos). A entrega escreve *"O teste que distingue bug de fenomeno, e ele foi executado"* e
conclui *"**Portanto** a anomalia e fenomeno medido, nao artefato do contador."*

A anomalia tem **duas** componentes: (i) `suporte_dif = 0` para os 15, e (ii) a direcao da
divergencia desses 15. O teste executado cobre (i) e nao cobre (ii).
`verificacao-independente-classe-i.py` publica, em `[3]`, as colunas `(a=0,M=0)`, `(a=0,M>0)`,
`(a>0,M=0)`, `(a>0,M>0)`, `fora_diag` e `div` — e **nenhuma coluna de `sobe`/`desce`**. Conferido
no proprio artefato: o cabecalho de `[3]` em
`outbox/tabelas/saida-verificacao-independente.txt` nao contem os dois campos.

A identidade `sobe + desce = div` nao fecha a lacuna: ela prende a **soma**, nunca a **divisao**.
Uma comparacao invertida (`r > a` no lugar de `r < a`) preservaria `div`, preservaria
`suporte_dif`, preservaria toda a matriz 2x2, preservaria as 264 celulas do portao (d) — e
inverteria a anomalia no seu oposto exato: os 11 "so desce" virariam "so sobe", o mecanismo de
dominacao monotona de `T-086` §7 passaria a explicar 14 dos 15, e **nao haveria anomalia
nenhuma**. O unico ancoramento independente sobre direcao no documento inteiro sao as celulas
(a) e (b) do portao, que cobrem `E10` — e `E10` esta do lado "so sobe", isto e, do lado que a
anomalia **nao** usa. Os 11 "so desce" e o `C3` "ambos" nao tem ancora de direcao alguma.

A entrega enquadra a hipotese de bug de forma estreita — *"o defeito mais provavel seria um
contador preso na diagonal"* — e a exclui bem. O `portanto` e que nao alcanca a segunda metade.

**Menor conserto:** acrescentar duas colunas ao `[3]` de `verificacao-independente-classe-i.py`.
O script ja calcula `r` e `a` no laco; publicar `sobe` e `desce` ao lado de `div` custa duas
linhas e nenhuma passada nova. Alternativa igualmente valida: estreitar a frase para *"nao e
artefato do contador de suporte"*, que e o que o teste sustenta.

**Escopo do dano:** nenhum, de fato — eu fechei a lacuna (ver "O que nao caiu"). Registro como
`maior` mesmo assim porque a entrega e julgada pelo que escreveu, e o que ela escreveu deixa a
sua afirmacao mais nova apoiada em metade da prova que anuncia.

### 2. `menor` — tres referencias cruzadas quebradas, e as tres estao em frases que carregam peso

Nao sao erros de digitacao inconsequentes: cada uma e o ponteiro pelo qual o leitor conferiria
justamente a ressalva ou a restricao que a frase promete.

| linha | diz | secao 8 / 3 / 9 de fato contem | consequencia |
|---|---|---|---|
| 160 | *"(secao 3, coluna `a=0`)"* | a tabela da secao 3 tem `id, familia, edicao, classe, p, pares, div, sobe, desce, suporte_dif, estouro` — **nao ha coluna `a=0`**; ela existe so na secao 5 | e o ponteiro da **unica ressalva que enfraquece o controle positivo `E2`** ("erra em 100 % da populacao discriminavel"); quem for conferir nao acha |
| 458 | *"registrado como proposta de oportunidade (§9 deste documento)"* | §9 e "Limitacoes"; as propostas estao em §10 | manda o leitor a secao errada para achar a proposta que repara o proprio criterio de morte |
| 473 | *"a secao 7 de `T-086` **generaliza** — no sentido restrito e unico que esta medicao autoriza, dito na secao 8"* | §8 e "Controles do papel §4" e **nao contem restricao de escopo alguma**; a restricao esta em §9 | e a frase mais forte do documento, e a qualificacao que a segura aponta para um lugar onde ela nao esta |

A terceira e a que importa: a promocao de `T-086` §7 a "generaliza" e explicitamente condicionada
a uma restricao, e o ponteiro dessa restricao leva a uma secao que fala de outra coisa. A
restricao **existe** (secao 9, limitacoes 1 a 3), entao um leitor cuidadoso a encontra — por isso
`menor` e nao `maior`.

**Menor conserto:** trocar "secao 3" por "secao 5" na linha 160, "§9" por "§10" na 458, e
"secao 8" por "secao 9" na 473.

### 3. `menor` — o titulo conta nao-terminantes e nao-divergentes dentro de uma afirmacao de visibilidade

O titulo afirma *"nenhum mutante da familia `carry` e visivel"*. Dos 14, quatro (`C5`, `C6`,
`C7`, `C8`) nao terminam e dois (`C1`, `E12`) nao divergem — e para esses seis "visivel ao
comparador de suporte" **nao esta definido** pelas proprias definicoes da entrega, que contam
`suporte_dif` somente sobre pares terminantes (secao 3) e classificam por `div > 0` (secao 4). O
resultado substantivo e **8 de 8 entre os que terminam e acusam**, que ja e forte; o titulo
empresta a ele a robustez aparente de 14 de 14.

O corpo faz a decomposicao correta na frase imediatamente seguinte da secao 0 e de novo na secao
4.2 (*"4 nao terminam, 2 nao acusam, e os 8 restantes sao todos invisiveis"*). O defeito e do
titulo, e so dele.

**Menor conserto:** no titulo, "nenhum dos 8 mutantes `carry` que terminam e acusam e visivel".

## Explicação rival

Construi tres, e uma delas custou trabalho para excluir.

**Rival 1 — o contador de suporte devolve zero por construcao.** E a mais barata para explicar 15
zeros iguais. **Excluida pela propria entrega**, e bem: `E2` e `E4` foram nomeados **antes** de
rodar, com o mecanismo aritmetico escrito, e movem o contador para fora da diagonal nos dois
lados (`E4`, `p=7`: `a=0,M>0` = 411.581 e `a>0,M=0` = 9.261). Um contador preso nao faria isso.

**Rival 2 — a direcao da divergencia esta trocada, e a anomalia e o artefato.** Esta e a rival
que a entrega **nao** exclui (achado 1), e e mais barata que qualquer mecanismo aritmetico: um
unico operador invertido reproduz todos os numeros verificados e inverte a conclusao da secao 5.
**Excluida por mim**, nao pela entrega — recomputei `sobe` e `desce` por terceira via (ver "O que
nao caiu"), e o split reproduz exato, inclusive o caso decisivo `C3`.

**Rival 3 — a particao por classe e artefato da escolha de `p = 7` e `p = 11`.** Nao esta
excluida, **e a entrega e quem diz isso**: a limitacao 1 da secao 9 mede que estes sao os dois
primos com a MENOR populacao nao terminante (6 dos 66 contra 12 em `p = 2`), logo `|classe I|`
esta no seu maximo possivel, e tres dos 15 invisiveis — `C4`, `E6` e `E10`, entre eles o caso que
originou a linha — nem seriam classificados em `p = 2`. Isto **nao** e achado contra a entrega,
porque ela mede a objecao, publica o mecanismo e registra a oportunidade; e registro aqui para
que o integrador nao leia `|classe I| = 15` como numero da base `p`. Encaminhada como `OP-647`.

## O que não caiu

Muita coisa, e a tentativa de derrubar foi por recomputacao, nao por leitura.

**Recomputei os numeros por uma quarta via, escrita do zero.** Lado (A) por Kummer/soma de
digitos — `v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n))/(p-1)` — sem `math.comb`, sem
`val_de_inteiro`, sem importar `enumeracao-mutantes.py`; oito mutantes **retranscritos a mao** das
linhas 226-275, 366 e 377-432 do catalogo; mesma faixa, mesmos primos, 1.982.700 pares por primo.
A rota foi ancorada contra `math.comb` + divisao repetida em 6 pares antes de valer.

| id | p | div | sobe | desce | `suporte_dif` | bate a secao 3? |
|---|---|---|---|---|---|---|
| `V1` | 7 | 227.143 | 0 | 227.143 | 0 | sim |
| `T12` | 7 | 721.182 | 0 | 721.182 | 0 | sim |
| `C3` | 7 | 461.853 | **402.318** | **59.535** | 0 | sim |
| `C3` | 11 | 337.350 | **311.731** | **25.619** | 0 | sim |
| `C4` | 7 | 209.475 | 209.475 | 0 | 0 | sim |
| `C9` | 7 | 2.205 | 0 | 2.205 | 0 | sim |
| `E6` | 7 | 216.678 | 216.678 | 0 | 0 | sim |
| `E10` | 7 | 13.320 | 13.320 | 0 | 0 | sim |
| `E2` | 7 | 1.982.700 | 1.982.700 | 0 | 411.581 | sim |

Os 16 pares (8 mutantes x 2 primos) reproduzem **exatos** em todas as cinco grandezas. Em
particular **`C3` reconfere nos dois sentidos** — 402.318 sobem e 59.535 descem em `p = 7`, com
`suporte_dif = 0` — e `C3` e o caso que sozinho derruba o mecanismo de dominacao monotona, porque
para ele nao existe dominacao em direcao nenhuma. A rival 2 esta excluida: **a anomalia da secao 5
e real.** O achado 1 e sobre o que a entrega provou, nao sobre o que e verdade.

**A populacao `a = 0` reconfere:** medi 411.581 em `p = 7` e 425.868 em `p = 11`, exatamente os
numeros da secao 2 e da matriz da secao 5. Portanto a autocritica mais dura da propria entrega —
*"sobre a populacao que o predicado de suporte pode discriminar, `E2` erra em 100 % dos casos"* —
**e verdadeira**, e e o tipo de ressalva que a maioria das entregas nao escreve contra o proprio
controle positivo.

**A afirmacao de ausencia da secao 2 sobrevive** (pergunta 9 do papel). *"Nenhuma tarefa desta
linha mediu `suporte_dif` para o catalogo inteiro — `T-086` a mediu so para `E10`"* e afirmacao
sobre o acervo, e a conferi contra o corpo, nao contra a memoria: `grep -rl suporte_dif
research/tarefas` devolve so `T-086/outbox/codigo/verificacao-kummer-estendida.py` e copias
congeladas dela, e naquele arquivo a grandeza e `suporte_dif_pm1`, medida so para a variante
`p-1` (isto e `E10`), nas linhas 534, 569, 588 e 754. **A afirmacao e verdadeira.** Registro uma
assimetria sem eleva-la a achado: a qualificacao de denominador que a torna honesta — *"as raizes
varridas foram ... `research/tarefas/` nao foi varrido por termo ... ausencia de precedente NAO
esta estabelecida sobre o acervo"* — esta em `bundle/prova-contexto.md` e nao viaja para
`resultado.md`. Como eu varri `research/tarefas/` e a afirmacao passou, nao ha o que consertar
nesta rodada.

**A pergunta 10 do papel — a selecao de fontes — nao produziu achado, e eu procurei.** Li a tabela
`## Exclusoes` de `bundle/prova-contexto.md` inteira, dez linhas. Cada exclusao nomeia motivo de
escopo verificavel, e duas se autoincriminam de proposito: a exclusao em bloco de
`research/projecoes/` e `research/entregas/` declara que o motivo unico existe *"para que a prova
nao afirme por construcao que a serie termina onde a montagem parou de olhar"*, e o conflito 3
registra uma fonte que **quase saiu em silencio** por defeito da porta de propriedade e foi
reincorporada. Nenhuma exclusao mediria a mesma coisa por outro caminho: a unica que poderia —
`RC-T-086` sobre a etapa [6] — tem por objeto scripts ausentes de `labs_archive`, que nao tocam
catalogo, secao 7 nem predicado de suporte. **Nao encontrei exclusao que mudaria a conclusao.**

**O portao de tautologia (papel §3) nao se aplica, e conferi antes de dispensar.** A entrega nao
promove formula fechada sobre quantidade aritmetica: Legendre entra como **ground truth**, nao
como tese, e o resultado e uma contagem de mutantes por classe. Nao ha alvo que um polinomio de
grau baixo na variavel de escala pudesse reproduzir. A entrega declara explicitamente a
inaplicabilidade dos controles de §4 (secao 8) e nao faz o mesmo por §3 — assimetria de forma, sem
consequencia.

**A hierarquia de evidencia (papel §4) esta respeitada.** Enumeracao exaustiva num dominio
fechado sustenta afirmacao universal **sobre aquele dominio**, e a entrega nao a estende: o rigor
declarado e R2, a secao 9 lista sete limitacoes preservadas em vez de aparadas, e a secao 11
antecipa o proprio risco de falsa analogia (*"numa frente onde a populacao so e acessivel por
amostra, 'invisivel ao comparador' vira 'nao observado na amostra'"*). O documento nao promove
claim, nao usa "trivial", "obvio", "claramente" nem "basta ver", e diz na secao 1.4 — sem ser
obrigado — que as suas proprias 264 celulas de ancora **nao sao validacao independente**, porque
`RC-T-086-r2` mediu que `RC-T-083` nunca executou o programa. Isso e o contrario de carimbo.

**O criterio de morte (secao 6) foi tratado como o papel manda.** As duas leituras foram
pre-registradas na montagem (evento `000011`) **antes** do resultado, a entrega publica
`|classe I| = 15` e `|classe I sem E10| = 14` lado a lado, e declara qual leitura aplica e o que a
outra daria. Nao houve reinterpretacao de criterio depois de ver o resultado — que era o ataque
mais obvio contra uma entrega cujo criterio literal nao pode disparar.

## Oportunidades

As tres primeiras nasceram como propostas do executor em `outbox/propostas.md`; confirmei as tres
por `propor.js confirmar --task-dir research/tarefas/T-109 --ator agente-3 --aceitar 1,2,3` e
criei os documentos, com o corpo preenchido. As tres passam as tres perguntas do papel §12: sao
desta pesquisa, nascem do resultado desta rodada e cada uma nomeia a medicao que a produziu.

- **`OP-645`** (defeito / `residuo-de-conserto` / `papel-alvo: diretor`) — o reescopo de `OP-452`
  reparou o front matter de `tarefa.md` e deixou o corpo `## Instrucoes` truncado (356 B, tres
  fragmentos, costura no offset 248), possivelmente tambem em `T-089`, `T-105`, `T-106` e `T-108`.
  Conferi por leitura direta de `research/tarefas/T-109/tarefa.md`: o texto residual le como frase
  gramatical e **nao parece truncado**, que e exatamente o que o torna perigoso;
- **`OP-646`** (defeito / `passivo-cientifico` / `papel-alvo: diretor`) — o criterio de morte tem
  duas leituras e a literal nao pode disparar. `OP-292` e `OP-596` sao precedentes da mesma
  anatomia com objetos distintos, o que sugere padrao de defeito e nao deslize;
- **`OP-647`** (pesquisa / `papel-alvo: agente-cientifico`) — `suporte_dif` nunca foi medido para o
  catalogo inteiro nos cinco primos, e `p = 7` / `p = 11` sao os primos que maximizam a classe I.

Uma quarta, desta critica, **nao registrada como oportunidade** porque cabe inteira no achado 1 e
o conserto e de duas linhas no proprio script: `verificacao-independente-classe-i.py` deveria
publicar `sobe`/`desce` ao lado de `div`. Se o achado 1 for resolvido pelo conserto, ela morre
junto; se for resolvido por estreitamento da frase, vale registra-la entao.

Registro tambem, sem encaminhar, uma observacao de processo que a rota de oportunidades desta
ordem ja carregava: `OP-586` (*"parecer nao grava autor"*) chegou a mim por `papel_alvo` e **nao
se reproduz aqui** — este parecer gravou `ator: agente-3` no front matter no proprio ato de
criacao. Nao afirmo que o defeito de `OP-586` esteja consertado, so que nao apareceu nesta
gravacao.
