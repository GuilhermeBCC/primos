---
id: RES-T-195
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-195
ator: codex-ator-b
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# RES-T-195 — fonte inteiro dos sete casos de RES-T-184

## Escopo e regra

Esta é uma leitura de fonte, R1, sem executar os programas. O instrumento é `research/tarefas/T-195/fontes/gerar-colecao.js`; `node research/tarefas/T-195/fontes/gerar-colecao.js` extraiu 18 blobs históricos de `4dcad5c4`, com texto integral em `bundle/arquivos/research/tarefas/T-195/fontes/colecao-blobs.md` e índice em `mapa-blobs.md`. O SHA-256 da coleção LF é `a45fb0639d5f4d8391dc475609034acb9fe3194b8a24cae66e395f8c6d50e731`. As referências `blob:L` abaixo são linhas do **fonte** dentro dessa coleção, conferidas por leitor `node -e` sobre o bundle congelado. A regra é RES-T-184 §1.2: uma saída que imprime a grandeza e vínculo ao objeto localiza; escala ou domínio diverso recebe marca `escala`. Saída literal de hipótese não demonstra a célula. Este julgamento foi feito depois de leituras exploratórias durante a montagem, portanto não se apresenta como pré-registro cego.

## Sete decisões

| claim | decisão | evidência no fonte inteiro e limite |
|---|---|---|
| C-016 | **localizado (`escala`)** | `cm_engine.cpp`, blob `98ff0dbe2994`: L193–L236 usa Cornacchia e filtro Legendre mod 3; L291–L295 inclui `secp256k1 (D=7)`; L317–L329 confronta `cm_ap` com `count_ap`; L338 imprime `ok/total`, L340 zero falhas e L344 imprime `Speedup` contra força bruta. É a forma da célula: acertos/testes, falhas e aceleração. `MAX_P` pode ser argumento (L288), e o fonte não demonstra `14.351/14.351` nem `700×`. |
| C-018 | **não localizado nos candidatos congelados** | `sato_tate.js`, `3003f8a54551`, L13 limita `p` a 15.000, L50 imprime total, L51 e L67 histograma de `cos(θ_p)`, L73–L74 amarra a secp256k1; não há comparador com arco-seno nem precisão de três casas. `funcao_L_v2.cpp`, `d7b0e438bb86`, L417–L453 imprime distribuição, mas cabeçalho L433 é `Ideal(unif)`, L418 diz uniforme e L453 calcula KS contra uniforme. A linha que faltaria é a saída comparando densidade empírica com `1/(π√(1-x²))`, junto da precisão; nenhuma das linhas de saída desses dois fontes a contém. Isto não afirma inexistência de outro programa. |
| C-021 | **localizado (`escala`/domínio)** | `curvature_capstone.cpp`, `082fb55fcf36`, L65–L68 identifica a hipótese da curvatura; L97–L106 calcula média observada e fórmula; a instrução de saída começa em L107 e **continua em L108–L109**, imprimindo `curv_medida`, `curv_teoria` e erro. O índice de T-184 havia cortado a instrução na L107. O programa usa grafo ER `G(30,80%)` (L66, L70–L72) e `k=4..6` (L76); não comprova a parte da célula sobre 8 Paley Ramanujan ou quatro pilares. A grandeza computacional do enunciado, conforme RES-T-184 §1.1, está impressa. |
| C-045 | **não localizado como claim composto** | `validacao_forte_rh.cpp`, `a824063f9642`, L127–L136 imprime o resultado de Nicolas, e L377–L383 resume as frentes A–D, declarando **três** frentes, não seis equivalências. `validador_massivo.cpp`, `16b395d10d35`, L399–L411 imprime teste de Robin. `frente_a_nicolas.cpp`, `90106d2f0504`, L112–L128 também é Nicolas; `sonda_rh_stream.cpp`, `92ef5086c0e6`, L277–L286 resume T1/T3/T5; `validacao_v2.cpp`, `7bdf6e7195cd`, L394–L405 resume três partes. A linha que faltaria é a saída que enumera seis equivalências RH e suas seis verificações sem violação; nenhuma saída dos cinco fontes faz isso. Os subtestes parciais não localizam o claim inteiro. |
| C-063 | **não localizado nos candidatos congelados** | `exp13_padic.py`, `76c941c254f2`, L414–L442 imprime síntese de Exp 1–13; L432–L436 lista quatro barreiras em texto fixo, sem contar dez barreiras ou 25 experimentos. Os outros `exp6`, `exp9`, `exp11b`, `exp17` (blobs `2fc57d1e8d91`, `687f29e63b43`, `d14924af69b8`, `785935fb7765`) imprimem resultados próprios, não uma agregação de 15 scripts, três curvas por barreira ou 10 barreiras. A linha que faltaria é uma saída de agregador que imprima essas contagens e relacione cada barreira às curvas; não está nesses cinco fontes. |
| C-107 | **não localizado nos candidatos congelados** | `fatoracao_hecke_eisenstein.py`, `5cabef21ac96`, L83–L103 faz validação até `N=10000`, interrompendo contagem direta em `p>1000`; L145–L151 imprime comparação de `a_p` e L265–L279 coeficientes. A linha que faltaria é a saída de benchmark com **contagem de primos**, **tempo em segundos** e razão de desempenho para a mesma execução. Não há nela `455M`, `389s` ou `60×`; fonte de engine de escala não foi identificado neste conjunto. |
| C-110 | **não localizado nos candidatos congelados** | `btt_cun_investigation.py`, `0ce3badef80d`, L130–L142 define `V_hat` e compara com `k*ln(k)`; L210–L216 imprime essas colunas. `btt_r3_validation.py`, `c0a1c0e04ccd`, L403–L411 repete `V_hat` contra `k*ln(k)`. Nenhum imprime os pares da célula `1546/64.8`, `30300/115.6`, `722013/185.5` ou uma comparação com cota de CUN Forte. A linha que faltaria é a saída de `V_hat` e cota forte, no mesmo `k`, sob a normalização declarada. |

