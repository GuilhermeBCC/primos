---
id: OP-017
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: T-002
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-017 — preparar-linhagem.js escreve fora de outbox, e nenhum papel do fluxo tem autoridade para roda-lo

## Oportunidade

`research/ferramentas/preparar-linhagem.js` — a `Ferramenta` que `T-002` (e igualmente
`T-003`..`T-007`, todas "Migrar a linhagem X") manda executar — escreve direto em
`research/linhagens/<prefixo>/` e faz `fs.writeFileSync` em `research/migracao/propriedade.md`
(função `registrarPropriedade`, linha 142-154), sem nenhuma flag para redirecionar a saída;
e `research/governanca/papeis/agente-cientifico.md` §10 proíbe, sem exceção, "escrever fora
da `outbox/`" — reforçado em código: `montar-contexto.js#validateOutboxWrite` resolve
**toda** escrita de saída para dentro de `<tarefa>/outbox/`, não importa o que o manifesto
declare. Nenhum dos 7 papéis em `research/governanca/papeis/` (`agente-cientifico`,
`curador`, `diretor`, `montador-contexto`, `planejador`, `revisor-critico`,
`revisor-integrador`) concede autoridade para escrever fora da própria `outbox/` numa
localização como `research/linhagens/` ou `research/migracao/propriedade.md` — só
`revisor-integrador` toca superfície canônica, e o papel dele fala de integrar **claims**
(rigor R0-R4, `AGENTS.md` §2.5), não de fase `preparada`/`propriedade.md`. A própria
ferramenta atribui seu histórico ao papel `"arquiteto"` (hardcoded na linha 133 de
`preparar-linhagem.js`), que não é um dos 7 papéis do fluxo — é a atribuição usada quando o
dono roda ferramentas de governança diretamente (ver `research/governanca/papeis/*.log.md`,
toda entrada de edição de norma tem `papel: arquiteto`). As três linhagens já preparadas
antes desta rodada (`CTB`, `IPR`, `PSQ-*`, em `research/migracao/propriedade.md`) foram
feitas assim: `research/linhagens/ctb/CTB-N-001.log.md` registra
`papel: arquiteto | origem: piloto de migracao da linhagem CTB, 05/ago` — fora do fluxo de
tarefas (que só passou a existir com `T-001` em 11/ago). Nenhuma linhagem foi preparada até
hoje **por dentro** do fluxo `T-NNN`/outbox. Se um `agente-cientifico` aceitar `T-002` como
está e rodar a ferramenta como a tarefa manda, ele viola o próprio `Nunca` do seu papel; se
recusar, a tarefa devolve sem produzir nada — e as duas saídas gastam uma rodada de tentativa
científica sem que o defeito estrutural apareça registrado em lugar nenhum, exatamente o
padrão que o §5.5 do `DESPERTAR.md` pede para não deixar dois agentes repetirem.

## Por que vale

`T-002`..`T-007` — seis tarefas inteiras de migração de linhagem — ficam presas do mesmo
jeito que `T-001` ficou presa em `montando_contexto` por estouro de contexto (`OP-016`), só
que aqui o limite não é de bytes, é de autoridade, e não desaparece decompondo por arquivo
menor: qualquer tamanho de lote bate na mesma parede, porque a ferramenta em si escreve fora
de qualquer outbox possível. Sem resolver isto uma vez, cada uma das seis tarefas (e
qualquer `T-NNN` futura de linhagem) vai gastar uma rodada de `montador-contexto` chegando à
mesma conclusão, ou pior, um `agente-cientifico` vai rodar a ferramenta contra a árvore viva
do repositório sob um papel que proíbe exatamente isso, produzindo uma integração sem quórum
de dois atores (a condição 3 de `AGENTS.md` §2.5, que o ciclo de tarefa existe para
garantir).

## Custo estimado

Médio. Duas rotas plausíveis, e a escolha é de quem tem autoridade normativa (não deste
papel): (a) dar a `preparar-linhagem.js` uma flag `--destino <dir>` / `--propriedade <path>`
que aponta para dentro da `outbox/` da tarefa, e mover a escrita real em
`research/migracao/propriedade.md` para o `revisor-integrador` (que já é o único papel que
toca superfície canônica) como parte da promoção da entrega — ou (b) declarar
explicitamente que "Migrar a linhagem" é trabalho de `arquiteto`/dono fora do fluxo `T-NNN`,
e cancelar `T-002`..`T-007` como mal-formadas para o fluxo de agentes, do mesmo jeito que
`T-001` foi cancelada por `OP-016`. Qualquer uma das duas resolve as seis tarefas de uma vez.

## Busca de duplicata

Busquei `preparar-linhagem` e `outbox` juntos, e `arquiteto`, em todo `research/oportunidades/*.md`
(exceto `_templates`): nenhuma ocorrência antes desta. `OP-016` (a única oportunidade que
toca `T-001`/linhagem) trata exclusivamente do estouro de bytes do bundle único, não deste
conflito de autoridade de escrita — são achados independentes sobre a mesma família de
tarefas. Nenhuma duplicata encontrada.

## Decisão

**Decidida pelo dono em 2026-08-12: rota (a) — a migração entra no fluxo.**

`preparar-linhagem.js` foi partida em dois atos. O executor prepara com `--destino`
apontando para dentro da própria `outbox/`, e deixa lá um `propriedade-pendente.md`, que é o
pedido de integração e não a tabela. O `revisor-integrador` aplica com
`preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <ele>` — único papel que toca
superfície canônica.

A rota (b) — declarar a migração trabalho de arquiteto, fora do fluxo — foi recusada.

O segundo ato não é um `mv`: ele **reverifica a procedência antes de mover**. Cada documento
preparado declara a origem legada e o digest dela, e a origem é lida de novo no momento da
integração. Se divergir, o legado mudou depois da preparação e a integração para. É a
condição 1 da lista do integrador (procedência e hashes) aplicada a um lote que ele não
produziu — e é o que faz a rota (a) valer o custo em vez de ser burocracia.

Nada se move até o lote inteiro passar. `research/governanca/papeis/revisor-integrador.md`
§1-bis registra o dever.
