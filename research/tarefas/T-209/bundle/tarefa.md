---
id: T-209
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-209
estado_operacional: montando_contexto
papel: zelador
classe: plataforma
prioridade: 0
criterio_de_morte: falha se, depois da instalacao e contra os arquivos VIVOS (sem usar-copia.js), o teste de lease-abertura de T-208 instalado em research/testes/ falhar, ou `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` sair com violacoes_a ou violacoes_b maior que 0, ou `npm test` ou `npm run research:preflight` falharem onde passavam antes da instalacao, ou o diff do vivo antes -> depois conter linha de codigo fora dos dois hunks declarados (bloco T-208 apos a transicao do --reservar; guarda de pai de nomearSubator de T-202 R2).
criado_em: 2026-09-26T00:24:36.332Z
atualizado_em: 2026-09-26T00:26:24.658Z
---

# T-209 — instalar no despertar.js vivo o delta de T-208 (lease de veredito nasce com quem abre em_revisao) e o residual R2 de T-202 (dominio de nomearSubator), com teste e DESPERTAR.md secao 2 (OP-792)

## Objetivo

Depois da instalacao, research/ferramentas/despertar.js VIVO contem os dois deltas ja revisados em outbox -- o bloco de T-208 (a visita de em_revisao aberta por `despertar --reservar` nasce com lease de veredito em nome de quem a abriu) e o residual R2 de T-202 (dominio de pai em nomearSubator) --, de modo que `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` passa contra o vivo SEM usar-copia.js (hoje: fail 1 de 1) e `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` sai com violacoes_a = violacoes_b = 0 contra o vivo (hoje: 85968 e 85968, exit 1).

## Instrucoes

Tarefa de INSTALACAO, prioridade maxima. Motivo: T-208 e T-202 chegaram a concluida com a copia corrigida so na outbox; enquanto o bloco de T-208 nao estiver no vivo, quase toda revisao vira corrida entre atores (OP-792 mede a recorrencia em T-203: dois pareceres bloqueantes duplicados RC-T-203 e RC-T-203-r2; ver tambem OP-790, OP-793). OP-624 e OP-767 estao sem_desfecho exatamente por isso (log de OP-767 entrada 4; motivo do evento research/tarefas/T-202/eventos/000028: "sem instalacao da segunda correcao no despertar.js vivo").

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Esta tarefa tem papel zelador: zelador.md secao 2 poe research/ferramentas/, research/testes/ (test/) e DESPERTAR.md na fila dele. Voce ESTA AUTORIZADO a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/despertar.js; (b) research/testes/frente-cientifica.test.js (ou research/testes/operacao.test.js, se o helper exigir -- declare qual); (c) research/governanca/DESPERTAR.md; (d) os .log.md companheiros desses tres (AGENTS.md 2.8, com motivo real). A linha generica que montar-contexto.js:826 anexa a todo bundle ("Nao leia o repositorio nem escreva fora da outbox") NAO se aplica a estes caminhos nesta tarefa, e ler o vivo para reaplicar o delta faz parte do objeto. Precedente: T-156 (papel zelador) editou arquivo vivo pelo fluxo normal, com parecer e conformidade. Qualquer outro arquivo vivo: nao.

Estado medido pelo planejador-g1 em 2026-09-25 (a reconferir na etapa 0): sha256 do vivo = 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39 (sha256sum research/ferramentas/despertar.js; ultimo commit que o tocou: 512d785c, git log -1 -- research/ferramentas/despertar.js). O vivo JA contem T-201 (git show 327403e3:research/ferramentas/despertar.js e identico a outbox de T-201) e a primeira correcao de T-202. `diff research/ferramentas/despertar.js research/tarefas/T-208/outbox/codigo/despertar.js` = um unico hunk de 20 linhas acrescentadas apos a linha 1799 (bloco --reservar, depois de transitionTask). `diff research/ferramentas/despertar.js research/tarefas/T-202/outbox/codigo/despertar.js` = 6 linhas: a guarda de pai em nomearSubator (linha 571) e o comentario da linha 580.

Procedimento. (0) Confira o sha256 do vivo. Se diferir de 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39, o vivo mudou depois desta medicao: NAO copie arquivo inteiro de nenhuma outbox -- reaplique os hunks sobre o vivo atual. Se ja contiver um dos blocos, registre e instale so o que falta; se contiver os dois, a entrega e so a verificacao. (1) Antes de tocar: rode e guarde as saidas de lease-abertura.test.js e propriedade-dominio.js contra o vivo (defeito reproduzido). (2) Reaplique como DELTA os dois hunks acima; nenhuma outra linha de despertar.js muda. Se um hunk nao aplicar limpo, pare e bloqueie com o diff. (3) Acrescente o bloco test(...) de research/tarefas/T-208/outbox/codigo/lease-abertura.test.js a research/testes/frente-cientifica.test.js (RES-T-208 secao 3 indica esse arquivo ou operacao.test.js), sem usar-copia.js e sem variavel T208_USE_COPY. (4) Acrescente a research/governanca/DESPERTAR.md secao 2, depois do paragrafo que comeca por "Reservar nesses dois degraus cria uma **lease de veredito**" (linha 96 por grep -n), o paragrafo de research/tarefas/T-208/outbox/resultado.md secao 7, verbatim. (5) Rode de novo os dois comandos de (1), npm test e npm run research:preflight.

Quorum: N3 NAO se aplica. despertar.js, frente-cientifica.test.js e DESPERTAR.md nao estao em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71) nem carregam ancora (grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c lista so AGENTS.md, catraca-normativa.js, tarefas.js, validar.js, DEC-009, escalada-ao-dono.md e catraca-normativa.test.js). DESPERTAR.md e norma de nivel 2: paga o quorum pelo fluxo normal (executor, revisor-critico, revisor-integrador distintos). Se o conserto exigir tocar research/ferramentas/tarefas.js (ancorado, 2 ancoras), PARE e bloqueie: isso muda o quorum e o escopo.

Saidas na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) e (5), e o diff efetivamente aplicado em outbox/tabelas/instalacao-diff.txt; declare se a abertura manual (tarefas.js transition sem despertar) continua descoberta (deve continuar -- OP-788).

Criterio de aceitacao: lease-abertura (instalado em research/testes/) passa contra o vivo; propriedade-dominio.js de T-202 sai com violacoes_a = violacoes_b = violacoes_c = 0 e exit 0 contra o vivo (atencao: contrato-nomes.js de T-202 compila SEMPRE a copia da outbox -- linhas 14-21 --, entao nao serve de evidencia sobre o vivo); npm test sem falha nova em relacao a (1); npm run research:preflight PASSOU; o diff vivo-antes -> vivo-depois contem so os dois hunks, o teste e o paragrafo.

NAO fazer: nao fechar a janela de atomicidade entre transitionTask e acquireLease (OP-790, aberta, depende desta instalacao e sera triada depois); nao cobrir a abertura manual por tarefas.js (OP-788); nao criar reserva na faixa 7 (OP-793); nao instalar copias de T-200 ou T-203 (bloqueadas, outro escopo); nao copiar arquivo inteiro de outbox sobre o vivo; nao reescrever as outboxes de T-202/T-208; nao promover claim; nao escrever em legacy/ nem em fontes-legadas/.
