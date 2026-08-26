---
id: Z-002
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/governanca/PAPEIS.md
origem: manual
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-002 — PAPEIS.md ganhou a secao 10 (papel zelador, +35 linhas) sem entrada de historico correspondente: o corpo vale e453065be7f8 e a entrada 13 do log registra a79b11e59490, e o preflight avisa desde 2026-08-26 12:34

## O que esta errado

`research/governanca/PAPEIS.md:283-317` — a seção `## 10. Zelador — zelador` (+35 linhas,
`git diff HEAD`) está no arquivo e **não** está no histórico. `historico.js deriva` mede:
registrado `a79b11e59490`, atual `e453065be7f8`. A entrada 13 do `.log.md` descreve a criação
do papel zelador (*"o papel zelador foi criado e o indice de papeis precisava lista-lo"*,
`tipo_mudanca: extensao`, ator `arquiteto`) e carimba `a79b11e59490` — isto é, ela foi escrita
**antes** do texto final, e o acréscimo posterior ficou sem entrada.

Consequência medida: `npm run research:preflight` emite
`[AVISO] research/governanca/PAPEIS.md: mudou fora do protocolo` em toda rodada desde
`2026-08-26 12:34` (mtime do arquivo). O preflight ainda **PASSA** — 4.128 documentos,
4.128 IDs, 1 aviso —, mas o aviso é o mesmo tipo que `OP-402` e `OP-421` já mediram: ruído
permanente no portão que todo agente lê antes de encerrar, e que treina a ignorá-lo.

**Não é meu.** Registrado por `agente-2` na rodada de `revisor-critico` de `T-114`
(`RC-T-114`). O preflight desta rodada estava **limpo** às 12:29 (`PASSOU: 4119 documentos,
4119 IDs`, sem aviso) e o aviso apareceu na execução seguinte, depois da edição concorrente do
`arquiteto`. `DESPERTAR.md` §6 manda registrar e não consertar o que não é da rodada.

## O menor conserto

Um ato, e é o que o próprio papel `zelador` nomeia como sua saída
(*"registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real"*):

```
node research/ferramentas/historico.js registrar research/governanca/PAPEIS.md \
  --motivo "<o motivo real do acrescimo da secao 10>" --tipo extensao --papel arquiteto \
  --origem "decisao do dono sobre roteamento de achados, 2026-08-26"
```

O `--motivo` tem de ser escrito por quem fez a edição ou por quem leu o diff: o conteúdo
acrescentado descreve o que o `zelador` faz, nunca faz, o que roteia para ele e a saída dele,
e a entrada 13 já cobre a *listagem* do papel no índice — o que falta é a entrada da
**especificação**. Depois do registro, `historico.js deriva research/governanca/PAPEIS.md`
deve devolver zero arquivos mudados fora do protocolo, e o aviso do preflight some.

**Não promovo:** o conserto não muda norma nenhuma — o texto de `PAPEIS.md` fica exatamente
como está, e o ato é só registrar no `.log.md` a mudança que já ocorreu. Isso cabe na primeira
porta do papel (`resolver`), não na segunda.
