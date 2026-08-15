---
id: OP-084
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: revisao adversarial do pulso, 2026-08-15
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-084 — createHistory grava data undefined em propriedade.log.md quando o chamador nao passa data

## Oportunidade

`research/migracao/propriedade.log.md` tem 6 entradas (linhas 18-23) com a coluna `data`
igual à string literal `"undefined"`: os chamadores (`recertificar.js` e
`preparar-linhagem.js`, por `git blame`) invocam `createHistory`/`appendHistory` sem passar
a data, e nada valida a coluna na escrita — escritor e schema do histórico divergem e
nenhuma checagem os compara.

## Por que vale

Entrada de histórico sem data não pertence a período nenhum: o pulso da pesquisa mediu "3
lotes" no período quando o log tinha pelo menos 9 (a retrospectiva de 2026-08-15 publicou
o número errado até o conserto do leitor, que agora conta as ilegíveis à parte). O leitor
foi consertado; o **escritor** continua produzindo entradas sem data a cada nova
integração, e o histórico é append-only — cada uma é permanente.

## Custo estimado

Pequeno: nos chamadores, passar `dataLocal()` (ou o `createHistory` assumir esse default e
recusar valor não-data). As 6 entradas existentes não se reescrevem (append-only): se
precisarem de data, é entrada nova de correção referenciando as anteriores.

## Critério de morte

Executar o fluxo que grava em `propriedade.log.md` (ex.: `preparar-linhagem.js aplicar`) e
a entrada nova sair sem data válida `YYYY-MM-DD` — ou o validador continuar aceitando
`"undefined"` na coluna `data` de qualquer `*.log.md`.

## Busca de duplicata

Buscado "undefined", "data", "historico" em `research/oportunidades/`: nenhuma OP trata da
coluna `data` dos históricos. OP-052/OP-054/OP-055 tratam do leitor (retrospectiva/pulso),
não do escritor.

## Decisão

**Encerrada em 2026-08-15 junto de `OP-069`, que era a mesma causa vista de outro
chamador.** `createHistory` gravava `undefined` em `propriedade.log.md` porque o parâmetro
`data` não tinha padrão; agora tem. Registrada separadamente em vez de apagada porque as
duas mediram chamadores diferentes e ambas estavam certas.

Alcance medido: **48 arquivos** `.log.md` do acervo carregam `| undefined |`, e ficam como
estão — o ledger é append-only, e reescrever data histórica seria inventar quando algo
aconteceu.
