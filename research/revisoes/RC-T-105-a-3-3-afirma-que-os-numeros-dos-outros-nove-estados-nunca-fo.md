---
id: RC-T-105
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-105
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-09-06T23:57:24-03:00
atualizado_em: 2026-09-07T05:52:34-03:00
---

# RC-T-105 — a §3.3 afirma que os numeros dos outros nove estados nunca foram publicados por ninguem, e as sete projecoes congeladas NO PROPRIO BUNDLE os publicam: conferindo-as, o T de 15/ago erra por 12h e 21 de 27 celulas dos nove estados divergem

## Contrato e execução

**Prometido.** Rodar a varredura de todos os estados contra os oito pontos de `RES-T-047` §4 e
responder se o conjunto que cruza o limiar e identico ao top-1 nos oito. **Medido.** A varredura
existe, roda, e responde: identico em 1 de 8. **Lacuna.** A entrega ancora 48 celulas, e todas as
48 sao do estado `criada` — um dos dez que ela le. A §3.3 declara essa limitacao com honestidade
rara e depois a justifica com uma afirmacao de ausencia que e **falsa**, e e a falsidade dessa
justificativa, e nao a limitacao, que produz o achado 1.

Reproduzi a entrega antes de critica-la. `node outbox/codigo/varredura-estados.js` devolve
`medicao.txt` com `sha256 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`,
**identico** ao publicado na §2; o programa fecha em `88994fcb...`, tambem identico. Os digests da
entrega estao certos e a medicao e deterministica.

## Achados

### 1. `bloqueante` — pergunta 9: a §3.3 afirma ausencia sobre fonte congelada no proprio bundle sem conferir o corpo dela, e conferindo-a o `T` de 15/ago erra por 12h

A §3.3 escreve, sobre os outros nove estados: *"ele **nao** valida os numeros dos outros nove
estados, que nunca foram publicados por ninguem"*. A segunda metade e afirmacao de ausencia sobre
o corpus, e sustenta a decisao de nao ancorar nove decimos da varredura.

