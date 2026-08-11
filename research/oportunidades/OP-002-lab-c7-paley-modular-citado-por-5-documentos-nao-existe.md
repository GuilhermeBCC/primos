---
id: OP-002
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: inventario sato_tate, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-08-11
---

# OP-002 — lab c7_paley_modular citado por 5 documentos nao existe

## Oportunidade

`labs_archive/c7_paley_modular` — o lab onde a retratação `R-13` foi estabelecida — **não
existe em lugar nenhum do projeto**, mas continua sendo citado por 5 documentos.

## Por que vale

Verificado em 10/ago: busca por qualquer diretório com `c7_paley` retorna vazio. Citam a
pasta:

- `brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md` — a própria proposta de
  retratação;
- `labs/sato_tate_vertical_cliques/LOG.md` e `.../exploratorio_c6/LOG.md`;
- `labs/inevitabilidade_estrutural_primos_ramsey/LOG.md`;
- `labs/langlands_geometric_bridge/LOG_PESQUISA.md`.

**Nada foi perdido:** o artefato que sustenta `R-13` sobreviveu noutro caminho —
`labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py`, 24 KB,
verificado como existente. O que quebrou é a **rota**: quem seguir a referência para
auditar a retratação mais consequente do projeto não chega a lugar nenhum.

Agrava que `R-13` é o padrão-ouro de retratação do projeto — tem fórmula, datas, causa,
artefato regenerável, contra-auditoria em BigInt e verificação em `p` composto. Uma
referência morta na cadeia enfraquece justamente o caso mais bem documentado.

## Custo estimado

Baixo. Ou os 5 documentos passam a apontar para o caminho real, ou registra-se num só lugar
que o lab foi absorvido por `sato_tate_vertical_cliques` e as citações viram históricas.
A segunda opção é preferível: reescrever LOG datado contraria a regra de clarificar registro
histórico com nota em vez de reescrevê-lo.

## Busca de duplicata

Buscado por `c7_paley` em `research/`: nenhuma ocorrência, nenhuma oportunidade anterior
sobre o tema. `OP-001` trata de vocabulário legado, assunto distinto.

## Decisão

**Resolvida em 2026-08-11**, por instrução do dono, pela via que não toca no legado.

Criado [[research/migracao/EQUIVALENCIAS-DE-CAMINHO.md]], que liga a referência morta
`labs_archive/c7_paley_modular/` ao caminho vivo onde o material foi absorvido, e nomeia o
artefato que sustenta `R-13`.

Os 5 documentos legados **não foram editados**: registro datado se clarifica com nota, não
se reescreve. Quem lê a partir da camada nova encontra a rota; o original permanece como
foi escrito.
