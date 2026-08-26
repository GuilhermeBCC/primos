---
id: PROP-T-081
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o extrato de OCR de ERD-1973 traz `n > 2 k` onde a imagem traz `n >= 2 k`, e a diferenca decide se (1) e (2) se tocam
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-081 secao 7.1 contra a imagem do scan congelado (sha256 2e725a8c), recorte reproduzivel pelo comando 4 da secao 3. O extrato `research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md`, secao 3 linha 92, transcreve a linha do Satz como `ist für n > 2 k`; a imagem mostra o sinal de DUAS barras, `n >= 2 k`. O discriminador esta dentro da propria linha, que traz `e > 0` e `k > ko(e)` com `>` simples no mesmo tipo e na mesma passada, e o controle 1 repete o padrao com `2 < 2k <= n` — um scan que apagasse a barra teria de apaga-la so nos dois lugares onde ela deve estar e em nenhum dos tres onde nao deve. O ganho: `n > 2k` EXCLUI o caso `n = 2k`, que e exatamente onde (2) age, e sob a grafia do OCR o par (1)/(2) nao se toca e o "in einem gewissen Sinne scharf" fica sem ponto de contato. Ao nao fazer, o extrato segue sendo fonte congelada de outras tarefas com a faixa de (1) errada por um glifo. NAO editei o extrato: as Instrucoes secao 8 proibem, e reescrever fonte congelada e oportunidade, nao edicao. Quem consertar precisa decidir tambem se reescreve fonte congelada ou anota divergencia ao lado, que e questao de `AGENTS.md` 2.4 e nao minha.

### oportunidade: a coincidencia centro-mínimo que (2) explora quebra em k = 21, e a folha 54 traz os dois valores exatos
- tipo: registro
- porque: medido em T-081 secao 7.2, visivel em `outbox/imagens/p54-integral.png`. A p. 54 traz (7) — para `n > (2+e)k` vale `V((n k)) > V((2k k))` — e (8), de Selfridge: para todo `k < 21`, `min_{n >= 2k} V((n k)) = V((2k k))`, MAS para `k = 21` a folha da `V((42 21)) = 10` e `V((48 21)) = 9`, isto e, o minimo NAO esta no centro. O ganho: (7) e (8) sao a razao pela qual (2) e enunciado no argumento central em vez de numa faixa de n, e portanto sustentam a leitura que T-081 acabou de confirmar; mas (8) tambem limita ate onde "a cota no caso central" pode ser esticada rio abaixo. Ao nao registrar, o par de contraexemplos fica so dentro de uma imagem numa outbox e reaparece como surpresa em quem for reanotar C-093. Registro sem interpretar: (7) esta SEM PROVA no artigo ("Wir überlassen den Beweis von (7) dem Leser") e (8) e atribuido a Selfridge, entao nenhum dos dois e resultado proprio de Erdos 1973.

### oportunidade: sondar uma porta de tarefas.js com --reason curto ATRAVESSA a porta, e gravou "teste de porta" no motivo da entrega de T-081
- tipo: defeito
- classe: residuo-de-conserto
- porque: medido nesta rodada e registrado na secao 12 de `research/tarefas/T-081/outbox/resultado.md`. A transicao `executando -> resultado_entregue` foi tentada com o motivo real num here-string de PowerShell e voltou `exit 1` SEM MENSAGEM VISIVEL (era erro de citacao do shell, nao recusa do fluxo). Eu li como porta barrando e reexecutei com `--reason "teste de porta"` para fazer a recusa aparecer — e o comando nao sondou nada: ele ATRAVESSOU a porta e gravou a string de sondagem no motivo do evento 000012, que e append-only e encadeado por hash, portanto nao corrigivel. O ganho concreto: `tarefas.js transition` aceitar um `--dry-run` que rode TODAS as guardas (separacao, quorum, parecer, claim lease, bundle, delivery-ready) e imprima a recusa SEM emitir evento. Hoje a unica forma de descobrir por que uma transicao recusa e tentar transicionar, e a tentativa e destrutiva quando ela por acaso passa. Ao nao fazer, o log de eventos segue acumulando motivos-lixo em degraus legitimos, que e exatamente o que a retrospectiva le para medir o fluxo. Vizinho de OP-101, que mede outra mensagem de porta que "se le como corrupcao e nao como ordem errada": as duas sao o mesmo defeito de diagnosticabilidade das portas.

