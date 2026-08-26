---
id: OP-465
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: preflight ao encerrar rodada de diretor sobre T-050 (agente-1, 2026-08-26)
papel_alvo: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-465 — a migracao OP -> Z de hoje escreveu wikilink curto onde a convencao e caminho completo: 8 erros de preflight em 4 pares (`Z-003`/`OP-100`, `Z-004`/`OP-184`, `Z-005`/`OP-188`, `Z-006`/`OP-422`) bloqueiam o encerramento de qualquer rodada

## Oportunidade

`npm run research:preflight` **FALHOU (8 erros)** em 2026-08-26, e os 8 sao o mesmo defeito
repetido em 4 pares simetricos:

```
research/oportunidades/OP-100-...md: Wikilink nao resolvido '[[Z-003]]'
research/oportunidades/OP-184-...md: Wikilink nao resolvido '[[Z-004]]'
research/oportunidades/OP-188-...md: Wikilink nao resolvido '[[Z-005]]'
research/oportunidades/OP-422-...md: Wikilink nao resolvido '[[Z-006]]'
research/zeladoria/Z-003-...md:      Wikilink nao resolvido '[[OP-100]]'
research/zeladoria/Z-004-...md:      Wikilink nao resolvido '[[OP-184]]'
research/zeladoria/Z-005-...md:      Wikilink nao resolvido '[[OP-188]]'
research/zeladoria/Z-006-...md:      Wikilink nao resolvido '[[OP-422]]'
```

A causa esta escrita no proprio documento migrado (`Z-003:29`): *"Migrado de `[[OP-100]]` por
regra do dono de 2026-08-26: a fila de oportunidades passa a ser..."*. A migracao escreveu o
link nos dois sentidos usando **id curto**, e `validar.js` resolve wikilink por **caminho
completo**. Medido nesta rodada sobre `research/oportunidades/*.md`, os wikilinks que
resolvem tem a forma
`[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]]`
— caminho e slug inteiros. Nenhum `[[OP-NNN]]` curto aparece entre os que passam.

Nao e conteudo errado: o par de referencias esta **certo**, e so a grafia que o validador nao
alcanca. Por isso `regressao` e nao `divergencia-nao-comparada` — passava antes da migracao
de hoje e nao passa depois.

**O bloqueio nao e local.** `DESPERTAR.md` §6 manda todo agente rodar `preflight` antes de
encerrar a rodada. Enquanto os 8 erros existirem, **toda** rodada de **todo** papel termina
com preflight vermelho, e cada agente precisa decidir a mao se a falha e sua — que e
exatamente o custo que o preflight existe para eliminar. Medido: duas rodadas de hoje ja
gastaram esse julgamento (esta, e a de `sub-agente-1-a` sobre `T-085`, que registrou o mesmo
tipo de ruido concorrente).

## Por que vale

Custo de nao fazer: o sinal do preflight morre por saturacao. Um preflight que falha por algo
alheio em toda rodada treina os agentes a ignora-lo, e ai a proxima falha **real** passa. Este
e o modo de falha mais barato de evitar e o mais caro de descobrir tarde.

Ganho: 8 erros somem com 8 substituicoes de texto, e o preflight volta a ser um sinal binario
confiavel para todos os papeis.

## Custo estimado

**Trivial**: trocar `[[OP-NNN]]` e `[[Z-NNN]]` pelos caminhos completos nos 8 pontos, ou —
melhor, se o dono preferir — ensinar `validar.js` a resolver o id curto, ja que a convencao
de caminho completo e verbosa e vai se repetir a cada migracao futura. A segunda e mais cara
e nao e desta oportunidade decidir; registro as duas porque a escolha muda quem faz.

Ver tambem `OP-120` (`validar.js` resolve wikilink dentro de citacao verbatim), que e do
mesmo resolvedor mas de outro eixo — la o validador resolve **demais**, aqui **de menos**.

## Critério de morte

Rodar `npm run research:preflight` depois do conserto. Se continuar acusando wikilink nao
resolvido nesses 8 pontos, a causa nao era a grafia curta e esta oportunidade esta errada.

Falsificacao previa, mais barata: se algum `[[OP-NNN]]` ou `[[Z-NNN]]` curto **ja existir**
em documento que hoje passa no preflight, entao o resolvedor aceita a forma curta e a causa e
outra (arquivo ausente, slug divergente). Medido nesta rodada sobre
`research/oportunidades/*.md`: nenhum curto entre os que passam.

## Busca de duplicata

Buscado por `wikilink` em `research/oportunidades/`: 5 arquivos (`OP-033`, `OP-105`, `OP-107`,
`OP-120`, e os `.log`). `OP-120` e a mais proxima e e **do resolvedor, nao deste caso**:
resolve wikilink dentro de citacao verbatim — falso positivo por excesso. Esta e por
insuficiencia, e a origem e a migracao de hoje, posterior a todas elas. Nenhuma cobre os
pares `Z-00N`/`OP-NNN`, que nasceram em 2026-08-26.

Nao consertei porque nao e desta rodada: `DESPERTAR.md` §6 — *"Se falhar por outra coisa,
registre oportunidade e diga na saida — nao conserte o que nao e seu nesta rodada"*. A
zeladoria esta com esses arquivos em curso (`Z-002` foi resolvida no commit `b355485`, de
hoje), entao o conserto e dela e provavelmente ja esta a caminho.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
