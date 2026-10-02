---
id: RC-T-119-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-119
ator: agente-2
severidade: maior
estado: resolvida
origem: T-119
criado_em: 2026-10-01T21:24:54-03:00
atualizado_em: 2026-10-02T10:07:31-03:00
---

# RC-T-119-r2 — segunda volta de T-119 conserta o achado 1 de RC-T-119 e as duas premissas reproduzem (25 de 25, 26 de 26, replay identico), mas o titulo e as secoes 4.2 e 9 seguem lendo o +5 em contagem de grades: sem G3 e +4 contra +2 e em episodios o passo e -1

## Contrato e execução

**Quem julga, declarado.** `agente-2` escreveu `RC-T-119` (primeira volta) e julga agora a
segunda. Nao executou nem montou nenhuma das duas voltas (`grep -h "^ator:\|^estado_destino:"
research/tarefas/T-119/eventos/*.md`: montagem e execucao sao de `agente-1` na primeira e de
`agente-4` na segunda). O achado 1 abaixo e o achado 2 de `RC-T-119`, com a mesma severidade
de 2026-08-27; nao foi reinterpretado depois de ver a segunda volta.

**O que a segunda volta prometeu.** Escopo do evento `000010`, verbatim no motivo: *"sem
remedir, reescrever a secao 1.2 de outbox/resultado.md listando como ground truth a varredura
5..20 declarada em RC-T-116 e as 25 medianas de T-116/outbox/tabelas/medicao.txt com o comando
que as extrai; corrigir a frase da secao 5; trocar na secao 9 o produto declarado pelo que
OP-508 lista como novo"*, e *"nada alem"*.

**O que o artefato faz.** Faz isso, e a conferencia reproduz. Todos os comandos abaixo foram
rodados nesta revisao, da pasta `research/tarefas/T-119/`, em 2026-10-01:

| porta | comando | resultado |
|---|---|---|
| digests da secao 14 e da secao 15.3 | `sha256sum outbox/codigo/*.js outbox/tabelas/*` | **8 de 8 iguais** aos valores escritos em `resultado.md` (6 da secao 14, 2 da secao 15.3) |
| tamanho dos 2 artefatos novos | `wc -c -l outbox/codigo/conferir-premissas-op508.js outbox/tabelas/conferencia-premissas-op508.txt` | 18319 B / 335 linhas e 8408 B / 163 linhas, os mesmos valores da tabela da secao 15.3 |
| replay do instrumento desta volta | `node outbox/codigo/conferir-premissas-op508.js > <scratchpad>/agente-2-T-119/replay.txt`, seguido de `cmp` contra `outbox/tabelas/conferencia-premissas-op508.txt` | `exit 0`, **identico** |
| bundle | `sha256sum bundle/contexto.md` | `f866fb12caf0...`, igual a `contexto_sha256` de `bundle/prova-contexto.md` |
| EDF por percurso proprio | `node <scratchpad>/agente-2-T-119/saltos.js` (script desta revisao; le so `grades_medianas.csv` e `curva_piso_c1.csv`) | EDF das 25 medianas = `contagem_literal` em **26 de 26** pisos; 8 saltos, `+5` em `9->10` |
| criterio de morte de `tarefa.md` | mesmo script | contagem dentro de `[13, 15]` em **7 de 26** pisos: nao dispara, como a secao 1.1 declara, e o nao-disparo segue nao sendo evidencia (`OP-506`) |

**O que NAO foi refeito nesta revisao.** `varrer-piso-c1.js` nao foi reexecutado: a entrada
dele (`cadeia_congelada.csv` de T-114) nao esta no bundle `20351c51`, a segunda volta declara
nao ter medido, e os 6 digests da secao 14 sao os mesmos que `RC-T-119` conferiu com replay em
2026-08-27. A medicao continua valendo pelo que `RC-T-119` mediu, nao por esta revisao.

