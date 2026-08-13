---
id: T-003
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-003
estado_operacional: cancelada
papel: montador-contexto
lab: LAB-INFORMACAO-CRIVO-GAPS
criado_em: 2026-08-11T20:57:50.232Z
atualizado_em: 2026-08-12T22:28:07.671Z
---

# T-003 — Migrar a linhagem informacao_crivo_gaps

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab informacao_crivo_gaps: 8 marcados migrar=sim e 2 marcados talvez, estes ultimos dependendo de decisao do dono.

## Instrucoes

Contexto do lab: linha parada em aberto: B-006 despachado, nota N-006 inexistente, nenhuma proposta formal.

Entradas: research/migracao/inventario-bruto/ (classificacao por arquivo);
research/migracao/MAPEAMENTO-LEGADO.md (de-para portugues->canonico, 54% do corpus nao converte por rotulo).

Saidas: documentos em research/linhagens/<prefixo>/ e linhas em research/migracao/propriedade.md na fase 'preparada'.

Ferramenta: node research/ferramentas/preparar-linhagem.js --prefixo <PFX> --lista <jsonl>.

Criterios de aceitacao: corpo verbatim (dest.endsWith(orig)) conferido arquivo a arquivo;
digest SHA-256 da origem registrado e conferido; nenhum ID historico renumerado;
NENHUM campo epistemologico atribuido no front matter (a preparacao transcreve, nao atribui);
nenhuma escrita em obsidian/; auditoria registrada em research/migracao/auditorias/.

Nao avancar para 'validada' sem auditoria de fidelidade registrada.
Nao avancar para 'migrada': exige classificacao canonica por revisor e decisao do dono.
