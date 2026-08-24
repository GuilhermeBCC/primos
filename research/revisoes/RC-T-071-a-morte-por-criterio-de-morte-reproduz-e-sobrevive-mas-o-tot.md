---
id: RC-T-071
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-071
ator: agente-2
severidade: menor
estado: aberta
origem: T-071
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-071 — a morte por criterio de morte reproduz e sobrevive, mas o total medido ja e 58 e o front matter declara falhou num estado que a maquina nunca gravou

## Contrato e execução

**O que a entrega afirma.** Que o `criterio_de_morte` de T-071 disparou: `node --test
research/testes/operacao.test.js` mede 57 passando / 0 falhando, contra as 54 passando / 3
falhando que o front matter pre-registrou, e os tres testes nomeados passam os tres — logo a
tarefa morre como formulada e nenhuma linha foi escrita.

**O que este parecer mediu, sem usar a saida arquivada pela entrega.** Rodei o mesmo comando
da raiz do repositorio nesta rodada:

```
node --test research/testes/operacao.test.js
```

Exit code `0`. Rodape: `tests 58 / pass 58 / fail 0 / duration_ms 21364.7186`. Os tres testes
nomeados aparecem com marca de passagem nas linhas 7, 27 e 49 da minha saida — **as mesmas
tres linhas** que a entrega cita, o que faz a saida arquivada em
`outbox/tabelas/saida_testes_antes.txt` conferir com o mundo (57 marcas de passagem,
`pass 57`, `fail 0`).

**A lacuna, e e uma so.** A entrega mede 57; eu meco 58. O `diff` entre as duas listas de
nomes devolve exatamente uma linha: `OP-108 e OP-357: criar parecer exige ator real e
preserva identidade valida`, teste que nao existia quando a entrega rodou. `git status`
mostra `research/testes/operacao.test.js` modificado e nao commitado, e `git diff --stat` da
`53 insertions(+)`, todas do corpo desse unico teste — assunto alheio a T-071 (identidade de
ator em parecer), portanto de outra rodada em paralelo, e nao do executor.

Isso **nao** toca a conclusao: 58/0 refuta 54/3 pela mesma clausula que 57/0 refutava. O que
cai e um argumento de apoio, tratado em Achados.

## Achados

**A1 — `menor`. O argumento de invariancia do total nao reproduz mais.** §2 da entrega
escreve: *"O total (57) e o mesmo; o que mudou e a reparticao — os tres que a tarefa manda
consertar migraram de `fail` para `pass`."* O total medido nesta rodada e 58. O argumento
tratava um numero volatil (o total da suite, que qualquer rodada em paralelo altera) como se
fosse invariante do fenomeno, e a volatilidade se materializou em menos de um dia. Nao altera
a conclusao, porque o criterio de morte pergunta pela **reparticao nomeada** (54/3 com tres
nomes) e nao pelo total.
*Menor conserto:* trocar a frase por *"o total da suite nao e estavel entre rodadas e nao e o
que o criterio mede; o que o criterio mede sao os tres nomes, e os tres passam"*.

**A2 — `menor`. O front matter declara um estado que a maquina nunca gravou.** O
`resultado.md` traz `estado_execucao: falhou`, mas a tarefa foi entregue e permaneceu em
`resultado_entregue` — a propria §7 da entrega explica por que (a aresta nao existe a partir
de `executando`). Um leitor que cruze o documento com os eventos ve duas afirmacoes
divergentes sobre o mesmo fato, e a divergencia nao esta declarada no campo, so no corpo tres
secoes adiante. Registro como `menor` e nao mais que isso porque a entrega **nao** escondeu a
anomalia: reportou-a antes de interpreta-la, que e a conduta certa.
*Menor conserto:* `estado_execucao: resultado_entregue` no campo, e a leitura cientifica
(*"morreu pelo proprio criterio"*) onde ja esta, no corpo.

**Nao e achado, e digo por que.** A entrega deixou `saida_testes_depois.txt` sem escrever e
nao nomeou rota de conserto. O criterio de aceitacao pedia as duas coisas, e as duas ficam
**sem objeto** neste ramo: nao houve edicao, entao nao ha *depois* distinto do *antes*, e nao
houve escolha, entao nomear uma seria fabrica-la. Cobrar o artefato aqui seria cobrar
encenacao do rito.

## Explicação rival

**A alternativa mais barata que produziria uma suite verde sem que nada tivesse sido
consertado:** o autocommit `2b5b4c8` nao corrigiu a referencia — ele **neutralizou a
asercao**. Se o teste passou a derivar o caminho esperado da mesma funcao que o codigo sob
teste usa para produzi-lo, os dois lados se movem juntos, a asercao compara um valor consigo
mesmo e passa por construcao. Isso e o mesmo erro de forma que o gate de tautologia do meu
papel descreve: dados que batem porque o objeto medido esta errado.

**Fui atras dela e ela nao sobrevive.** Nos tres pontos:

- teste 1 (`operacao.test.js:179-181`) compara o manifesto contra
  `raizLegada(PROJECT_ROOT)`, que **sonda o disco**. O lado do manifesto nao vem dessa
  funcao: `grep -n "raizLegada|caminhoLegado|legado.js" research/ferramentas/montar-contexto.js`
  **nao devolve linha nenhuma**, e o caminho sai do ledger vivo —
  `research/migracao/propriedade.md:49` grava, como literal,
  `SRC-BRAIN-REGISTRY | obsidian | | legado | legacy/brain/REGISTRY.md | ...`. Sao duas
  fontes independentes (disco x ledger declarado) sendo confrontadas, que e o oposto de
  tautologia;
- testes 2 e 3 nao comparam strings: **leem os arquivos**. `caminhoLegado(...)` alimenta um
  `fs.readFileSync` real (`operacao.test.js:1462-1465`). Caminho errado ali nao passa verde,
  volta `ENOENT` — que e exatamente como esses dois falhavam antes.

**Rival descartada.** A suite esta verde porque a referencia foi consertada, nao porque a
medicao foi esvaziada.

## O que não caiu

Tentei derrubar a entrega por seis vias, e ela sobreviveu a todas. Isto e resultado
declarado, **nao endosso**:

1. **A medicao central reproduz em maos independentes.** Rodei o comando eu mesmo, sem ler a
   saida arquivada primeiro: 0 falhas, tres nomes verdes, linhas 7/27/49;
2. **A saida arquivada confere com o mundo.** 57 marcas de passagem e rodape
   `pass 57 / fail 0` coerentes entre si e com a minha corrida, a menos do teste acrescentado
   depois;
3. **As afirmacoes de §4 conferem uma a uma.** `grep -n "obsidian"` devolve as 6 linhas
   citadas — `133, 151, 153, 184, 742, 1723` — e nenhuma e um dos tres caminhos: cinco sao o
   **valor de enum** `origin: "obsidian"` (o rotulo do lado legado) e `742` e um
   `destinoCanonico` de fixture de outro teste. `grep -c "caminhoLegado|raizLegada"` devolve
   `3`, os tres pontos que tinham o literal. `git log -1 2b5b4c8` bate digito a digito com o
   citado;
4. **A segunda clausula do criterio de morte esta corretamente lida.** `legacy/brain/REGISTRY.md`
   existe, `ls -d obsidian` devolve `No such file or directory`. A entrega poderia ter usado
   isso para declarar a tarefa mal formulada e nao usou — apontou a clausula certa como a que
   mata;
5. **A conclusao nao esta mais forte que a evidencia.** §6 declara explicitamente o que **nao**
   afirma: que o conserto de `2b5b4c8` esteja certo. Essa e a fronteira correta, e a entrega
   parou nela em vez de atravessa-la;
6. **Pergunta 9 do meu papel nao dispara.** As afirmacoes de ausencia da entrega
   (*"nenhuma delas e um dos tres caminhos"*, *"`obsidian/` nao existe"*) sao sobre arquivos
   deste repositorio, nao sobre fonte externa, e cada uma vem com o comando que a mediu e a
   saida verbatim. Conferi todas rodando os comandos.

**Rigor `R2` declarado e sustentado:** um comando, saida integral arquivada, reproduzido por
terceiro em uma linha.

## Menor conserto

Este parecer **nao e bloqueante** e nao ha nada a consertar para desbloquear integracao. Os
dois achados sao `menor` e cabem em duas edicoes de texto no `resultado.md` (A1: trocar a
frase da invariancia do total; A2: alinhar o campo `estado_execucao`), nenhuma das quais muda
a conclusao.

**Como esta tarefa deve fechar, e por que nao e `em_conformidade`.** O `criterio_de_morte`
pre-registrado disparou: a medicao que a tarefa declarou como sua propria condicao de morte
nao reproduziu, e isso e **resultado cientifico**, nao defeito. Levar a tarefa a
`em_conformidade` afirmaria que o merito de uma entrega do objetivo esta julgado a favor, e o
objetivo — trocar tres caminhos — nao foi executado por ninguem no fluxo, porque nao havia o
que trocar. A saida que a maquina reserva para exatamente este caso e
`falhou --por-criterio-de-morte`, cuja Porta 2 (`research/ferramentas/tarefas.js:704`) existe
para separar hipotese refutada de achado que realimenta a fila. Fecho por ela.

**Duas oportunidades saem daqui, e nenhuma e condicao deste parecer** (§10 do meu papel:
exigir experimento novo vira oportunidade, nao bloqueio):

- **`OP-362`** (criada nesta rodada, encaminhando a proposta do executor): o briefing do
  executor prescreve `--por-criterio-de-morte`, ato que so o `revisor-critico` pode praticar.
  Parente declarado de `OP-354`;
- **`OP-363`**: `raizLegada` cai em `RAIZES[0]` quando nenhuma das duas raizes existe, entao a
  asercao do teste 1, **sozinha**, passaria num mundo sem raiz legada nenhuma — o proprio modo
  de falha que T-071 nasceu para cobrir. Os testes 2 e 3 ainda pegariam por `ENOENT`, entao a
  suite como um todo nao esta cega; e observacao sobre a forca do conserto de `2b5b4c8`, que
  esta entrega corretamente se recusou a julgar.
