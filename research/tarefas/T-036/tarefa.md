---
id: T-036
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-036
estado_operacional: resultado_entregue
papel: montador-contexto
lab: LAB-GENERALIZACAO-RUIDO-CENTRAL
classe: migracao
prioridade: 5
isencao_criterio_de_morte: transcricao verbatim: a correcao e o digest da origem conferir na integracao, nao uma medicao que possa falsear hipotese
criado_em: 2026-08-14T22:51:58.472Z
atualizado_em: 2026-08-15T07:09:58.732Z
---

# T-036 — Migrar a linhagem generalizacao_ruido_central

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab generalizacao_ruido_central: 1 marcados migrar=sim.

## Instrucoes

Contexto do lab: documento unico: generalizacao do ruido central para coeficientes multinomiais.

Entradas: research/migracao/inventario-bruto/ (classificacao por arquivo);
research/migracao/MAPEAMENTO-LEGADO.md (de-para portugues->canonico, 54% do corpus nao converte por rotulo).

Saidas: TUDO na propria outbox/ — documentos preparados em outbox/linhagens/<prefixo>/ e o pedido de integracao em outbox/propriedade-pendente.md. NAO escrever em research/linhagens/ nem em research/migracao/propriedade.md: nenhum papel do fluxo pode escrever fora da propria outbox, e a integracao na superficie canonica e ato do revisor-integrador (OP-017, rota a). Ferramenta, DOIS ATOS: (1) voce prepara — node research/ferramentas/preparar-linhagem.js --prefixo <PFX> --lista <jsonl> --destino <esta-tarefa>/outbox/linhagens --ator <voce>; (2) o revisor-integrador aplica depois — preparar-linhagem.js aplicar --outbox <esta-tarefa>/outbox --ator <ele> — e e ele quem reverifica a procedencia contra o legado antes de mover. Sem --destino a ferramenta escreve no canonico, que voce NAO pode fazer. Criterios de aceitacao: corpo verbatim (dest.endsWith(orig)) conferido arquivo a arquivo;
digest SHA-256 da origem registrado e conferido; nenhum ID historico renumerado;
NENHUM campo epistemologico atribuido no front matter (a preparacao transcreve, nao atribui);
nenhuma escrita em obsidian/; auditoria de fidelidade registrada na propria outbox (outbox/auditoria-fidelidade.md); move-la para research/migracao/auditorias/ e ato do revisor-integrador no segundo ato, junto do 'aplicar' — voce NAO escreve la.

Nao avancar para 'validada' sem auditoria de fidelidade registrada.
Nao avancar para 'migrada': exige classificacao canonica por revisor e decisao do dono.