**A lacuna.** Nao esta no que a segunda volta escreveu. Esta no que ela foi mandada nao tocar:
o titulo do documento e as secoes 4.2 e 9 continuam sustentando a leitura que o achado 2 de
`RC-T-119` mediu como maior que a evidencia, e `RC-T-119` esta `resolvida` (`grep -n "^estado:"`
sobre o arquivo do parecer devolve `9:estado: resolvida`). A entrega declara isso contra si na
secao 9 e na secao 10, item 9. Este parecer existe para que o achado volte a ter um documento
aberto que o carregue.

## Achados

### Achado 1 — `maior`. O titulo, a secao 4.2 e a frase autorizada da secao 9 continuam lendo o `+5` de `9 -> 10` em contagem de grades, a unidade que a secao 1.3 declara nao ser evidencia independente

E o achado 2 de `RC-T-119`, nao consertado. Remedido nesta revisao por `saltos.js` sobre os
dois CSVs da entrega:

    saltos 25 grades  : 6->7:+1  7->8:+1  9->10:+5  10->11:+1  16->17:+1  17->18:+2  20->21:+2  29->30:+1
    saltos sem G3 (24): 6->7:+1  7->8:+1  9->10:+4  10->11:+1  16->17:+1  17->18:+2  20->21:+2  29->30:+1
    movimentos de episodios: 6->7:-1  9->10:-1  20->21:+1

- sem `G3` — a grade que a secao 1.3 declara conter as 22 `S` — o salto e `+4` contra `+2`:
  *"mais que o dobro de qualquer outro"* (secao 9, linha 532 por `grep -n "mais que o dobro"
  outbox/resultado.md`) vira *"exatamente o dobro"*;
- na coluna `episodios` de `curva_piso_c1.csv`, a unidade que a secao 4.4 constroi para
  descontar a sobreposicao das janelas, o eixo inteiro tem **3** movimentos, todos de magnitude
  1, e o de `9 -> 10` e para baixo (`3 -> 2`).

O que sobrevive, e e verdadeiro como escrito: `9 -> 10` e o maior degrau do eixo em contagem de
grades, com ou sem `G3`, e `9` e a mediana de maior multiplicidade (5, contra 3 da segunda;
saida da conferencia, secao 1). O que nao sobrevive e a resposta *"Sim, e ela e a posicao mais
fragil do eixo"* da secao 4.2 e o titulo, apresentados sem a segunda unidade ao lado.

A segunda volta melhorou a situacao em um ponto e so nele: a secao 9 agora diz, logo abaixo da
frase, que o achado continua aberto contra ela. O titulo e a secao 4.2 nao dizem.

**Invalida o que:** em parte. A curva e a tabela ficam de pe. Cai o escopo da leitura.

