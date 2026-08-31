---
id: research.historico.governanca-protocolos-ciclo-tarefa
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/protocolos/ciclo-tarefa.md
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Histórico — ciclo-tarefa.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 2b96a13a4a04 |
| 2 | 2026-08-11 | arquiteto | primeira execucao real do fluxo, 11/ago | extensao | tres regras de ordem so apareceram ao rodar o fluxo ponta a ponta e cada uma custou uma falha | 2efd472a96e1 |
| 3 | 2026-08-12 | arquiteto | DEC-004: fechar o furo do integrador | correcao | estado em_conformidade entra no ciclo e o integrador vira condicao executavel da barra de promocao | 0fe601441a24 |
| 4 | 2026-08-12 | arquiteto | DEC-005 | correcao | o texto afirmava que a terceira exclusao materializa o quorum adversarial; ela mantem merito e rito em atores distintos, e nao produz segundo ataque ao merito | eb480c7d66c1 |
| 5 | 2026-08-12 | arquiteto | otimizacao do fluxo: prioridade, vazao e separacao montador x executor | correcao | o protocolo afirmava tres atores distintos; passaram a ser quatro com a exclusao montador x executor, e as duas exclusoes que seguem nao impostas precisavam ficar declaradas como decisao | e4a3bcc33b14 |
| 6 | 2026-08-19 | arquiteto | T-071; estado devolvida instalado por T-070 | extensao | o fluxo autorizado nao continha o desvio de defeito formal, que agora e rota viva da maquina de estados | 7d48ba5dcc61 |
| 7 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 6cabd3c9bcd8 |
| 8 | 2026-08-26 | arquiteto | OP-157, OP-273 e OP-420 | correcao | a prova passou a separar fotografia bruta de tarefa.md do contrato estavel, permitindo segunda volta sem perder deteccao de mudanca substantiva | 67e4ff18c1c4 |
| 9 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 1880b834c16d |
| 10 | 2026-08-31 | arquiteto | OP-523/OP-524 | extensao | a maquina linear nao registrava quem retomava montando_contexto depois de quatro horas e por isso o retomador nunca podia assinar; declarada a autoaresta guardada que preserva estado e bundle enquanto troca a posse no ledger | c380b052e278 |
