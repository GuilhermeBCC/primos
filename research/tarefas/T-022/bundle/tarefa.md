---
id: T-022
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-022
estado_operacional: montando_contexto
papel: montador-contexto
lab: LAB-INFORMACAO-CRIVO-GAPS
classe: migracao
prioridade: 5
isencao_criterio_de_morte: transcricao verbatim: a correcao e o digest da origem conferir na integracao, nao uma medicao que possa falsear hipotese
criado_em: 2026-08-12T22:28:07.706Z
atualizado_em: 2026-08-14T15:30:06.951Z
---

# T-022 — Migrar a linhagem informacao_crivo_gaps

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab informacao_crivo_gaps: 8 marcados migrar=sim e 2 marcados talvez, estes ultimos dependendo de decisao do dono.

## Instrucoes

Contexto do lab: linha parada em aberto: B-006 despachado, nota N-006 inexistente, nenhuma proposta formal.

Entradas: research/migracao/inventario-bruto/ (classificacao por arquivo);
research/migracao/MAPEAMENTO-LEGADO.md (de-para portugues->canonico, 54% do corpus nao converte por rotulo).

Saidas: TUDO na propria outbox/ — documentos preparados em outbox/linhagens/<prefixo>/ e o pedido de integracao em outbox/propriedade-pendente.md. NAO escrever em research/linhagens/ nem em research/migracao/propriedade.md: nenhum papel do fluxo pode escrever fora da propria outbox, e a integracao na superficie canonica e ato do revisor-integrador (OP-017, rota a). Ferramenta, DOIS ATOS: (1) voce prepara — node research/ferramentas/preparar-linhagem.js --prefixo <PFX> --lista <jsonl> --destino <esta-tarefa>/outbox/linhagens --ator <voce>; (2) o revisor-integrador aplica depois — preparar-linhagem.js aplicar --outbox <esta-tarefa>/outbox --ator <ele> — e e ele quem reverifica a procedencia contra o legado antes de mover. Sem --destino a ferramenta escreve no canonico, que voce NAO pode fazer. Criterios de aceitacao: corpo verbatim (dest.endsWith(orig)) conferido arquivo a arquivo;
digest SHA-256 da origem registrado e conferido; nenhum ID historico renumerado;
NENHUM campo epistemologico atribuido no front matter (a preparacao transcreve, nao atribui);
nenhuma escrita em obsidian/; auditoria registrada em research/migracao/auditorias/.

Nao avancar para 'validada' sem auditoria de fidelidade registrada.
Nao avancar para 'migrada': exige classificacao canonica por revisor e decisao do dono.
