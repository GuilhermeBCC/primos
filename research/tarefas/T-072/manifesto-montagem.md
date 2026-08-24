---
id: montagem:T-072:dcda6dac-6309-4244-802c-f2fdb21ed33e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-072
papel: agente-cientifico
tarefa_sha256: 8893ed7eb65839bab99b38403b6c6c1f0d50bef8d0ea961d53b9766e05deeba7
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano de contexto minimo — T-072

## Instrucoes

Proposta pelo executor de T-047, confirmada por agente-2. Motivo declarado: RES-T-047 secao 5 mediu que a media por passagem de `criada` ficou entre 18,7h e 20,9h de 14/ago a 19/ago enquanto a soma foi de 785h a 1359,2h; o crescimento da soma e explicado pelas passagens (41 para 71), entao consertar o alarme comparando somas consecutivas produziria ruido, nao sinal. CRITERIO DE MORTE, pre-registrado em `tarefa.md` e nao reescrito aqui: rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4 (12, 13, 14, 15, 16, 18, 19/ago e a medicao viva); se ele disparar nos oito, ou em nenhum, a tarefa falhou. NAO promover claim e nao escrever em `legacy/`.

CONFLITO REGISTRADO, E NAO RESOLVIDO PELO MONTADOR. O objetivo de `tarefa.md` manda usar `media_horas` como grandeza. `OP-225`, congelada neste bundle e ja encerrada, MEDIU que `media_horas` (`retrospectiva.js:115`, `total_ms / passagens`) e media cumulativa vitalicia sobre toda a historia do repositorio, incluindo as 52 tarefas terminais — amortecida por construcao, e nao taxa recente. A mesma OP-225 afirma explicitamente que o criterio de morte de T-072 NAO protege contra isso: nos oito pontos, `media_horas` vale 5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1, e um limiar em torno de 18 dispara em SEIS dos oito, satisfazendo "nem todos, nem nenhum" enquanto detecta apenas o degrau unico de 12/ago. Um alarme assim passa no criterio e nao mede nada. Escolher a grandeza ou o limiar e do executor, nao do montador (papel, secao 6): este paragrafo existe para que a escolha seja feita COM a medicao na frente, e o resultado tem de dizer, com numero, se a grandeza adotada e ou nao a media cumulativa com outro nome. Se a resposta honesta for que nenhuma grandeza hoje disponivel isola a taxa recente, isso e resultado legitimo — nao invente uma para fazer a tarefa passar.

CONTRASTE OBRIGATORIO (papel, secao 4). Esta tarefa propoe estatistica candidata, entao ela tem de ser medida tambem contra ao menos UMA serie de contraste, no MESMO conjunto de oito pontos, para que um limiar que so reflete amortecimento seja distinguivel de um que segue o fenomeno. `OP-225` traz uma serie ja computada — Δhoras / Δpassagens entre projecoes consecutivas, faixa de 2,0 a 34,4 h por passagem nova — e a propria OP-225 declara que ela NAO e proposta como a grandeza certa, porque o numerador inclui acrescimo em intervalos ja abertos de tarefas vivas. Use-a como contraste, ou construa outra e justifique a escolha; o que nao e aceitavel e reportar somente a serie escolhida.

ESTADO DE PARTIDA, para nao refazer o que ja existe. `T-073` (RES-T-073, congelado aqui) ja separou o gargalo do portao de `paradas`: as linhas 408-434 do fonte congelado de `retrospectiva.js` emitem o achado `gargalo-por-estado` com gatilho proprio (`g && g.passagens > 0`), severidade `baixa`, portanto FORA de `EMITEM` — ele NOMEIA o estado na projecao e nao abre oportunidade. O comentario de codigo dessas linhas declara, por escrito, que qual grandeza pesar e onde cortar e o objeto declarado de T-072, e que escolher ali seria decidir por ela. RES-T-073 secao 9 confirma que T-072 nao ficou sem objeto. O que falta e exatamente o limiar e a severidade que fariam esse registro virar achado acionavel — e `OP-229`, congelada aqui, mede a diferenca entre estar impresso no corpo da projecao e ser item da secao Achados: 0 ocorrencias de `criada` na secao Achados das sete projecoes, contra a linha do gargalo presente nas sete.

