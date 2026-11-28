---
id: research.historico.governanca-papeis-revisor-critico
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/revisor-critico.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — revisor-critico.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | criacao | merito e conformidade eram julgados pelo mesmo papel; faltava quem atacasse a conclusao | ddc909b4772d |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | gate de tautologia, hierarquia de evidencia e classes de retratacao migraram do AGENTS.md para o papel que os aplica | 34f86f3f023d |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 0e7987980755 |
| 4 | 2026-08-12 | arquiteto | fluxo descrito pelo dono | correcao | executor passa a propor tarefa e oportunidade pela outbox; confirmar e dever do revisor | 1cb9e5006d7e |
| 5 | 2026-08-14 | arquiteto | DEC-004, propagacao pendente | correcao | a secao 8 dava escala ao dono como saida do integrador, contradizendo revisor-integrador.md secao 2 e DEC-004; a saida correta e falhou com motivo escrito | 0203c88dbd59 |
| 6 | 2026-08-14 | arquiteto | revisao do sistema de papeis, 2026-08-14 | correcao | duas secoes numeradas 9 e a segunda fora de ordem, num arquivo que se declara autossuficiente; e a secao 11 mandava criticar o fluxo sem citar o pulso da pesquisa que sai no mesmo ato | f4b636bb73c0 |
| 7 | 2026-08-15 | arquiteto | OP-068 | correcao | OP-068: secao 8 chamava o degrau intermediario de severidade de 'substantivo', valor que research/ferramentas/revisao-critica.js nunca aceitou (SEVERIDADES = bloqueante\|maior\|menor, mesmo vocabulario de DESPERTAR.md secao 5); todo parecer real que precisou desse degrau (RC-T-034, RC-T-041 etc) foi gravado como 'maior' com nota no corpo. Renomeado 'substantivo' para 'maior' na tabela para casar com o que a ferramenta aceita e o acervo ja usa | 4f9f9dfd6a6d |
| 8 | 2026-08-18 | arquiteto | AGENTS.md 2.11, vao declarado aberto pela OP-121 | extensao | as oito perguntas nao alcancavam afirmacao de ausencia sobre fonte externa: um experimento mediu a ausencia de uma citacao que estava no artigo porque a rodada anterior leu o abstract e nao o corpo, e a medicao estava correta sobre o objeto errado; a nona pergunta torna isso bloqueante e amarra a AGENTS.md 2.11 | d4ce2958c6c5 |
| 9 | 2026-08-20 | arquiteto | OP-125, a pedido do dono | correcao | OP-125: a proibicao "revisar entrega que produziu ou bundle que montou" era a unica fonte sem qualificacao contra quatro que a contradizem — PAPEIS secao 9 e ciclo-tarefa registram montador x critico e montador x integrador como NAO exigidas com a razao escrita (livelock em quadro pequeno de atores), DESPERTAR secao 1 diz o mesmo desde OP-072, e exigirSeparacao nunca as implementou; propagacao da decisao de OP-072, nao decisao nova. Custou duas rodadas sem trabalho (T-042, T-045 em 20/ago). Mantida intacta a exclusao que o codigo impoe: critico != executor | 6107f18ff7e9 |
| 10 | 2026-08-24 | revisor-integrador | T-102 | correcao | T-102 integrou a troca minima proposta por PATCH-T-102 e aprovada por RC-T-102: a secao 9 passa a apontar avaliacao.revisao_critica para research/revisoes/, destino do criador e consumido pela porta, sem alterar formato ou semantica do parecer. | c05e2537a0bc |
| 11 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 61e461af0d82 |
| 12 | 2026-08-31 | arquiteto | OP-495 | extensao | OP-495: a pergunta 9 cobria apenas ausencia em fonte externa; RC-T-113 e RC-T-118 mostraram que afirmacao de ausencia ou ineditismo tambem pode ser falsa contra artefato congelado no proprio bundle, cujo corpo esta disponivel para conferencia | 3abc383ec02d |
| 13 | 2026-09-03 | dono | ordem direta do dono, 2026-09-02 | extensao | Z-045: secao 13 nova ensina a fechar parecer (resolver e retirar), quem pode fechar e quando a escada chama. O arquivo se declara autossuficiente e nao mencionava nenhum dos dois comandos, o que OP-566 mediu como causa de 103 pareceres abertos contra 25 fechados | d8c4d5ab8254 |
| 14 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013: ponteiros para arquivos de norma removidos passam a apontar para FLUXO.md, AGENTS.md ou DECISOES.md; nenhuma regra do papel mudou | b243fa6f0d53 |
