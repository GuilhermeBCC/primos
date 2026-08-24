---
id: OP-108
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: OP-083
papel_alvo: revisor-critico
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-108 — revisao-critica.js grava ator undefined quando criar e chamado sem ator, e a ordem nao tem para quem rotear o parecer

## Oportunidade

`research/ferramentas/revisao-critica.js` monta o front matter do parecer sem o campo
`ator`: a função `criar` não o aceita como opção nem o emite. O parecer registra **o que**
foi julgado e **com que severidade**, mas não **quem** julgou.

Falseável: se algum parecer emitido pela ferramenta tiver `ator:`, este achado está errado.


## Por que vale

**Medido em 2026-08-15**, sobre os documentos `avaliacao.revisao_critica` do acervo:

| | pareceres |
|---|--:|
| **sem** campo `ator` | **14** |
| com campo `ator` | 2 (escritos à mão) |

**Nenhum** arquivo tem a string literal `undefined` nesse campo — este defeito **não** é da
família de `OP-069`/`OP-084`, onde o valor era gravado errado. Aqui a chave simplesmente
nunca existiu, e `pareceresEm` devolve o `undefined` do JavaScript ao lê-la.

**O que se perde:** a ordem do despertar passou a nomear o parecer já escrito e a pedir
*transição* em vez de *revisão* (`OP-083`). O passo seguinte — **rotear essa ordem para quem
escreveu o parecer** — não tem como ser dado: não há autor legível. Hoje a ordem vai para
qualquer crítico, e quem fecha a revisão pode não ser quem a escreveu.

E a separação de atores do fluxo é medida por evento de transição, não pelo parecer — então
o acervo não consegue responder "quem julgou o mérito de `T-040`?" sem abrir o `.log.md` e
inferir.


## Custo estimado

**Baixo.** `criar` ganha `--ator`, o front matter ganha a linha, e `pareceresEm` já lê
`meta.ator` — o consumidor existe antes do produtor.

A decisão que não é mecânica: **tornar `--ator` obrigatório ou opcional**. Obrigatório
quebra todo chamador existente e é retroativo sobre um ledger append-only; opcional deixa a
lacuna aberta para quem esquecer. O precedente do projeto é `historico.js`, onde o padrão
foi posto na função em vez de exigido do chamador — mas ali havia padrão sensato (`hoje`), e
aqui não há: quem é o ator não se adivinha.

Os 14 pareceres existentes **não** devem ser retroagidos: inventar autor é pior que não ter.


## Critério de morte

Emitir um parecer por `revisao-critica.js criar` e ler o front matter. Se sair com `ator:`,
o defeito não existe e esta oportunidade morre.

E contar de novo: se a contagem de pareceres sem `ator` não for 14 de 16, a medição está
errada e o número tem de ser refeito antes de qualquer conserto.


## Busca de duplicata

Buscado por `ator`, `undefined` e `revisao-critica` na fila `OP-001..OP-107`.

- `OP-069`/`OP-084` tratam de `data` gravada como string literal `undefined` em
  `historico.js`, já encerradas — **causa diferente**: lá o campo era escrito errado, aqui
  nunca é escrito;
- `OP-083` é a origem, e registra a consequência (não há para quem rotear a ordem), não a
  causa.

Nenhuma oportunidade trata do campo `ator` do parecer.


## Decisão

Encerrada em 2026-08-24 pela integração de `T-103`, evento 18
(`dff3cbb4-3465-4f7b-9908-9e34d5f86b51`). O conserto canônico está em
`research/ferramentas/revisao-critica.js`: `criar` agora exige `ator`, grava o valor no
front matter e documenta `--ator <voce>` na ajuda. A regressão regenerável está em
`research/testes/operacao.test.js`; o comando
`node --test --test-name-pattern="OP-108|OP-357" research/testes/operacao.test.js`
passou 1 teste, 0 falhas, antes do fechamento.

Pareceres antigos não foram reescritos e nenhuma identidade foi inferida retroativamente.