Ela e falsa, e a fonte que a refuta esta **dentro do bundle**, incorporada pelo proprio executor
como *"a fonte primaria dos sete primeiros dos oito pontos"*: as sete
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md` publicam,
na secao *"Vazao"*, uma tabela de `horas | passagens | media` para **todos os dez estados**.
Exemplo verbatim de `retrospectiva-2026-08-16.md`:

```
| `contexto_pronto` | 95.5h | 26 | 3.7h |
| `em_revisao`      | 56.2h | 23 | 2.4h |
```

que sao, celula por celula, as duas linhas que a §4 da entrega publica como resultado novo para
16/ago. Pela norma do papel secao 2: *"Se a fonte congelada ja registra o fato, a alegacao de
ausencia ou ineditismo e falsa mesmo quando a medicao nova esta correta."*

**O dano nao e retorico, e por isso e `bloqueante` e nao `menor`.** Fiz a comparacao que a
afirmacao de ausencia dispensou — 204 celulas (nove ou dez estados x tres colunas x sete pontos):

| ponto | celulas divergentes |
|---|--:|
| 12/ago | 1 (o residuo de 0,1h ja declarado na §3.1) |
| 13/ago | 0 |
| 14/ago | 0 |
| **15/ago** | **21** |
| 16/ago | 0 |
| 18/ago | 0 |
| 19/ago | 8 |

**TOTAL: 204 celulas, 174 iguais, 30 divergentes.**

O bloco de 15/ago nao e ruido de arredondamento: `contexto_pronto` da `54,8h | 22 | 2,5h` na
projecao congelada contra `7,8 | 21 | 0,4` na varredura; `em_revisao` da `19,6h | 21 | 0,9h`
contra `1,3 | 15 | 0,1`. Sao fatores de 7x e 15x.

**Causa, medida e nao suposta.** Varri minuto a minuto o dia 15/ago pontuando quantas das 30
celulas a varredura reproduz:

| ponto | `T` declarado | celulas | melhor `T` do dia | celulas |
|---|---|--:|---|--:|
| 15/ago | `2026-08-15T04:15Z` | **9/30** | `2026-08-15T16:16Z` | **30/30** |
| 19/ago | `2026-08-19T03:45Z` | 22/30 | `2026-08-19T04:03Z` | 28/30 |
| 16/ago | `2026-08-16T13:56Z` | **30/30** | `2026-08-16T13:56Z` | 30/30 |

O `T` de 15/ago esta **12 horas e 1 minuto adiantado**. Ele passou na ancoragem porque a
ancoragem so olha `criada`, cujos tres valores (`808 | 41 | 19,7`) sao estaveis nessa janela e
batem nos **dois** instantes; nenhum outro estado bate no declarado. Que 16/ago feche 30/30 no
instante declarado prova que o metodo funciona e que o erro e do ponto, nao da varredura.

A entrega declara em §1 que os oito `T` *"nao foram decididos por mim"* — vieram de `RES-T-072`
§2. **O achado nao acusa o executor de te-los inventado**; acusa a entrega de ter afirmado que a
unica conferencia capaz de audita-los era impossivel, quando ela estava no bundle e custa um
`grep`.

**O que isso move na entrega.** A §7.3 publica *"em 15/ago `resultado_entregue` tem `2,04` contra
`1,62` de `criada`"*. No instante correto e `1,61` contra `1,55`: a diferenca cai de `0,42` para
`0,06`, e o exemplo deixa de ser ilustrativo. A §7.1 conta *"8 das 14 travessias nao-top-1 com
`media_horas <= 1h`"*; em 15/ago corrigido `contexto_pronto` sai do piso (`0,4 -> 2,5`) e
`em_revisao` tambem (`0,1 -> 0,9`), entao a contagem muda.

**Menor conserto:** duas linhas, e nenhuma exige experimento novo. (a) trocar *"que nunca foram
publicados por ninguem"* por *"que as sete projecoes congeladas publicam, e que confiro abaixo"*,
e colar a tabela de 204 celulas — o dado ja existe no bundle; (b) recomputar a coluna de 15/ago
com `T = 2026-08-15T16:16Z`, ou declarar o ponto como nao-auditavel. **Nao exijo medicao nova**:
a varredura ja roda nesse instante sem tocar no programa.

### 2. `maior` — a §8.2 afirma que o efeito pratico do parecer bloqueante ancestral esta "medido, nao suposto", e mede so o achado 1 dos dois que ela mesma nomeia

A §8.2 abre com *"os achados 1 e 2 dele alcancam a grandeza que esta varredura reusa"* e continua
*"**O efeito pratico esta medido, nao suposto**"*. O que segue mede exclusivamente o achado 1
(media x mediana). O achado 2 de `RC-T-072` — *"o numerador exclui intervalo aberto e o
denominador o inclui"* — nao reaparece em lugar nenhum da entrega, e a §9 (*"O que NAO foi
medido"*) tambem nao o lista. Ele cai no vao entre as duas secoes: nem medido, nem declarado.

Isso importa mais aqui do que noutra entrega porque `RC-T-072` achado 2 **nomeia esta tarefa pelo
id**: *"Isso alcanca [...] o criterio de morte da tarefa `T-105` [...] com a razao simetrica o
conjunto de hoje tem cinco estados, e nao quatro."*

E o executor teve o numero na mao. `outbox/codigo/varredura-estados.js:124` calcula

```js
media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
```

com o comentario `// RC-T-072 achado 2: denominador simetrico, so passagens fechadas.`
`grep -c media_horas_fechadas` no programa devolve **1**: o campo e computado uma vez e **nunca
lido** — nao entra em `medicao.txt`, nao entra em `resultado.md`.

Rodei a varredura com esse denominador, usando a interface que o proprio programa exporta:

| ponto | conjunto PUBLICADO | conjunto SIMETRICO | muda? |
|---|---|---|---|
| 12/ago | `{criada}` | `{}` | **SIM** |
| 13/ago | `{}` | `{}` | nao |
| 14/ago | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | idem | nao |
| 15/ago | `{criada, resultado_entregue, reivindicada}` | `+ contexto_pronto` | **SIM** |
| 16/ago | `{contexto_pronto, em_revisao}` | idem | nao |
| 18/ago | `{em_conformidade, montando_contexto, reivindicada}` | idem | nao |
| 19/ago | `{montando_contexto, reivindicada}` | `+ contexto_pendente` | **SIM** |
| 19/ago (vivo) | `{bloqueada, reivindicada}` | `+ contexto_pendente` | **SIM** |

**O conjunto muda em 4 dos 8 pontos.** Duas consequencias concretas:

