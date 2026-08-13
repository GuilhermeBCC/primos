---
id: T-020
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-020
estado_operacional: cancelada
papel: montador-contexto
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-08-12T13:55:28.561Z
atualizado_em: 2026-08-12T22:28:08.824Z
---

# T-020 — Migrar sato_tate_vertical_cliques - lote s5 (filha de T-001, OP-016)

## Objetivo

Preparar para a fase preparada os documentos do lote sato-s5.jsonl da linhagem sato_tate_vertical_cliques: 45 marcados migrar=sim e 12 marcados talvez, estes ultimos dependendo de decisao do dono.

## Instrucoes

T-001 (mesmo objetivo, linhagem inteira) mediu que o bundle minimo excede 1.000.000 bytes (OP-016) e foi bloqueada e cancelada; esta tarefa e um dos 5 lotes em que foi decomposta, um por arquivo-fonte do inventario. E o maior lote (corpo sim aprox. 434.779 bytes); se algum lote for reventar o limite apos somar apoio, este e o candidato mais provavel. Contexto do lab: linhagem com o R3 retratado (R-13, ver Tecnicas descartadas em research/labs/sato-tate-vertical-cliques/lab.md); separar o que caiu do que sobreviveu e o principal risco. Entradas: research/migracao/inventario-bruto/sato-s5.jsonl (classificacao ja filtrada a este lote); research/migracao/MAPEAMENTO-LEGADO.md (de-para portugues-canonico); obsidian/brain/.research/RETRACTIONS.md linha R-13 (qualquer documento deste lote que cite ou dependa da formula ali citada esta no lado caiu). Saidas: documentos em research/linhagens/<prefixo>/ e linhas em research/migracao/propriedade.md na fase preparada. Ferramenta: node research/ferramentas/preparar-linhagem.js --prefixo <PFX> --lista research/migracao/inventario-bruto/sato-s5.jsonl. Criterios de aceitacao: corpo verbatim conferido arquivo a arquivo; digest SHA-256 da origem registrado e conferido; nenhum ID historico renumerado; NENHUM campo epistemologico atribuido no front matter; nenhuma escrita em obsidian/; auditoria registrada em research/migracao/auditorias/. Nao avancar para validada sem auditoria de fidelidade registrada. Nao avancar para migrada: exige classificacao canonica por revisor e decisao do dono. NAO promover claim, nao classificar. CRITERIO DE MORTE: se o bundle deste lote (corpo sim completo do lote + sato-s5.jsonl como --lista + apoio: trecho de MAPEAMENTO-LEGADO.md e a linha R-13 de RETRACTIONS.md) ultrapassar 1.000.000 bytes textuais na montagem, a tarefa falha por criterio de morte propria e um sexto lote deve ser criado por subdivisao de sato-s5; registre a oportunidade com o novo tamanho medido (nao repita o bloqueio silencioso que gerou OP-016).
