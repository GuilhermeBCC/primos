---
id: OP-731
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-144
papel_alvo: diretor
criado_em: 2026-09-14
atualizado_em: 2026-09-23
---

# OP-731 — outbox/codigo de agente-cientifico nao aceita .md, e artefato recuperavel .md fica sem onde publicar bytes verificados (3 casos em T-144)

## Oportunidade

Dois portões diferentes, mesmo efeito: artefato recuperado (não autoral) que devia ser
publicado byte a byte em `outbox/codigo/` não tem como, mesmo passando por verificação de rota
dupla completa. **(A)** o `manifesto.md` de bundle do papel `agente-cientifico` autoriza
`codigo/` só para `*.cpp`, `*.js`, `*.py`, `*.sh` — `.md` não entra. **(B)** para o que entra
por extensão, `tarefas.js` (`validateDeliveryReady`, `CODIGO_SEM_INTERFACE`, `OP-482`) recusa
todo `.js` sob `outbox/codigo/` que não exporte `module.exports`/`exports.X` sob
`if (require.main === module)` — uma convenção que só faz sentido para script **autoral**,
escrito pela tarefa para ser reusado pela próxima; script legado recuperado do git nunca teve
essa convenção, e reescrevê-lo para adquiri-la destrói o byte que a rota dupla acabou de
certificar.

## Por que vale

Medido em `T-144`: dos 39 arquivos recuperáveis do git, verificados por rota dupla (zero
divergências, zero `\r`), **10 não têm onde publicar os bytes** — 3 por (A) (`.md`:
`TEOREMA_COMPLETUDE.md`, citado por 6 claims sustentados; `CONJECTURA_REPULSAO_FORMAL.md`;
`ANALISE_TEORICA_SOMA_M1.md`) e 7 por (B) (`.js`: `deep_generic.js`, `pattern_search.js`,
`dimensional_law.js`, `clique_poly_update.js`, `complexity_analysis.js`,
`e2e_excess_multiscale.js`, `e2d_excess_huge_primes.js` — todos recusados por
`CODIGO_SEM_INTERFACE` ao tentar `resultado_entregue`). Nos dois casos a lacuna é do
**container** da entrega ou de um portão pensado para outro objeto, não da verificação: os 10
têm o mesmo rigor que os 29 publicados. `AGENTS.md` §2.5 condição 1 pede o artefato
regenerável, e `T-173` já pagou o custo de publicar em vez de só declarar ausência de gerador
para código — este achado mostra que "publicar" nem sempre tem porta, mesmo quando o executor
já fez o trabalho de verificar. Sem o conserto, toda tarefa futura de restauração de artefato
legado (não só código) repete os dois furos.

## Custo estimado

Baixo nos dois. **(A)**: mudar `manifesto.md` (template/gerador do papel `agente-cientifico`)
para aceitar `codigo/*.md`, ou um padrão irmão (`documentos/*.md`) que não colida com o sentido
de "código" da pasta. **(B)**: dar a `CODIGO_SEM_INTERFACE` uma segunda porta — por exemplo um
subdiretório declarado (`codigo/legado/*.js`, ou uma allowlist explícita por nome) onde o
portão de interface não se aplica, porque o artefato é citado como recuperado-do-histórico, não
como gerador desta entrega. Nenhum dos dois exige mudar `montar-contexto.js` nem a extração.

## Critério de morte

A tarefa derivada falha se, depois do conserto, um bundle recém-montado ou uma transição para
`resultado_entregue` ainda recusar publicação byte a byte de pelo menos um dos 10 casos de
`T-144` pela mesma razão hoje registrada (extensão fora da allowlist, ou `.js` sem interface
autoral), testado com o arquivo real.

## Busca de duplicata

Busquei `outbox/codigo` e `allowlist` em `research/governanca/papeis/agente-cientifico.md` (o
próprio papel, no bundle de `T-144`) e no `manifesto.md` do bundle: a lista de extensões
aparece só nesses dois lugares, ambos com o mesmo conjunto `cpp|js|py|sh`. Não abri as
oportunidades já registradas do repositório em busca de duplicata — fora do bundle, e portanto
fora do que esta etapa autoriza a olhar.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É vizinha de `OP-716` (tarefa `T-194`, isenção de `CODIGO_SEM_INTERFACE` por byte já entregue). O ramo (B) desta, `.js` recuperado e não autoral barrado por falta de interface, pode ser resolvido pelo mesmo mecanismo ou precisar de isenção por origem. A tarefa derivada deve esperar `T-194` para não mexer no mesmo portão em paralelo.

Seis perguntas: (1) vivo pela leitura: 10 casos em `T-144`; (2) morte observável com os arquivos reais; (3) casos existem; (4) sem duplicata, vizinha de `OP-716`; (5) dois portões nomeados; (6) cabe depois de `T-194`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
