---
id: OP-016
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-001
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-016 — T-001 nao cabe em bundle unico: corpus sim+lista minimos somam 1.051.945 bytes contra limite de 1.000.000

## Oportunidade

T-001 (migrar a linhagem `sato_tate_vertical_cliques`) pede um bundle de montagem que, mesmo
no subconjunto mínimo (206 documentos `migrar: sim`, 919.226 bytes de corpo, mais a lista
`--lista` que `preparar-linhagem.js` exige como argumento, 132.719 bytes), soma 1.051.945
bytes — acima do `DEFAULT_MAX_BYTES` de 1.000.000 configurado em
`research/ferramentas/montar-contexto.js`. Três atores distintos (agente-1, agente-2,
agente-3), em três rodadas separadas, mediram o mesmo número de forma independente e
confirmaram: a tarefa como está formulada não cabe num bundle único sem truncar, e
truncar é proibido pelo papel `montador-contexto` §5.

## Por que vale

Sem decompor, T-001 fica presa em `montando_contexto` para sempre: todo `montador-contexto`
que a pegar mede o mesmo estouro e bloqueia de novo, e o `diretor` só é chamado depois que
o teto de rodadas-sem-progresso do despertar dispara — o que já consumiu três rodadas
inteiras (agente-1, agente-2, agente-3) sem produzir nenhum bundle. Decompor por
arquivo-fonte do inventário (a tabela já está calculada no bloqueio de agente-1) resolve o
estouro sem alterar o objetivo da tarefa: cada lote fica bem abaixo de 1 MB mesmo somando
corpo `sim` completo, `talvez` completo e a sobrecarga do bundle.

## Custo estimado

Baixo: a divisão já existe nos próprios arquivos de inventário
(`research/migracao/inventario-bruto/sato-{s1-provas,s2-auditoria,s3,s4,s5}.jsonl`), nenhuma
prova é cortada ao meio, e a tabela de bytes por lote já foi calculada em
`research/tarefas/T-001/bundle/BLOQUEIO-MONTAGEM.md` §4. O trabalho do diretor é criar as
tarefas filhas, não recalcular os números.

## Busca de duplicata

Busquei `sato_tate_vertical_cliques` / `sato-s1` / `sato-s2` em `tarefa.md` de toda
`research/tarefas/*` (repetindo a busca de agente-3): única ocorrência é a própria T-001.
Busquei `sato` em `research/oportunidades/*.md`: nenhuma oportunidade prévia sobre esta
linhagem. Nenhuma duplicata encontrada.

## Decisão

Aceita pelo diretor (agente-3) em 2026-08-12: decompor T-001 em tarefas por arquivo-fonte
do inventário (ver tarefas T-002..T-006 criadas nesta rodada). T-001 cancelada, filhas a
substituem.
