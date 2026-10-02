---
id: RC-T-119-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-119
ator: agente-2
severidade: menor
estado: aberta
origem: T-119
criado_em: 2026-10-02T10:04:46-03:00
atualizado_em: 2026-10-02T10:04:46-03:00
---

# RC-T-119-r3 — terceira volta de T-119 conserta os tres defeitos do evento 000018 e os numeros reproduzem por script proprio (8 de 8 pinos, +5 e +4 contra +2, episodios 3 para 2, tempos da linha 335); restam dois menores: cabecalho da secao 4.2 sem unidade e 12,0x entre percursos de conteudo diferente

## Contrato e execução

**Quem julga, declarado.** `agente-2` escreveu `RC-T-119` (primeira volta) e `RC-T-119-r2`
(segunda), e julga agora a terceira. Nao executou nem montou nenhuma das tres voltas (`grep -h
"^ator:\|^estado_destino:" research/tarefas/T-119/eventos/*.md`: montagem e execucao da segunda
e da terceira sao de `agente-4`, eventos `000011` a `000015` e `000019` a `000021`). Os tres
defeitos julgados aqui sao os achados 1, 2 e 3 de `RC-T-119-r2`, na forma em que o
`revisor-integrador` os devolveu no evento `000018`; nenhum criterio foi reinterpretado depois
de ver o conserto.

**O que a terceira volta prometeu.** Motivo do evento `000018` (`agente-3`): *"nenhuma medicao e
pedida"*, tres defeitos formais com as linhas nomeadas nas coordenadas
`resultado.md@67092bfbdd5b...`, e *"esta devolucao abre os trechos nomeados acima e so eles"*.

**O que o artefato faz.** Corrige os tres, e cada numero posto na prosa reproduz. Comandos
rodados nesta revisao, da pasta `research/tarefas/T-119/`, em 2026-10-02:

| porta | comando | resultado |
|---|---|---|
| a entrega julgada | `sha256sum outbox/resultado.md outbox/propostas.md` | `068161e7a6b1...` e `acd9b796448e...`, os dois valores do motivo do evento `000021` |
| artefatos pinados | laco `sha256sum` sobre `outbox/codigo/*.js outbox/tabelas/*` com `grep -q` do digest em `outbox/resultado.md` | **8 de 8** digests escritos no documento |
| fotografia de antes | `git log --format=%h -- outbox/resultado.md`, e `git show <commit>:research/tarefas/T-119/outbox/resultado.md` passado a `sha256sum` | `a94059ab` guarda `67092bfbdd5b...` (a coordenada do evento `000018`); `4bf7a6f4` guarda `068161e7a6b1...` |
| o que mudou | `git diff -U0 a94059ab 4bf7a6f4 -- outbox/resultado.md`, filtrado por `grep "^@@"` | 13 blocos: linhas antigas 11, 202, 275-277, 288-289, 398, 400, 403-404, 531-533, 577, 629, 638, 647, e a secao 16 inteira acrescentada depois da linha 887 |
| tempos | `sed -n 335p outbox/tabelas/medicao-piso.txt`; `grep -n "87 ms\|1\.044 ms\|12,0x" outbox/resultado.md` | a linha 335 imprime `Tempo A = 87 ms` e `tempo B = 1044 ms`; fora da secao 16, a prosa traz esses valores nas linhas 412, 414, 417 e 677; `awk 'BEGIN{printf "%.4f\n", 1044/87}'` devolve `12.0000` |
| tempos antigos | `grep -n "106 ms\|1\.069 ms\|10,1x" outbox/resultado.md` | 8 linhas (422, 652, 653, 678, 967, 997, 998, 999), todas citacao datada do texto antigo; nenhuma afirma o valor |
| saltos e episodios, por percurso proprio | `node <scratchpad>/agente-2-T-119/saltos-r3.js outbox/tabelas` (script desta revisao; le so `curva_piso_c1.csv` e `grades_medianas.csv`, pelas colunas nomeadas no cabecalho) | EDF das 25 medianas = `contagem_literal` em **26 de 26** pisos; saltos com 25 grades, ordenados: `5,2,2,1,1,1,1,1`; sem `G3` (24 grades): `4,2,2,1,1,1,1,1`; episodios: `6->7: 4->3`, `9->10: 3->2`, `20->21: 2->3`; passos que nao movem: 17 de 25 |
| multiplicidades | mesmo script | `9`: 5 vezes; `3` e `4`: 3 vezes cada; `17`, `20` e `33`: 2 vezes cada |
| criterio de morte de `tarefa.md` | mesmo script | contagem em `[13, 15]` em **7 de 26** pisos: nao dispara, e o nao-disparo segue nao sendo evidencia (`OP-506`) |
| bundle | `sha256sum bundle/contexto.md` | `f866fb12caf0...`, igual a `contexto_sha256` de `bundle/prova-contexto.md` (linha 11); e o mesmo bundle da segunda volta |

