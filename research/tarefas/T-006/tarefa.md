---
id: T-006
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-006
estado_operacional: cancelada
papel: montador-contexto
lab: LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA
criado_em: 2026-08-11T20:57:50.492Z
atualizado_em: 2026-08-12T22:28:08.050Z
---

# T-006 — Migrar a linhagem generalizacao_espectral_algebrica

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab generalizacao_espectral_algebrica: 1 marcados migrar=sim.

## Instrucoes

Contexto do lab: documento unico: hipotese de extensao do Teorema de Estruturacao Espectral para Z[i].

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
