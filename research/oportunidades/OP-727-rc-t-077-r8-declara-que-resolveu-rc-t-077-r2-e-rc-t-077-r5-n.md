---
id: OP-727
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077, rodada de sub-agente-1-am (revisor-critico, em_revisao), 2026-09-11
papel_alvo: revisor-integrador
criado_em: 2026-09-11
atualizado_em: 2026-12-10
---

# OP-727 — RC-T-077-r8 declara que resolveu RC-T-077-r2 e RC-T-077-r5 na propria rodada, e os dois seguem estado aberta no disco, sem entrada de resolucao no historico .log.md: o revisao-critica.js resolver nao foi executado, e quem ler a lista de pareceres abertos de T-077 pelo corpo de r8 contara dois a menos

## Oportunidade

O corpo de `RC-T-077-r8` (secao "O que segue vivo dos pareceres anteriores") afirma sobre
`RC-T-077-r2` e `RC-T-077-r5`: *"resolvi os dois nesta rodada, com o motivo de cada um no
proprio parecer"*. No disco, em 2026-09-11, os dois seguem `estado: aberta`,
`atualizado_em` igual a `criado_em`, e os historicos `.log.md` de cada um tem so as entradas de
criacao e de preenchimento do corpo — nenhuma de `revisao-critica.js resolver`. A afirmacao de
estado no corpo do parecer e o estado gravado divergem, e nada os compara.

Medido com: `grep -E "^(estado|ator|severidade):" research/revisoes/RC-T-077-*.md` e
`tail -n +15` dos dois `.log.md`.

## Por que vale

Quem julga o rito de `T-077` (agora em `em_conformidade`) decide sobre os pareceres abertos. Se
ler pelo corpo de r8, conta **tres** abertos (r3, r7, r8); pelo disco sao **cinco** (r2, r3, r5,
r7, r8). Dos dois lados o erro custa: fechar pelo corpo tira dois pareceres `maior` da conta sem
ato registrado, e deixar como esta mantem aberto um achado que o ultimo critico diz ter caido.
O mecanismo e geral: um parecer pode narrar um ato de estado que nao aconteceu, e nenhuma
ferramenta cruza a narrativa com o frontmatter.

## Custo estimado

Baixo para o caso: um `revisor-critico` distinto do executor confere os achados de r2 e r5
contra `outbox/resultado.md@sha256 6b3117f5…` e roda `resolver` ou deixa aberto, com motivo. Para
o mecanismo, uma conferencia em `revisao-critica.js conferir` ou no preflight que procure no corpo
de um parecer "resolvi"/"retirei" + id de parecer e compare com o `estado` do alvo seria da ordem
de dezenas de linhas.

## Critério de morte

Morre se `RC-T-077-r2` ou `RC-T-077-r5` tiverem sido resolvidos por outro caminho que grava
estado fora do frontmatter e do `.log.md` (ou seja, se `revisao-critica.js` tiver uma forma de
resolucao que eu nao li), ou se o texto de r8 for lido como intencao e nao como ato — nesse caso
a divergencia e de redacao e o conserto e so a errata no parecer.

## Busca de duplicata

`Grep` em `research/oportunidades/` por `RC-T-077-r8`, `resolvi os dois` e
`parecer (declara|afirma) (ter )?resolvid`: nada. As que tratam de pareceres de `T-077`
(`OP-653`, `OP-686`, `OP-708`) medem o conteudo da entrega, nao o estado dos pareceres.
`OP-586` (parecer nao grava autor) e vizinha na classe, mas trata de outro campo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O caso é um ato de `revisor-critico`: conferir `RC-T-077-r2` e `RC-T-077-r5` (ambos `estado: aberta`, `severidade: maior`, por `grep`) contra a entrega viva de `T-077` e rodar `revisao-critica.js resolver` com motivo, ou deixá-los abertos. Isso cabe no próximo julgamento de mérito da reentrega de `T-077` (bloqueada). O mecanismo (conferir corpo contra estado) é da família de `OP-619`, que ficou `aceita` nesta rodada. **Não criar tarefa derivada enquanto `T-077` estiver viva.**

Seis perguntas: (1) vivo pela leitura: `grep -E "^(estado|ator|severidade):"` citado na OP; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
