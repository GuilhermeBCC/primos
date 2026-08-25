---
id: OP-380
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-086
papel_alvo: revisor-critico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-380 — duas revisoes criticas distintas do mesmo alvo compartilham id RC-T-086 (atores codex-root e agente-1, severidades menor e maior, ambas aberta): revisao-critica.js nao unifica o id por alvo, e citar 'RC-T-086' nao identifica qual parecer

## Oportunidade

`revisao-critica.js criar --alvo <T-NNN>` deriva o campo `id` do **alvo** e nao do parecer,
entao dois pareceres distintos do mesmo alvo nascem com o mesmo `id`, e a citacao `RC-T-NNN`
deixa de identificar qual dos dois.

## Por que vale

Medido em `research/revisoes/`, `grep -n "^id:|^ator:|^severidade:|^estado:" RC-T-086*.md`:

| arquivo | `id` | `ator` | `severidade` | `estado` |
|---|---|---|---|---|
| `RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md` | `RC-T-086` | `codex-root` | `menor` | `aberta` |
| `RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md` | `RC-T-086` | `agente-1` | `maior` | `aberta` |

Dois atores, duas severidades diferentes, dois vereditos materialmente distintos, um unico
`id`. O nome do arquivo distingue; o campo `id` nao.

O dano e de citacao, e ja esta no repositorio. `eventos/000009` de `T-086` justifica a
transicao para `em_conformidade` com *"Parecer de merito RC-T-086 emitido"* — e `RC-T-086`
nomeia dois documentos que discordam entre si sobre a severidade. Um leitor que siga a
citacao nao consegue decidir qual parecer sustentou a transicao sem abrir os dois e comparar
`ator` contra o `ator` do evento. Toda referencia futura a `RC-T-086` herda a mesma
ambiguidade, e a mesma anatomia atinge qualquer alvo que receba um segundo parecer — inclusive
o caso normal de devolucao seguida de reparecer.

O que se perde ao nao fazer: o `id` deixa de ser identificador e vira rotulo de alvo, e
`melhoria-continua` perde a capacidade de contar pareceres por alvo sem desambiguar por nome
de arquivo.

### Mecanismo, lido no fonte

`research/ferramentas/revisao-critica.js:154` monta o identificador como
`const id = ` + "`RC-${alvo}`" + `` — derivado **so** do alvo. A unica guarda contra colisao esta
duas linhas abaixo, em `:156`: `if (fs.existsSync(destino)) throw` — e `destino` e
`${id}-${slug(titulo)}.md`. Ou seja: a colisao so e detectada quando o **titulo** tambem
coincide. Dois pareceres do mesmo alvo com titulos diferentes produzem nomes de arquivo
diferentes, passam pela guarda sem erro, e nascem com `id` identico. Nao e caso de borda: e o
caminho normal de toda devolucao seguida de reparecer.

O `validar.js` confirma a colisao por conta propria, e por isso `npm run research:preflight`
esta vermelho neste momento:

```
- research/revisoes/RC-T-086-as-13-320-...md: id duplicado com research/revisoes/RC-T-086-a-etapa-6-...md
```

### Segunda metade, causa distinta: parecer sem historico companheiro

O mesmo preflight acusa, no mesmo arquivo:

```
- research/revisoes/RC-T-086-as-13-320-...md: sem historico companheiro 'RC-T-086-as-13-320-...log.md'
```

A causa **nao** e a mesma. `revisao-critica.js criar` nao cria o historico no mesmo ato: em
`:211` ele apenas **imprime um lembrete** — `preencha o parecer e crie o historico: node
research/ferramentas/historico.js criar ...` — e retorna 0. O parecer de `codex-root` tem o
`.log.md`; o de `agente-1` nao tem. Um lembrete impresso e a diferenca entre os dois.

Esta e a anatomia exata de `OP-134` (`criar` imprime lembrete e nao regenera a projecao) em
outra ferramenta da mesma familia: o passo obrigatorio fica a cargo da memoria de quem roda, e
falha em silencio ate o preflight. Vale conferir se as duas se resolvem pelo mesmo conserto —
`criar` fazendo o que o lembrete manda, em vez de pedir.

## Custo estimado

Baixo. Sufixar o `id` por ordem de criacao dentro do alvo (`RC-T-086-1`, `RC-T-086-2`), ou
derivar o `id` do mesmo slug que ja nomeia o arquivo. A migracao dos pareceres existentes e o
que a torna menos que trivial: `id` ja citado em eventos nao pode ser reescrito sem quebrar a
citacao, entao a correcao provavelmente so vale dali para a frente.

## Criterio de morte

Falha se, varridas todas as revisoes em `research/revisoes/`, nenhum outro alvo alem de
`T-086` tiver dois ou mais pareceres com `id` identico; nesse caso o achado e caso isolado de
uma rodada com dois criticos concorrentes, o resultado e a contagem de alvos com `id`
repetido, e a correcao nao se justifica.

## Busca de duplicata

Buscado por `id` repetido em `research/revisoes/` e pelas oportunidades abertas que citam
`revisao-critica.js`. `OP-379`, aberta nesta mesma rodada, tem o mesmo alvo mas causa
distinta — la o defeito e severidade sem corpo, aqui e identificador sem unicidade, e
consertar uma nao conserta a outra. `OP-134` (`criar` imprime lembrete e nao regenera a
projecao) e do mesmo grupo de ferramentas mas mede a projecao da fila, nao o `id`.

## Decisão

Encerrada em 2026-08-25. `revisao-critica.js criar` preserva o ID historico da primeira
rodada (`RC-<alvo>`) e numera os pareceres seguintes como `-r2`, `-r3` etc. O mesmo ato
agora cria o historico companheiro; se essa segunda escrita falha, o parecer parcial e
desfeito. A regressao cria dois pareceres do mesmo alvo, confere IDs distintos e os dois
ledgers.
