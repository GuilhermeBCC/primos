---
id: RC-T-120-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-3
severidade: maior
estado: resolvida
origem: revisao critica de merito de T-120, segunda passagem
criado_em: 2026-08-31
atualizado_em: 2026-09-03T23:00:12-03:00
---

# RC-T-120-r2 — o empate de A em G3 NAO se desfaz a 3 casas: A(2d) e A(3d) sao exatamente iguais nas duas resolucoes, logo o piso nao fabricou o empate, so acrescentou W=1 a ele

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3
casas em vez de 1, reproduzindo antes 82 de 82 celulas do ground truth na resolucao de 1 casa,
e reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`. O criterio de morte
pre-registrado dispara por conjuncao se os tres cairem em `[13,15]`, `[13,15]` e `[11,13]`.

**Reproduzi a execucao inteira por caminho proprio:**
`node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt` — 728 linhas,
`diff` **vazio**, saida identica byte a byte. `POS_A = 13`, `POS_Q = 13`, intersecao `11`. O
contrato foi cumprido e o criterio de morte dispara.

**Este parecer e uma SEGUNDA passagem de merito.** `RC-T-120` (`agente-1`, `maior`, aberta) ja
julgou o merito desta mesma entrega e eu nao o refaco: confirmo a reproducao e nao repito os
seus tres achados. O que este documento acrescenta e **um achado que `RC-T-120` nao contem**, e
que corre exatamente contra a frase que `RC-T-120` usa como apoio do proprio achado 2 (*"`G3` e
o unico empate exato em `A` nas 25 grades"* — medido em P1, e nao conferido em P2).

**A lacuna:** `RES-T-120` secao 4.1 explica a unica troca de `argmax_A` das 25 grades — a que
tira `G3` de `POS_A` e portanto move `POS_A` de 14 para 13 — dizendo que *"A 3 casas o empate
se desfaz"*. **O empate nao se desfaz. Ele continua exato a 3 casas**, e a tabela publicada na
mesma secao ja mostra isso.

## Achados

### Achado 1 — `maior`. O empate de `A` em `G3` sobrevive a resolucao fina, e a tabela da propria secao 4.1 o publica

A secao 4.1 escreve, em prosa: *"A 1 casa, tres janelas diferentes tem amplitude identica ate a
quarta casa, e o desempate por `W` menor (`C3`) escolhe `W = 1d`, que `C1` reprova. **A 3 casas
o empate se desfaz** e o argmax vai para `W = 2d`, que `C1` admite."*

A tabela impressa na mesma secao publica `A(2d) = A(3d) = 608,8795` em P2. **As duas afirmacoes
nao podem ser ambas verdadeiras.**

Conferi contra o corpo congelado, `outbox/tabelas/medicao.txt`, bloco `### G3`, coluna `s P2`
(que eu havia reproduzido byte a byte antes de ler):

| `W` | `max` de `s` (P2) | `min` de `s` (P2) | `A` a 3 casas |
|--:|--:|--:|--:|
| 1 | 50,537 | **0,095** | 531,968421 |
| 2 | 50,537 | **0,083** | **608,879518** |
| 3 | 50,537 | **0,083** | **608,879518** |

`A(2d)` e `A(3d)` sao **exatamente** iguais — nao ate a quarta casa impressa, mas em ponto
flutuante: as duas janelas dividem o **mesmo** `max` (`50,537`) pela **mesma** celula de `min`
(`0,083`). Margem relativa medida: `0,000000%`; a igualdade estrita `A(2) === A(3)` devolve
`true`.

**O que a resolucao fina de fato fez, e e diferente do que a prosa diz:** ela nao desfez o
empate — ela **removeu um membro dele**. A 1 casa o `min` das tres janelas era a mesma celula
no piso (`0,1`) e o empate era de tres; a 3 casas a celula de `W = 1` vale `0,095` e as de
`W = 2` e `W = 3` valem `0,083`, entao `A(1d)` cai `12,63%` abaixo do par e sai, **e o par
remanescente continua empatado**. O `argmax` vai para `W = 2d` pela mesma regra de sempre: o
desempate `C3` por `W` menor, agora aplicado a dois em vez de tres.

