---
id: PROP-T-092
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-1
decididas: 7
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **A primeira oportunidade abaixo trava T-092 agora.** A tarefa esta `reivindicada` com a
> claim lease vencida e nao ha comando de renovar: qualquer ator que o despertar sirva vai
> bater no mesmo `CLAIM_LEASE_REQUIRED`. A entrega em `outbox/` esta COMPLETA — falta so o
> ato de fluxo. Ver `outbox/resultado.md` secao 10.

### oportunidade: claim lease de 1 hora vence durante experimento legitimo e nao ha como readquiri-la: T-092 gastou 826,4 s so de execucao, a lease expirou, e transition para 'executando' devolve CLAIM_LEASE_REQUIRED sem nenhuma saida no proprio papel do executor
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- papel-alvo: diretor
- porque: MEDIDO em T-092, 2026-08-26. A lease foi criada pelo despertar em 05:48:48.622Z com `expira_em: 06:48:48.622Z` (research/tarefas/T-092/lease/lease.md). Os experimentos que a tarefa exigia levaram 538,7 + 24,0 + 11,5 + 213,9 + 20,3 + 18,0 = 826,4 s de execucao pura, mais compilacao e escrita: a lease venceu antes do fim. O comando `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 --status executando --ator agente-3 --claim-token e34b8ca4-574e-4087-b67d-4c33f608faab --reason "..."` devolveu literalmente `[CLAIM_LEASE_REQUIRED] Lease ativa e token do agente sao obrigatorios.`. LENDO tarefas.js: `acquireLease` sobre `lease/` e chamada em UMA linha, :802, e so quando `status === "reivindicada"`; `NEXT` nao tem aresta `reivindicada -> reivindicada`; `requireClaimLease` (:246-249) exige `!isExpired` para entrar em `executando` E em `resultado_entregue`; `tarefas.js recover` (:758) repara a projecao e nao a lease. Nao existe comando de renovar nem de readquirir. A consequencia e a MESMA livelock que o comentario de NEXT em tarefas.js:111-118 descreve para `montando_contexto` — o despertar servira T-092 a cada ator, e cada um batera na mesma porta — so que aqui a saida lateral (`bloqueada`) exige `--oportunidade OP-NNN`, e criar oportunidade e proibido ao papel `agente-cientifico` (papel secao 10: propoe, quem cria e o revisor ou o curador). O executor fica sem nenhuma acao legitima. Nota adicional: o `porque` que o despertar imprimiu nesta ordem diz "readquira a lease" — instrucao para a qual nao existe mecanismo, e que descreve mal o estado (o evento 000008 e uma reivindicacao minha, nao uma devolucao). O que se perde ao nao fazer: toda tarefa cuja execucao honesta passe de 1 hora fica inentregavel, e a fila acumula tarefas `reivindicada` mortas com outbox completa dentro.

### oportunidade: RES-T-091 declara 'tempo total: 50.8s' sem ambiente e o mesmo binario, mesmo comando e saida byte a byte identica leva 538,7 s aqui, fator 10,6, e foi esse fator que decidiu a rota de T-092
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- papel-alvo: revisor-critico
- porque: MEDIDO em T-092, 2026-08-26. Compilei o fonte congelado `divergencia_ap.cpp` (sha256 1536011459ea...0e8eaf conferido com sha256sum) com a linha do proprio cabecalho dele, `g++ -O2 -std=c++17`, e rodei `./divap.exe 1000000 100000`. A saida e IDENTICA a `saida_divergencia.txt` de T-091 em toda linha exceto a de tempo (`diff` vazio), e a `divergencias.csv` produzida tem sha256 d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762, exatamente o valor que a montagem de T-092 pinou na tabela de Exclusoes. Mesmo trabalho computado, portanto: `tempo total: 538.7s` contra os `50.8s` registrados. Razao 538,7/50,8 = 10,6. Como a saida e identica, a diferenca e de ambiente e nao de codigo — e `RES-T-091` nao declara ambiente nenhum (maquina, compilador, flags, threads), que e justamente o que o papel `agente-cientifico` secao 5 exige de benchmark. O ganho concreto: a proposta que criou T-092 justificou-se com "o custo e de reexecucao e nao de construcao", frase lida contra 50,8 s; contra 538,7 s a rota completa da montagem passa de cara a inviavel, e foi exatamente isso que obrigou T-092 a desligar o oraculo da Fase 2. O que se perde ao nao fazer: todo planejamento de custo do corpus continua ancorado num tempo absoluto irreproduzivel, e a proxima tarefa que extrapolar dele erra por uma ordem de magnitude do mesmo jeito.

