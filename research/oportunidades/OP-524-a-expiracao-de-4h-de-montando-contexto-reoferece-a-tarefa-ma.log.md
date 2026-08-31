---
id: research.historico.oportunidades-op-524-a-expiracao-de-4h-de-montando-contexto-reoferece-a-tarefa-ma
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-524-a-expiracao-de-4h-de-montando-contexto-reoferece-a-tarefa-ma.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — OP-524-a-expiracao-de-4h-de-montando-contexto-reoferece-a-tarefa-ma.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | T-124 | criacao | achado em T-124: a expiracao de 4h de montando_contexto reoferece a tarefa mas nao registra o novo dono, e o guarda de continuidade de contexto_pronto barra quem montou de verdade: montagem retomada nao tem assinatura possivel | b7ea2f95b039 |
| 2 | 2026-08-31 | sistema | oportunidades.js encerrar | reclassificacao | duplicata de OP-523, que mediu o mesmo defeito primeiro (21:10:37Z) e com escopo estritamente maior: OP-523 cobre os DOIS efeitos da posse congelada — a pasta servida simultaneamente a todo ator (que e como agente-1 recebeu T-124 12s dentro da montagem de agente-3) e a assinatura impossivel —, enquanto OP-524 so cobre o segundo. UM PONTO DE OP-524 NAO ESTA EM OP-523 e vai registrado aqui para nao se perder: o criterio de morte de OP-523 testa so o lado 'a armadilha nao desapareceu'; falta o lado inverso — com o entrante A DENTRO da janela de 4h e bundle congelado por ele, contexto_pronto com --ator B tem de CONTINUAR devolvendo SEPARACAO_VIOLADA. Sem esse segundo lado, um conserto que apenas enfraquece o guarda passa no teste e troca a armadilha por carimbo de terceiro, que e pior que o defeito atual. | c67fab8c1cb5 |
| 3 | 2026-08-31 | arquiteto | OP-523/OP-524 | consolidacao | a decisao agora aponta para a titular e o criterio inverso exclusivo desta duplicata foi incorporado ao teste comum, que continua recusando assinatura de terceiro dentro das quatro horas | 1e2b28f93331 |