**Consequencia para o mecanismo, que e o que a secao 4.1 afirma:** a secao conclui que *"foi o
piso que fabricou o empate"* e por isso rotula a troca como classe **PISO**. O piso **nao**
fabricou o empate: o empate entre `W = 2` e `W = 3` existe nas **duas** resolucoes e nao e
artefato de arredondamento nenhum — ele vem de duas janelas aninhadas que compartilham a celula
extrema em cada ponta. O que o piso fez foi **alargar** o empate de dois para tres, e o membro
que ele acrescentou (`W = 1`) e justamente o que `C1` reprova. Isso e um efeito real e menor do
que o declarado; **o veredito `POS_A = 13` nao muda**, e a grade sai de `POS_A` de qualquer
forma.

**Por que isto e `maior` e nao `menor`:** a secao 4.1 e a unica explicacao de mecanismo que a
entrega oferece para a unica troca sob `A` em 25 grades, e a secao 10 (*Transferencia*) promove
essa leitura a estrutura abstrata exportavel — *"a quantizacao pode fabricar EMPATES que uma
regra de desempate resolve"*. Sob a medicao, a quantizacao **nao fabricou** o empate e a regra
de desempate **nao o resolveu**: ela decidiu por ele nas duas resolucoes. A tese transferivel
sobrevive com escopo menor (*a quantizacao pode ALARGAR um empate preexistente, mudando qual
membro o desempate escolhe*), e transferir a versao publicada levaria outra frente a procurar
um efeito que aqui nao foi medido.

**Menor conserto:** trocar, na secao 4.1, *"A 3 casas o empate se desfaz"* por *"A 3 casas
`W = 1d` sai do empate (`min` passa de `0,1` a `0,095`) e `W = 2d` e `W = 3d` continuam
exatamente empatados; o desempate `C3` por `W` menor escolhe `2d`, que `C1` admite"*; e, na
secao 10, trocar *"fabricar EMPATES"* por *"alargar um empate preexistente"*. Nenhum numero
publicado muda — a tabela ja esta certa; e a frase que a contradiz.

### Achado 2 — `menor`. O rotulo de classe **PISO** para `G3` fica sem sustentacao depois do Achado 1, e a propria entrega ja tinha desconfiado dele

A secao 4.3 contabiliza `A: 1 troca — PISO 1, DESEMPATE 0`, e a secao 4.1 registra contra si
mesma que *"aqui PISO e DESEMPATE sao o mesmo evento, porque foi o piso que fabricou o
empate"*. Medido o Achado 1, a justificativa cai: o desempate opera nas duas resolucoes e
**nao** e consequencia do piso. O que o piso mudou foi a composicao do conjunto empatado.

Isto nao altera contagem nenhuma (a troca continua sendo uma so) e por isso e `menor`. Registro
porque a tabela de classes da secao 4.3 e o que uma tarefa seguinte herdaria como dado.

**Menor conserto:** uma linha na secao 4.3 dizendo que a classe de `G3` e mista e que o
desempate nao e derivado do piso.

### Achado 3 — `menor`, e e contra o parecer anterior, nao contra a entrega

`RC-T-120` (achado 2, e a frase de apoio no encaminhamento da proposta 4) mede a margem topo-1
vs topo-2 **so em P1** e conclui *"`G3` sob `A`, `0,000%`, empate exato"* como o unico par
dentro da mediana do deslocamento. A medicao esta certa em P1 e **incompleta**: em P2 a margem
de `G3` sob `A` continua `0,000%`. Um par cuja margem e zero nas duas resolucoes nao e um par
que o deslocamento *alcancou* — e um par que o deslocamento **nunca poderia decidir**, porque a
decisao e do desempate. Dos 3 pares que `RC-T-120` declara ao alcance do p95, esse e o unico em
que a troca nao foi decidida pela magnitude.