ESCOPO E PERMISSOES, escrito pelo montador porque a linha padrao "nao escreva fora da outbox" nao serve a esta tarefa: o criterio de morte exige rodar `retrospectiva.js` depois de altera-lo, e o alvo da alteracao e um arquivo do repositorio.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio para reconstruir contexto, nao abra caminho externo, nao use rede. Se faltar fonte, devolva a tarefa com o ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: `research/ferramentas/retrospectiva.js`, e somente ele. Precedente: T-069, T-070 e T-073, mesma classe e mesmo papel, editaram ferramenta do fluxo a partir do fonte congelado no proprio bundle. O sha256 congelado aqui (9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5, 34.711 B) e o estado vivo em 2026-08-24; confira antes de tocar e edite em cima dele.
3. EXECUCAO SEM EFEITO COLATERAL: `retrospectiva.js` GRAVA `research/projecoes/retrospectiva-<data>.md` no fim de `main()`. A flag `--json true` retorna ANTES da gravacao: e o unico modo read-only. Rode somente com `--json true`. Nao gere projecao nova em `research/projecoes/` — as sete projecoes de 12 a 19/ago estao congeladas neste bundle como serie medida, e sobrescrever a de hoje destroi ponto de medicao alheio. RES-T-047 secao 3 e OP-224 conferiram o sha256 da projecao de 19/ago antes e depois de rodar com `--json true` e ele nao mudou; reproduza essa conferencia.
4. ONDE ESTAO OS OITO PONTOS: sete deles saem das projecoes congeladas em `arquivos/research/projecoes/retrospectiva-2026-08-12..19.md`, tabulados com linha e fonte em RES-T-047 secao 4; o oitavo e a medicao viva daquela secao (1359,2h em 71 passagens, media 19,1h). Nao ha projecao de 17/ago — a serie tem sete arquivos, nao oito, e OP-188 ja registra o motivo (nome por data local); nao registre isso de novo. Uma medicao viva de hoje, se voce a tomar, e ponto NOVO e tem de ser rotulada como tal: ela nao substitui nenhum dos oito pre-registrados, e o criterio de morte se responde sobre os oito.
5. SE MONTAR RAIZ SINTETICA: `main()` aceita `--root <dir>` e o repassa a `medir({ root })`, que e a raiz das TAREFAS; `PROJECT_ROOT` continua fixo e servindo labs, oportunidades, revisoes e pulso. Use um diretorio de trabalho FORA de `research/tarefas/`. Nao crie tarefa na fila real e nao transicione tarefa real nenhuma.
6. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Nenhum outro arquivo do repositorio, alem do `.js` do item 2, pode ser escrito.
7. NUNCA: escrever em `legacy/` ou `obsidian/`; promover claim; alterar `research/governanca/`; alterar oportunidade ou parecer preexistente; integrar a propria entrega.

## Portao de precedencia

Busca por constante e termo tecnico exato, e nao por tema, sobre `legacy/brain/REGISTRY.md` e `legacy/brain/.research/RETRACTIONS.md`, com os termos `gargalo`, `media_horas`, `vazao`, `retrospectiva` e `espera_por_estado`: **zero ocorrencias nos dois arquivos**. O tema nao aparece no corpus de claims, e ausencia de precedente nao prova originalidade — mas aqui ela nem precisa provar: o objeto de T-072 e o alarme de fluxo de `retrospectiva.js`, nao enunciado matematico, e por isso a tarefa nao afirma novidade cientifica e nao pede promocao de claim. Registro tambem, como a leitura conservadora manda, que a varredura negativa e artefato da lista de termos (OP-074, OP-093): os cinco acima sao os que aparecem literalmente no objetivo e no criterio de morte da tarefa.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | os oito pontos do criterio de morte, secao 4, e a anomalia da secao 5 |
| RES-T-073 | research/tarefas/T-073/outbox/resultado.md | 68891eea1bd88d2a1da128150856343c9720bbc2aee15f13b1f229fab8e3bfbf | estado de partida: o gargalo ja tem gatilho proprio; secao 9 diz o que sobrou para T-072 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5 | fonte a editar: LIMIARES, medirVazao, achados e o bloco gargalo-por-estado |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | 77e7e32779f257ab406dfb702262227e7f7e389146dc79be6d961b432c96ee7f | o conflito com a grandeza pedida, e a serie de contraste ja computada |
| OP-224 | research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md | 0f7be5543e6f935caaa8a7fb21fc15f73c304289f03fa39cd3ed2897ed20fa9a | limiar declarado contra limiar derivado da distribuicao observada, com a medicao das sete projecoes |
| OP-223 | research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md | df68dd96c46413c1f44aaa60d5f004a5c635698218ade1996c391a52b555796f | populacoes disjuntas: paradas ve tarefa viva no estado atual, espera_por_estado ve toda tarefa em intervalos fechados |
| OP-229 | research/oportunidades/OP-229-o-gargalo-por-estado-era-impresso-no-corpo-das-7-projecoes-d.md | f7bc2e37ecebbd3ed05f5955e42c9521ef931ed1a07eeec57e436801a56f59cf | diferenca entre corpo da projecao e item de Achados, que e o que muda quando a severidade muda |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | ponto 1 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | ponto 2 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | ponto 3 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | ponto 4 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | ponto 5 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | ponto 6 da serie, fonte primaria do valor tabulado |
| RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | ponto 7 da serie, e a projecao cujo sha256 serve de teste de execucao read-only |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | papel integral do executor, porque bundle/papel.md e apenas ponteiro (OP-143) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-047/outbox/propostas.md | a proposta que originou T-072 ja esta integral no campo Instrucoes de tarefa.md; congelar o bloco inteiro traria as outras propostas, fora de escopo |
| research/tarefas/T-073/outbox/propostas.md | apontam para outras tarefas; o que T-072 precisa de T-073 esta em RES-T-073 e no fonte vivo do .js |
| research/oportunidades/OP-055 | OP-223 mede que o mecanismo atribuido por OP-055 nao e o observado; congelar as duas convidaria o executor a reconciliar diagnostico alheio, que nao e esta tarefa |
| research/oportunidades/OP-188 | nome de projecao por data local; ja registrado, e nao altera grandeza nem limiar |
| research/tarefas/T-047/bundle/ e research/tarefas/T-073/bundle/ | copias congeladas mais antigas das mesmas fontes; usar as vivas evita servir dois hashes do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma entidade deste bundle aparece no manifesto de propriedade; ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e ferramenta de fluxo, nao corpus |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| serie de vazao.paradas filtrada por estado criada nas sete datas | RES-T-047 secao 5 nomeia este como o teste discriminante que NAO pode rodar: exige o log de eventos historico por data, que nenhuma projecao expoe e que medirVazao nao serializa por tarefa ao longo do tempo. Fica declarado, e nao suprido por esta montagem |
| projecao de 2026-08-17 | nao existe no repositorio; a serie tem sete arquivos, nao oito. OP-188 ja registra o motivo |