1. a §5 lista *"estados distintos que o alarme nunca olha e que cruzaram ao menos uma vez:
   **sete**"*. Sob o denominador simetrico sao **oito** — falta `contexto_pendente`, que da
   `r = 5,12` em 19/ago (contra `1,32` publicado) e `3,95` em 19/ago-vivo (contra `1,43`). E o
   estado com maior distorcao do corpus, e e invisivel na entrega;
2. `RC-T-072` achado 2 tranquiliza dizendo que `criada` tem *"0,0% de intervalo aberto, entao as
   duas razoes coincidem ali"*. Sobre esta cadeia congelada isso **nao vale em 12/ago**: `criada`
   cai de `r = 1,68` para `r = 1,00`, e o unico ponto em que o conjunto publicado e igual ao
   top-1 fica **vazio**. A tranquilizacao herdada tambem esta errada, e a entrega nao tinha como
   saber sem medir — mas mediu-se em uma linha.

**Menor conserto:** publicar a coluna `media_horas_fechadas` que o programa ja calcula, em
`medicao.txt` §2, com a tabela de conjuntos acima; ou, se o executor preferir nao alterar a
saida, acrescentar o achado 2 a §9 como limite declarado. Qualquer das duas fecha o vao.

### 3. `menor` — a §7.5 explica dois pontos por uma razao que o proprio caso mais visivel contradiz

A §7.5 diz que em 12 e 13/ago *"a janela de 2 dias cobre a cadeia INTEIRA"*, e conclui que ali
`media_recente_horas == media_horas` *"por construcao"* e `r == 1` exatamente. A cadeia comeca em
`2026-08-11T20:57:50Z` e `T` de 12/ago e `22:31Z` — 25,6h depois, de fato menos de dois dias.

Mas no mesmo ponto `criada` tem `pass = 34` e `n(2d) = 20`, e `r = 1,68`, nao `1`. A explicacao
publicada nao cobre o proprio estado que a §5 usa como o unico *"SIM"* dos oito pontos. A razao
verdadeira e outra e esta no codigo: `passagens` soma um intervalo **aberto** por tarefa viva
(`varredura-estados.js:108`, espelhando `retrospectiva.js:180-183`), e intervalo aberto nunca
fecha, logo nunca entra na janela recente. As 14 passagens de diferenca sao tarefas vivas em
`criada`, nao historia fora da janela. A §7.5 escreve *"varios estados"*, o que a salva de ser
falsa, mas o mecanismo que ela nomeia nao e o mecanismo que opera.

**Menor conserto:** uma frase — trocar *"porque o repositorio tinha menos de dois dias de
historia"* por *"nos estados sem tarefa viva; onde ha tarefa viva, `passagens` inclui o intervalo
aberto, que nunca entra na janela"*. E o mesmo mecanismo do achado 2, visto de outro angulo.

## Explicação rival

**A explicacao mais barata que produz as mesmas 14 travessias nao-top-1 sem que o fluxo tenha
nada de especial: `r` nao e comparavel entre estados, por dois vieses de estimador que andam
juntos.** (a) `horas()` arredonda a uma casa, piso `0,1h`, e 8 das 14 travessias vem de estados
com `media_horas <= 1h` — dai `r = 2,00` **exato** em quatro pontos distintos, que e assinatura de
quantizacao e nao de fluxo; (b) o denominador mistura passagens fechadas e intervalos abertos com
fracao que varia por estado (achado 2 acima), deprimindo `r` justamente onde ha tarefa viva presa.

**Ela foi excluida?** Parcialmente, e a entrega merece credito pela parte que fez: a §7.1 constroi
(a) sozinha, com numero, e declara nao ter rodado o teste discriminante; a §6 ja mostra que o `k`
real nao se separa de 30 embaralhamentos; e a §8 classifica a leitura de multiplicidade como
**artefato**, sem promover. Isso e o oposto de esconder. Mas (b) nao e enfrentado em lugar nenhum.