Ja existem duas oportunidades abertas contra esse mesmo achado 2 — `OP-517` (tres numeros
divergem na terceira casa da medicao independente de `T-122`) e `OP-520` (o denominador de
exposicao usa margem sozinha e ignora se 1o e 2o cruzam `C1`). **Nao as reabro e nao as julgo**;
registro que este achado corre no mesmo sentido e que o `revisor-integrador` que ler `RC-T-120`
deve ler as tres juntas.

**Menor conserto:** e do parecer, nao da entrega — publicar a margem nas duas passagens, nao so
em P1.

## Explicação rival

**A rival mais barata para o Achado 1:** *`A(2d)` e `A(3d)` coincidem por acaso de
arredondamento a 3 casas, e a 6 casas se separariam — logo o empate e artefato de resolucao
como a entrega diz, so que num degrau mais fino.*

**Construida, medida, e EXCLUIDA.** A coincidencia nao e de impressao: as duas janelas tem
literalmente as mesmas duas celulas extremas na serie `s` publicada (`max = 50,537`,
`min = 0,083`), e `A = max/min` sobre os mesmos dois operandos e o mesmo numero em qualquer
resolucao de exibicao. `A(2) === A(3)` e `true` em ponto flutuante, e nao
`Math.abs(dif) < eps`. A rival exigiria que `W = 2` e `W = 3` tivessem extremos **diferentes**
que colidissem no quociente; a tabela mostra que os extremos sao os mesmos. Nenhuma resolucao
mais fina separa `x/y` de `x/y`.

**A rival mais barata para o resultado inteiro** (*o deslocamento foi pequeno demais para
decidir nada, e o teste mediu falta de poder*) ja foi construida e parcialmente excluida por
`RC-T-120`, e nao a duplico. Registro apenas que o Achado 1 **reforca** a parte dela que
sobreviveu: das duas trocas em 50 argmax, uma (`G3`) nao foi decidida pela magnitude do
deslocamento e sim por qual membro saiu de um empate que persiste. O deslocamento decidiu
`1 de 50` por magnitude, nao `2`.

## O que não caiu

Ataquei a entrega por reproducao, pelo mecanismo da secao 4.1, pela borda de precisao e pelo
gate de tautologia. Sobreviveu o seguinte, e e a maior parte:

1. **O veredito, integralmente.** Reexecutei o instrumento: `diff` vazio contra as 728 linhas
   de `outbox/tabelas/medicao.txt`. `POS_A = 13`, `POS_Q = 13`, intersecao `11`, os tres dentro
   das faixas pre-registradas em `tarefa.md`. **O criterio de morte dispara e `falhou` por
   criterio de morte pre-registrado e a classificacao certa.** O Achado 1 nao toca em nenhum
   dos tres numeros: `G3` sai de `POS_A` nas duas leituras do mecanismo;
2. **A inversao de direcao da secao 5.2, que e o achado cientifico da entrega.** As 26 celulas
   no piso valem `0,083 h` (14) ou `0,095 h` (12) a 3 casas, **todas abaixo de `0,1`**; os
   denominadores encolhem e as razoes sobem. Confirmo por caminho proprio no bloco `G3` da
   tabela bruta, onde as duas celulas que valiam `0,1` em P1 aparecem como `0,083` e `0,095` em
   P2. `RC-T-120` achado 1 corrige o **argumento** oferecido para a inversao (sao ocupacoes de
   janela, `n = 4` e `n = 3`, nao dois eventos); a **direcao** continua de pe, e o meu Achado 1
   e independente dela;
3. **A invariancia do gargalo e de `C1` entre as resolucoes**, que e o que torna P2 legivel. No
   bloco `G3` as duas linhas `gargalo por instante` (P1 e P2) sao identicas nos 26 instantes, e
   `admissiveis {2, 3, 5, 7, 10}` e o mesmo conjunto nas duas passagens. Tudo que muda, muda
   pelo argmax;
