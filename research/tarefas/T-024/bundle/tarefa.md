---
id: T-024
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-024
estado_operacional: montando_contexto
papel: montador-contexto
lab: LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES
classe: migracao
prioridade: 5
isencao_criterio_de_morte: transcricao verbatim: a correcao e o digest da origem conferir na integracao, nao uma medicao que possa falsear hipotese
criado_em: 2026-08-12T22:28:07.946Z
atualizado_em: 2026-08-14T21:10:29.735Z
---

# T-024 — Migrar a linhagem crivagem_kummer_altas_dimensoes

## Objetivo

Preparar para a fase 'preparada' os documentos cientificos do lab crivagem_kummer_altas_dimensoes: 2 marcados migrar=sim.

## Instrucoes

Contexto do lab: conteudo cientifico anterior ao rito do loop.

Entradas: research/migracao/inventario-bruto/ (classificacao por arquivo);
research/migracao/MAPEAMENTO-LEGADO.md (de-para portugues->canonico, 54% do corpus nao converte por rotulo).

Saidas: TUDO na propria outbox/ — documentos preparados em outbox/linhagens/<prefixo>/ e o pedido de integracao em outbox/propriedade-pendente.md. NAO escrever em research/linhagens/ nem em research/migracao/propriedade.md: nenhum papel do fluxo pode escrever fora da propria outbox, e a integracao na superficie canonica e ato do revisor-integrador (OP-017, rota a). Ferramenta, DOIS ATOS: (1) voce prepara — node research/ferramentas/preparar-linhagem.js --prefixo <PFX> --lista <jsonl> --destino <esta-tarefa>/outbox/linhagens --ator <voce>; (2) o revisor-integrador aplica depois — preparar-linhagem.js aplicar --outbox <esta-tarefa>/outbox --ator <ele> — e e ele quem reverifica a procedencia contra o legado antes de mover. Sem --destino a ferramenta escreve no canonico, que voce NAO pode fazer. Criterios de aceitacao: corpo verbatim (dest.endsWith(orig)) conferido arquivo a arquivo;
digest SHA-256 da origem registrado e conferido; nenhum ID historico renumerado;
NENHUM campo epistemologico atribuido no front matter (a preparacao transcreve, nao atribui);
nenhuma escrita em obsidian/; auditoria registrada em research/migracao/auditorias/.

Nao avancar para 'validada' sem auditoria de fidelidade registrada.
Nao avancar para 'migrada': exige classificacao canonica por revisor e decisao do dono.
