---
id: research.historico.governanca-papeis-agente-cientifico
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/agente-cientifico.md
criado_em: 2026-08-04
atualizado_em: 2026-09-15
---

# Histórico — agente-cientifico.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | f840e97d0757 |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | papel tinha 8 linhas e nenhuma instrucao operacional; ground truth, controles, seeds e rastreabilidade viviam so no AGENTS.md | f5b56df50155 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 926f76f2cbee |
| 4 | 2026-08-12 | arquiteto | fluxo descrito pelo dono | correcao | executor passa a propor tarefa e oportunidade pela outbox; confirmar e dever do revisor | 9307acc851c8 |
| 5 | 2026-08-25 | arquiteto | OP-403 | correcao | OP-403 mostrou que cmd.exe consome o acento circunflexo em execSync e pode fabricar proveniencia; o papel agora exige Git por argv e guarda antes/depois distinto. | 49fd6e399b5d |
| 6 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 2f8329a3431e |
| 7 | 2026-08-26 | arquiteto | OP-249, OP-251 e OP-344 | correcao | o papel passou a declarar padroes tipados opcionais para codigo e tabelas reprodutiveis e esclareceu que a montagem pode acrescentar caminhos concretos | 437bbea2e4ca |
| 8 | 2026-08-26 | arquiteto | OP-370 | correcao | a pergunta de transferência entre frentes passou a alcançar o executor antes da entrega, com resposta negativa curta ou registro dos riscos no ramo positivo | 45e6c7cb49cd |
| 9 | 2026-08-26 | arquiteto | OP-113 | correcao | documentada a recuperação de deriva legítima entre plan e build por refresh explícito, sempre após examinar o conjunto de mudanças | c6c8f64de0ff |
| 10 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 3e7aa07685b9 |
| 11 | 2026-08-26 | arquiteto | OP-336, OP-445, OP-448 e OP-458 | correcao | unificada a vigência de artefatos de outbox: terminal entra como imutável e estado vivo exige fotografia explicitamente fixada no manifesto | 91eb30e9a11b |
| 12 | 2026-08-27 | arquiteto | OP-480 e OP-414 | correcao | a secao de propriedade ainda mandava ler e citar legacy/ depois da exclusao da pasta; atualizada a autoridade viva para fontes-legadas/, preservadas citacoes historicas e documentado o par caminhoLegado/relativoLegado | 233014248f2a |
| 13 | 2026-08-30 | arquiteto | OP-474; OP-468 | correcao | OP-468 absorvida pela correcao de causa-raiz da OP-474: o executor agora remede a evidencia da devolucao, registra divergencia e preserva faixa autenticada ou pre-registro congelado por errata datada fora dela, em vez de obedecer redacao sugerida que publicaria erro ou apagaria o controle | 349f2478b9ea |
| 14 | 2026-08-30 | arquiteto | OP-437 | correcao | OP-437: saidas textuais novas passam a publicar sha256 sobre LF, que e a forma entregue por checkout sob .gitattributes; arquivos -text e binarios preservam bytes brutos, e pinos historicos CRLF recebem errata com ambas as convencoes em vez de reescrita | db67bb124f1c |
| 15 | 2026-08-30 | arquiteto | OP-074; OP-093; OP-377; OP-481 | correcao | OP-074, OP-093, OP-377 e OP-481 mostraram quatro falhas da mesma causa: lista manual pode omitir simbolo, grafia, termo do objeto ou ser alterada por escapes. O portao passa a derivar termos do contrato e registros, publicar consultas efetivas/code points, exigir controles positivos e limitar zero ao conjunto realmente consultado. | 9ad23b8f5ded |
| 16 | 2026-08-30 | arquiteto | OP-253 | extensao | OP-253 mostrou que corrigir listas e grafias ainda perde 2·ln2 quando separadores e Unicode variam; o portao passa a usar portao-precedencia.js, que normaliza Unicode/ASCII/LaTeX, publica consultas efetivas e code points, exige controles positivos, falha em nao-UTF-8 e limita o volume de triagem. | ae0f58481089 |
| 17 | 2026-08-30 | arquiteto | OP-082 | correcao | OP-082: criterio de aceitacao passa a exigir medicao adversarial e denominador explicito; zero produzido por parser, lista, janela ou amostra nao pode ser imposto ao executor como verdade conferida. | 63648de803aa |
| 18 | 2026-08-30 | arquiteto | OP-104 | correcao | OP-104: criterio que usa o teto de contexto passa a nomear totalBytes e sua decomposicao exata, em vez de corpo do lote, soma de fontes ou tamanho do diretorio. | 0618c8c83ca4 |
| 19 | 2026-08-31 | arquiteto | OP-511 | extensao | OP-511: comparadores verbatim copiavam contadores locais que confundiam delimitadores em comentarios e strings; o papel passa a exigir o extrator canonico, preservando outboxes historicos e impedindo que futuras copias repitam o parser defeituoso | d8eebe08804c |
| 20 | 2026-08-31 | arquiteto | OP-417 | correcao | OP-417: a tabela de roteamento aceitava duas fases sem barra; somente migrada passa a encaminhar a entidade para research | 7807e6bb5b68 |
| 21 | 2026-08-31 | planejador | OP-339, conserto real em 2026-08-31 | extensao | OP-339: instrucoes.md de T-093 mandava ler largura final do bracket como barra de erro do minimizador e ela era o epsilon do double, sete ordens abaixo da incerteza real medida por pares bit-identicos | fda533d3b051 |
| 22 | 2026-09-01 | planejador | OP-346, conserto real em 2026-08-31 | extensao | OP-346: T-095 citou por caminho o detector de tautologia legado (mede se coluna do dataset e polinomio em p, nao se a formula candidata vale fora dos primos) em vez da sucessora ja entregue por T-013 para resolver OP-004, exigindo correcao manual do bundle | a26b3895107c |
| 23 | 2026-09-01 | planejador | OP-349, conserto real em 2026-08-31 | extensao | OP-349: banda de calibracao de tempo do bundle de T-068 reprovou por tempo uma implementacao 2,4x-2,6x mais rapida cujo valor batia por rota independente, porque o portao misturava valor com tempo sobre corridas de maquinas nao comparaveis | 95806c3245c6 |
| 24 | 2026-09-01 | executor | OP-440, conserto real em 2026-09-01 | correcao | OP-440: acrescenta norma na secao 5 (Benchmark) exigindo declarar estado da maquina e publicar segundos_cpu_somada/segundos_parede quando tempo de parede vira base de custo, porque tres agendas autonomas dividem os mesmos nucleos | 157268dcd988 |
| 25 | 2026-09-01 | executor | OP-367, conserto real em 2026-09-01 | correcao | OP-367: bundle podia omitir em silencio fonte existente no disco (retrospectiva-20 e -21/ago sumiram das tres tabelas de prova-contexto sem exclusao registrada) | a931f9eb011c |
| 26 | 2026-09-01 | executor | OP-447, conserto real em 2026-09-01 | correcao | OP-447: acrescenta na secao 3 (ground truth) exigencia de declarar, ao lado do ancoramento contra grandeza antiga, se existe perturbacao que mova a grandeza nova e deixe o ancoramento fixo, apos medir em RC-T-107 que 21 de 21 celulas conferindo A=max/min nao exercita nenhum argumento de Q=P75/P25 | 012a4b6d542d |
| 27 | 2026-09-01 | executor | OP-451, conserto real em 2026-09-01 | correcao | OP-451: acrescenta na secao 0.3 exigencia de que toda linha de Referencias nao resolvidas que afirme ausencia sobre arquivo ja hasheado pela montagem cite a secao buscada ou a contagem, apos T-113 declarar indisponivel um dado que estava no mesmo arquivo transcrito | 1926a3d00a02 |
| 28 | 2026-09-15 | executor | T-156 | extensao | busca-literal.js (research:buscar, ja exercitada por npm test) nao era nomeada entre crases em nenhum papel, entao montar-contexto.js:528 (ferramentasDoPapel) nunca a incluia no bundle e o agente que acordava dentro de um bundle continuava sem ela ao alcance; acrescentada como ferramenta canonica de busca literal na secao 0.2, com o motivo do bug -iF/SIGABRT que ela fecha (OP-598) | 13c56b98548f |
| 29 | 2026-10-27 | agente-cientifico | T-273 | extensao | T-273: paragrafo no Aceite sobre as duas entradas em executando; a rota direta e so do signatario de contexto_pronto e o conserto de devolucao segue pela lease de 5 min | 59139b2f8c9a |
| 30 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013: ponteiros para arquivos de norma removidos passam a apontar para FLUXO.md, AGENTS.md ou DECISOES.md; nenhuma regra do papel mudou | 2f4eb0b8e337 |