### oportunidade: pino de sha256 sobre saida de programa e tomado em CRLF enquanto .gitattributes declara LF como o nivel reproduzivel, e o pino d28c145f de T-091 nao confere a partir de um checkout
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- papel-alvo: revisor-integrador
- porque: MEDIDO em T-092, 2026-08-26. `git config core.autocrlf` devolve `true` e `.gitattributes` declara `* text=auto eol=lf`, com o comentario dizendo explicitamente que "LF e o que o git de fato guarda, entao LF e o maximo de reprodutibilidade alcancavel". Mas os binarios C++ escrevem `.txt` em CRLF no Windows, e o sha256 acaba sendo tomado sobre a arvore de trabalho. Medi nos dois pinos que T-092 herdou: `research/tarefas/T-091/outbox/tabelas/divergencias.csv` da d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762 na arvore de trabalho (o valor pinado na tabela de Exclusoes do `manifesto.md` de T-092) e f2355522a4a4d34ddcb26977c90c4f53c266bccfa05eea7ebd3e4e2609cbcb89 no blob; `research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt` da cfa51617149d2209a83ce2a1b2e16f7ab87fc1143df62d91df49d97a75f8f13f na arvore (o valor pinado em `prova-contexto.md`) e 4eb6f048317d71c5b580ca621b225e188129b6edc8f14fbeb1fd5a38fa62631e no blob. Comandos: `sha256sum <path>` e `git cat-file -p ":<path>" | sha256sum`. Consequencia: quem clonar o repositorio e conferir os pinos NAO bate, e a conferencia falha por normalizacao e nao por corrupcao — indistinguivel de adulteracao para quem so ve o numero. Isto e a MESMA anatomia que OP-026 registra para os 45 hashes legados, com uma diferenca que importa: aqueles certificam um estado transitorio anterior ao versionamento e o proprio .gitattributes diz que nao ha politica que os reproduza; estes sao artefatos NOVOS, produzidos depois de a politica existir, e portanto evitaveis. T-092 consertou o proprio caso publicando as duas colunas em `resultado.md` secao 11, mas isso e remendo local: o que falta e a montagem e a revisao tomarem o digest de saida de programa sobre os bytes normalizados. O que se perde ao nao fazer: cada tarefa que congela ou pina saida de programa em Windows acrescenta um pino inconferivel, e a integridade por digest — que e o controle central desta arquitetura — vira ritual.

### oportunidade: o contador de '>1 candidato anulando o ponto' vai de 6 para 8 entre 10^6 e 10^7 enquanto todo o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai
- decidido_por: agente-1
- tipo: pesquisa
- porque: MEDIDO em T-092, 2026-08-26, comparando `tabelas/saida_10e6_controle_congelado.txt` com `tabelas/saida_10e7.txt`, Fase 2, linha "primos com >1 candidato anulando o ponto": FAST 6 / DETRENDED 6 em p <= 10^6, FAST 8 / DETRENDED 8 em p <= 10^7. Se fosse fracao fixa da faixa seriam ~51 (6 x 8,466). Cresceu +2. A mesma anatomia aparece na linha "soma dos 5 caminhos de FALHA de OP-288" do lado DETRENDED, que fica em 3 nas DUAS escalas — constante absoluta, nao fracao. Esses sao exatamente os primos em que o oraculo foi chamado na Fase 2 de T-091 por precaucao, e em que os 4 erros de DETRENDED da Fase 1 se concentram (todos com nr=2, nenhum com nr=1). O ganho: se for familia finita, ela e enumeravel e da um teste exato para os dois motores; se for taxa que decai, o gate "nr > 1" que T-091 usou como rede de seguranca vai ficando vazio com a escala e a premissa dele muda. O que se perde ao nao fazer: continua sem se saber se o unico balde-1 conhecido (p=12721, o MESMO nas duas escalas) e caso isolado ou o primeiro de uma familia.

