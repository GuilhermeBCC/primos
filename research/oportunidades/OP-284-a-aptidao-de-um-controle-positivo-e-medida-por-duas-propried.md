---
id: OP-284
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: T-064 / RC-T-064
papel_alvo: revisor-critico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-064/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-284 — a aptidao de um controle positivo e medida por duas propriedades (acusa, nao e constante) e falta a terceira, a TAXA: em T-064 o mutante val>=p-1 acusa 60.300 de 60.300 pares em p=2 (taxa 1,000) e passa nas duas

## Oportunidade

Um controle positivo hoje e julgado apto por duas propriedades — **acusa** divergencia e **nao e constante** — e existe uma terceira, do outro lado da faixa, que nenhuma tarefa desta linha reportou: a **taxa** de divergencia. Um contador que erra em TODO par prova tao pouco quanto um que nunca conta, porque o comparador so precisou estar aceso para detecta-lo, e as duas propriedades atuais nao separam esse caso.

## Por que vale

Medido em `T-064`, etapa `[2]` de `outbox/verificacao-kummer-estendida.py` e reproduzido de forma independente em `RC-T-064`: o mutante `if val >= p - 1` acusa **60.300 divergencias em 60.300 pares** em `p = 2` — taxa 1,000 — e passa nas duas propriedades atuais. O mutante escolhido, `val = rx + ry`, acusa 1.417.526 de 1.982.700 pares na faixa inteira em `p = 2` — taxa 0,715, ainda alta.

O que se perde ao nao registrar: a demonstracao de poder continua binaria (acusou / nao acusou) quando o que a torna forte e a taxa ser BAIXA. Com isso, o `passou` de `T-064` sustenta *"o laco nao tem erro grosseiro nesta faixa"* e nao *"o laco nao tem erro sutil nesta faixa"*, e as duas frases vem sendo lidas como a mesma. `T-083` mede o piso; esta oportunidade e sobre a NORMA que julga aptidao, que continua com duas propriedades.

## Custo estimado

Baixo para a norma (uma linha em `revisor-critico.md` secao 5 e no criterio de aceitacao do papel), moderado para calibrar o limiar: qual taxa e "baixa" depende do objeto, e `T-083` produz o primeiro numero.

## Critério de morte

A tarefa derivada falha se, aplicada retroativamente as tarefas desta linha (`T-062`, `T-064`), a terceira propriedade nao reclassificar nenhum controle ja aceito — isto e, se todo controle historicamente aprovado tambem passar por taxa. Nesse caso a propriedade e vacua na pratica e o resultado e essa medicao.

## Busca de duplicata

`OP-118` mede que um nulo entra como controle sem que ninguem meca o poder dele — anterior e mais amplo, mas nao nomeia taxa. `OP-164` mede que ninguem afere se o mutante e degenerado — e a segunda propriedade, ja incorporada. `OP-282` mede que o criterio de morte de `T-064` nomeia so uma das duas. Nenhuma trata da taxa. Proposta pelo executor de T-064 (proposta 2), aceita por `agente-2` e encaminhada aqui por `OP-150`.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em governança protegida.** O conserto declarado
pela própria oportunidade é "uma linha em `revisor-critico.md` secção 5 e no critério de
aceitação do papel" — `research/governanca/papeis/revisor-critico.md` é governança protegida,
exclusiva do dono (`research/governanca/protocolos/escalada-ao-dono.md` §1.1). A medição que
sustenta o achado (mutante `val >= p-1` acusa 60.300 de 60.300 pares em `p=2`, taxa 1,000,
passando nas duas propriedades correntes) está feita e reproduzida independentemente em
`RC-T-064`; falta calibrar o limiar de "taxa baixa", que a própria oportunidade diz depender
do primeiro número que `T-083` produzir — trabalho de outra tarefa, não deste lote — e editar
a norma do papel, que não é minha para editar.
