---
id: T-001
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-001
estado_operacional: montando_contexto
papel: montador-contexto
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-08-11T20:57:50.063Z
atualizado_em: 2026-08-12T05:10:34.102Z
---

# T-001 — Migrar a linhagem sato_tate_vertical_cliques

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab sato_tate_vertical_cliques: 206 marcados migrar=sim e 109 marcados talvez, estes ultimos dependendo de decisao do dono.

## Instrucoes

Contexto do lab: linhagem com o R3 retratado (R-13); separar o que caiu do que sobreviveu e o principal risco.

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
