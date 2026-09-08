---
id: research.historico.governanca-dec-009-diretrizes-primarias
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-009-diretrizes-primarias.md
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Histórico — DEC-009-diretrizes-primarias.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-08 | arquiteto | ordem direta do dono em 2026-09-08: registrar as tres Diretrizes Primarias do projeto | criacao | O dono estabeleceu tres diretrizes que ordenam todo o resto: (1) gerar pesquisa cientifica de ponta, (2) toda decisao alinhada ao item 1, (3) sistema totalmente autonomo sem depender de decisao humana. A diretriz 3 nao e nova - DEC-004 ja a decidiu em 2026-08-12 e o que a derrotou foi o item 1 da lista fechada de escalada-ao-dono.md secao 1, escrito dois dias depois, que reservou research/governanca/ inteiro ao dono. Medidos cinco casos vivos em que o fluxo mediu, propos e parou por causa desse item: o nome sem_desfecho nao selado, a subfaixa falhou/cancelada sem decisor, DEC-007 inteiro para autorizar uma linha de papel, a restauracao de auditoria_r_crivo.cpp em T-173, e OP-670 cujo criterio de morte e o dono decidir. O item 1 cede. Os outros quatro sao tratados um a um: o item 2 perdeu o referente com a exclusao de legacy/ em 329f324e, o item 3 (publicacao) e de natureza diferente por ser ato para fora do repositorio com o nome do dono e a duvida fica registrada sem ser resolvida, o item 4 sobrevive porque autonomia nao cria a informacao ausente e o fluxo decide sob informacao ausente ou fecha como nao decidivel em vez de esperar, o item 5 (veto) nunca foi dependencia. O risco que a queda do item 1 abre - o fluxo afrouxar a barra de AGENTS.md 2.5 para se aprovar, que DEC-004 secao 2 previu - e nomeado, declarado como resposta do fluxo pela propria diretriz 3, e aberto como item com tres candidatas nomeadas e criterio de morte falseavel; nao e decidido aqui. Escrito como DEC-009 e nao DEC-008 porque o identificador ja estava ocupado por outra sessao no mesmo dia, com cinco entradas de historico e duas tarefas apontando para ele, e renumerar reescreveria estado passado | 2961c95a9c0f |
| 2 | 2026-09-08 | arquiteto | conferencia propria do arquiteto na mesma rodada da criacao | correcao | A secao 0 citava 'ls research/governanca/DEC-*.md research/governanca/decisoes/DEC-*.md', que varre so dois diretorios: a frase resultante podia ser lida como se DEC-002 e DEC-003 nao existissem. Trocada pela varredura exaustiva 'find research -name DEC-*.md -not -name *.log.md' as 14:20:23Z, que mostra os nove documentos e registra que DEC-002 mora em research/migracao/ e DEC-003 em research/oportunidades/. A conclusao nao muda: DEC-009 era o primeiro identificador livre | f1bbe33b0948 |
| 3 | 2026-09-08 | arquiteto | conferencia propria do arquiteto na mesma rodada da criacao, sobre DEC-008 criada no mesmo dia por outra sessao | extensao | A secao 9 listava seis superficies a propagar e omitia um conflito vivo que a propria ordem mandava nomear: DEC-008 secao 2 item 2 exige que research/governanca/piloto-frente-admitida.md seja escrito so pelo dono e que o dono admita a frente, o que e a dependencia que a diretriz 3 proibe, e a secao 4 de DEC-008 registra que o arquivo ainda nao existe. Entra como linha 7 da tabela, com a nota que separa o que a diretriz 3 NAO alcanca em DEC-008: a remocao do arquivo pelo dono e veto (item 5, sobrevive) e os parametros marcados juizo sao o dono como fonte, que DEC-004 preservou. A linha nomeia o conflito para a rodada de propagacao e nao altera DEC-008 nem admite frente | 82eb3ac4bab7 |
