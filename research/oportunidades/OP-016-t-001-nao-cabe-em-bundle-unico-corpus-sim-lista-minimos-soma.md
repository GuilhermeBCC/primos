---
id: OP-016
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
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

**Encerrada em 2026-08-14, com a medição que faltava.**

A decomposição que esta oportunidade pedia **já foi feita**: `T-037`..`T-041`, cinco
lotes filhos de `T-001`, cada um nomeando `OP-016` no próprio título. O que nunca foi
medido é se cada lote de fato cabe — a oportunidade afirmava *"bem abaixo de 1 MB"* sem
número. Medido agora, com o núcleo do bundle incluído:

| lote | `sim` | corpo + `talvez` | lista | subtotal | + núcleo (299.590 B) | % do teto |
|---|--:|--:|--:|--:|--:|--:|
| `s1-provas` | 4 | 345.680 | 56.853 | 402.533 | 702.123 | 70% |
| `s2-auditoria` | 22 | 78.359 | 16.708 | 95.067 | 394.657 | 39% |
| `s3` | 70 | 199.304 | 46.322 | 245.626 | 545.216 | 55% |
| `s4` | 65 | 210.090 | 43.169 | 253.259 | 552.849 | 55% |
| `s5` | 45 | 506.334 | 36.713 | 543.047 | **842.637** | **84%** |

Os cinco somam os **206** documentos `migrar: sim` que a oportunidade contou. Todos cabem.

**Correção ao texto da oportunidade:** *"bem abaixo de 1 MB"* não descreve `s5`. Com o
núcleo de 33 arquivos (299.590 B) ele fica a **157.363 B** do teto — cabe, e é o lote a
vigiar. Um documento grande a mais no lab, ou dois arquivos a mais no núcleo, e `s5`
reencontra a parede que matou `T-001`.

**O estouro do desenho original piorou desde a medição:** `T-001` inteira soma hoje
**1.121.655 B** (a oportunidade mediu 1.051.945). `T-001` está `cancelada`, então o
número é só confirmação de que não havia como cumpri-la sem truncar — e truncar é
proibido pelo papel `montador-contexto` §5.