As cinco decisões negativas são circunscritas aos **18 blobs nomeados e congelados**. Elas não convertem ausência de saída nestes arquivos em ausência no acervo histórico inteiro. Em cada uma a linha exigida foi especificada ao lado das linhas reais que a poderiam conter; não resta `indecidivel` sem fonte nomeada.

## Contagem e critério de morte

Comando regenerável para a soma, com as parcelas das tabelas de RES-T-184 §2 e RES-T-129 §1.5: `node -e "console.log({B:28,localizados_184:6,novos_localizados_195:2,total:28+6+2,limiar:35})"` → `{ B: 28, localizados_184: 6, novos_localizados_195: 2, total: 36, limiar: 35 }`. São **claims contados**, não densidade ou percentual. **O ramo 2 do critério de morte de T-129 passa a disparar**, inclusive na leitura estrita `>35` discutida em RES-T-184 §1.4. A conclusão refere-se ao critério operacional; não valida cientificamente os claims nem reproduz os números das células. C-066 continua fora desta soma, conforme a classificação `sem-grandeza` de RES-T-184.

## Limites e anomalias

- C-016 e C-021 têm impressor da **forma** da grandeza; nenhum resultado de execução foi congelado que regenere os números da célula. A marca `escala` é essencial.
- C-018 tem histograma no objeto correto, mas o comparador explícito em `funcao_L_v2.cpp` é uniforme; o fonte de `sato_tate.js` não faz teste de aderência ao arco-seno.
- C-045 tem evidência fragmentada para Nicolas e Robin, e títulos de outras sondas RH. O número **seis equivalências** não sai de nenhum resumo examinado.
- Esta rodada não promove, retrata ou altera claim; a barra de evidência de AGENTS.md continua exigindo revisão crítica e integração independentes.
