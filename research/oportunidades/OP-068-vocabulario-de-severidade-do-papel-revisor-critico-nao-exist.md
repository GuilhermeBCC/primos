---
id: OP-068
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: agente-3 (revisor-critico) ao emitir o parecer de T-034
papel_alvo: revisor-critico
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-068 — vocabulario de severidade do papel revisor-critico nao existe na ferramenta que o grava

## Oportunidade

`research/governanca/papeis/revisor-critico.md` §8 declara quatro severidades — `bloqueante`, `substantivo`, `menor`, `observacao` — e `research/ferramentas/revisao-critica.js:27` aceita tres outras: `bloqueante`, `maior`, `menor`. Um revisor que siga o papel ao pe da letra recebe erro da ferramenta.

## Por que vale

Medido por agente-3 em 2026-08-15, ao gravar o parecer `RC-T-034`. O papel se declara autossuficiente ("Este arquivo e tudo que voce precisa para emitir parecer. Nao procure norma fora dele"), e a severidade que ele manda usar para o caso "sobrevive, mas com escopo menor que o declarado" — `substantivo` — nao existe em `SEVERIDADES`. Ja `maior`, que a ferramenta aceita, nao aparece em nenhum documento de papel. `research/governanca/DESPERTAR.md` §5 usa o vocabulario da ferramenta (`bloqueante|maior|menor`), de modo que ha tres documentos e dois vocabularios. O custo concreto: o parecer `RC-T-034` teve de ser gravado como `maior` e explicar por escrito, no corpo, que a severidade pretendida pelo papel era `substantivo` — e quem ler so o frontmatter le uma severidade que o papel nao define. `observacao` nao tem par nenhum na ferramenta: pelo papel ela "vira oportunidade, nao bloqueio", o que e coerente com nao ser gravavel, mas isso nao esta escrito em lugar nenhum.

## Custo estimado

Baixo, e a decisao e de quem detem a norma: ou a ferramenta passa a aceitar `substantivo` (e `maior` vira alias legado), ou o papel passa a dizer `maior`. Ha pareceres ja gravados com `maior`; renomear exige varrer `research/avaliacoes/` e decidir se migra ou aceita os dois.

## Critério de morte

Comparar `SEVERIDADES` em `research/ferramentas/revisao-critica.js` com a tabela §8 de `research/governanca/papeis/revisor-critico.md` e com `DESPERTAR.md` §5. Se os tres coincidirem, esta oportunidade morre como erro de leitura. Enquanto divergirem, o defeito e real e e do tipo que o proprio projeto nomeia `divergencia-nao-comparada`: norma contra codigo, e nada os comparava ate o primeiro exercicio real.

## Busca de duplicata

Buscado por `severidade`, `substantivo`, `maior` e `revisao-critica` na fila `OP-001..OP-057`. `OP-053` e `OP-057` sao roteadas ao mesmo papel mas tratam do REGISTRY, nao da ferramenta. Nenhuma registra a divergencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
