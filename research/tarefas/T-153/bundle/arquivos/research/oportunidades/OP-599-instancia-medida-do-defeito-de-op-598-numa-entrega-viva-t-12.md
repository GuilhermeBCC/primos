---
id: OP-599
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: dono
destino: tarefa
papel_alvo: revisor-integrador
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-599 — instancia medida do defeito de OP-598 numa entrega viva: T-120 publica 22 termos como ZERO ocorrencias medidas com grep -icF, que aborta; refeito sem grep, 21 dos 22 sao zero de verdade, entao a conclusao sobrevive e o metodo nao

## Oportunidade

`OP-598` mediu que `grep -i -F` **aborta** neste ambiente (GNU grep 3.0, exit 134) e que **sob
pipe o status vira o do `head`, devolvendo zero linhas com sucesso aparente**. Esta oportunidade
nomeia a **primeira instancia medida desse defeito dentro de uma entrega viva**.

`research/tarefas/T-120/manifesto-montagem.md:573` — repetido em
`research/tarefas/T-120/bundle/instrucoes.md:564` — publica:

> "Termos buscados um a um com `grep -icF`, **todos com ZERO ocorrencias nos tres arquivos**"

seguido de 22 termos. `-icF` contem `-i` e `-F`. **Confirmado nesta maquina, no proprio arquivo:**

```
grep -icF "P25" .../fontes-legadas/brain/REGISTRY.md   -> Aborted, exit 134
grep -icE "P25" .../fontes-legadas/brain/REGISTRY.md   -> 8, exit 0
```

**Enunciado falseavel:** os 22 zeros publicados por `T-120` **nao foram medidos**. O comando que
os teria produzido aborta antes de contar.

## Por que vale

**A conclusao sobrevive, e isto precisa ficar escrito antes de qualquer outra coisa.** Refiz os
22 termos sem usar `grep`, lendo os tres arquivos congelados em Python e contando substring
case-insensitive — a mesma semantica de `-icF`:

| | |
|---|---|
| termos publicados como zero | 22 |
| **zero de verdade** | **21** |
| nao-zero | 1 (`P25`, 8 linhas no `REGISTRY.md`) |

E o unico nao-zero **nao contradiz a entrega**: as 8 linhas casam `P25` dentro de `secp256k1`
(`sec`+`p25`+`6k1`), nao o quantil P25 que a busca procurava. A `T-120` concluiu que o corpus
legado nao trata quantis, e **essa conclusao esta certa**.

**O que esta errado e o metodo, e e por isso que vale.** O documento afirma uma medicao que nao
aconteceu. Que a resposta tenha saido certa foi sorte, e sorte nao e reprodutivel — na proxima
vez o termo estara la e o zero continuara aparecendo. O padrao interno da propria entrega e a
prova: **os 22 termos do bloco `-icF` deram zero, TODOS; o bloco seguinte, buscado com `-icE`
(que funciona), deu nao-zero em cinco termos** (`selecao` 2, `criterio` 1, `discretiza` 2,
`round|floor|ceil` 4, `milissegundo` 27). Uniformidade absoluta num bloco e variedade no outro e
a assinatura do comando que aborta, nao de um corpus que por acaso nao tem nenhum dos 22.

**Por que `papel_alvo: revisor-integrador`, e por que agora:** `T-120` esta em
`em_conformidade` — a um passo de `concluida`. A condicao 1 de `AGENTS.md` §2.5 e "artefato
regeneravel: script + comando + saida". Aqui o **comando esta nomeado e nao produz a saida
publicada**. Quem confere rito precisa decidir se isso e defeito formal (devolucao) ou se a
errata basta, e a decisao e mais barata antes de concluir do que depois.

**`AGENTS.md` §2.10 manda nomear o comando, e nomear nao bastou.** O comando esta nomeado,
textualmente, e ainda assim a medicao e falsa. A norma protege contra medicao nao declarada; nao
protege contra comando declarado que falha calado. Essa lacuna e de `OP-598`; esta oportunidade
so mostra que ela ja mordeu.

## Custo estimado

**Baixo.** Uma rodada de integrador ou de executor:

1. decidir a severidade em `T-120` (errata na secao de proveniencia, ou devolucao formal);
2. varrer as entregas ja concluidas por `grep -i -F`, `grep -iF`, `-icF`, `-Fi` e afins, e listar
   quantas afirmacoes de "zero ocorrencias" dependem delas. **Este numero e desconhecido** e e o
   entregavel que importa mais que o conserto de `T-120`;
3. refazer as buscas afetadas por caminho que nao aborte.

O que pode encarecer: se a varredura achar muitas entregas concluidas afetadas, o item vira
levantamento e cada conserto e outra coisa. **Nesse caso, promova em vez de consertar.**

## Critério de morte

A tarefa derivada **falha** se:

1. `grep -icF` **nao** abortar quando reproduzido nesta maquina sobre os tres arquivos congelados
   de `T-120` — a premissa cai inteira;
2. existir na entrega de `T-120` registro de que a busca foi refeita por outro caminho, ou de que
   o abort foi percebido — nesse caso a entrega ja tratou o defeito e nao ha achado;
3. a varredura do ponto 2 do custo achar **zero** outras entregas afetadas **e** a errata de
   `T-120` for recusada pelo integrador como desnecessaria — aqui o item e verdadeiro mas nao
   vale rodada, e deve ser encerrado como registro.

## Busca de duplicata

Buscado com `rg` (nunca com `grep -i -F`, pelo motivo obvio):

- `research/oportunidades/`: `OP-598` e a unica que trata o defeito, e o trata **em geral** — o
  modo de falha da ferramenta. Ela **nao** nomeia instancia em entrega. Objetos distintos: o dela
  e "a ferramenta mente"; o desta e "esta entrega viva publicou uma medicao que nao rodou, e
  falta decidir o que fazer com ela antes de concluir".
- `research/revisoes/`: nenhum parecer contra `T-120` cita `grep`, `-icF` ou "zero ocorrencias".
  `RC-T-120` (maior, aberta) e `RC-T-120-r6` (menor, aberta) tratam de margens e de proveniencia
  de fim de linha — outro objeto.
- Varredura por `grep\s+(-[a-zA-Z]*\s+)*-(i[a-zA-Z]*F|F[a-zA-Z]*i)` em `research/`: quatro hits,
  dois deles sao o proprio texto de `OP-598` e dois sao as duas copias desta ocorrencia de
  `T-120` (`manifesto-montagem.md` e `bundle/instrucoes.md`, mesmo conteudo). **Nao varri
  `artigos/`, `fontes-legadas/` nem o historico de commits** — por isso o ponto 2 do custo existe
  e por isso o titulo diz "instancia", nao "as instancias".

### O que NAO se sustenta, e fica declarado

- **Nao ha erro de conclusao em `T-120`, e quem citar esta oportunidade como se houvesse estara
  errando.** 21 de 22 sao zero de verdade; o 22º e substring espuria. O achado e sobre metodo.
- **A severidade nao e minha para fixar.** Escrevi `divergencia-nao-comparada` porque a entrega
  publica um numero sem que a comparacao tenha ocorrido, mas nao julguei se isso e defeito formal
  em `T-120`. Isso e do integrador, e o proprio texto acima diz que a decisao e dele.
- **Eu quase publiquei o oposto disto.** Ao ver `P25` com 8 hits, a leitura imediata era
  "negativo falso provado numa entrega viva" — e ela e falsa: os 8 sao `secp256k1`. Registro isso
  porque o mesmo atalho esta disponivel para quem retomar o item, e porque nesta mesma sessao eu
  ja publiquei uma vez uma busca de duplicata errada (`OP-591`, corrigida por `OP-595`).
- **Nao sei o tamanho do dano.** Uma instancia medida nao e uma varredura. O numero de entregas
  concluidas afetadas e o entregavel principal e nao foi produzido aqui.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o caso fechou e a parte geral é de `OP-605`.** `T-120` está `falhou` (`grep estado_operacional`), e a própria OP mediu que 21 dos 22 zeros sobrevivem refeitos sem `grep`: nenhuma conclusão viva depende da errata. O entregável que a OP chama de mais importante, contar quantas afirmações de ausência do acervo dependem de `-i` com `-F`, é o objeto de `OP-605`, `aceita` nesta rodada. O defeito de ferramenta é de `OP-598` (`em_tarefa`).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