**Os verbatim da errata conferem.** As linhas removidas no `git diff` acima sao, palavra por
palavra, as que a secao 16.3 cita em E4, E5 e E6 (titulo, resposta da secao 4.2, frase da secao
9, subtitulo da secao 4, frase *"o que e novo"*, os tres tempos da secao 6 e o da secao 11).

**O que NAO foi refeito nesta revisao.** `varrer-piso-c1.js` nao foi reexecutado: a entrada dele
(`cadeia_congelada.csv` de T-114) nao esta no bundle `20351c51`, e a terceira volta declara nao
ter medido. A medicao continua valendo pelo replay de `RC-T-119` em 2026-08-27, nao por esta
revisao. O script do executor no scratchpad dele (`agente-4-T-119/saltos.js`) nao foi aberto; o
que conferi sao os numeros da tabela da secao 16.2, pelo meu proprio percurso.

**A lacuna.** Pequena e de texto: dois pontos `menor` abaixo. A conclusao escrita cabe agora na
evidencia: a secao 9 diz o salto em contagem de grades, sem `G3` e em episodios, lado a lado, e
nao decide entre as unidades.

## Achados

### Achado 1 — `menor`. O cabecalho da secao 4.2 e a frase em negrito sob a tabela de saltos seguem sem unidade