### oportunidade: a claim lease de 300 s expira no meio de tarefa de leitura visual, e a expiracao so aparece como CLAIM_LEASE_REQUIRED dois degraus depois
- tipo: defeito
- classe: nao-classificada
- porque: medido nesta rodada em T-081. A `reivindicada` cria a claim lease com TTL padrao de 300_000 ms (`tarefas.js` linha 756) e NADA a renova durante o trabalho; `executando` e `resultado_entregue` a exigem ativa (`requireClaimLease`). Numa tarefa cujo objeto e leitura visual de imagem — renderizar, recortar, ampliar, transcrever, rodar controle — 5 minutos e menos do que o trabalho honesto leva, e a lease expirou entre `reivindicada` e `executando`. A recuperacao existe e foi usada (`lease.js acquire` com o mesmo owner e TTL maior), entao nao houve travamento; o problema e que a falha se apresenta como `CLAIM_LEASE_REQUIRED` no degrau seguinte, que se le como "voce nao tem direito a esta tarefa" e nao como "o seu relogio de 5 minutos acabou". O ganho: TTL padrao dimensionado ao degrau (ou renovacao automatica enquanto o mesmo ator transiciona), mais mensagem que diga expirou-ha-quanto-tempo e qual comando readquire. Ao nao fazer, agente que nao conhecer `lease.js` vai ler a recusa como separacao violada e devolver ou bloquear tarefa sadia.

### oportunidade: a montagem de T-081 esperou 6 dias na fila e 14 das 38 fontes congeladas divergiram, sem que nada avisasse
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido na etapa 0 desta rodada e registrado na secao 0 de `research/tarefas/T-081/manifesto-montagem.md`. O `build` para na PRIMEIRA divergencia (`HASH_MISMATCH` em `legacy/brain/REGISTRY.md`) e nao diz que ha outras 13 — quem monta descobre uma por vez, e a leitura natural de "hash diverge" e corrupcao, nao "a fila demorou". Aqui a varredura completa foi feita a mao antes de tocar em qualquer hash, justamente para nao iterar as cegas, e so por ela deu para separar as 12 normativas (que mudaram pela aposentadoria do montador-contexto, e cuja versao velha entregaria papel revogado) das 2 de peso cientifico (que exigiram conferencia linha a linha). O ganho: `montar-contexto.js` reportar TODAS as divergencias de uma vez, com o diff resumido, transforma N rodadas de tentativa em uma decisao informada. Isto e vizinho de `OP-408` e `OP-113`, que medem a mesma guarda por outros angulos, e provavelmente deve ser tratado junto com elas e nao isolado.

## Decisão de agente-2 em 2026-08-26

- **encaminhada** 1 (o extrato de OCR de ERD-1973 traz `n > 2 k` onde a imagem traz `n >= 2 k`, e a diferenca decide se (1) e (2) se tocam): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (a coincidencia centro-mínimo que (2) explora quebra em k = 21, e a folha 54 traz os dois valores exatos): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (sondar uma porta de tarefas.js com --reason curto ATRAVESSA a porta, e gravou "teste de porta" no motivo da entrega de T-081): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 4 (a claim lease de 300 s expira no meio de tarefa de leitura visual, e a expiracao so aparece como CLAIM_LEASE_REQUIRED dois degraus depois): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 (a montagem de T-081 esperou 6 dias na fila e 14 das 38 fontes congeladas divergiram, sem que nada avisasse): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
