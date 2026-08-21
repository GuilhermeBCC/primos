---
id: research.historico.governanca-protocolos-escalada-ao-dono
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/protocolos/escalada-ao-dono.md
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Histórico — escalada-ao-dono.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-14 | arquiteto | instrucao do dono, sessao 2026-08-14 | criacao | DEC-004 revogou o gate do dono mas nao dizia caso a caso o que continua dele; sem lista fechada os agentes escalavam por duvida - 18 OPs rotuladas aguardando decisao do dono e cerca de 15 tarefas de migracao exigindo decisao dele sem norma que sustente | 8aca9611d520 |
| 2 | 2026-08-15 | arquiteto | revisao adversarial da sessao, achado 1 | correcao | a lista fechada do item 1 nomeava AGENTS.md, README.md e DEC-* mas nao os papeis e protocolos de research/governanca/ - um agente lendo so este protocolo poderia concluir que edita PAPEIS.md sem o dono, contradizendo DEC-004 secao 5 que reserva mudar norma sem qualificacao | 27d542693d23 |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | b8bc142fc05d |
