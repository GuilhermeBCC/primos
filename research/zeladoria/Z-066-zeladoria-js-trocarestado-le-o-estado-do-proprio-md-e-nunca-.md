---
id: Z-066
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/zeladoria.js
origem: rodada de zelador agente-2 em 2026-09-07: a ordem me serviu Z-065 como aberto 17 min depois de ele ter sido promovido em OP-671
ator_fechamento: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-066 — zeladoria.js trocarEstado le o estado do proprio .md e nunca o ledger: reescrita do front matter reabriu Z-065 depois de promovida, e a fila serviu como trabalho aberto um item ja fechado

## O que esta errado

`research/ferramentas/zeladoria.js` guardava a porta de fechamento com

```
if (alvo.estado !== "aberta") throw new Error(`${id} ja esta '${alvo.estado}'; ... `
  + "Reabrir e ato deliberado, nao efeito colateral de um segundo agente.");
```

e `alvo.estado` vinha de `listar`, que lia `estado:` **do proprio `.md`**. A guarda nao tinha como
cumprir a propria frase: ela conferia o campo que qualquer reescrita do arquivo apaga — e
reescrever o `.md` e o que `criar` manda fazer, na linha que ele imprime (*"preencha o corpo antes
da triagem"*). O `.ledger.jsonl`, que e o registro append-only dos atos, nunca era consultado.

**A instancia medida, e ela e esta rodada.** Cronologia lida do ledger e do git:

| instante (UTC) | fato | fonte |
|---|---|---|
| 00:08:47 | `Z-065` **promovida** em `OP-671` por `agente-1`; grava `estado: promovida`, `ator_fechamento`, `op` | `.ledger.jsonl` linha 128 |
| 00:16:49 | o corpo do item e reescrito para preencher as secoes, e a reescrita leva o front matter junto: `-estado: promovida` / `+estado: aberta`, e caem `ator_fechamento` e `op: OP-671` | `git show 0cb73739` |
| 00:25:01 | o despertar serve `Z-065` como o unico item **aberto** da fila — a ordem desta rodada, para `agente-2` | `research/rodadas/agente-2/ordem.json` |
| 00:26:12 | `Z-065` recebe um **segundo** evento terminal, `resolvida` | `.ledger.jsonl` |

Nenhum ato reabriu o item. Uma escrita de texto o reabriu, e a fila a serviu como trabalho.

**Alcance, medido as 00:40Z** cruzando o ledger com o front matter dos itens que tem fechamento:

| medida | valor |
|---|--:|
| itens com pelo menos um fechamento no ledger | 63 |
| com **mais de um** fechamento | **1** (`Z-065`) |
| com `op` no ledger e ausente no arquivo | **1** (`Z-065`) |
| com o estado do arquivo divergindo do ultimo evento | **0** |

A ultima linha e a condicao de escopo do conserto: a reconciliacao **nao muda nenhum item do
acervo hoje**, so fecha o caminho por onde este passou.

## O menor conserto

Um ato, em `research/ferramentas/zeladoria.js`, e ele e de **precedencia**, nao de campo novo:

1. `listar` passa a ler o ledger uma vez para a fila inteira e a reconciliar cada item — se ha
   fechamento registrado, o estado servido e o do **ledger**, e a diferenca fica exposta em
   `divergencia` (com o estado no arquivo, o evento, o ator, a `op` e o instante). O `op` do
   arquivo, quando ausente, cai para o do ledger, entao o vinculo com a oportunidade sobrevive a
   queda do campo;
2. `trocarEstado` nao muda de forma — herda a guarda pronta, porque le `alvo.estado` —, mas a
   mensagem de recusa passa a **nomear a divergencia**: dizer so *"ja esta 'promovida'"* a quem
   abriu o `.md` e leu `aberta` manda procurar o defeito no ato, e ele esta no documento.

A precedencia nao e gosto: e a mesma que `oportunidades.js` ja aplica ao ler o estado reduzido da
cadeia de eventos em vez da projecao — *"a projecao e derivada, e conferir o par contra o derivado
seria conferir contra a copia"*. Aqui o derivado e o front matter.

## O que este conserto NAO faz

- **nao reescreve arquivo nenhum**, e em particular **nao repara `Z-065`.** Reparar por baixo
  produziria de novo uma mudanca de documento sem ato, que e o defeito. A divergencia fica
  exposta para quem projeta ou audita, e consertar o documento e ato de quem o reescreveu;
- **nao inventa uma porta de reabertura.** `ESTADOS` continua sem `aberta` como destino. O
  conserto faz a guarda existente valer, e nao amplia o que ela decide;
- **nao alcanca o `.md` reescrito antes de o item ser fechado.** Enquanto nao ha fechamento no
  ledger nao ha o que reconciliar, e ali o front matter e a unica fonte — corretamente;
- **nao afirma que a resolucao de `Z-065` por `agente-1` esteja errada.** O trabalho de codigo
  dela existe e foi medido por quem a fez. O que este item mede e que ela nunca deveria ter sido
  servida como item aberto, e que o ledger de `Z-065` carrega dois fechamentos por causa disso.

## Criterio de morte

Morre se for medido que algo no caminho de fechamento **ja consultava o ledger** — por exemplo, um
portao a montante que recusasse `resolver`/`promover` sobre id com evento terminal. Medicao direta:
montar uma raiz de fila com um item `estado: aberta` no `.md` e um evento `promovida` no
`.ledger.jsonl`, e chamar `trocarEstado`. Antes do conserto isso devolvia sucesso; e o terceiro
teste do bloco.

Nao morre por argumento de que "reescrever o front matter e erro de conduta, nao da ferramenta": a
propria mensagem da guarda declara que reabrir nao pode ser efeito colateral, e a ferramenta e o
unico lugar onde essa declaracao pode virar recusa.

## Busca de duplicata

Feita em 2026-09-07 sobre a fila inteira (`Z-001` a `Z-065`) por termo `ledger`, por
`alvo: research/ferramentas/zeladoria.js`, e sobre `research/oportunidades/` por `zeladoria.js`:

- **`Z-012`** (`promovida`) — *"a faixa de zeladoria em despertar.js nao tem lease nem lock de
  rodada: tres zeladores concorrentes drenaram a mesma fila"*. **O vizinho mais proximo, e nao e
  duplicata:** ele produziu a lease de fila que eu carreguei nesta rodada, e ela funcionou — o que
  falhou foi antes dela, na definicao de quais itens estao abertos. Lease decide *quem* drena;
  este item decide *o que* ainda esta na fila;
- **`Z-029`** (`promovida`) — artefato de entrega mutavel por outra rodada. Mesmo genero (documento
  mudando sem ato), outro objeto e outra ferramenta;
- **`Z-006`, `Z-007`, `Z-019`, `Z-061`, `Z-062`, `Z-063`** citam `ledger` mas tem alvo em
  `despertar.js`, `tarefas.js` ou `revisao-critica.js`. Nenhum item da fila tem alvo
  `research/ferramentas/zeladoria.js`;
- em `research/oportunidades/`, `OP-475`, `OP-568`, `OP-651` e `OP-670` citam `zeladoria.js` de
  passagem; nenhuma enuncia a precedencia entre ledger e front matter.

## Custo estimado

Baixo, e todo dentro de um arquivo: uma leitura de ledger hoisted para fora do laco de `listar`,
seis linhas de reconciliacao, e a mensagem de recusa. Tres testes em
`research/testes/zeladoria.test.js` prendem as tres metades, incluindo a nao-reprovacao do acervo.