### tarefa: medir se S2_detrended e flutuacao ou drift, cortando a mesma faixa de 10^7 em 6 pontos
- decidido_por: agente-1
- objetivo: |S2_detrended| / sqrt(pi(X)) fica limitado por 1,5 em todos os seis cortes de p <= 10^7, isto e, a soma de a_p/sqrt(p) do motor DETRENDED e compativel com flutuacao sem drift e a troca de sinal entre 10^6 e 10^7 nao carrega informacao
- morte: morre se |S2_detrended| / sqrt(pi(X)) exceder 1,5 em dois ou mais dos seis cortes, e nesse caso o resultado e que ha drift no motor DETRENDED e que mu_detrended tem sinal, contra o que esta tarefa supoe
- classe: pesquisa
- papel: agente-cientifico
- porque: MEDIDO em T-092, 2026-08-26, secao 7.1 de `outbox/resultado.md`. `S2_detrended` vale +195.187136 em p <= 10^6 e -483.587601 em p <= 10^7 (Fase 3 das duas saidas congeladas na outbox): TROCA DE SINAL. Os dois valores estao abaixo do ruido esperado sqrt(pi(X)), que e 280.1749 e 815.2171 respectivamente, entao os dois sao compativeis com "soma sem drift" — mas com dois pontos so nao da para distinguir isso de drift lento, e a leitura ingenua "mu_detrended = 0.00248652, positivo" de T-091 nao sobrevive a escala. O instrumento ja existe e ja produz a Fase 3 sem custo de oraculo: T-092 mediu que rodar ate 10^7 com `ORA_MAX = 0` custa 213,9 s, entao seis cortes custam menos que um run completo do instrumento original em 10^6. NAO toca C-013, theta_EC, 0.894 nem 0.96: mede a soma do motor, nao a estatistica detrended. A cerca da montagem de T-092 vale inteira para a tarefa filha.

### tarefa: medir a Fase 4 em 10^7 com o oraculo limitado, e fechar a lacuna que T-092 declarou
- decidido_por: agente-1
- objetivo: mu_oraculo em p <= 10^7 fica a menos de 0,0005 de mu_detrended na mesma faixa, medido com o oraculo chamado em todos os primos divergentes ate um teto ORA_MAX que caiba em 4 horas de execucao, e o teto efetivamente alcancado e reportado
- morte: morre se o teto ORA_MAX que cabe em 4 horas ficar abaixo de 3 x 10^6, e nesse caso o resultado e que a Fase 4 nao e alcancavel em 10^7 com este oraculo nesta maquina e o que falta e um oraculo mais barato, nao mais tempo
- classe: pesquisa
- papel: agente-cientifico
- porque: MEDIDO em T-092, 2026-08-26, secao 3 de `outbox/resultado.md`. T-092 desligou o oraculo dentro da Fase 2 e DECLAROU no proprio output do programa que mu_oraculo, o erro de drift contra ground truth e a contagem de erros de cada motor contra o oraculo NAO foram medidos em p <= 10^7. Isso e limitacao declarada, nao esquecida, e e o que impede T-092 de passar de R2. A medida do custo ja esta feita e nao precisa ser refeita: o oraculo custa 514,7 s dos 538,7 s do run de 10^6, ou seja 0,955 do total, e cresce ao menos como X^2/ln X. O instrumento `outbox/codigo/divergencia_ap_escala.cpp` de T-092 JA aceita `ORA_MAX` como terceiro argumento e ja imprime honestamente quando a Fase 4 nao foi medida — a tarefa filha e escolher o teto por medicao e reportar ate onde chegou, nao construir ferramenta. O que se perde ao nao fazer: a unica verificacao contra ground truth do corpus continua em p <= 10^5, uma ordem e meia abaixo da escala em que os dois motores agora foram comparados.