**Por que ela nao derruba a conclusao central, e digo isso a favor da entrega.** Basta um ponto
sobrevivente para o criterio de morte nao disparar, e **16/ago e esse ponto**: ali o conjunto e
`{contexto_pronto 1,59; em_revisao 1,79}` com `media_horas` de `3,7h` e `2,4h` — ambos **longe do
piso**, portanto imunes a (a) —, o conjunto e **identico** sob o denominador simetrico, portanto
imune a (b), e as 30 celulas do ponto reproduzem a projecao congelada **exatamente**. O mesmo vale
para 18/ago (30/30, conjunto identico sob os dois denominadores). A explicacao rival corroi as
contagens e as tabelas por ponto; nao alcanca o veredito.

## O que não caiu

1. **A resposta ao criterio de morte.** Ela sobrevive a tudo que consegui jogar contra ela, e
   inclusive **fortalece**: sob o denominador simetrico o conjunto e identico ao top-1 em
   **0 de 8** em vez de 1 de 8. Nem sob a forma mediana, nem sob o denominador simetrico, nem
   corrigindo o `T` de 15/ago o criterio dispara. **A tarefa nao falhou.**
2. **A reproducibilidade.** `medicao.txt` e byte a byte identico ao republicado, e os dois
   `sha256` da §2 conferem. A entrega e re-executavel por terceiro, que e exatamente o que
   `RC-T-072` achado 3 cobrou de `T-072` e nao teve.
3. **A ancoragem que ela declara.** As 48 celulas de `criada` conferem 47/48, e a unica
   divergencia (`193,4` x `193,5`) e a mesma ja publicada por `RES-T-072`. Reproduz o antecessor
   inclusive no residuo.
4. **A honestidade sobre o controle.** A §6 declara sozinha que o shuffle **nao separou**, recusa
   R3 por isso, e anuncia o limite `p96,7` de `M = 30` antes de qualquer leitura. Conferido: e o
   que os numeros dizem. Isso e o oposto de escolher o controle que aprova.
5. **A §3.3 como postura.** Apesar do achado 1, o paragrafo faz a coisa certa ao recusar dizer
   *"a varredura esta conferida"* e dizer *"48 de 48 conferem no que cobrem"*. O defeito e a
   justificativa falsa, nao a cautela.
6. **A disciplina de escopo.** `W` e a forma da grandeza nao foram tocados com `OP-371` aberta,
   e a §9 lista sete coisas nao medidas. Conferido contra `Exclusoes` do bundle: a selecao de
   fontes nao esconde fonte que mediria a mesma coisa por outro caminho — `RC-T-072` e
   `RC-T-114` estao **dentro**, e sao justamente os que mais atacam a entrega.
7. **Pergunta 10 (selecao de fontes).** Nao derrubou. Li `prova-contexto.md` linha a linha: as
   exclusoes tem motivo individual, varias declaram explicitamente o limite que criam, e a raiz
   nao varrida (`research/tarefas/`) esta nomeada como tal. O bundle nao exclui precedente que
   tornaria o resultado nao-inedito.

## Oportunidades

- **Z-057** (criada nesta rodada, proposta 3 do executor): o controle shuffle nao separa a
  multiplicidade. `oportunidades.js` roteou-a para a **zeladoria** porque o titulo nomeia
  `retrospectiva.js`. Registro que julgo o achado **cientifico** (`papel_alvo:
  agente-cientifico`, classe `conclusao-alem-da-amostra`) e nao de zeladoria; nao forcei
  `--forcar-op` para nao criar registro duplicado, e a promocao cabe ao `zelador` por
  `zeladoria.js promover --op`;
- **OP-642** (criada nesta rodada, proposta 4 do executor): `fila-parada` reporta so o topo de um
  ranking, com o risco de falsa analogia declarado pelo proprio proponente;
- **T-162** e **T-163** (criadas nesta rodada, propostas 1 e 2): resolucao de `horas()` a 3 casas,
  e varredura completa sob a forma mediana. **Aviso registrado na confirmacao e repetido aqui:**
  as duas recontam travessias a partir das tabelas por ponto, e a de 15/ago esta no instante
  errado (achado 1). Corrigir `T` antes de contar, ou as duas herdam o erro;
- **nao abro oportunidade nova para o achado 1.** Ele e conserto de duas linhas dentro desta
  entrega, e a porta certa e a devolucao, nao a fila;
- **`npm run research:preflight` continua falhando por `C-020`**, exatamente como a §11 da entrega
  declara, e por nada que esta rodada escreveu. Conferido: `OP-007`, `OP-018` e `OP-627` ja cobrem
  a entidade. Nao abro uma quarta.
