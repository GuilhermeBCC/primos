---
id: T-002
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-002
estado_operacional: cancelada
papel: montador-contexto
lab: LAB-CURVAS-ELIPTICAS-SCHOOF
criado_em: 2026-08-11T20:57:50.148Z
atualizado_em: 2026-08-12T22:28:07.632Z
---

# T-002 — Migrar a linhagem curvas_elipticas_schoof

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab curvas_elipticas_schoof: 13 marcados migrar=sim e 2 marcados talvez, estes ultimos dependendo de decisao do dono.

## Instrucoes

Contexto do lab: duas linhas com desfechos opostos: CM/Ressonador ativa e M2-EC retratada e reaberta sob outro nome.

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