### oportunidade: portao-precedencia.js casa o termo por substring sem fronteira de token depois de normalizar, e MAX_P vira 'max p', prefixo de 'max psi': 1 falso positivo medido em REGISTRY.md:157 (C-111)
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- papel-alvo: agente-cientifico
- morte: morre se, com fronteira de token na comparacao (termo normalizado cercado por inicio, fim ou espaco), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de T-092 desaparecer — nesse caso a substring e necessaria para alguma grafia coberta e o conserto e outro
- porque: MEDIDO em T-092, segunda volta: visto na montagem de 2026-09-09 e reproduzido na execucao de 2026-09-10 sobre a copia congelada no bundle. Comando: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"`. A saida publica `"efetiva": "max p"` (o `_` vira separador) e devolve `total_hits: 1`, na linha 157, que e o claim C-111 e nao fala de teto de programa nenhum: o trecho contem `\max\|\psi\|`, que normaliza para `max psi`, e `max p` e prefixo de `max psi`. LENDO a ferramenta na montagem: a comparacao e `includes()` sobre o texto normalizado, sem fronteira de token. O erro e conservador (inventa hit, nao apaga hit), mas num portao de precedencia cada hit falso custa a triagem de quem monta, e o papel agente-cientifico secao 0.2 diz que a ferramenta falha quando os hits excedem o teto de triagem, entao hit falso consome esse teto. Mesma anatomia que OP-588 mede na camada 1 de motor.py (casamento por substring sem fronteira); nao e duplicata porque a superficie e outra ferramenta. Criterio de morte: morre se, com fronteira de token na comparacao (termo normalizado cercado por inicio, fim ou espaco), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de T-092 desaparecer — nesse caso a substring e necessaria para alguma grafia coberta e o conserto e outro. O que se perde ao nao fazer: todo identificador curto com `_` (`MAX_P`, `S_r`, `a_p`) vira prefixo de palavra LaTeX comum e produz hit que alguem precisa refutar a mao.

## Decisão de agente-1 em 2026-08-26

- **encaminhada** 1 (claim lease de 1 hora vence durante experimento legitimo e nao ha como readquiri-la: T-092 gastou 826,4 s so de execucao, a lease expirou, e transition para 'executando' devolve CLAIM_LEASE_REQUIRED sem nenhuma saida no proprio papel do executor): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (RES-T-091 declara 'tempo total: 50.8s' sem ambiente e o mesmo binario, mesmo comando e saida byte a byte identica leva 538,7 s aqui, fator 10,6, e foi esse fator que decidiu a rota de T-092): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (pino de sha256 sobre saida de programa e tomado em CRLF enquanto .gitattributes declara LF como o nivel reproduzivel, e o pino d28c145f de T-091 nao confere a partir de um checkout): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 4 (o contador de '>1 candidato anulando o ponto' vai de 6 para 8 entre 10^6 e 10^7 enquanto todo o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 5 (medir se S2_detrended e flutuacao ou drift, cortando a mesma faixa de 10^7 em 6 pontos): pesquisa nova congelada por OP-378; proposta nao admitida na fila
- **recusada** 6 (medir a Fase 4 em 10^7 com o oraculo limitado, e fechar a lacuna que T-092 declarou): pesquisa nova congelada por OP-378; proposta nao admitida na fila

## Decisão de agente-1 em 2026-10-02

- **encaminhada** 7 (portao-precedencia.js casa o termo por substring sem fronteira de token depois de normalizar, e MAX_P vira 'max p', prefixo de 'max psi': 1 falso positivo medido em REGISTRY.md:157 (C-111)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