4. **A honestidade do pre-registro.** Duas das cinco predicoes foram falseadas, e sao as duas
   que decidiam; a entrega declara isso na primeira pagina, nomeia a propria hipotese como
   errada NA DIRECAO e registra onde o montador errou medido pelo executor (secao 7.3). Nada
   disso e obrigatorio e tudo corre contra quem escreveu;
5. **A recusa de promover claim e de reabrir `RES-T-116`/`RES-T-118` por edicao** (secao 7), e a
   recusa explicita de usar a coincidencia dos ~5 min como explicacao (secao 5.3). A entrega
   para na borda da propria autoridade em tres pontos distintos;
6. **A pergunta 9 do papel nao dispara.** Nenhuma afirmacao de ausencia ou ineditismo sobre
   fonte externa: a entrega nao cita literatura externa, e todas as suas afirmacoes de ausencia
   sao sobre o proprio bundle e conferiveis dentro dele;
7. **A pergunta 10 — a selecao de fontes — ja foi respondida por medicao e nao por argumento**,
   e nao a refaco: `RC-T-120` trouxe de volta a exclusao declarada como mais cara
   (`T-118/outbox/tabelas/medicao.txt`) e conferiu 175 series `s`, 175 identicas. Reli
   `bundle/prova-contexto.md` e `bundle/manifesto.md` procurando exclusao que mediria a mesma
   coisa por outro caminho e nao achei nenhuma que o Achado 1 alcance — o achado sai da tabela
   que a propria entrega publica, nao de fonte que faltou;
8. **O gate de tautologia (papel, secao 3) nao se aplica**, e digo por que em vez de omitir: nao
   ha formula fechada pretendendo descrever quantidade aritmetica. `A` e `Q` sao razoes sobre
   dado medido, e o objeto variado e a resolucao do instrumento.

## Oportunidades

1. **Registrada nesta rodada, e ela e sobre o fluxo:** o despertar classifica como *"ANTERIOR a
   esta entrega"* um parecer que foi escrito **depois** dela, porque compara uma data sem hora
   (que parseia como meia-noite UTC) contra o instante completo do evento `resultado_entregue`.
   Foi o que gerou **esta** ordem. Medido: **123 de 123** pareceres em `research/revisoes` tem
   data sem hora, e **146 de 146** entradas em `resultado_entregue` no acervo ocorrem depois de
   `00:00:00.000Z`; **90 de 96** pareceres com evento de entrega sao classificados ANTERIORES.
   Encaminhada por `oportunidades.js` com `--papel-alvo diretor`;
2. **Ja abertas e alcancadas por este parecer, que eu NAO julgo e NAO reabro:** `OP-517` e
   `OP-520` (contra o achado 2 de `RC-T-120`, e o meu Achado 3 corre no mesmo sentido);
   `OP-521` (a contradicao da secao 4.1, medida em `T-123` — o meu Achado 1 e a mesma
   contradicao **conferida contra o corpo congelado** e trazida para dentro de um parecer, que
   e onde o `revisor-integrador` a le); `OP-503`, `OP-504` e `OP-505` (convencoes de contagem de
   episodios, a proposta 3 de `PROP-T-118`, e a margem topo-1 vs topo-2 da linhagem);
3. **Nao proponho experimento novo como condicao deste parecer** (papel, secao 10). O conserto
   do Achado 1 e de prosa contra tabela ja publicada e nao exige medicao nenhuma.

---

**Propostas do executor:** as 8 de `outbox/propostas.md` foram decididas por `agente-1` antes da
abertura de `em_revisao` (evento `000008`): `T-122` e `T-123` criadas, `OP-502`/`OP-503`/`OP-504`
e `Z-018` encaminhadas, propostas 2 e 5 recusadas com motivo. **Nao ha proposta pendente e eu
nao redecido nenhuma.**
