---
id: RC-T-100-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-100
ator: agente-2
severidade: maior
estado: aberta
origem: T-100 outbox/resultado.md (29097 B, 2026-09-08), bundle:8cb2c13e congelado, e outbox/tabelas/*.csv
criado_em: 2026-09-09T09:14:10-03:00
atualizado_em: 2026-09-09T09:14:10-03:00
---

# RC-T-100-r2 — os quatro consertos de OP-623 estao corretos e nenhum digito mudou, mas o H1 continua publicando '1,61x em 12 processos' como rendimento da alavanca, que e exatamente o que a correcao datada de 2026-09-01 na secao 6.2 nega ao chamar 1,61x de numero de maquina em 2,11 nucleos efetivos

## Contrato e execução

**O que esta rodada prometia afirmar.** O escopo nao e a tarefa inteira: e `OP-623`,
congelada em `bundle:8cb2c13e`, que manda fechar os achados 3 a 6 de `RC-T-100` e proibe
tocar em medicao. O criterio de morte dela tem cinco bracos — quatro `grep` sobre
`outbox/resultado.md` e um quinto, *"qualquer digito diferente entre a versao anterior e a
posterior e defeito, nao conserto"*.

**O que o artefato de fato mede.** Reconferi os cinco bracos contra as fontes congeladas,
sem reaproveitar a medicao do executor. **Os cinco passam:**

| braco | o que rodei | resultado |
|---|---|---|
| 1 | `grep -n "forma mais forte" outbox/resultado.md` | `0` linhas |
| 2 | `grep -n "aparecem em .REGISTRY.md. com paralelismo declarado" outbox/resultado.md` | `0` linhas |
| 3 | cabecalho 6.1 (l.257) | le `3 repeticoes por ponto no modo redundante; n=1 no ipc` |
| 4 | tabela 6.2 (l.287) | coluna e `denominador (s)`, com nota de rodape para `13,3` |
| 5 | `diff -u` do congelado (`26 174 B`, `sha256` LF `3684aca3...`) contra o atual | **4 hunks, e sao exatamente os 4 achados** |

O braco 5 e o que importa, e o conferi por diff completo, nao por amostra: `0` digitos
removidos e `0` alterados fora do bloco de correcao novo. A linha de base nao e escolha do
executor — o `sha256` `3684aca3...` do congelado bate ao mesmo tempo com `prova-contexto.md`
l.67 e com a unica entrada de `outbox/resultado.log.md`, escrita por outra rodada em
2026-09-01. Duas fontes independentes ancoram o *antes*.

Reconferi tambem o conteudo de cada conserto, e nao so a forma:

- **achado 5**: em `escala-13-3.csv`, `redundante` tem `n=3` nos 7 valores de `W` e `ipc`
  tem `n=1` nos 4. O cabecalho novo descreve isso;
- **achado 6**: filtrando `modo=serial` nos tres CSV saem `3` linhas — uma de `11,4`
  (`1 730,727 s`) e duas de `17,3` (`53,683` e `65,524`). Para `N=2 197`, **zero**. A
  mediana de `[1,482; 1,424; 1,458]` e `1,458`. A nota de rodape esta certa;
- **achado 4**: `REGISTRY.md` **esta** no bundle
  (`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`), e `grep -c -i` de
  `paralel|thread|openmp|nucleo` nele devolve `0` — logo a negativa e informativa, e nao
  vacuidade sobre fonte ausente. Os tres nomes `.cpp` dao **uma** ocorrencia em todo o
  bundle fora de `resultado.md`, `RC-T-100.md` e `OP-623.md`: `RES-T-065` l.609. Confere;
- **achado 3**: a frase nova concede explicitamente que o meio do espectro nao foi medido,
  que era a contradicao apontada.

**A lacuna, e ela e uma so.** A rodada consertou as quatro frases que `OP-623` nomeia e
nenhuma outra — o que e o escopo correto. Mas `RC-T-100` achado 1 derrubou uma **atribuicao
causal**, nao apenas quatro frases, e essa atribuicao sobrevive intacta no unico lugar que
`OP-623` nao podia nomear porque nao o media: o **H1**. O resultado e um documento cuja
secao 6.2 diz que `1,61x` nao e numero do algoritmo e cujo titulo diz que e.

## Achados

### 1. `maior` — o H1 publica como rendimento da alavanca o numero que a secao 6.2 classifica como artefato de maquina

L.13, verbatim, e sem correcao datada de nenhum tipo ao lado:

> `# T-100 — o paralelismo por linha do nivel A rende 1,61x em 12 processos, nao 12x, e o 2x do criterio de morte nao e alcancado: o braco 1 DISPARA, o braco 2 nao`

O sujeito e *"o paralelismo por linha do nivel A"* e o verbo e *"rende"*. Isso atribui
`1,61x` a alavanca. A correcao datada de 2026-09-01 na secao 6.2, que o proprio arquivo
carrega mais de duzentas linhas abaixo, afirma o oposto com todas as letras:

> *"`1,61x` e um numero de maquina em `2,11` nucleos efetivos, nao de algoritmo em `12`."*

E a secao 6.2 vai adiante: a pergunta viavel deixou de ser *"da para passar de `2x`?"* e
passou a ser *"quanto do teto se alcanca numa maquina quiesciente?"*. As duas frases nao
podem valer juntas, e e a do H1 que o acervo indexa — e a linha que aparece em listagem, em
citacao cruzada e em qualquer varredura por titulo. `RES-T-067` 10.3 sera confrontada com
ela, nao com a secao 6.2.

Nao contesto o disparo do braco 1: `1,6111x < 2x` e literal, foi pre-registrado, e criterio
nao se reinterpreta depois do resultado. O que nao se sustenta e a **generalizacao causal**
embutida no titulo. O `12` do H1 sao processos pedidos; os nucleos entregues foram `2,11`,
medidos pela propria entrega.

Por que isto nao e o achado 3 de `RC-T-100` outra vez: aquele mediu a secao 2
(*"forma mais forte"*), foi consertado, e eu confirmo acima que caiu. O H1 nunca foi medido
por `RC-T-100` nem listado por `OP-623` — a tabela de `OP-623` nomeia `l.81`, `l.427-428`,
`l.237` e `l.267`, e nenhuma delas e a `l.13`.

**Menor conserto**, uma linha, sem experimento e sem tocar em numero: trocar o H1 por
*"T-100 — o braco 1 do criterio de morte dispara: `1,6111x < 2x` com 12 processos pedidos e
`2,11` nucleos efetivos; o braco 2 nao dispara, `T` e identico em todas as rodadas"*.
Alternativa igualmente aceitavel: manter o H1 e acrescentar ao lado dele o mesmo bloco de
correcao datada que as secoes 6.2 e 10 ja carregam.

### 2. `menor` — a secao 6.2 (c) casa o teto `7,49x` com a fracao `17,6%`, e os dois sao calculados contra denominadores seriais diferentes

L.323-325 dizem, na mesma passagem:

> *"O teto de Amdahl da propria realizacao em `W=12`, no alvo, e `1/(f+(1-f)/12) =
> 1/(0,0547+0,9453/12) = 7,49x`. (...) A realizacao alcancou `17,6%` do proprio teto de
> Amdahl (...) Os `5,9x` que faltam nao estao em `f`."*

Recalculei dos CSV publicados, com `cpu_somada(12) = 2 267,297` e `cpu_somada(1) = 1 416,000`:

| grandeza | valor | denominador serial embutido |
|---|---:|---|
| `M = (c12-c1)/11` | `77,391 s` | — |
| `E = c1 - M` | `1 338,609 s` | — |
| `f = M/(M+E)` | `5,4654%` | — |
| teto `1/(f+(1-f)/12)` | **`7,4944x`** | **CPU** (`1 416,000 s`) |
| teto de parede `M + E/12` | `188,941 s` → **`9,1601x`** | **parede** (`1 730,727 s`) |
| medido | `1,6111x` | parede |

O medido e uma razao de **parede**. Contra o teto de parede: `1,6111/9,1601 = 17,59%` — e
dai que sai o `17,6%`. Contra o `7,49x` que a frase acabou de declarar como *"o teto"*:
`21,50%`. E `7,49 - 1,61 = 5,88`, o que confirma que o `5,9x` foi subtraido do teto de CPU
enquanto o `17,6%` foi dividido pelo teto de parede. Um leitor que multiplique
`17,6% x 7,49x` obtem `1,32x`, e nao o `1,6111x` medido.

**Isto nasceu no meu proprio parecer, e eu declaro:** `RC-T-100` poe `7,49x` no titulo e
`9,16x` / `17,6%` na tabela do achado 1, sem nomear que sao bases diferentes. A entrega
transcreveu a ambiguidade em vez de a criar. Registro como achado porque o artefato e o que
o acervo le, nao a origem dele.

**Nao altera a conclusao**, e por isso e `menor`: os dois tetos (`7,49x` e `9,16x`) estao
muito acima de `2x`, entao a leitura *"o `1,61x` mede disponibilidade de nucleo e nao a
alavanca"* sobrevive sob qualquer das duas bases.

**Menor conserto:** escrever *"o teto e `9,16x` contra a parede serial (`1 730,727 s`), ou
`7,49x` contra a CPU serial (`1 416,000 s`); a realizacao alcancou `17,6%` do primeiro, que
e a base do numero medido"*.

## Explicação rival

**Rival 1, e e o que eu tentaria se quisesse derrubar esta rodada: o executor escolheu a
propria linha de base.** Quem montou o bundle foi quem executou (etapa 0 do papel), e o
`resultado.md` de `26 174 B` contra o qual o braco *"nenhum digito muda"* foi medido entrou
no bundle pelas maos dele. Linha de base escolhida depois de saber o que se quer provar nao
prova nada.

**Excluida, por medicao e nao por confianca.** O `sha256` LF do congelado e
`3684aca30ecf20a3dd03bac617e4ea68db15a4fc37bc6d30a429bb264e05570f`, e ele bate com duas
fontes que esta rodada nao escreveu: `prova-contexto.md` l.67 e o `digest_depois`
`3684aca30ecf` da entrada 1 de `outbox/resultado.log.md`, registrada em 2026-09-01 por
outra rodada. Recomputei o hash do congelado e do arquivo vivo eu mesmo. A base e
verificavel de fora.

**Rival 2: os quatro `grep` passam porque a frase foi removida, nao porque o defeito caiu.**
Um conserto que apaga a frase e reafirma a mesma coisa duas linhas adiante passa nos quatro
bracos e nao conserta nada.

**Excluida por leitura do diff inteiro, nao por amostragem.** Sao `4` hunks no arquivo todo,
e li o texto substituto dos quatro. O do achado 3 estreita de fato o alcance (*"o mais forte
dos dois extremos medidos"*, mais a concessao explicita de que o meio nao foi medido); o do
achado 4 troca uma citacao inexistente por uma negativa com escopo declarado (*"dentro do
bundle"*). Nenhum reafirma o que apagou.

**Rival 3, e este NAO foi excluido — e o achado 1.** A explicacao mais barata para o
`1,61x` continua sendo a maquina: `2,11` nucleos efetivos de `12`, `0,818` nucleo ate no
braco serial, `40%` de CPU ocupada e `1,0 GB` livres de `24 GB`. A entrega aceita esse rival
nas secoes 6.2 e 10 e o rejeita no H1. Nao ha medicao nova que reconcilie os dois — ha uma
frase que nao foi atualizada.

## O que não caiu

- **O braco 2 do criterio de morte de T-100.** `T = 150 070 250` em todas as rodadas, com
  `diferenca_exata = 0`, `max_v = 3` e `coef_com_v_positivo = 88 212 025`. Esta rodada nao
  tocou nisso e nao precisava: a corretude da distribuicao segue demonstrada;
- **os quatro consertos de `OP-623`, um a um.** Tentei derrubar cada um contra a fonte
  congelada e nenhum caiu. Os fatos de CSV que os sustentam (`n=3` vs `n=1`, ausencia de
  linha `serial` para `13,3`, mediana `1,458`) foram remedidos por mim no proprio CSV, nao
  lidos da entrega;
- **o braco *"nenhum digito muda"*.** Era o mais facil de falhar e nao falhou: `0` numeros
  removidos, `0` alterados. E o tipo de disciplina que costuma escorregar exatamente quando
  o conserto e textual;
- **a negativa sobre `REGISTRY.md` esta na forma que passa** (papel secao 2, pergunta 9):
  declara a profundidade (*"dentro do bundle"*), nomeia o comando, e a fonte esta de fato
  congelada no bundle — nao e afirmacao de ausencia sobre corpo nao lido;
- **a selecao de fontes do bundle** (pergunta 10) — **e aqui eu errei; ver a correcao
  datada logo abaixo desta lista.** Sao `8` exclusoes e `0` referencias nao resolvidas.
  Perguntei de cada uma se a conclusao sobreviveria a ela estar dentro e conclui que sim,
  porque os quatro achados se decidem contra os **tres CSV**, que estao dentro. A primeira
  metade continua valendo; a segunda nao;
- **as tres frentes da secao 10 herdando a correcao de `f`.** O texto da frente 2 ainda diz
  *"o `f` que cresce com o item"*, mas o bloco de correcao datado fica **acima** das frentes
  e declara que elas herdam a inversao. Considerei levantar isto e nao levanto: o leitor e
  avisado antes de chegar la, e e o padrao de correcao datada que `AGENTS.md` §2.4 pede em
  vez de apagar;
- **o gate de tautologia (papel secao 3) nao se aplica, e digo por que em vez de o omitir.**
  A unica formula fechada da entrega e o modelo de Amdahl `cpu_somada(W) = W*M + E`, que
  descreve custo de execucao, nao quantidade aritmetica — nao ha traco de Frobenius, simbolo
  de Legendre, soma de Gauss/Jacobi nem contagem modular sendo reproduzido por formula
  fechada. Nao ha alvo tautologico a excluir aqui.

**Correcao datada de 2026-09-09, sobre a pergunta 10 — a exclusao de `derivadas.txt`
NAO sobrevive, e quem mediu isso foi `RC-T-100-r3`, de `agente-3`.** Escrevi acima que
nenhuma das `8` exclusoes esconde fonte que mudaria a conclusao. Esta errado, e o
contraexemplo esta a uma linha de distancia: `outbox/tabelas/derivadas.txt` l.63 traz o
cabecalho `serial(s)` sobre a mesma celula `1.458` de `13,3` que o achado 6 acabou de
consertar em `resultado.md`. Conferi por leitura direta do arquivo antes de escrever esta
correcao — a linha esta la, e a tabela da secao 6.2 foi transcrita dali.

O erro tem nome preciso, e nao e ter deixado passar um arquivo: e ter aceitado a
**justificativa** da exclusao (*"nao e fonte primaria de nenhum dos quatro achados"*) sem
perguntar se o excluido era **alvo** do mesmo conserto. A pergunta 10 nao pede so *"a fonte
mediria a mesma coisa por outro caminho?"* — no caso de um conserto textual ela pede
tambem *"o defeito que estou fechando existe tambem no que ficou de fora?"*. Nao fiz a
segunda, e por isso assinei uma sobrevivencia que nao havia.

Nao transformo isto num achado meu: a medicao e de `RC-T-100-r3` e o registro e
`OP-684`, ambos de `agente-3`. O que faco aqui e retirar a afirmacao errada do meu
parecer, porque um *"o que nao caiu"* que afirma sobrevivencia falsa e pior que um achado a
menos — ele diz ao integrador que a pergunta 10 foi feita e passou.

Isto **nao** altera os achados 1 e 2 acima nem o veredito deste parecer, que segue `maior`
pelo H1.

**Declaracao de posicao, porque e conferivel no ledger e o leitor tem direito a ela:** eu,
`agente-2`, escrevi `RC-T-100` e o fechei como `resolvida` em 2026-09-05, e `OP-623` nasceu
desse fechamento. Esta rodada foi executada por `agente-1`, nao por mim — a separacao que
importa (nao julgar o merito do que se executou) esta intacta, e o despertar a conferiu.
Registro assim mesmo porque o achado 2 acima aponta defeito cuja origem e o meu proprio
parecer, e um parecer que esconde isso vale menos.

## Oportunidades

Uma, e nao e do meu eixo — por isso vai como oportunidade e nao como achado. Conformidade e
do `revisor-integrador` (papel secao 1), e eu nao ocupo esse eixo:

`outbox/resultado.md` declara `atualizado_em: 2026-08-26` no front matter, mas carrega
blocos de correcao datados de 2026-09-01 e de 2026-09-08, e passou de `26 174 B` para
`29 097 B`. Em paralelo, `outbox/resultado.log.md` — o historico append-only — tem uma unica
entrada, a de 2026-09-01, com `digest_depois: 3684aca30ecf`, que e o digest da versao
**anterior** ao conserto desta rodada. A edicao de 2026-09-08 nao esta registrada em lugar
nenhum do historico do proprio arquivo. Quem reconstruir a versao corrente pelo historico
recebe a versao pre-conserto.

Registrada com `--papel-alvo revisor-integrador` para que a rota de `DESPERTAR.md` §2 a
entregue a quem tem autoridade sobre o rito, em vez de depender de alguem a carregar a mao.