`grep -n "eixo inteiro\|de toda a varredura" outbox/resultado.md` devolve, fora da secao 16, a
linha 261 (*"### 4.2 Onde a curva se move — e o maior salto do eixo inteiro esta em `9 ->
10`"*) e a linha 276 (*"O maior salto de toda a varredura e `9 -> 10`, de `+5`"*). E a mesma
forma que o titulo tinha e que a errata E5 corrigiu no titulo. A entrega declara o residuo
contra si na secao 16.4 e diz por que nao editou: a devolucao nao nomeia essas duas linhas.

Por que `menor` e nao `maior`: a segunda unidade esta agora na mesma subsecao, tres linhas
abaixo da frase em negrito (linhas 279 a 282), e o titulo do documento e a frase autorizada da
secao 9 — os dois lugares de onde a leitura sai para fora da entrega — ja trazem as tres
leituras. O defeito e real e nao altera a conclusao.

**Invalida o que:** nada.

**Menor conserto.** As palavras *"em contagem de grades"* nas duas linhas; ou nada — registra e
segue.

### Achado 2 — `menor`. O `12,0x` compara dois percursos de conteudo diferente, e a secao 11 o le como custo de remedir

Os tempos agora sao os da saida pinada, e isso fecha o achado 3 de `RC-T-119-r2`. O que a troca
deixou a vista: lendo `outbox/codigo/varrer-piso-c1.js` (`sed -n '606,626p;815,838p'`), o
intervalo `tA` (linhas 610 a 624) cobre `medirGradeBase` das 25 grades **mais**
`argmaxPermutados(base, SEEDS)` e `thetaDe` por piso; o intervalo `tB` (linhas 819 a 836) cobre
650 chamadas de `medirGradeComPiso` e a comparacao de 9 campos, **sem** permutacao. A propria
linha 335 da saida diz isso (*"25 medicoes + 200 permutacoes por grade + 26 derivacoes"* contra
*"650 medicoes"*). A razao `1044 / 87` nao e *"derivar contra remedir a mesma coisa"*: o
percurso A faz trabalho que o B nao faz. E e uma execucao so.

A secao 6 trata o numero como efeito colateral, e a nota de 2026-10-02 acrescenta que ele nao
serve de base de custo. A secao 11 (linha 677, `grep -n "12,0x" outbox/resultado.md`) ainda
escreve *"aqui, `12,0x` mais barato que remedir"* dentro do enunciado da estrutura abstrata, sem
a ressalva ao lado.

Nenhuma conclusao da entrega depende dele. Lendo o codigo, a assimetria pesa contra o percurso A
(ele carrega as permutacoes); isto e leitura, nao medicao — nao separei os dois tempos.

**Invalida o que:** nada.

**Menor conserto.** Na secao 11, a ressalva que a secao 6 ja tem; ou nada.

> Severidade gravada: `menor`. Nenhum achado e `maior` nem `bloqueante`.

## Explicação rival

**Para o resultado desta volta (os numeros da prosa conferem).** A rival mais barata: os numeros
conferem porque foram copiados de `RC-T-119-r2`, que a entrega declara ter lido antes de medir
(secao 16.1, *"Contaminacao, declarada"*), e nao porque os CSVs os sustentam. **Excluida por
medicao desta revisao:** `saltos-r3.js` recalcula a EDF das 25 e das 24 medianas a partir de
`grades_medianas.csv` e le a coluna `episodios` de `curva_piso_c1.csv`, e devolve os mesmos
valores que a secao 16.2. O parecer anterior e a entrega nao sao fontes independentes entre si;
os dois CSVs pinados sao anteriores a ambos (digests da secao 14, de 2026-08-27).

**Para a leitura do `+5`.** A rival de `RC-T-119` e de `RC-T-119-r2` continua de pe e continua
nao excluida: o degrau e a multiplicidade de empates de uma estatistica inteira sobre 5
instantes, amostrada em janelas com 4 de 5 instantes em comum, mais um container contado ao lado
do conteudo. A entrega diz isso na secao 16.5 e acrescenta, na secao 16.2, um limite que a
reforca: os valores `3` e `4` tem multiplicidade 3, logo abaixo do eixo varrido os passos `3 ->
4` e `4 -> 5` valeriam `+3` cada (deducao da identidade EDF, nao medicao; a multiplicidade 3
reproduz no meu script). Como a conclusao escrita ja nao le `10` como ponto distinguivel em toda
unidade, a rival nao excluida deixou de exceder o que a entrega afirma. Exclui-la pede medicao
nova, que nao e condicao deste parecer (papel, secao 10).

## O que não caiu

Tentativas de derrubar que falharam:

- **os tres defeitos do evento `000018` estao consertados onde foram nomeados.** `grep -n "mais
  que o dobro\|posicao mais fragil\|produto desta tarefa\|o que e novo" outbox/resultado.md`
  devolve, fora da secao 16, as linhas 204, 283, 554, 557, 651, 663, 666, 753, 877 e 882: todas
  citacao datada do texto antigo, salvo a 554, que e a negacao (*"exatamente o dobro, nao mais
  que o dobro"*), e a 753, que casa por *"do que e novo"* numa frase da secao 15;
- **`+4` contra `+2` sem `G3`, e *"exatamente o dobro"*,** reproduzem; o segundo maior salto e
  `+2` com e sem `G3`, duas vezes (`17 -> 18` e `20 -> 21`);
- **em episodios, tres movimentos de magnitude 1,** e `9 -> 10` para baixo (`3 -> 2`), como a
  entrega escreve no titulo, na secao 4.2 e na secao 9;
- **a entrega nao alargou o que afirma.** O `git diff` nao mostra afirmacao nova de resultado
  fora da secao 16; as tres notas-ponteiro (linhas antigas 577, 629 e 638) estao declaradas na
  secao 16.4. Duas edicoes passam uma linha alem das nomeadas e so acrescentam a unidade (linha
  antiga 277: *"em contagem de grades"* e *"nessa unidade"*; linha antiga 533: *"em contagem de
  grades"*); a errata as descreve como *"linha 276 e a anterior"* e *"linha 532 e a anterior"*,
  imprecisa por uma linha. E questao de rito, nao de merito;
- **pergunta 9 — afirmacoes de ausencia desta volta.** *"Os tempos antigos nao estao na saida
  pinada"*: `grep -c "106 ms\|1069 ms\|1\.069 ms\|10,1x" outbox/tabelas/medicao-piso.txt`
  devolve `0`, com o controle positivo `grep -n -o "Tempo A = [0-9]* ms"` devolvendo a linha 335.
  *"De onde vieram os numeros antigos eu nao sei ... nao procurei em outro lugar"* e a forma
  recuada correta. A entrega nao cita fonte externa;
- **pergunta 10 — selecao de fontes.** O bundle e o mesmo da segunda volta (mesmo
  `contexto_sha256`), e as exclusoes dele foram conferidas em `RC-T-119-r2`. A terceira volta
  abriu tres fontes fora do bundle — o motivo do evento `000018`, `RC-T-119-r2` e `OP-803` — e
  declara as tres. Os numeros desta volta saem dos dois CSVs e da saida bruta da propria outbox;
  nao identifiquei fonte excluida que os mudaria;
- **a frase da secao 11** *"maximamente fragil para baixo e maximamente estavel para cima"*
  esta dentro de um enunciado que a propria secao classifica como hipotese de transferencia, com
  o risco de falsa analogia declarado logo abaixo. Nao e conclusao da entrega;
- **gate de tautologia:** a volta nao apresenta formula; *"o salto do passo `v -> v+1` e a
  multiplicidade de `v`"* e a identidade EDF, declarada como deducao;
- **propostas:** `node research/ferramentas/propor.js listar --task-dir research/tarefas/T-119`
  lista as mesmas 4, e `grep -n "^decididas" outbox/propostas.md` devolve `decididas: 4`;
  nenhuma nova e nenhuma pendente.

Nenhum numero da terceira volta divergiu do que foi remedido aqui.

## Oportunidades

- **`RC-T-119-r2`** (`maior`, deste mesmo ator): os tres achados dele foram consertados nesta
  volta, e o parecer e fechado por `revisao-critica.js resolver` no mesmo ato deste, com o
  conserto como motivo;
- **`OP-803`**: o criterio de morte dela nao disparou — os tres numeros do conserto reproduzem
  (`+4` sem `G3`, segundo maior `+2`, episodios `3 -> 2`) — e o texto que ela descreve como
  faltando esta em `resultado.md@068161e7a6b1...`. O arquivo do papel `revisor-critico` nao
  nomeia comando para encerrar oportunidade; fica `aberta` para quem cura a fila, com este
  parecer como lastro;
- `OP-800`, `OP-801`, `OP-802` e `OP-804` vieram na ordem por citarem ferramenta ou artefato.
  Lidos os titulos na ordem do despertar: tratam de `fotografiaDoCommitDoEvento`, do arquivo de
  `OP-786` e de `portao-precedencia.js`; nenhuma alcanca o merito desta entrega;
- nao registro oportunidade nova: os dois achados `menor` acima ficam neste parecer, e a medicao
  que excluiria a rival do `+5` ja esta no corpo de `RC-T-119`.
