---
id: research.historico.governanca-piloto-frente-admitida
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/piloto-frente-admitida.md
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Histórico — piloto-frente-admitida.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-08 | arquiteto | ordem direta do dono, 2026-10-08 | criacao | Ordem do dono em 2026-10-08, verbatim 'Pode iniciar a pesquisa relacionada aos primos'. O mecanismo de frente de DEC-008 estava implementado (T-174 concluida) e nunca foi ligado, porque este arquivo nunca existiu. Admite T-222 (c4 na vizinhanca comum de aresta de Paley, passo 1-2 do teste minimo de c6) no LAB-SATO-TATE-VERTICAL-CLIQUES; escolha do caso feita pelo arquiteto, declarada como nao sendo fala do dono; conferencia de prontidao por diretor e planejador nao aconteceu e fica declarada | e3b996051ace |
| 2 | 2026-10-08 | arquiteto | ordem direta do dono, 2026-10-08 | extensao | Nova admissao pelo dono, verbatim 'A' diante das opcoes A (T-223 na frente) e B (fila normal): T-222 concluiu em 2026-10-08T17:22Z com NAO FECHA em M_d e o diretor criou T-223 como continuidade; DEC-008 item 2 exige nova admissao do dono para tarefa nova entrar na frente. Cota nova de 24 rondas ou 7 dias, consumo de T-222 preservado no piloto.jsonl dela; relatorio do item 9 sobre T-222 declarado pendente | cbd3bf5ab7f0 |
| 3 | 2026-10-08 | arquiteto | escolha do dono 'A', 2026-10-08 | reclassificacao | Nova admissao do dono (DEC-008 par.2 item 2): fala verbatim 'A' sobre a opcao escrita pelo arquiteto de reescrever este arquivo com tarefa T-223. T-222 concluida (evento 000010) e decisao de continuidade do diretor agente-3 registrada no propostas.md do lab. Troca tarefa T-222 por T-223; preserva a admissao anterior no texto; declara que o planejamento nao conferiu a prontidao | c3f0cb2f31d6 |
| 4 | 2026-10-08 | arquiteto | relato de agente-6 em 2026-10-08; DEC-004 | extensao | Frente suspensa (tarefa: nenhuma) porque T-223 terminal fazia todo ator receber a decisao de continuidade do diretor em laco: agente-5 decidiu (commit 9a6da4ea), agente-6 recebeu a mesma ordem 68 s depois (piloto.jsonl de T-223, linha 4), e a confirmacao da proposta de tarefa nova nunca era servida. Escada normal volta ate a tarefa de continuidade existir; entao ela e admitida. Feito pelo arquiteto sob ordem do dono de nao trazer decisoes a ele | 4b84336d227d |
| 5 | 2026-10-08 | arquiteto | propor.js confirmar no lab por agente-6, 2026-10-08; DEC-004 | extensao | Admite T-224 (tres geradores pre-fixados para c4(Gamma_p)), nascida da proposta 3 do diretor agente-5 confirmada por agente-6; a frente estava suspensa desde a entrada 4 so ate a tarefa de continuidade existir. Ressalva de independencia do confirmador registrada no corpo | 52d2e42ed488 |
| 6 | 2026-10-08 | arquiteto | relato do diretor agente-5, 2026-10-08; DEC-004 | extensao | T-224 terminou falhou por criterio de morte e o diretor agente-5 decidiu continuidade sem tarefa nova (proposta 5, no_go parcial por metodo, commit ff77a2ed); frente volta a nenhuma para nao servir a mesma ordem de diretor em laco | 1a9340e4fb16 |
| 7 | 2026-10-08 | arquiteto | loop continuo autorizado pelo dono, 2026-10-08 | extensao | Admite T-078 (pesquisa em contexto_pronto, parada atras das faixas de manutencao) com a frente vazia desde a entrada 6; sem lab declarado na tarefa, campo lab removido. Regra do loop autorizado pelo dono: frente vazia recebe a proxima pesquisa viva | fa6ef5b23f83 |
| 8 | 2026-10-08 | arquiteto | loop continuo autorizado pelo dono, 2026-10-08 | extensao | T-078 nao e atendivel por nenhum ator (bundle assinado por sub-agente-1-ad; despertar --ator agente-6 lista a recusa); frente trocada para T-080, pesquisa em contexto_pendente apos reescopo do diretor agente-5. T-078 precisa de reescopo de diretor para ser remontada | 88f73eb6cc35 |
| 9 | 2026-10-09 | arquiteto | loop continuo autorizado pelo dono | extensao | T-080 concluida; nenhuma pesquisa viva atendivel (quatro bloqueadas e T-078 presa ao bundle de sub-agente-1-ad); frente vazia para nao servir ordem de diretor em laco | 09415b553ce5 |
| 10 | 2026-10-09 | arquiteto | loop continuo autorizado pelo dono | extensao | Admite T-066, pesquisa destravada pelo diretor agente-5 (evento 000024) com a frente vazia desde a entrada 9 | 97bb0fa15da0 |
