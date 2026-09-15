---
id: OP-586
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-066 / RC-T-066
papel_alvo: revisor-critico
criado_em: 2026-09-03
atualizado_em: 2026-09-15
---

# OP-586 — parecer nao grava autor: RC-T-066 voltou com parecer_autor null e a entrega atribuiu a RC-T-066 o ator errado

## Oportunidade

24 dos 99 pareceres `aberta` nao tem o campo `ator:` no frontmatter — sao anteriores ao campo —,
e para esses a faixa 7 do despertar serve a ordem com `parecer_autor: null`, deixando sem lastro
a unica regra de `revisor-critico.md` §13 que depende do autor: *"voce pode fechar parecer que
voce mesmo escreveu"*.

**Correcao registrada no mesmo ato:** o titulo desta oportunidade e a primeira versao deste corpo
afirmavam que `revisao-critica.js` **nao grava** o autor. Isso e falso, e o proprio criterio de
morte que eu havia escrito disparou quando fui conferi-lo. `revisao-critica.js:201` grava
`ator: ${ator}` desde que o campo existe, e `despertar.js:762` o le (`autor: meta.ator || null`).
O defeito nao esta no codigo: esta no acervo anterior a ele. Deixo a afirmacao errada visivel em
vez de apaga-la, porque o titulo no nome do arquivo nao muda.

## Por que vale

Medido em 2026-09-03, na ordem de faixa 7 de `RC-T-066`, e sao dois efeitos:

1. **a ordem nao consegue avisar, para 24 pareceres vivos.** `RC-T-066` (criado 2026-08-20) nao
   tem `ator:`, entao a ordem veio com `parecer_autor: null` e eu tive de varrer `eventos/` a mao
   e ler prosa livre para descobrir quem assinou. O caminho de codigo funciona; o dado nao esta la;
2. **a prosa ja divergiu, e nada pegou.** Tres registros datados dizem que `RC-T-066` e de
   `agente-1` — evento 000008 (*"revisao critica de agente-1 aberta"*), evento 000009 e evento
   000017 (*"agente-1 (autor de RC-T-066 e executor r2)"*). Mas a §0 de
   `T-066/outbox/resultado.md`, escrita na rodada 2, atribui `RC-T-066` a `agente-3` — que foi
   quem **bloqueou** a tarefa no evento 000009 citando o parecer, nao quem o escreveu. Nenhuma
   validacao viu a divergencia porque, sem `ator:` no parecer, nao ha campo contra o qual conferir.

O que se perde ao nao fazer: nesses 24 casos a separacao no fechamento de parecer continua
apoiada em prosa de evento, que ja errou uma vez neste mesmo alvo. Um agente que tome a §0 do
resultado pela palavra conclui que `agente-3` escreveu o parecer, e a barra que deveria valer
contra `agente-1` passa a valer contra o ator errado.

## Custo estimado

Pequena, e ha duas rotas. **(i) backfill**: derivar o autor de cada um dos 24 a partir do evento
de transicao que abriu `em_revisao` na tarefa alvo, gravar `ator:` e deixar `null` onde o evento
nao permitir decidir. **(ii) tornar a ausencia visivel**: `despertar.js` ja tem a mensagem certa
para o caso ilegivel (`servido sem o nome do autor`, linha 746) e nao a emite quando o campo
simplesmente falta — dizer no `porque` da ordem que o autor e desconhecido, e que §13 nao pode ser
conferida, custa uma linha. A (ii) e mais barata e nao inventa dado; a (i) resolve de vez.
O que encareceria: tentar backfill automatico sem revisao humana dos casos ambiguos.

## Criterio de morte

Falha se a contagem nao se sustentar: se `grep -L '^ator:'` sobre os pareceres com
`estado: aberta` em `research/revisoes/` devolver 0 arquivos, o acervo ja esta completo e nao ha
o que consertar. Medido hoje: **24 de 99**.

## Busca de duplicata

Buscado `parecer_autor` e `ator` em `research/oportunidades/` e nos titulos abertos de
`--papel-alvo revisor-critico`. `OP-566` trata de pareceres que ninguem fecha (o volume), nao de
quem os assinou. Nenhuma duplicata encontrada.

## Decisão

### Tratamento explícito da ausência — 2026-09-15

Adotada a alternativa (ii) descrita no custo: a ordem de `servirParecerQueTrava`
agora antepõe `AUTOR DESCONHECIDO` quando falta o ator, declara que a condição
de autoria da §13 não pode ser conferida e exige reconciliar a proveniência antes
de invocar permissão para fechar parecer próprio. Também proíbe inferir autoria
da pessoa que citou o parecer ou bloqueou a tarefa, distinção que originou o caso.

`node --test --test-name-pattern 'Z-045: parecer que trava' research/testes/operacao.test.js`
passou sem skips: a fixture com autor conhecido não recebe o aviso; removido o
campo, a ordem mantém `parecer_autor: null` e publica o impedimento na justificativa.
Não foi feito backfill, não se afirma que a contagem histórica de autores ausentes
zerou e não foi corrigida a atribuição histórica na outbox de T-066. O encerramento
é pelo tratamento explícito previsto em (ii), não por reconstrução dessa autoria.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