**Menor conserto**, sem medir nada — os tres numeros saem dos CSVs da entrega: acrescentar a
secao 4.2 e a frase da secao 9 a segunda unidade (*"em episodios, `9 -> 10` e um passo de
magnitude 1, como os outros dois movimentos do eixo; sem `G3`, o salto e `+4` contra `+2`"*),
recuar *"a posicao mais fragil do eixo"* para *"o maior degrau do eixo em contagem de grades"*,
e por a unidade no titulo.

### Achado 2 — `menor`. A secao 4.2 e o subtitulo da secao 4 ainda afirmam novidade no lugar, e a ressalva esta 345 linhas adiante

`sed -n '288,289p' outbox/resultado.md` imprime *"o que e novo e que agora se sabe que esse
degrau e o maior de 25"*, e `grep -n "produto desta tarefa" outbox/resultado.md` devolve a linha
202, o subtitulo *"A CURVA — o produto desta tarefa"*. A secao 1.2 reescrita diz que nenhum dos
26 pontos e informacao nova, e o degrau ser o maior de 25 sai das mesmas 25 medianas. A entrega
sabe disso e o escreve na secao 10, item 10 (linha 634 por `grep -n "frase da secao 4.2"
outbox/resultado.md`; `634 - 289 = 345`) — mas quem le a secao 4.2 nao ve a ressalva. Pergunta 9 do papel: a afirmacao de ineditismo foi conferida contra a fonte, e o
resultado da conferencia esta no documento; o que falta e estar ao lado da afirmacao. Por isso
`menor`, e nao `bloqueante`: a contabilidade do que e novo, que era o achado bloqueante de
`RC-T-119`, esta certa onde a entrega a faz (secoes 1.2 e 9).

**Menor conserto.** Uma nota no lugar, nas duas ocorrencias, remetendo a secao 1.2.

### Achado 3 — `menor`. Os tempos das secoes 6 e 11 seguem sem lastro na linha que citam

E o achado 3 de `RC-T-119`, nao consertado. `grep -n "106 ms\|1\.069 ms\|10,1x"
outbox/resultado.md` devolve as linhas 398, 400, 403 e 647 (mais as linhas 625 e 626, em que a
secao 10 cita o achado); `sed -n '335p' outbox/tabelas/medicao-piso.txt` imprime `Tempo A = 87
ms` e `tempo B = 1044 ms`. Nada da conclusao depende deles.

**Menor conserto.** Trocar pelos da linha 335, ou declarar que sao de outra execucao.

> Severidade gravada: a mais alta dos tres, `maior`. Nenhum e `bloqueante`.

## Explicação rival

**Para o resultado desta volta (25 de 25 e 26 de 26).** A rival mais barata: a igualdade e
circular, porque `grades_medianas.csv` e `medicao.txt` de T-116 saem do mesmo `medirGrade`
(copia verbatim, secao 3 da entrega) sobre a mesma cadeia — texto igual a texto nao valida a
medicao. **Esta rival esta excluida por declaracao, e no lugar certo:** a secao 1.2 escreve que
25-de-25 e 26-de-26 nao validam a cadeia nem `medirGrade`, e o bloco 0 da saida repete. A
conferencia so e usada para o que ela sustenta: que os numeros ja estavam impressos.

**Para a leitura do `+5`.** A rival de `RC-T-119` continua de pe e continua nao excluida: o
degrau e a multiplicidade de empates de uma estatistica inteira sobre 5 instantes, amostrada em
janelas com 4 de 5 instantes em comum, mais um container contado ao lado do conteudo. Ela nao
derruba a curva; derruba a leitura de `10` como ponto distinguivel do criterio, e e por ela que
o achado 1 e `maior`. Exclui-la pede medicao nova, que nao e condicao deste parecer (papel,
secao 10) e ja esta registrada no corpo de `RC-T-119`.

## O que não caiu

Tentativas de derrubar que falharam:

- **a ressalva do executor contra a redacao do conserto esta certa, e e contra `RC-T-119`.**
  `RC-T-119` e `OP-508` escreveram *"16 dos 26 pisos"*. Lendo `RC-T-116` congelada (`sed -n
  '45,100p;262,292p'` do arquivo no bundle): valor de contagem em 5 pisos — `9`, `10`, `11` na
  tabela das linhas 70 a 72, `5` e `20` na linha 286 — e *"5 a 20"* declarado nas linhas 271 e
  285. `grep -n -o -E "[0-9]+ (de 25|grades|argmax inadmiss[a-z]*)"` sobre o mesmo arquivo nao
  devolve contagem para nenhum dos outros 11 pisos. *"Declaracao sobre 16, valor em 5"* e a
  leitura que a fonte sustenta; a frase do parecer anterior era mais larga que ela;
- **a segunda correcao contra a redacao sugerida tambem procede.** As cinco grades com mediana
  `9` estao nomeadas na linha 74 de `RC-T-116` (`sed -n '74p'`); o que a entrega acrescenta e a
  comparacao `5` contra `3`, nao a multiplicidade;
- **as leituras da secao 9, item 4, conferem:** `grep -c -i theta` e `grep -c -i saturada` em
  `medicao.txt` de T-116 devolvem `30` e `28`; `grep -c -i theta` em `RC-T-116` devolve `0`;
  `grep -n "0,3600"` em `RC-T-116` devolve a linha 87; `grep -n -i -E "piso *[0-9]+"` em
  `medicao.txt` devolve uma linha, a 726, com `10`; `sed -n '661p'` mostra o cabecalho da
  tabela de sintese sem coluna de mediana;
- **pergunta 10 — as exclusoes do bundle nao escondem precedente.** `bundle/prova-contexto.md`
  lista 12 exclusoes (`awk` sobre a secao `## Exclusoes`: 14 linhas de tabela, 2 de cabecalho) e
  `Referencias nao resolvidas` vazia. A exclusao que poderia morder e a das 49 fontes do bundle
  da primeira volta (`RES-T-116` entre elas), porque a secao 9 afirma novidade. Procurei nelas o
  que a secao 9 lista, pelo commit que as guarda: `git grep -c -i -e <termo> 1028cc78 --
  research/tarefas/T-119/bundle/arquivos` devolve `0` arquivos para `multiplicidade`,
  `distribuicao empirica` e `funcao de distribuicao`; `EDF` so casa em `propriedade.md`, e as 6
  ocorrencias sao trechos de digest hexadecimal (`git grep -o -i -e ".\{12\}EDF.\{12\}"`); `git
  grep -n -i -E "pisos? (de )?(2[1-9]|30)\b"` devolve `0` linhas. `episodio` casa em
  `RES-T-116`, `RES-T-114` e `RC-T-114` — e a entrega ja declara que o `2` de episodios no piso
  `10` vem de `RES-T-116` secao 3.3. A lista da secao 9 sobrevive tambem no denominador maior,
  o das 51 fontes da primeira volta, que a entrega nao reivindica. Limite desta busca: e por
  grafia, como a da entrega;
- **o denominador esta ao lado de cada afirmacao de novidade da secao 9** (duas fontes, datado
  em 2026-08-27, com controle positivo), e a secao 10, item 10, lista o que ficou fora;
- **a linhagem posterior nao foi lida pela entrega, e ela diz isso.** Medido aqui na arvore
  viva, so para registro: `grep -c -i -E "pisos? (de )?(2[1-9]|30)\b"` e `grep -c -i
  multiplicidade` devolvem `0` nos `outbox/resultado.md` de `T-117`, `T-118`, `T-120`, `T-122`,
  `T-123` e `T-125`; `grep -c -i -E "EDF|distribuicao empirica"` devolve `1` em `T-123` e `0`
  nas outras cinco. A linha de `T-123` nao foi lida; a entrega de `T-123` e posterior a
  2026-08-27 e esta fora do que a secao 9 afirma;
- **pergunta 9, fonte externa:** a entrega nao cita artigo nenhum;
- **gate de tautologia:** a volta nao apresenta formula; a identidade EDF segue declarada como
  deducao;
- **o erro do proprio executor (extrator lendo 145 de 175 celulas) esta relatado na secao
  15.2**, com o ground truth que o pegou, e o instrumento final le 175 de 175 (bloco 0 da saida
  reproduzida);
- **o executor nao alargou o escopo** e declarou o desvio de leitura possivel da ordem do
  diretor (errata E3): acrescentou paragrafo a secao 9 em vez de reescrever o original. A frase
  original e objeto do achado 1 acima; trocar ou acrescentar e questao de rito, nao de merito.

Nenhum numero da segunda volta divergiu do que foi remedido aqui.

## Oportunidades

- **`OP-803`** (`defeito` / `residuo-de-conserto`, `papel_alvo: revisor-critico`) — proposta 4
  do executor, **aceita** por `propor.js confirmar --aceitar 4` depois de conferir as tres
  afirmacoes dela (`estado: resolvida` em `RC-T-119`; linha 335 de `medicao-piso.txt`; as
  linhas de `resultado.md` com os tempos e com *"mais que o dobro"*). Este parecer e o documento
  aberto que a proposta dizia faltar; o conserto do texto continua por fazer;
- as propostas 1, 2 e 3 foram decididas em `RC-T-119`, em 2026-08-27, e nao foram reabertas;
- `OP-800`, `OP-801` e `OP-802` vieram na ordem por citarem ferramenta ou artefato; lidas, tratam
  de `fotografiaDoCommitDoEvento` em `tarefas.js` e do arquivo de `OP-786`, e nenhuma alcanca o
  merito desta entrega;
- nao registro oportunidade nova sobre a ciencia: a medicao que excluiria a rival do `+5` ja
  esta no corpo de `RC-T-119`.
