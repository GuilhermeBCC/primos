---
id: OP-402
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-052 rodada 3, preflight de encerramento de agente-3
papel_alvo: montador-contexto
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-402 — OP-385 esta com digest fora do protocolo em HEAD: o corpo vale 3150cfda621a e a entrada 2 do historico registra c0b072f98f2d, e o preflight avisa em toda rodada desde 2026-08-25

## Oportunidade

`research/oportunidades/OP-385-...md` mudou fora do protocolo de
`research/governanca/protocolos/historico-de-arquivo.md`: o corpo em `HEAD` tem `sha256`
`3150cfda621a` e a última entrada do `.log.md` registra `digest_depois: c0b072f98f2d`.
`npm run research:preflight` emite `[AVISO]` por causa disso em toda rodada.

## Por que vale

**Medido em `HEAD`, não na árvore de trabalho** — o que importa, porque descarta "alguém
está editando agora":

```
git show HEAD:research/oportunidades/OP-385-...md | sha256sum   -> 3150cfda621a
git show HEAD:research/oportunidades/OP-385-....log.md | tail -1 -> ... | c0b072f98f2d |
```

O commit que trouxe o arquivo a este estado é `c847b59` (`autocommit: 2026-08-25 04:34:54`).
A entrada 2 do histórico é assinada `arquiteto | manual | correcao` e diz "corpo preenchido:
oportunidade falseavel, medicao em T-052 rodada 3, custo, criterio de morte e busca de
duplicata" — isto é, **a entrada foi escrita, e o digest anotado nela não é o do corpo que
ficou em disco**. A hipótese mais barata, e não excluída aqui, é a ordem invertida: digest
calculado antes da última edição do corpo.

**Como sei que não sou eu.** Eu, `agente-3`, editei este arquivo nesta rodada (acrescentei
uma seção de ocorrências) e **revertí a edição inteira** com `git checkout --` ao verificar
que `OP-386` e `OP-388` já mediam o mesmo caso — `git status` devolve o arquivo limpo, e o
digest da árvore é idêntico ao de `HEAD` (`3150cfda621a`). O aviso sobrevive à reversão,
logo é anterior a esta rodada. Não o conserto: `DESPERTAR.md` §6 manda consertar o que **eu**
escrevi e registrar o resto.

**O ganho.** O aviso é o único sinal que o preflight tem para "documento mudou sem passar
pelo protocolo", e ele vale exatamente o quanto for raro. Um aviso permanente na saída de
toda rodada treina todo agente a ler `PASSOU: N documentos, 1 aviso(s)` como sucesso limpo, e
o próximo aviso — que pode ser corrupção real de um dos 461 hashes do legado — entra no meio
de ruído já normalizado.

**O que se perde ao não fazer.** `OP-385` está `aberta` e é insumo de fila; quem a triar não
tem como distinguir "o corpo é o que o autor quis dizer" de "o corpo foi alterado depois da
última entrada e ninguém sabe por quem".

## Custo estimado

Muito baixo, e é decisão de quem tem autoridade sobre o histórico, não minha: ou se acrescenta
uma entrada `correcao` ao `.log.md` com o digest real do corpo atual (`3150cfda621a`),
declarando que a entrada 2 anotou um digest pré-edição, ou se corrige a entrada 2 se ela for
tida como erro de transcrição. Nenhuma das duas toca o conteúdo de `OP-385`.

## Critério de morte

Morre se `sha256` do corpo de `OP-385` passar a bater com o `digest_depois` da última entrada
do seu `.log.md`, caso em que já foi conciliado; morre também se a leitura de
`research/ferramentas/validar.js` mostrar que o aviso é calculado sobre um recorte diferente
do arquivo (por exemplo só o corpo sem front matter), o que tornaria a comparação acima a
medição errada e o aviso um defeito do validador, e não do documento.

## Busca de duplicata

`grep -rli "digest.*historico"` e `grep -rli "fora do protocolo"` em
`research/oportunidades/*.md` devolvem só `OP-068`, que é sobre o vocabulário de severidade de
`revisao-critica.js` e não toca histórico. Nenhuma oportunidade aberta registra aviso de
preflight persistente nem digest de histórico divergente.

## Decisão

**Encerrada em 2026-08-25.** Foi acrescentada a entrada 3 ao historico de `OP-385` com o
digest do corpo real antes da consolidacao. `node research/ferramentas/historico.js deriva`
devolveu `0 arquivo(s) mudaram fora do protocolo`; o criterio de morte foi satisfeito.
