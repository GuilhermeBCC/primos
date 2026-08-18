# Diario de pesquisa

Este arquivo recebe um resumo de cada ciclo automatizado ou manual.

## Ciclo 2026-04-10 11h24 America/Sao_Paulo (verificacao R086 H-TAB-008)

- Verificacao: `V103` auditou `R086-H-TAB-008-2026-04-10.md` por recalculo
  independente a partir das cinco sequencias-base de cauda `12000`.
- Resultado: `ok`. O recalculo confirmou `10/15` rhos positivos, mediana
  `0.040544`, `11/15` vitorias contra o binario, apenas `2/15` acima do p90
  permutado e classificacao objetiva `refutado`.
- Acoes tomadas: registrado `V103`; script salvo em
  `pesquisa/07-verificacoes/scripts/V103-recalcula-R086-H-TAB-008.py`;
  nenhuma mudanca em `avancos.md`, `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-10 11h03 America/Sao_Paulo (E081 H-TAB-008 matriz mod 30)

- Experimento: rodei `E081` para testar `H-TAB-008`, medindo `A_trans` da
  matriz local de transicoes mod `30` contra `M_A012` nas caudas `200M-1B`.
- Resultado: `R086` refutou a formulacao. `A_trans` foi positivo em `10/15`
  celulas e venceu o binario em `11/15`, mas a mediana rho foi `0.040544` e
  so `2/15` celulas superaram o p90 permutado.
- Proximo passo: nao reabrir matriz ordenada mod `30` nesta forma; se a ponte
  LOS -> `A-012` voltar, precisa de estatistica condicional nova.

## Ciclo 2026-04-10 10h51 America/Sao_Paulo (revisao teorica H-TAB-008)

- Trabalho teorico: revisei `H-TAB-008` apos sua abertura concorrente,
  adicionando calibragem LOS/Hardy-Littlewood/Shiu e controle permutado.
- Conclusao: a hipotese matricial segue testavel, mas agora exige superar
  tambem um nulo por permutacao de `A_trans` entre blocos.
- Proximo passo: executar `E081` incluindo o percentil do `rho` real contra
  o controle permutado em cada celula escala-janela.

## Ciclo 2026-04-10 10h47 America/Sao_Paulo (E080 H-TAB-005 20000 primos)

- Experimento: rodei `E080` ampliando `H-TAB-005` dos primeiros `10000` para
  `20000` primos, ate `p = 224737`, pela mesma leitura estrutural de estreias
  `f(q)=p_n`.
- Resultado: `R085` ficou `inconclusivo`: houve `3689` saltos nao triviais,
  todos unitarios, e `0` colisoes `f(q)=p_n`; nenhum `J(p)` composto apareceu.
- Proximo passo: se a linha do MDC voltar, testar prefixo maior que `20000`
  primos ou buscar uma explicacao estrutural para fibras unitarias.

## Ciclo 2026-04-10 10h45 America/Sao_Paulo (E079 H-TAB-005 10000 primos)

- Experimento: rodei `E079` ampliando `H-TAB-005` dos primeiros `5000` para
  `10000` primos, ate `p = 104729`, pela leitura estrutural de estreias
  `f(q)=p_n`.
- Resultado: `R084` ficou `inconclusivo`: houve `1935` saltos nao triviais,
  todos unitarios, e `0` colisoes `f(q)=p_n`; nenhum `J(p)` composto apareceu.
- Proximo passo: se a linha do MDC voltar, testar prefixo maior (`20000` ou
  `50000`) com controle de tamanho do JSON bruto.

## Ciclo 2026-04-10 10h44 America/Sao_Paulo (hipotese H-TAB-008)

- Trabalho teorico: formulei `H-TAB-008` como sucessora de `H-TAB-007/R081`,
  trocando o indicador binario de repeticao mod `30` por energia local da
  matriz ordenada de transicoes entre classes coprimas.
- Conclusao: a ponte LOS -> `A-012` passa a ter uma versao testavel mais rica:
  `A_trans` deve organizar `M_A012 = -corr(gap/ln(p), residual*ln(p)^2)` e
  superar a estatistica binaria de `H-TAB-007`.
- Proximo passo: executar `E081` nas caudas `200M`, `300M`, `400M`, `500M` e
  `1B`, com janelas `100`, `150` e `200`.

## Ciclo 2026-04-10 10h44 America/Sao_Paulo (verificacao H-TAB-004/005)

- Verificacao: `V102` auditou logicamente `H-TAB-004/H-TAB-005` no arquivo
  `H-TAB-004-006-fq-microestrutura.md`, comparando a formulacao atual com
  `R075`, `R076`, `R078`, `R080`, `A-021` e a correcao de `V094`.
- Resultado: problemas menores. A tipagem corrigida de `H-TAB-004` esta
  consistente e `H-TAB-005` continua corretamente inconclusiva, mas o arquivo
  mistura uma equivalencia ja consolidada, uma conjectura ativa e uma hipotese
  refutada no mesmo cabecalho ativo.
- Acoes tomadas: registrado `V102`; adicionada tarefa no backlog para separar
  ou ajustar os status documentais de `H-TAB-004/005/006`.

## Ciclo 2026-04-10 10h44 America/Sao_Paulo (verificacao logica H-TAB-007)

- Verificacao: `V101` auditou logicamente `H-TAB-007-repulsao-residuo-mod30.md`
  contra `R081`, `V098` e o backlog.
- Resultado: `ok`. A classificacao `inconclusivo` e a permanencia como ponte
  parcial ativa sao consistentes: o deficit mod `30` fechou, mas a associacao
  com `A-012` ficou em `6/15`, abaixo do sucesso e acima da refutacao.
- Acoes tomadas: registrado `V101`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`, pois a tarefa de reformulacao ja existia.

## Ciclo 2026-04-09 02h23 America/Sao_Paulo (verificacao R083 H029)

- Verificacao: `V100` auditou `R083-H029-2026-04-09.md` por recalculo
  independente a partir do bruto
  `E078-h029-cancelamento-cruzado-2026-04-09T05-05-02-198Z.json`.
- Resultado: `ok`. O recalculo confirmou `24/36` Spearman positivos para
  `-T-C_cancel`, mediana `0.1071`, vitoria sobre as tres energias em `15/36`,
  argmax de `C_cancel` no tercil de menor `T` em `15/36` e classificacao
  objetiva `refutado`.
- Acoes tomadas: registrado `V100`; script independente salvo em
  `pesquisa/07-verificacoes/scripts/V100-recalcula-R083-H029.py`; nenhuma
  mudanca em `avancos.md`, `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-09 02h05 America/Sao_Paulo (E078 H029 cancelamento cruzado)

- Experimento: rodei `E078` no mesmo grid de `R071/R077/R082`, reconstruindo
  as bandas `low/mid/high` de `D = diff(c2_W)/diff(ln p)` e medindo
  `C_cancel = -X_cross / E_diag`.
- Resultado: `R083` refutou `H029`. `rho(-T,C_cancel)` foi positivo em
  `24/36` celulas, com mediana `0.1071`, mas so venceu simultaneamente
  `E_low`, `E_mid` e `E_high` em `15/36`, e o argmax de `C_cancel` caiu no
  tercil de menor `T` tambem em `15/36`.
- Proximo passo: `PA-003` volta a ficar sem hipotese ativa; nao reabrir essa
  frente com bandas isoladas, coerencia de fase ou cancelamento cruzado nesta
  formulacao.

## Ciclo 2026-04-09 01h America/Sao_Paulo (hipotese H029 para PA-003)

- Trabalho teorico: formulei `H029-cancelamento-cruzado-amplitude-ponderada-textura-log-c2`
  como sucessora de `H028`, usando os termos cruzados reais da identidade de
  `T^2` entre as bandas `low/mid/high`.
- Conclusao: `PA-003` volta a ter hipotese ativa com previsao testavel; a
  variavel nova mira cancelamento efetivo entre bandas, nao energia isolada
  nem coerencia media de fase.
- Proximo passo: executar `E078` no grid de `R071/R077/R082` e decidir se
  `C_cancel` organiza o ranking local de `T`.

## Ciclo 2026-04-09 01h23 America/Sao_Paulo (verificacao R082 H028)

- Verificacao: `V099` auditou `R082-H028-2026-04-09.md` por recalculo
  independente a partir do bruto
  `E077-h028-coerencia-fase-interbanda-2026-04-09T04-06-06-788Z.json`.
- Resultado: `ok`. O recalculo confirmou `16/36` Spearman positivos para
  `T-C_phase`, mediana `-0.0714`, vitoria sobre as tres energias em `1/36`,
  argmin de `T` na metade inferior de `C_phase` em `16/36` e classificacao
  objetiva `refutado`.
- Acoes tomadas: registrado `V099`; script independente salvo em
  `pesquisa/07-verificacoes/scripts/V099-recalcula-R082-H028.py`; nenhuma
  mudanca em `avancos.md`, `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-09 01h06 America/Sao_Paulo (E077 H028 coerencia de fase interbanda)

- Experimento: rodei `E077` no mesmo grid de `R071/R077`, reconstruindo as
  bandas `low/mid/high` da derivada logaritmica de `c2`, calculando sinais
  analiticos por Hilbert e a coerencia assinada `C_phase`.
- Resultado: `R082` refutou `H028`. `rho(T,C_phase)` foi positivo em apenas
  `16/36` celulas, com mediana `-0.0714`, e so venceu simultaneamente
  `E_low`, `E_mid` e `E_high` em `1/36`.
- Proximo passo: `PA-003` volta a ficar sem hipotese ativa; so reabrir com
  variavel nova que nao repita bandas isoladas nem coerencia de fase assinada.

## Ciclo 2026-04-09 00h44 America/Sao_Paulo (hipotese H028 para PA-003)

- Trabalho teorico: formulei `H028-coerencia-de-fase-interbanda-textura-log-c2`
  como sucessora de `H027`, usando alinhamento de fase ponderado entre bandas
  `low/mid/high` na coordenada `ln(p)`.
- Conclusao: `PA-003` volta a ter hipotese ativa, agora relacional e testavel;
  a previsao central e que blocos com menor `T` tenham menor `C_phase`, e que
  essa estatistica supere energias de banda isoladas.
- Proximo passo: executar `E077` no grid de `R071/R077` e decidir se
  coerencia de fase realmente organiza o ranking local de `T`.

## Ciclo 2026-04-09 00h22 America/Sao_Paulo (verificacao R081 H-TAB-007)

- Verificacao: `V098` auditou `R081-H-TAB-007-2026-04-09.md` por recalculo
  independente a partir das cinco sequencias-base `200M-1B` usadas em `E074`.
- Resultado: `ok`. O recálculo confirmou taxa global abaixo de `1/8` em `5/5`
  escalas, medianas locais abaixo de `1/8` para `W = 100, 150, 200` em `5/5`
  escalas, associacao positiva entre deficit e `-corr(A-012)` em `6/15`
  celulas e classificacao objetiva `inconclusivo`.
- Acoes tomadas: registrado `V098`; script independente salvo em
  `pesquisa/07-verificacoes/scripts/V098-recalcula-R081-H-TAB-007.py`;
  nenhuma mudanca em `avancos.md`, `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-09 00h04 America/Sao_Paulo (E074 H-TAB-007 repulsao mod 30)

- Experimento: rodei `E074` para testar `H-TAB-007` nas mesmas caudas `200M`,
  `300M`, `400M`, `500M` e `1B` de `A-012`, medindo repeticao de residuo mod
  `30` em pares consecutivos e sua associacao local com
  `corr(gap / ln(p), residual * ln(p)^2)`.
- Resultado: `R081` ficou `inconclusivo`. A taxa global de repeticao mod `30`
  ficou abaixo de `1/8` em `5/5` escalas (`0.0510-0.0566`), e as medianas
  locais de `W = 100, 150, 200` tambem ficaram abaixo de `1/8` em `5/5`
  escalas; mas a associacao `deficit` vs `-corr(A-012)` so foi positiva em
  `6/15` celulas escala-janela.
- Proximo passo: se a ponte Tabela 3 -> `A-012` voltar, trocar a estatistica
  binaria de repeticao por matriz de transicao residual ou vies por par
  ordenado.

## Ciclo 2026-04-08 23h34 America/Sao_Paulo (sintese teorica medias largas vs. textura local)

- Trabalho teorico: revisei a literatura sobre medias do erro de Mertens com
  foco em Zhao (2025), Diamond-Pintz (2009) e Akbary-Ng-Shahabi (2014), e
  registrei a nota `06-sintese/2026-04-08-medias-largas-vs-textura-local.md`.
- Conclusao: a teoria atual controla bias integrado e oscilacao global do
  produto, mas nao explica diretamente a textura curta medida por
  `T = RMS(diff(c2_W)/diff(ln p))`; `PA-003` continua genuinamente local.
- Proximo passo: se `PA-003` voltar, formular hipotese testavel de coerencia
  ou fase local em `ln(p)`, nao de media larga do erro.

## Ciclo 2026-04-08 23h22 America/Sao_Paulo (verificacao R080 H-TAB-005)

- Verificacao: `V097` auditou `R080-H-TAB-005-2026-04-08.md` por recalculo
  independente a partir do bruto
  `E075-h-tab-005-busca-jp-ampliada-2026-04-09T02-03-18Z.json`.
- Resultado: `ok`. O recalculo confirmou `5000` passos ate `p=48611`, `1025`
  passos nao triviais, `3975` unitarios, `0` colisoes `f(q)=p_n`, `0` saltos
  compostos e os tres controles terminais (`48523`, `48563`, `48589`).
- Acoes tomadas: registrado `V097`; script independente salvo em
  `pesquisa/07-verificacoes/scripts/V097-recalcula-R080-H-TAB-005.py`;
  nenhuma mudanca em `avancos.md`, `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 23h02 America/Sao_Paulo (E075 H-TAB-005 em faixa maior)

- Experimento: rodei `E075` para ampliar a busca do primeiro salto composto
  `J(p) = MDC_n / MDC_{n-1}` dos primeiros `2000` para os primeiros `5000`
  primos, usando fatoracao distinta de `p_n - 1`.
- Resultado: `R080` ficou `inconclusivo` com reforco empirico. Nao houve
  nenhuma colisao `f(q)=p_n` nem salto composto ate `p=48611`; os `1025`
  passos nao triviais observados seguiram todos unitarios.
- Proximo passo: formular `E074` para `H-TAB-007` ou, se a frente residual do
  MDC voltar, empurrar `H-TAB-005` para um prefixo ainda maior.

## Ciclo 2026-04-08 23h10 America/Sao_Paulo (sintese teorica PA-003 apos H027)

- Trabalho teorico: revisei a fronteira da literatura para `PA-003` apos
  `R077`, com foco em Mertens, Diamond-Pintz, Lamzouri, Akbary-Ng-Shahabi,
  Rubinstein-Sarnak e Zhao, e registrei a nota
  `06-sintese/2026-04-08-fase-bandas-textura-local.md`.
- Conclusao: a leitura "oscilacao em `ln(p)`" continua correta, mas `H027`
  falhou porque janela curta depende de interferencia fase-banda; energia de
  banda isolada nao resume `T`.
- Proximo passo: se `PA-003` voltar, formular hipotese testavel de coerencia
  ou fase relativa entre bandas em `ln(p)`, nao de energia isolada.

## Ciclo 2026-04-08 22h23 America/Sao_Paulo (verificacao R079 H-TAB-006)

- Verificacao: `V096` auditou `R079-H-TAB-006-2026-04-08.md` por recalculo
  independente a partir do bruto
  `E076-h-tab-006-variancia-inf-inversao-2026-04-09T01-05-31Z.json` e das
  sequencias-base das cinco caudas, com controle exato reconstruido via
  `E073-h-tab-005-saltos-unitarios-2026-04-09T00-03-49Z.json`.
- Resultado: `ok`. O recálculo confirmou `0/12000` pontos inativos em
  `200M-1B`, `0` janelas totalmente inativas para `W=100,150,200`, `0/5`
  escalas com contraste viavel, e no prefixo exato `1987` ativos, `13`
  inativos, primeiro ativo `23` e ultimo inativo `43`.
- Acoes tomadas: registrado `V096`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 22h05 America/Sao_Paulo (E076 H-TAB-006 refutada)

- Experimento: rodei `E076` para testar `H-TAB-006` por contraste de
  `std(inf)` entre janelas com e sem inversao ativa nas caudas `200M-1B`.
- Resultado: `R079` refutou a formulacao escrita. As cinco escalas tinham
  `0/12000` pontos inativos; logo nao existe grupo de controle para
  comparar janelas `100`, `150` e `200`.
- Proximo passo: manter a frente auxiliar focada em `H-TAB-005` e, se a
  ponte com `A-012` voltar, reformular com variavel local graduada.

## Ciclo 2026-04-08 21h42 America/Sao_Paulo (revisao teorica A-012 vs. LOS)

- Trabalho teorico: revisei a conexao entre a microestrutura curta
  `A-012`-`A-015` e o efeito de Lemke Oliver-Soundararajan com foco em
  classificacao, nao em abrir hipotese nova.
- Conclusao: LOS fica como literatura vizinha relevante para vieses de
  residuos consecutivos, mas nao como derivacao direta da estatistica
  `gap/residual`; `A-012` segue como padrao empirico proprio do projeto.
- Proximo passo: se a frente voltar, formular uma estatistica comum entre
  residuos consecutivos e `A-012` antes de abrir nova hipotese.

## Ciclo 2026-04-08 21h32 America/Sao_Paulo (estado da arte e H-TAB-007)

- Trabalho teorico: revisao do estado da arte em distribuicao de primos,
  gaps, produto de Mertens e progressoes aritmeticas.
- Conexoes identificadas com a pesquisa:
  1. A-012 a A-015 (microestrutura curta) sao a manifestacao local do efeito
     Lemke Oliver-Soundararajan (LOS, 2016): anti-correlacao de residuos
     consecutivos mod q. Isso dao referencia formal para o fenomeno.
  2. H-TAB-005 reformulada como conjectura de injetividade da funcao f(q).
     A literatura (Linnik, Xylouris) nao resolve a questao; sob GRH o primeiro
     contraexemplo pode existir mas ser muito grande.
  3. A textura logaritmica de c2 (A-020) e compativel com o modelo de crivo
     de Granville — a sieve effect impoe estrutura local que supera o modelo
     puro de Cramer.
- Nova hipotese formulada:
  H-TAB-007: pares consecutivos (p_n, p_{n+1}) exibem repulsao de residuo
  mod 30 (P_3#), correlacionando com a anti-correlacao de A-012. Testavel
  com dados ja disponiveis via Tabela 3.
- Previsao adicional: a borda difusa 275-325 (A-013) deve deslocar para
  janelas maiores em escalas mais altas, porque o sinal LOS decai como
  1/ln^2(p) e precisa de janela maior para emergir do ruido.
- Documento criado: `06-sintese/2026-04-08-estado-da-arte-e-contribuicoes.md`.
- Proximo passo: formular E074 para testar H-TAB-007; verificar deslocamento
  de A-013 com escala de primos.

## Ciclo 2026-04-08 21h22 America/Sao_Paulo (verificacao R078 H-TAB-005)

- Verificacao: `V095` auditou `R078-H-TAB-005-2026-04-08.md` por recalculo
  independente a partir do bruto
  `E073-h-tab-005-saltos-unitarios-2026-04-09T00-03-49Z.json`.
- Resultado: `ok`. O recalculo confirmou `2000/2000` correspondencias,
  `0` saltos compostos, `0` colisoes `f(q)=p_n`, `1562` passos com razao `1`,
  `438` com razao prima e maior primo `17389`.
- Acoes tomadas: registrado `V095`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 21h04 America/Sao_Paulo (E073 H-TAB-005 em faixa maior)

- Experimento: rodei `E073` para testar `H-TAB-005` por busca direta de
  saltos compostos em `MDC_n / MDC_{n-1}` nos primeiros `2000` primos.
- Resultado: `R078` ficou `inconclusivo` com reforco empirico forte. Nao houve
  nenhuma colisao `f(q)=p_n` nem salto composto ate `p=17389`; a identidade
  residual `MDC_n / MDC_{n-1} = prod{q : f(q)=p_n}` fechou em `2000/2000`.
- Proximo passo: empurrar a busca do primeiro `J(p)` para alem de `17389` ou
  deixar a frente residual da Tabela 2 migrar para um teste proprio de
  `H-TAB-006`.

## Ciclo 2026-04-08 20h44 America/Sao_Paulo (revisao documental H-TAB-004)

- Trabalho teorico: fechei a acao corretiva aberta por `V094`, alinhei o
  status de `H-TAB-004` e registrei a revisao
  `05-revisoes/2026-04-08-20.md`.
- Conclusao: a hipotese ja esta reescrita com tipagem correta
  (`p_{entrada_tabela(q)} = f(q)`), entao a pendencia restante da frente
  auxiliar nao e mais formal; ela volta a ser `H-TAB-005/H-TAB-006`.
- Proximo passo: deixar o backlog da Tabela 2 focado nos saltos `J(p)` e em
  uma eventual variavel estrutural melhor para `H-TAB-006`.

## Ciclo 2026-04-08 20h43 America/Sao_Paulo (E072 H027 refutado)

- Experimento: rodei `E072` no grid de `R071/R074`, decompondo
  `D = diff(c2_W)/diff(ln p)` por DCT em bandas `low`, `mid` e `high` apos
  interpolacao uniforme em `ln(p)`.
- Resultado: `R077` refutou `H027`. `rho(T,E_mid)` foi positivo em apenas
  `18/36` celulas, com mediana `-0.0119`, e venceu `E_low`/`E_high` em
  apenas `4/36`. A leitura por banda intermediaria isolada nao explica `T`.
- Proximo passo: deixar `PA-003` sem hipotese ativa ate surgir sucessora que
  use variavel nova ou estatistica relacional entre bandas/fases em `ln(p)`.

## Ciclo 2026-04-08 20h40 America/Sao_Paulo (sintese teorica para H027)

- Trabalho teorico: registrei `06-sintese/2026-04-08-h027-faixas-logaritmicas-e-literatura.md`,
  conectando `H027` a Diamond-Pintz, Lamzouri, Akbary-Ng-Shahabi e Zhao.
- Conclusao: a literatura sustenta bem a leitura "oscilacao em `ln(p)`",
  mas nao entrega pronta a tese de banda intermediaria; isso continua sendo a
  parte realmente nova e testavel do projeto.
- Proximo passo: executar `E072` e decidir se a energia `mid` explica o
  ranking de `T` melhor que `low` e `high`.

## Ciclo 2026-04-08 20h41 America/Sao_Paulo (sintese teorica H-TAB-005)

- Trabalho teorico: pesquisei a frente residual de `H-TAB-005` na literatura
  do primo minimo em progressao aritmetica e registrei a nota
  `06-sintese/2026-04-08-colisoes-fq-e-saltos-do-mdc.md`.
- Conclusao: a formula exata residual e
  `MDC_n / MDC_{n-1} = prod{q : f(q)=p_n}`; logo `H-TAB-005` e precisamente a
  conjectura de que as fibras de `f(q)=P(1,q)` sao sempre unitarias.
- Proximo passo: testar em faixa maior o primeiro salto composto `J(p)` e, se
  a frente microestrutural voltar, usar `J(p)` ou contagem de inversoes ativas
  em vez do rotulo binario `is_primorial`.

## Ciclo 2026-04-08 20h39 America/Sao_Paulo (verificacao logica H-TAB-004)

- Verificacao: `V094` auditou logicamente `H-TAB-004` contra `R075` e `R076`.
- Resultado: `problemas graves`. O enunciado misturava o indice
  `entrada_tabela(q)` com o valor primo `f(q)`, de modo que a igualdade escrita
  estava errada como criterio testavel.
- Acoes tomadas: registrada a ressalva em
  `01-hipoteses/ativas/H-TAB-004-006-fq-microestrutura.md`, com `H-TAB-004`
  rebaixada para `inconclusiva` ate reformulacao tipada; backlog atualizado
  para reescrever o enunciado.

## Ciclo 2026-04-08 20h38 America/Sao_Paulo (verificacao A-021)

- Verificacao: `V093` auditou `A-021` por revisao logica, confrontando
  `avancos.md`, `H-TAB-002`, `H-TAB-003`, `R075`, `R076`, `V091`, `V092` e a
  nota teorica de `2026-04-08` sobre `f(q)`.
- Resultado: `ok`. A classificacao de `A-021` como identidade exata se
  sustenta por argumento elementar sobre divisibilidade em `phi(p_n#)` e
  `p_n#`; os pilotos numericos ficam apenas como confirmacao computacional.
- Acoes tomadas: registrado `V093`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 01h45 America/Sao_Paulo (hipotese H027 para PA-003)

- Trabalho teorico: formulei `H027-energia-banda-intermediaria-textura-log-c2`
  como sucessora de `H026/R074`, ancorando a frente de `PA-003` numa leitura
  espectral em `ln(p)` sem reabrir zeros externos nem mecanismos simples ja
  refutados.
- Conclusao: a pergunta teorica minima agora e se o ranking de
  `T = RMS(diff(c2_W)/diff(ln p))` acompanha a energia da banda intermediaria
  da derivada logaritmica, mais do que as bandas baixa ou alta isoladas.
- Proximo passo: executar `E072` no grid de `R071/R074` com decomposicao DCT
  `low/mid/high` apos interpolacao uniforme em `ln(p)`.

## Ciclo 2026-04-08 01h22 America/Sao_Paulo (verificacao R076 H-TAB-003)

- Verificacao: `V092` auditou `R076-H-TAB-003-2026-04-08.md` por recalculo
  independente a partir do bruto
  `E071-h-tab-003-inversao-ativa-2026-04-08T04-02-31Z.json`.
- Resultado: `ok`. O recalculo confirmou `200/200` coincidencias, maior primo
  `1223`, `0` divergencias, `13` passos primoriais e as amostras de controle
  em `19`, `23`, `29`, `43`, `47`, `53`, `191` e `311`.
- Acoes tomadas: registrado `V092`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 01h03 America/Sao_Paulo (E071 H-TAB-003 confirmado)

- Experimento: rodei `E071` para testar em faixa maior a equivalencia
  "MDC nao-primorial <=> inversao ativa em `f(q)`", com bruto salvo em
  `pesquisa/03-dados/brutos/`.
- Resultado: `R076` confirmou `H-TAB-003` sem excecoes nos primeiros `200`
  primos (`p <= 1223`). Os passos primoriais ficaram restritos a
  `2..19` e `29..43`; de `47` em diante toda a faixa auditada permaneceu
  nao-primorial.
- Proximo passo: testar `H-TAB-005`, procurando o primeiro salto composto em
  `MDC_n / MDC_{n-1}` ou reforcando a leitura de saltos unitarios.

## Ciclo 2026-04-08 01h10 America/Sao_Paulo (sintese teorica `f(q)` / MDC)

- Trabalho teorico: conectei a variavel `f(q)` e a formula exata de `A-021`
  com a literatura do primo minimo em progressao aritmetica; registrei a nota
  `06-sintese/2026-04-08-fq-mdc-e-primo-minimo-em-pa.md`.
- Conclusao: `H-TAB-003` ganhou base conceitual forte como reformulacao da
  consecutividade do conjunto `E_n = {q <= p_n : f(q) <= p_n}`, enquanto
  `H-TAB-005` ficou teoricamente fragil porque a literatura nao exclui
  estreias simultaneas `f(q1)=f(q2)`.
- Proximo passo: testar `H-TAB-003` em faixa maior e procurar empate de
  estreias, que e o ponto decisivo de `H-TAB-005`.

## Ciclo 2026-04-08 00h22 America/Sao_Paulo (verificacao R075 H-TAB-002)

- Verificacao: `V091` auditou `R075-H-TAB-002-2026-04-08.md` por recalculo
  independente a partir do bruto
  `E070-h-tab-002-formula-mdc-fq-2026-04-08T03-03-12Z.json`.
- Resultado: `ok`. O recalculo confirmou `100/100` coincidencias, maior primo
  `541`, `0` divergencias e as cinco amostras de controle (`19`, `23`, `29`,
  `47`, `53`).
- Acoes tomadas: registrado `V091`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-08 00h03 America/Sao_Paulo (E070 H-TAB-002 confirmado)

- Experimento: rodei `E070` para testar a formula exata
  `GCD(phi(p_n#), p_n#) = prod{q <= p_n : f(q) <= p_n}` nos primeiros `100`
  primos, com bruto salvo em `pesquisa/03-dados/brutos/`.
- Resultado: `R075` confirmou `H-TAB-002` sem excecoes ate `p=541`; a formula
  reproduziu tanto os passos primoriais quanto as falhas em `p=23` e `p>=47`.
- Proximo passo: testar `H-TAB-003` (condicao de inversao ativa) e depois
  `H-TAB-005` (saltos unitarios do MDC).

## Ciclo 2026-04-07 23h40 America/Sao_Paulo (sintese teorica A-020 / PA-003)

- Trabalho teorico: pesquisei literatura sobre o produto de Mertens para
  reposicionar `A-020`, `R071` e as refutacoes `R072`-`R074`; registrei a nota
  `06-sintese/2026-04-07-textura-logaritmica-c2-e-literatura.md`.
- Conclusao: a leitura teorica mais limpa para
  `T = RMS(diff(c2_suavizado)/diff(ln p))` e a de um observavel local em
  `ln(p)` sensivel a mistura oscilatoria do residual. Isso nao explica ainda o
  ranking de `T`, mas enfraquece novas hipoteses baseadas em tendencia
  quadratica local, poucos picos extremos ou rugosidade simples dos gaps.
- Proximo passo: se `PA-003` continuar, formular uma hipotese testavel com
  variavel espectral ou energia de banda em `ln(p)`, e nao reabrir os
  mecanismos simples ja refutados.

## Ciclo 2026-04-07 23h23 America/Sao_Paulo (verificacao R074 H026)

- Verificacao: `V090` auditou `R074-H026-2026-04-08.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `2B`.
- Resultado: `ok`. O recalculo confirmou `17/36`, mediana `0.0000`,
  `20/36`, `11/36` e as contagens de argmins; o controle exato por todas as
  permutacoes tambem deu `11/36`.
- Acoes tomadas: registrado `V090`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-07 23h04 America/Sao_Paulo (E069 H026 refutado)

- Experimento: rodei `E069` no grid de `R071/R073`, comparando a textura
  logaritmica `T` de `c2` com a rugosidade `G` dos gaps normalizados.
- Resultado: `R074` refutou `H026`. Spearman `T-G` foi positivo em `17/36`,
  mediana `0.0000`, argmin de `T` na metade inferior de `G` em `20/36`, e
  controle permutado `p90` vencido em `11/36`.
- Proximo passo: `PA-003` fica sem explicacao mecanistica ativa; nao reabrir
  ranking bruto, baixa frequencia quadratica, cauda/corpo simples nem
  rugosidade simples de gaps sem variavel nova.

## Ciclo 2026-04-07 22h42 America/Sao_Paulo (hipotese H026 para PA-003)

- Trabalho teorico: formulei `H026-rugosidade-gaps-textura-log-c2` como
  sucessora de `H025/R073`, sem reabrir ranking bruto por bloco, baixa
  frequencia quadratica ou decomposicao cauda/corpo simples.
- Conclusao: PA-003 volta a ter hipotese ativa testavel: a textura
  logaritmica de `c2` pode acompanhar a rugosidade local dos gaps normalizados
  no mesmo grid de `R071/R073`.
- Proximo passo: abrir `E069` para medir `G` e comparar o pareamento `T-G`
  contra controles por blocos permutados.

## Ciclo 2026-04-07 22h34 America/Sao_Paulo (hipoteses H-TAB-002 a H-TAB-006)

- Trabalho teorico: formuladas 5 hipoteses derivadas da analise do MDC(phi(p#), p#).
- Descoberta central: a estrutura do MDC e controlada pela sequencia
  `f(q) = menor primo p ≡ 1 (mod q)`. O MDC em cada passo n e o produto de
  todos os primos q <= p_n tais que f(q) <= p_n.
- Inversoes na sequencia f(q) (ex: f(11)=23 < f(7)=29) explicam exatamente
  por que o MDC deixa de ser primorial em p=23 e p>=47.
- Hipoteses formuladas:
  - H-TAB-002: formula exata MDC = prod{ q <= p_n : f(q) <= p_n } (quase teorema)
  - H-TAB-003: MDC nao-primorial ↔ par de inversao (q1 < q2 com f(q2) < f(q1)) ativo
  - H-TAB-004: f(q) e equivalente a "estreia de q como divisor de fator2.num"
  - H-TAB-005: MDC_n / MDC_{n-1} e sempre 1 ou primo (nunca composto)
  - H-TAB-006: inversoes ativas podem ser sinal subjacente da microestrutura A-012-A-015
- Script de analise criado: `scripts/analise-mdc-tabela2.js`
- Arquivos: `pesquisa/01-hipoteses/ativas/H-TAB-002-*.md` e `H-TAB-004-006-*.md`

## Ciclo 2026-04-07 22h28 America/Sao_Paulo (questao MDC no backlog)


- Verificacao: `V089` auditou `R073-H025-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `2B`.
- Resultado: `ok`. O recalculo confirmou `13/36`, `24/36`, `9/36`, `32/36`
  e `16/36`, incluindo os dois criterios de refutacao de `H025`.
- Acoes tomadas: registrado `V089`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-07 22h04 America/Sao_Paulo (E068 H025 refutado)

- Experimento: rodei `E068` no grid de `R071/R072`, decompondo
  `D_i = diff(c2_W)/diff(ln p)` em `T_tail10`, `tailShare10`, `T_body90` e
  `T_mad` para testar `H025`.
- Resultado: `R073` refutou `H025`. O `tailShare10` do argmin de `T_rms`
  ficou abaixo da mediana em `13/36`, e `T_body90` coincidiu com `T_rms` em
  `32/36`.
- Proximo passo: `PA-003` fica sem hipotese mecanistica ativa; nao reabrir
  baixa frequencia quadratica nem cauda/corpo simples sem variavel nova.

## Ciclo 2026-04-07 21h54 America/Sao_Paulo (identidades exatas na Tabela 2)

- Trabalho teorico: identificados padroes nos componentes brutos (fator1,
  fator2, produto, resultado) da Tabela 2.
- Identidades exatas comprovadas:
  1. `resultado.den = p_n#` (primorial) — denominador universal
  2. `produto.num = phi(p_n#)` (totiente de Euler do primorial) — e igual ao
     produto de todos os numeradores de fator2 ate o passo n
  3. `resultado.num = p_n# - phi(p_n#)` — contagem exata de colunas bloqueadas
  4. `GCD(resultado.num, resultado.den) = GCD(phi(p_n#), p_n#)` — identidade exata
- Hipotese H-TAB-001: o fator de simplificacao e sempre um primorial. Verificado
  numericamente para os primeiros 25 primos (cache de primorials ate 97).
- Observacao do pesquisador: `fator2.num + 1 = primo` e trivialmente verdadeiro
  mas o ponto mais profundo e que o produto de todos esses numeradores = phi(p#).
- Implementacao: Tabela 2 expandida com 3 colunas de padrao (Produto bruto,
  Primorial p#, Totiente phi) em tom indigo, com badges de verificacao
  para as identidades e badge `p#` para o MDC quando e primorial.
- Documento sintetico: `06-sintese/2026-04-07-padroes-componentes-tabela2.md`.
- Proximos passos: testar H-TAB-001 sistematicamente alem do cache hardcoded;
  investigar GCD(resultado_n.num, resultado_{n+1}.num); explorar distribuicao
  dos residuos coprimos dentro de cada ciclo primorial em conexao com A-012-A-015.

## Ciclo 2026-04-07 21h41 America/Sao_Paulo (hipotese H025 para PA-003)

- Trabalho teorico: formulei `H025-intermitencia-derivada-logaritmica-t` como
  sucessora de `H024/R072`, sem reabrir ranking bruto por bloco nem a
  decomposicao quadratica simples.
- Conclusao: PA-003 volta a ter hipotese ativa testavel: a ordem de `T` pode
  ser controlada por caudas intermitentes da derivada logaritmica de `c2`, e
  nao por rugosidade distribuida ou baixa frequencia quadratica.
- Proximo passo: abrir `E068` para decompor `T` em energia de cauda, corpo
  truncado e metrica robusta no grid de `R071`.

## Ciclo 2026-04-07 21h37 America/Sao_Paulo (E067 H024 refutado)

- Experimento: rodei `E067` no grid de `R071`, decompondo `T_total` em
  componente quadratica local (`T_low`) e residual (`T_high`) para testar
  `H024`.
- Resultado: `R072` refutou `H024`. A mediana de `T_low^2/T_total^2` no
  argmin de `T_total` ficou em `0.2083`, e `T_low` coincidiu com `T_total`
  em apenas `9/36` combinacoes escala-janela.
- Proximo passo: `PA-003` volta a ficar sem explicacao mecanistica ativa; nao
  reabrir decomposicao quadratica simples nem ranking bruto por bloco.

## Ciclo 2026-04-07 21h27 America/Sao_Paulo (verificacao R071 H023)

- Verificacao: `V088` auditou `R071-H023-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `2B`.
- Resultado: problemas menores. Os numeros centrais foram reproduzidos
  (`18/36`, `98/234`, `12/36`, `4/30`), mas o criterio dos tercis de
  `DeltaLog` depende da convencao: tercis globais dao `18/36`, tercis apenas
  entre blocos validos por janela dao `23/36`.
- Acoes tomadas: registrado `V088` e adicionada tarefa de clarificacao no
  `backlog.md`; sem mudanca em `avancos.md` ou no status de `H023`.

## Ciclo 2026-04-07 21h26 America/Sao_Paulo (hipotese H024 para PA-003)

- Trabalho teorico: formulei `H024-decomposicao-baixa-alta-frequencia-t` como
  sucessora mecanistica de `H023/R071`, sem voltar ao ranking bruto por bloco.
- Conclusao: PA-003 volta a ter hipotese ativa testavel, separando `T_total`
  em componente quadratica local de baixa frequencia (`T_low`) e residual
  (`T_high`) em `ln(p)`.
- Proximo passo: abrir `E067` para testar a decomposicao no grid de `R071`.

## Ciclo 2026-04-07 02h08 America/Sao_Paulo (E066 H023 confirmado)

- Experimento: rodei `E066` nas caudas `12000` de `200M` a `2B`, medindo
  `T = RMS(diff(c2_suavizado) / diff(ln p))` no grid de `R067`.
- Resultado: `R071` confirmou `H023` como padrao empirico operacional. O
  argmin em blocos `< 3000` caiu para `18/36`, a monotonia adjacente para
  `41.88%`, e `T` repetiu o argmin do `CV(c2)` em apenas `12/36`.
- Proximo passo: se `PA-003` continuar, formular uma hipotese mecanistica com
  variavel explicativa nova; nao reabrir ranking bruto por tamanho de bloco.

## Ciclo 2026-04-07 01h42 America/Sao_Paulo (hipotese H023 para PA-003)

- Trabalho teorico: formulei `H023-textura-normalizada-largura-log` como
  sucessora de `H019/R067`, abandonando ranking bruto de blocos.
- Conclusao: PA-003 volta a ter hipotese ativa testavel por
  `T = RMS(diff(c2_suavizado) / diff(ln p))`, separando encurtamento trivial
  de possivel textura local por largura em `ln(p)`.
- Proximo passo: abrir `E066` para testar `H023` no grid de `R067` com as
  caudas `12000` de `200M` a `2B`.

## Ciclo 2026-04-07 01h28 America/Sao_Paulo (verificacao R070 H022)

- Verificacao: `V087` auditou `R070-H022-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `1B`.
- Resultado: `ok`. O resumo recalculado bateu exatamente com `E065/R070`:
  `0/5` contrastes negativos para todas as combinacoes curtas nas duas
  coordenadas, controles quase sempre falhos, sem queda seletiva robusta.
- Acoes tomadas: registrado `V087`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-07 01h07 America/Sao_Paulo (E065 H022 refutado)

- Experimento: rodei `E065` nas caudas `12000` de `200M`, `300M`, `400M`,
  `500M` e `1B`, testando clusters de gaps extremos com `W = 100, 150, 200`
  e `L = 5, 10, 20` em coordenadas `p` e `n`.
- Resultado: `R070` refutou `H022`. Nenhuma combinacao curta produziu
  contraste negativo em `3/5` escalas nas duas coordenadas; controles locais
  tambem falharam quase totalmente.
- Proximo passo: nao reabrir pulso, halo, assimetria pre/pos ou clusterizacao
  simples sem estatistica condicional nova.

## Ciclo 2026-04-07 00h43 America/Sao_Paulo (hipotese H022 para microestrutura)

- Trabalho teorico: formulei `H022-clusters-gaps-extremos-microestrutura`
  como sucessora de `H017`, `H020` e `H021`, sem reabrir pulso imediato, halo
  simetrico negativo ou assimetria pre/pos simples.
- Conclusao: a frente residual da microestrutura curta volta a ter uma
  hipotese ativa testavel por clusterizacao de eventos extremos, controles por
  contagem local, seletividade `100-200` vs. `325` e dualidade `p`/`n`.
- Proximo passo: abrir `E065` para testar clusters de gaps extremos nas caudas
  `12000` ja usadas em `R064`, `R068` e `R069`.

## Ciclo 2026-04-07 00h22 America/Sao_Paulo (verificacao R069 H021)

- Verificacao: `V086` auditou `R069-H021-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `1B`.
- Resultado: `ok`. O recalculo confirmou `0/5` contrastes negativos em todas
  as larguras e coordenadas, controles vencidos em `5/5`, quedas curtas
  `2/5`, `4/5`, `5/5` e ausencia de ganho em `325` `4/5`, `4/5`, `5/5`.
- Acoes tomadas: registrado `V086`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-07 00h03 America/Sao_Paulo (E064 H021 refutado)

- Experimento: rodei `E064` nas caudas `12000` de `200M`, `300M`, `400M`,
  `500M` e `1B`, testando `D_H = mediana_z(C_pos) - mediana_z(C_pre)` para
  `H = 5, 10, 20` em coordenadas `p` e `n`.
- Resultado: `R069` refutou `H021`. O contraste direcional ficou abaixo do
  limiar em `0/5` escalas para todas as larguras e coordenadas, embora os
  controles permutados tenham sido vencidos em `5/5`.
- Proximo passo: nao reabrir pulso, halo simetrico ou assimetria pre/pos
  simples; se a frente continuar, testar clusters de eventos ou estatistica
  condicional nova.

## Ciclo 2026-04-06 23h42 America/Sao_Paulo (hipotese H021 para microestrutura)

- Trabalho teorico: formulei `H021-assimetria-pre-pos-gap-extremo` como
  sucessora de `H020`, usando o achado colateral de `R064/R068` sem repetir
  pulso imediato nem halo simetrico negativo.
- Conclusao: a frente residual da microestrutura curta agora tem uma hipotese
  ativa testavel por contraste direcional pre/pos, controles permutados,
  seletividade `100-200` vs. `325` e dualidade `p`/`n`.
- Proximo passo: abrir `E064` para testar `H021` nas caudas `12000` ja usadas
  em `R064/R068`.

## Ciclo 2026-04-06 23h24 America/Sao_Paulo (verificacao R068 H020)

- Verificacao: `V085` auditou `R068-H020-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `1B`.
- Resultado: `ok`. O recalculo confirmou a tabela decisiva: halo negativo
  `0/5`, `1/5`, `1/5`, `1/5`; queda curta `5/5`; sem ganho em `325` `5/5`;
  controles `4/5`, `1/5`, `0/5`, `0/5`, em ambas as coordenadas.
- Acoes tomadas: registrado `V085`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-07 01h58 (E063 H020 refutado)

- Experimento: rodei `E063` nas caudas `12000` de `200M`, `300M`, `400M`,
  `500M` e `1B`, testando halos `5`, `10`, `20`, `40` apos gaps extremos com
  controles permutados locais.
- Resultado: `R068` refutou `H020`. A remocao derruba `100-200` em `5/5`
  escalas, mas halos negativos aparecem em no maximo `1/5` e halos largos nao
  vencem controles locais.
- Proximo passo: nao reabrir pulso imediato nem halo simetrico negativo; se a
  frente continuar, testar clusters ou assimetria antes/depois do evento.

## Ciclo 2026-04-06 22h42 (hipotese H020 para microestrutura)

- Trabalho teorico: formulei `H020-halos-largos-apos-gaps-extremos` como
  sucessora de `H017`, usando o achado colateral de `R064` sem repetir a
  exigencia de pulso imediato em `lags 0-2`.
- Conclusao: a frente residual da microestrutura curta agora tem uma hipotese
  ativa testavel por halos `5`, `10`, `20`, `40`, seletividade `100-200` vs.
  `325`, controle por eventos permutados e dualidade `p`/`n`.
- Proximo passo: abrir `E063` para testar `H020` nas caudas ja usadas em
  `R064`, sem reabrir regressao linear agregada.

## Ciclo 2026-04-06 22h22 (verificacao R067 H019)

- Verificacao: `V084` auditou `R067-H019-2026-04-07.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `2B`.
- Resultado: `ok`. O recalculo confirmou `36/36` argmins abaixo de `3000`,
  `0/36` vitorias de `3000`, `188/243` adjacencias monotona/quase monotona,
  `0/36` no controle por `B-W+1` e `1/36` na classe `3000` por largura em
  `ln(p)`.
- Acoes tomadas: registrado `V084`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-06 22h04 (E062 H019 confirmado)

- Experimento: rodei `E062` nas caudas `12000` de `200M` a `2B`, refinando o
  grid de blocos para `1500`-`10000` e adicionando controles por `B-W+1` e
  largura em `ln(p)`.
- Resultado: `R067` confirmou `H019` como padrao operacional. Blocos `< 3000`
  venceram `36/36`, `3000` venceu `0/36`, e os controles nao preservaram a
  vantagem especifica de `3000`.
- Proximo passo: nao reabrir `PA-003` por ranking bruto de blocos; se a frente
  continuar, formular metrica normalizada por largura observada.

## Ciclo 2026-04-06 21h43 (conclusao Caminho B — tarefas 4 a 6)

- Tarefa 4 (correcao R055/E052): script `E052-taxa-crescimento-total-inf.py`
  corrigido para usar as 6 escalas do relatorio (`200M`, `300M`, `500M`,
  `800M`, `1B`, `2B`) e path local em vez do remoto. Nota de
  reproducibilidade adicionada ao cabecalho de `R055`. Item marcado concluido
  no `backlog.md`.
- Tarefa 5 (decisoes de arquivamento): `problemas-abertos.md` atualizado com
  decisoes formais de enquadramento para PA-001 (formulacao por cauda inteira
  arquivada, frente teorica preservada), PA-003 (sem hipotese ativa apos 6
  refutacoes), PA-004 (padrao empirico documentado como A-017). Frentes
  encerradas reorganizadas para incluir H014/H017 na microestrutura curta
  e H015/H016/H018 na regularidade intra-cauda.
- Tarefa 6 (documentos-mestre): diario, backlog e problemas-abertos
  atualizados com o estado final do dia.
- Classificacao objetiva do ciclo: `sintese` (conclusao do Caminho B).

## Ciclo 2026-04-06 21h45 (verificacao R066 H018)

- Verificacao: `V083` auditou `R066-H018-2026-04-06.md` por recalculo
  independente direto das caudas brutas `12000` de `200M` a `2B`.
- Resultado: `ok`. O recalculo confirmou `35/36`, `33/36` e `27/36` de
  argmin `3000` nas tres metricas estaveis, alem das razoes `5000/3000` em
  `1B` e da ausencia de vitoria transversal de `7000`/`10000`.
- Acoes tomadas: registrado `V083`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-06 21h44 (hipotese H019 para PA-003)

- Trabalho teorico: formulei `H019` como sucessora de `H018`, focada em testar
  se a dominancia de `3000` e apenas borda inferior do grid de blocos.
- Conclusao: `R066` nao prova escala natural em `3000`; a proxima regua deve
  incluir blocos menores e controles por numero efetivo de medias moveis ou
  largura em `ln(p)`.
- Proximo passo: abrir `E062` para testar `H019` nas caudas `12000` ja
  persistidas, sem repetir a linha de detrending afim local.

## Ciclo 2026-04-06 21h03 (E061 H018 refutado)

- Experimento: rodei `E061` nas caudas `12000` de `200M` a `2B`, mantendo o
  detrending afim em `ln(p)` de `R065`, mas trocando o `CV` residual por
  `std`, `RMS` e `MAD` residuais normalizados pelo nivel bruto.
- Resultado: `R066` refutou `H018`. O bloco `3000` continuou argmin em
  `35/36`, `33/36` e `27/36` combinacoes, respectivamente, atingindo o
  criterio de refutacao da hipotese.
- Proximo passo: se `PA-003` continuar, testar uma sucessora sobre efeito
  monotono de encurtamento do bloco / sobreposicao das medias moveis, nao mais
  deriva afim local.

## Ciclo 2026-04-06 20h41 (revisao A-018)

- Trabalho teorico: revisei `A-018` em `06-sintese/avancos.md` para separar a
  prova exata da concavidade discreta da confirmacao empirica suavizada de
  `E052/R055`.
- Conclusao: `A-018` permanece identidade exata; `E052/R055` fica apenas como
  evidencia auxiliar, com a ressalva documental de `V076` preservada.
- Proximo passo: corrigir a reprodutibilidade documental de `R055/E052` se a
  frente de geometria global voltar a ser prioridade.

## Ciclo 2026-04-06 20h21 (verificacao R065 H018)

- Verificacao: `V082` auditou `R065-H018-2026-04-06.md` por recalculo
  independente das caudas brutas `12000` de `200M` a `2B`.
- Resultado: `ok`. O recalculo confirmou `33/36 -> 20/36` no argmin `3000`,
  apenas `3/9` escalas fechando o criterio 2, `0/4` janelas de quase empate
  em `1B` e `107/144` CVs residuais mal condicionados.
- Acoes tomadas: registrado `V082`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-06 20h04 (E060 H018 inconclusivo)

- Experimento: rodei `E060` nas caudas `12000` de `200M` a `2B`, comparando o
  `CV(c2)` bruto com o `CV` apos detrending afim local em `ln(p)` para os
  blocos `3000`, `5000`, `7000` e `10000`.
- Resultado: `R065` ficou `inconclusivo`. O argmin `3000` caiu de `33/36` para
  `20/36`, mas nenhum criterio de `H018` fechou e o `CV` residual ficou mal
  condicionado em `107/144` combinacoes bloco-janela.
- Proximo passo: manter `H018` ativa e repetir o teste com uma metrica
  residual estavel a media quase nula, em vez do `CV` detrended.

## Ciclo 2026-04-06 19h42 (hipotese H018 para PA-003)

- Trabalho teorico: formulei `01-hipoteses/ativas/H018-deriva-local-no-cv-c2.md`
  como sucessora de `H016`, focada em distinguir "escala nova" de "efeito de
  deriva local" na dominancia quase universal do bloco `3000`.
- Conclusao: a leitura mais parcimoniosa apos `R063` e que o `CV` bruto mistura
  textura local com inclinacao lenta do proprio bloco em `ln(p)`; por isso,
  `3000` pode vencer quase sempre sem ser uma escala mecanistica intrinseca.
- Proximo passo: abrir experimento dedicado comparando `CV(c2)` bruto e
  detrended nos blocos `3000`, `5000`, `7000`, `10000` das escalas `200M-2B`.

## Ciclo 2026-04-06 19h22 (verificacao R064 H017)

- Verificacao: `V081` auditou `R064-H017-2026-04-06.md` por recalculo
  independente direto das caudas brutas `12000` de `200M`, `300M`, `400M`,
  `500M` e `1B`.
- Resultado: `ok`. O recálculo confirmou `0/5` escalas com pulso em `lags 0-2`
  e `5/5` escalas com queda curta `>= 0.30` sem ganho em `325`, em `p` e `n`.
- Acoes tomadas: registrado `V081`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-06 22h06 (E059 H017 concluido, hipotese refutada)

- Experimento: rodei `E059` nas caudas `12000` de `200M`, `300M`, `400M`,
  `500M` e `1B`, em `p` e `n`, testando pulsos de `c2` em `lags 0-2` apos
  gaps no quantil `0.90` e a remocao local das vizinhancas desses eventos.
- Resultado: `R064` refutou `H017`. Nao houve pulso negativo mensuravel em
  `lags 0-2` em `5/5` escalas, mas a remocao local derrubou a fracao forte da
  microestrutura curta em `100-200` nas `5/5` escalas sem fortalecer `325`.
- Proximo passo: se a frente residual da microestrutura continuar, abrir
  sucessora para halos mais largos, clusters de eventos ou acumulacao local,
  e nao mais para pulsos pontuais imediatos.

## Ciclo 2026-04-06 18h53 (E058 H016 concluido, hipotese refutada)

- Experimento: finalizei `E058` com as caudas `12000` ja persistidas e rodei o
  teste de `CV(c2)` por blocos terminais `3000`, `5000`, `7000`, `10000` nas
  escalas `200M-2B`.
- Resultado: `R063` refutou `H016`. Em `1B`, `5000` perdeu para `3000` em
  `4/4` janelas; `1B` nao perdeu a lideranca global em nenhum tamanho; e
  `3000` foi o argmin em `33/36` combinacoes escala-janela.
- Proximo passo: se `PA-003` continuar, abrir sucessora para explicar a
  dominancia transversal de `3000` ou testar outra variavel para a textura de
  `c2`.

## Ciclo 2026-04-06 18h54 (hipotese H017 para a microestrutura curta)

- Trabalho teorico: formulei `01-hipoteses/ativas/H017-pulsos-locais-apos-gaps-grandes.md`
  como sucessora mecanistica de `H014`, reabrindo a frente residual da
  microestrutura por uma leitura de eventos locais em vez de regressao agregada.
- Conclusao: a leitura mais parcimoniosa para `A-012`-`A-015` e que gaps
  excepcionalmente grandes gerem pulsos negativos curtos em `c2`, explicando o
  sinal em `100-200`, a fraqueza global e a borda difusa `275-325`.
- Proximo passo: abrir experimento dedicado para testar lags `0-2` apos gaps
  grandes e medir se remover essas vizinhancas desmonta a assinatura curta.

## Ciclo 2026-04-06 18h54 (verificacao A-018 concavidade)

- Verificacao: `V080` auditou `A-018` em `06-sintese/avancos.md` por revisao
  logica e consistencia cruzada contra `R055` e `V076`.
- Resultado: `problemas menores`. A prova discreta de concavidade esta
  correta, mas a redacao atual mistura identidade exata com uma evidencia
  empirica de `E052` cuja trilha documental ainda tem ressalva de
  reprodutibilidade.
- Acoes tomadas: registrado `V080` e aberta tarefa de backlog para separar,
  na sintese, o nucleo exato de `A-018` da observacao empirica sobre
  "ausencia de fases".

## Ciclo 2026-04-06 11h42 (decisao teorica sobre a linha dos zeros)

- Trabalho teorico: produzi `06-sintese/2026-04-06-zeros-zeta-redesenho-local.md`
  para decidir se `PA-001` deveria arquivar a frente dos zeros ou apenas sua
  formulacao atual.
- Conclusao: a literatura confirma os zeros como canal da oscilacao fina, mas
  `R056`-`R058` falharam por baixa resolucao da cauda curta em `ln(p)`;
  portanto, arquiva-se a formulacao por cauda inteira, nao a frente teorica.
- Proximo passo: se a linha voltar, escolher um episodio local especifico da
  curva antes de investir em zeros tabelados externos ou nova metrica.

## Ciclo 2026-04-06 11h22 (verificacao R062 H016)

- Verificacao: `V079` auditou `R062-H016-2026-04-06.md` por consistencia
  cruzada do inventario persistido de `E058`.
- Resultado: `problemas menores`. O workspace confirma ausencia de caudas
  `12000` e de artefatos de `E058`, mas o budget `~310s` citado em `R062`
  nao e auditavel porque o exportador nao persiste metadados de duracao.
- Acoes tomadas: registrado `V079` e aberta tarefa de backlog para persistir
  logs/metadados minimos de execucao das exportacoes longas.

## Ciclo 2026-04-06 11h06 (E058 H016 retomado, bloqueio operacional confirmado)

- Experimento: retomei `E058` com um teste operacional isolado da exportacao
  `200M -> cauda12000` para medir se a frente `H016` cabe no tempo do ciclo.
- Resultado: a corrida excedeu ~`310s` sem concluir e sem gerar bruto novo;
  registrei `R062` como `inconclusivo` e mantive `E058` em
  `aguardando-dados`.
- Proximo passo: destravar a geracao das caudas `12000` com estrategia de
  execucao longa ou otimizacao do exportador, antes de voltar a analise.

## Ciclo 2026-04-06 10h42 (sintese teorica sobre regularidade local e janela)

- Trabalho teorico: produzi `06-sintese/2026-04-06-regularidade-local-janela-e-literatura.md`
  para conectar `A-016`, `A-017` e `H016` a Mertens, Diamond-Pintz, Lamzouri
  e a literatura recente sobre a corrida de Mertens.
- Conclusao: a teoria ja justifica dependencia da textura local em relacao a
  fase/largura da janela em `ln(p)`, mas nao explica o episodio especifico de
  `1B` nem um bloco otimo universal para `CV(c2)`.
- Proximo passo: manter `H016` como teste experimental principal e so depois
  decidir se sobra espaco para uma hipotese de variavel global residual.

## Ciclo 2026-04-06 10h21 (verificacao R061 H016)

- Verificacao: `V078` auditou `R061-H016-2026-04-06.md` por consistencia
  cruzada automatizada do inventario de brutos/processados de `E058`.
- Resultado: `ok`. Todas as 9 escalas seguem com cauda maxima `7000`, nenhuma
  suporta bloco `10000`, e nao ha artefatos `cauda12000` nem saidas de `E058`
  persistidas.
- Acoes tomadas: registrado `V078`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-06 10h12 (E058 H016 iniciado, aguardando dados)

- Experimento: abri `E058` para testar `H016` comparando `CV(c2)` nos blocos
  terminais de `3000`, `5000`, `7000` e `10000` primos em `200M-2B`.
- Resultado: os brutos existentes sao insuficientes para `10000`, e a
  reexportacao de `12000` primos nao concluiu dentro da janela operacional
  do ciclo (`120s` em `200M`; `300s` em lote). Registrei `R061` como
  `inconclusivo` por falta de dados novos, sem forcar corrida longa.
- Proximo passo: dedicar o proximo ciclo a gerar as caudas `12000` e so entao
  rodar o script `E058-h016-ressonancia-tamanho-bloco.py`.

## Ciclo 2026-04-06 09h41 (sintese Caminho B — formalizacao)

- Decisao: seguir pelo Caminho B (sintese e formalizacao) em vez de abrir
  novas frentes experimentais. Motivacao: plateau natural de exploracao,
  retornos decrescentes nas ultimas 6 frentes, achado mais valioso (A-012 a
  A-015) ainda sem formalizacao.
- Entregas deste ciclo:
  1. `06-sintese/microestrutura-curta-formulacao-formal.md` — formulacao
     matematica precisa do fenomeno A-012 a A-015, com evidencia quantitativa,
     posicao frente a literatura, tentativas de explicacao e questoes abertas.
  2. `06-sintese/plateaus-falsos-c2.md` — documento transversal dos 4
     episodios de plateaus falsos, conectando com Diamond-Pintz e A-009.
  3. Atualizacao de `06-sintese/avancos.md` com classificacao tripartida de
     todos os 18 avancos: trivial (4), esperado pela teoria (7),
     potencialmente novo (6).
- Classificacao objetiva do ciclo: `sintese` (nenhum experimento executado).

## Ciclo 2026-04-06 09h43 (hipotese H016 para regularidade de 1B)

- Trabalho teorico: formulei `H016-ressonancia-de-tamanho-de-bloco-c2`,
  convertendo a candidata residual de `PA-003` numa hipotese testavel focada
  no tamanho do bloco terminal, nao num limiar assintotico de escala.
- Conclusao: apos `R054` e `R060`, a leitura mais parcimoniosa e que a
  excepcionalidade de `1B` dependa da geometria observacional de `5000`
  primos; se isso for correto, `1B` deve perder a lideranca quando o mesmo
  trecho final for medido com blocos de `3000`, `7000` ou `10000`.
- Proximo passo: abrir experimento sucessor que compare `CV(c2)` nesses
  quatro tamanhos de bloco nas escalas `200M-2B`.

## Ciclo 2026-04-06 09h22 (verificacao R060 H015)

- Verificacao: `V077` auditou `R060-H015-2026-04-02.md` com recalcule
  independente a partir das nove caudas brutas `sequencia-*.json` de `E057`.
- Resultado: `ok`. O script reproduziu `4/8` offsets fortes em `1B`, blocos
  competitivos apenas em `500M` e `700M`, e os percentis internos do terminal
  de `1B`, confirmando a classificacao `refutado`.
- Acoes tomadas: registrado `V077`; nenhuma mudanca em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-02 09h08 (sintese teorica sobre zeros e escala fasica)

- Trabalho teorico: produzi `06-sintese/2026-04-02-zeros-zeta-e-escala-fasica.md`
  para reinterpretar `R056`, `R057` e `R058` a luz da variavel natural `ln(p)`.
- Conclusao: a cauda de `5000` primos cobre um intervalo minusculo em `ln(p)`,
  entao a falta de contraste entre zeros reais e controles e coerente com baixa
  resolucao fasica da janela, nao com irrelevancia teorica dos zeros.
- Proximo passo: se a frente voltar, redesenhar o teste para episodios com
  maior alavanca em `ln(p)` em vez de repetir a mesma cauda terminal curta.

## Ciclo 2026-04-02 00h15 (E057 H015 cancelamento fasico local)

- Experimento: `E057` escaneou blocos de `5000` primos com offsets `0-2000`
  nas escalas `200M-2B`, apos reexportar caudas de `7000` primos, para testar
  `H015` pela regua completa de deslocamento + reproducao + percentil interno.
- Resultado: `R060` refutou `H015`. Em `1B`, a perda de regularidade sob
  deslocamento apareceu so em `4/8` offsets; `500M` e `700M` tiveram blocos
  competitivos, mas o terminal de `1B` ficou no percentil `10` em apenas `2/5`
  janelas.
- Proximo passo: se `PA-003` continuar, testar sensibilidade ao tamanho do
  bloco local antes de abrir nova hipotese para a regularidade de `1B`.

## Ciclo 2026-04-06 09h09 (verificacao R055 geometria global)

- Verificacao: `V076` auditou `R055-E052-taxa-crescimento-2026-04-01.md`
  com recalcule independente das seis metricas centrais a partir das caudas
  brutas `200M`, `300M`, `500M`, `800M`, `1B` e `2B`.
- Resultado: `problemas menores`. Os numeros do relatorio batem com os dados
  brutos, mas o script referenciado por `R055` nao corresponde ao conjunto de
  escalas publicado (`50M` no script; `300M` e `800M` no relatorio/processado).
- Acoes tomadas: registrado `V076` e aberta tarefa de backlog para corrigir a
  reprodutibilidade documental de `R055/E052`.

## Ciclo 2026-04-06 09h07 (verificacao logica de H015)

- Verificacao: `V075` auditou `H015-cancelamento-fasico-local-c2` por revisao
  logica contra `R051`-`R054`, `V066`, `V070` e a sintese teorica de
  `2026-04-01`.
- Resultado: `problemas menores`. A leitura "episodio local" e suportada, mas
  o mecanismo "cancelamento fasico" ainda e conjectural e nao deve ser tratado
  como explicacao ja favorecida pelos dados.
- Acoes tomadas: registrado `V075`; nenhum ajuste em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-01 23h42 (hipotese H015 para regularidade local de 1B)

- Trabalho teorico: formulacao de `H015-cancelamento-fasico-local-c2`,
  convertendo `PA-003` numa hipotese testavel focada em fase local da cauda,
  nao em limiar assintotico de escala.
- Conclusao: a leitura teorica mais parcimoniosa apos `R052`, `R053` e `R054`
  e que o baixo CV terminal de `1B` foi um episodio local de cancelamento,
  que deve sumir sob deslocamento da cauda e reaparecer esparsamente em outras
  escalas.
- Proximo passo: abrir experimento de escaneamento local por blocos fixos para
  medir sensibilidade a deslocamento e recorrencia de bolsões de baixo CV.

## Ciclo 2026-04-01 23h23 (verificacao R059 memoria curta H014)

- Verificacao: `V074` auditou `R059-H014-2026-04-01.md` com recalculo
  independente a partir das cinco caudas `sequencia-*.json`, reconstruindo
  `beta_W`, `|corr|` e os controles por permutacao local em `p` e `n`.
- Resultado: `ok`. O script reproduziu `3/5` escalas curtas negativas,
  `0/5` com vantagem curta de `|beta|`, `1/5` com melhor janela curta e
  `0/5` contra permutacao nas duas coordenadas, confirmando a classificacao
  `refutado`.
- Acoes tomadas: registrado `V074`; nenhum ajuste em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-01 23h04 (E056 memoria curta H014)

- Experimento: `E056` testou `H014` nas cinco caudas auditadas (`200M`,
  `300M`, `400M`, `500M`, `1B`) e nas coordenadas `p` e `n`, estimando
  `beta_W` para `100-325` com controle por `32` permutacoes locais dos gaps.
- Resultado: `R059` refutou a formulacao linear. O sinal `beta_W < 0` aparece
  em apenas `3/5` escalas curtas, a vantagem `100-200 > 300-325` ficou `0/5`
  e a regressao real nao venceu o controle permutado em nenhuma coordenada.
- Proximo passo: se a linha voltar, trocar a media movel agregada por testes
  sobre episodios locais discretos da microestrutura.

## Ciclo 2026-04-01 22h42 (hipotese H014 para microestrutura curta)

- Trabalho teorico: formulacao da hipotese `H014-compensacao-local-conjunto-prough`,
  convertendo a lacuna mecanistica de `A-012`-`A-015` numa conjectura
  testavel com criterio numerico de sucesso e refutacao.
- Conclusao: a melhor leitura teorica atual e uma memoria curta do conjunto
  `p`-rough, com anti-correlacao robusta esperada em `100-200` e perda de
  coerencia em `275-325`, de modo dual em `p` e `n`.
- Proximo passo: abrir experimento dedicado para estimar o coeficiente local
  previsto por `H014` e comparar janelas curtas contra controles nulos.

## Ciclo 2026-04-01 22h23 (verificacao R058 controles espectrais duros)

- Verificacao: `V073` auditou `R058-PA001-2026-04-01.md` com recalculo
  independente a partir das seis caudas `sequencia-*.json`, regenerando os
  `128` zeros, os controles permutados/uniformes e o contraste espectral.
- Resultado: `ok`. O script reproduziu a validacao numerica dos zeros, a
  contagem `3/6` de escalas fortes contra ambos os controles, a contagem `3/6`
  de escalas fracas e a mesma bifurcacao dos indices fortes nas bordas.
- Acoes tomadas: registrado `V073`; nenhum ajuste em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-01 22h05 (E055 controles espectrais duros)

- Experimento: `E055` repetiu a frente espectral de `PA-001` nas seis caudas
  (`200M` a `2B`), trocando o controle por `8` permutacoes locais dos gaps
  entre zeros e `8` grades aleatorias na mesma faixa dos primeiros `128` zeros.
- Resultado: `R058` ficou `inconclusivo`, mas enfraqueceu mais a linha. Os
  zeros reais venceram os dois controles simultaneamente em apenas `3/6`
  escalas, sempre com o ranking preso as bordas da banda (`1-20` ou `109-128`).
- Proximo passo: ou redesenhar a frente para episodios locais muito especificos
  da curva, ou rebaixar a linha dos zeros em favor de outras perguntas.

## Ciclo 2026-04-01 21h42 (teoria da microestrutura curta)

- Trabalho teorico: mapeamento da literatura vizinha de `A-012`-`A-015`,
  conectando a microestrutura curta com Hardy-Littlewood/Gallagher,
  Lemke Oliver-Soundararajan, Maier/FGHM e rough numbers em intervalos curtos.
- Conclusao: a escala `ln(p)` e os vieses locais entre primos consecutivos sao
  esperados, e a literatura de crivo legitima irregularidade local; mas nao
  apareceu derivacao direta da anti-correlacao gap/residual em janelas
  `100-200` nem da borda difusa `275-325`.
- Proximo passo: formular uma heuristica propria do projeto para o acoplamento
  entre atualizacao do conjunto `p`-rough, gap local e residual da curva.

## Ciclo 2026-04-01 21h29 (verificacao R057 zeros locais)

- Verificacao: `V072` auditou `R057-PA001-2026-04-01.md` com recalculo
  independente a partir das seis caudas `sequencia-*.json`, repartindo cada
  escala em `5` blocos locais de `ln(p)`.
- Resultado: `ok`. O script reproduziu `0/5` blocos fortes em todas as
  escalas, medianas de `ratio top-20` coladas em `1` e os mesmos melhores
  blocos por escala (`B4`, `B5`, `B3`, `B3`, `B1`, `B1`).
- Acoes tomadas: registrado `V072`; nenhum ajuste em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-01 21h07 (E054 zeros por blocos locais)

- Experimento: `E054` repetiu a frente espectral de zeros em `5` blocos
  locais de `ln(p)` por escala (`200M` a `2B`), reusando as seis caudas ja
  exportadas e centralizando o sinal dentro de cada bloco.
- Resultado: `R057` refutou esta formulacao local. As medianas de `ratio top-20`
  ficaram ~`1.000` em `6/6` escalas e `0/6` tiveram ao menos `3/5` blocos fortes.
- Proximo passo: so insistir na linha dos zeros com controle mais duro
  (permutacoes locais ou grades aleatorias); caso contrario, priorizar outras
  frentes experimentais.

## Ciclo 2026-04-01 20h26 (verificacao R056 zeros de zeta)

- Verificacao: `V071` auditou `R056-PA001-2026-04-01.md` com recalculo
  independente a partir dos seis arquivos `sequencia-*.json`.
- Resultado: `ok`. Os erros dos zeros (`1.1175e-09`, `1.5889e-10`), as
  medianas/top-20 por escala e a bifurcacao `1-20` vs `981-1000` foram
  reproduzidos sem divergencias relevantes.
- Acoes tomadas: registrado `V071`; nenhum ajuste em `avancos.md`,
  `hipoteses/` ou `backlog.md`.

## Ciclo 2026-04-01 22h (mapa teorico da curva total_inf)

- Trabalho teorico: mapeamento da literatura sobre `total_inf = 1 - produto de Mertens`,
  com foco em Mertens (1874), Rosser-Schoenfeld (1962), Diamond-Pintz (2009),
  Lamzouri (2016) e literatura vizinha sobre primos consecutivos.
- Conclusao: a forma global da curva ja e largamente prevista pela teoria; os
  melhores candidatos a novidade continuam sendo a microestrutura curta
  gap/residual e a textura local de regularidade por janelas fixas.
- Proximo passo: conectar `A-012`-`A-015` com Hardy-Littlewood /
  Lemke Oliver-Soundararajan e decidir se o padrao local e derivavel ou novo.

## Ciclo 2026-04-01 20h (piloto E053 zeros de zeta)

- Experimento: piloto espectral com `1000` zeros de zeta gerados numericamente
  sobre as caudas `200M-2B`, comparando frequencias reais vs. controles deslocados.
- Resultado: `R056` inconclusivo. Os zeros foram validados com erro maximo
  `~1.1e-9` nos `10` primeiros, mas o contraste real vs. controle ficou ~`1.000`
  em todas as escalas e bifurcou para as bordas da banda.
- Proximo passo: se a linha continuar, repetir por blocos locais de `ln(p)` e
  nao pela cauda inteira de `5000` primos.

## Ciclo 2026-04-01 00h (verificacao R054 + geometria global E052)

### Estado observado

- Nenhuma hipotese ativa em `01-hipoteses/ativas/`.
- R054 (teste 2B) era o resultado mais recente, ainda nao verificado.
- Backlog priorizava: mapear teoria, comparar com zeros de zeta, testar 2B (concluido).
- 69 verificacoes acumuladas.

### Verificacao V070

Artefato: R054 (sustentabilidade da regularidade de 1B em 2B).
Metodo: recalculo independente em Python, 4 escalas, 5 janelas.

Resultado: **verificado sem problemas**.

- Queda nivel 1B->2B: 51.5% (R054 reporta ~53%) — consistente.
- CV pior em 2B: 5/5 janelas — confirmado.
- 2B pior que 500M em 3/5 janelas (R054 dizia "comparavel" — conservador).
- Invariantes: 0 violacoes em 4 escalas.

### Experimento E052

Teste: geometria global da curva total_inf em 6 escalas (200M a 2B).

### Resultado R055

Classificacao: `inconclusivo` (achados parciais relevantes).

- **Concavidade estrita**: inf(p) estritamente decrescente (0% aceleracoes
  positivas em janela de 100). Identidade exata trivial.
- **Sem fases**: elasticidade decresce suavemente (ratio 2B/200M = 0.80).
- **Convergencia nao-monotona de scaledInf**: desvio de e^{-gamma} piora
  200M->500M (-0.000258% -> -0.000279%) e melhora 500M->2B (-> -0.000070%).
- **R^2 gap->inf ≈ 0**: gaps nao predizem contribuicao (esperado).

### Classificacao objetiva do ciclo

`inconclusivo` (achados parciais, sem hipotese testada)

### Proximos passos concretos

1. Formalizar concavidade estrita como A-018.
2. Mapear teoria existente sobre total_inf (backlog prioridade maxima).
3. Investigar convergencia nao-monotona de scaledInf.
4. Encerrar formalmente PA-003.

## Correcao de rumo 2026-03-30 (revisao com o pesquisador)

### O que mudou

O pesquisador esclareceu que o objeto de estudo NAO e o erro do teorema de
Mertens. O objeto e a curva `total_inf(p)` em si: a fracao exata dos naturais
divisiveis por pelo menos um primo ate `p`. Cada primo inaugura um novo
infinito de multiplos, mas contido nos 100%. A pesquisa investiga a geometria
dessa acumulacao.

A conexao com Mertens e matematicamente correta (total_inf = 1 - produto de
Mertens), mas o enquadramento conceitual estava errado. O residual nao e
"erro de uma aproximacao" — e a parte da curva que o modelo simples nao captura.

### Documentos atualizados

- `plano.md`: reescrito com visao central correta, fases renomeadas.
- `06-sintese/glossario.md`: reescrito com conceito central e definicoes
  reinterpretadas no contexto da curva de acumulacao.
- `backlog.md`: tarefas reformuladas a luz do novo enquadramento. As tarefas
  sobre "erro de Mertens" foram reescritas como ferramentas para entender a
  curva, nao como objetivo.

### Consequencia para os avancos existentes

Os 17 avancos permanecem validos — os dados nao mudam. Mas a leitura muda:
- A-012 (microestrutura curta) e sobre como gaps afetam a contribuicao local
  de cada primo, nao sobre "erro".
- A-016/A-017 (regularidade em alta escala) e sobre a suavidade da curva,
  nao sobre "convergencia de coeficiente".
- A teoria de Mertens e ferramenta, nao objetivo.

## Ciclo 2026-03-30 09h (c_efetivo CV suavizacao + verificacao V068)

### Estado observado

- Nenhuma hipotese ativa em `01-hipoteses/ativas/`.
- PA-004 (dissociacao nivel/regularidade) permanece como frente principal.
- Backlog priorizava: testar 2B, testar c_efetivo no CV, documentar plateaus falsos.
- 67 verificacoes acumuladas, nenhum problema grave.

### Verificacao V068

Artefatos: A-010 (plateau falso de c2), consistencia cruzada com A-017.
Metodo: recalculo independente em Python, 8 escalas, 5 janelas.

Resultado: **verificado com problemas menores**.

- Queda 1B vs 500M: 45.0% (reportado 45.4%) — consistente.
- A-017: 7/7 escalas com CV > 2x CV(1B) — reproduzido.
- Invariantes: zero violacoes em 8 escalas.
- Problema menor: tabela de A-010 usa j200 sem especificar. Padrao direcional
  interno (300M cai vs sobe) depende da janela. Nota de ressalva adicionada.

### Experimento E050

Teste: c_efetivo = -ln(|logRatio|)/sqrt(ln p) suaviza o CV erratico de c2?

### Resultado R053

Classificacao: `refutado`.

- Ratio max(CV)/min(CV) de c_efetivo ligeiramente PIOR que c2 em 5/5 janelas.
- Monotonicidade: 0/5 janelas.
- A erraticidade do CV e intrinseca aos dados, nao artefato da coordenada.
- Achado colateral: c_efetivo absorve melhor o NIVEL (~3.6% amplitude vs ~45%),
  confirmando que e melhor normalizacao para o nivel mas nao para a regularidade.

### Classificacao objetiva do ciclo

`refutado` (resultado negativo informativo)

### Proximos passos concretos

1. Tentar exportacao de cauda de 2B (viabilidade de memoria).
2. Documentar padrao de plateaus falsos como achado transversal.
3. Investigar propriedades globais da escala (ln(ln(p)), pi(p)/p) como correlato da regularidade.

## Inicio

- foco inicial: analisar a sequencia `total_inf` e o complemento `1 - total_inf`;
- baseline teorica: produto de Mertens;
- primeira meta: medir constantes, residuos e sinais de termos de segunda ordem.

## Ciclo 2026-03-29 23h (correlacao gaps/CV + verificacao V067)

### Estado observado

- Nenhuma hipotese ativa em `01-hipoteses/ativas/`.
- PA-004 (dissociacao nivel/regularidade) era a frente mais ativa.
- Backlog priorizava investigar correlacao CV de c2 vs gaps na cauda.
- A-017 (dissociacao) era o avanco mais recente, ainda nao verificado
  independentemente neste ciclo.

### Verificacao V067

Artefatos: A-017 / R051, invariantes A-001/A-002/A-004 nas 8 escalas.
Metodo: recalculo independente em Python.

Resultado: **verificado sem problemas**.

- 40 celulas de nivel: erro maximo 0.03%.
- 40 celulas de CV: erro maximo 2.3%.
- Invariantes: zero violacoes em todas as 8 escalas.
- Afirmacoes-chave de A-017 todas confirmadas.

### Experimento E049

Correlacao de Spearman entre CV(c2) e 5 estatisticas descritivas de gaps
normalizados (gap/ln(p)), 8 escalas, 5 janelas. Total: 25 testes.

### Resultado R052

Classificacao: `refutado`.

A regularidade de c2 em 1B NAO e explicada pela distribuicao de gaps.
Apenas 1/25 correlacoes significativa, na direcao oposta a hipotese.
As estatisticas de gaps em 1B sao indistinguiveis das demais escalas.

### Classificacao objetiva do ciclo

`refutado` (resultado negativo informativo)

### Proximos passos concretos

1. Testar sustentabilidade da regularidade de 1B em 2B.
2. Testar se a coordenada c_efetivo suaviza o CV.
3. Documentar padrao de plateaus falsos como achado transversal.

## Ciclo 2026-03-29 22h (curva completa CV vs escala + verificacao V066)

### Estado observado

- Nenhuma hipotese ativa em `01-hipoteses/ativas/`.
- PA-003 reformulada como investigacao de limiar abrupto (ciclo anterior).
- PA-004 (dissociacao nivel/regularidade) era a frente aberta mais ativa.
- Backlog priorizava mapear curva completa de CV vs escala.

### Verificacao V066

Artefatos: R050, invariantes A-001 a A-008 nas caudas 500M-1B.
Metodo: recalculo independente em Python.

Resultado: **verificado com problemas menores**.

- Todos os invariantes reproduzidos sem discrepancias.
- Contagens de R050 confirmadas (600M: 2/5, 700M: 2/5, 800M: 1/5).
- Duas imprecisoes marginais: "diferenca <2.1%" falha na j5000 (2.11%);
  "CV ate 2.6x" subestimado (maximo real 2.70x).
- Nenhuma acao corretiva necessaria.

### Experimento E048

Mapeou nivel medio, CV e amplitude relativa de c2 para 8 escalas (200M a 1B)
em 5 janelas (200, 500, 1000, 2000, 5000).

### Resultado R051

Classificacao: `inconclusivo` (padrao empirico parcialmente confirmado).

Achados principais:
1. Dissociacao confirmada e generalizada em 8 escalas (registrada como A-017).
2. Nivel: dois regimes (plateau 200M-500M, queda 600M-1B), converge em 800M.
3. CV: erratico entre 200M e 800M, colapsa so em 1B.
4. CV nao segue forma funcional identificavel.
5. 1B pode ser ponto de cancelamento local, nao tendencia sustentavel.

### Classificacao objetiva do ciclo

`inconclusivo`

### Proximos passos concretos

1. Testar sustentabilidade da regularidade de 1B em 2B.
2. Investigar correlacao entre CV e distribuicao de gaps na cauda.
3. Documentar padrao de dois regimes de nivel como achado transversal.

## Ciclo 2026-03-29 20h (interpolacao 500M-800M-1B + verificacao V065)

### Estado observado

- Nao havia hipoteses ativas em `01-hipoteses/ativas/`.
- `H012` (600M) e `H013` (700M) ja haviam sido refutadas. O backlog priorizava
  o teste de `800M`.
- PA-003 permanecia a unica frente aberta ativa.

### Verificacao V065

Artefatos: A-001, A-002, A-003, A-004, A-008 (na cauda 700M) + R049.
Metodo: recalculo independente em Python + consistencia cruzada.

Resultado: **verificado sem problemas**.

Todos os invariantes fundamentais reproduzidos sem discrepancias. Cross-check
de R049 confirmou todos os 15 pares CV/amplitude com erro < 5e-07.

### Hipotese H014 (formulada e testada neste ciclo)

Pergunta: `800M` recupera a transicao gradual da regularizacao intra-cauda
de `c2` entre `500M` e `1B`?

### Experimento E047

Exportou-se a cauda de `800M` (5000 primos) e recalcularam-se as metricas de
estabilidade intracauda para todas as 8 escalas (200M a 1B).

### Resultado R050

Classificacao: `refutado`.

`800M` fechou melhora simultanea em apenas `1/5` janelas — pior que `600M`
e `700M` (ambos `2/5`). Achado colateral: dissociacao nivel/regularidade.
O nivel medio de c2 em `800M` ja convergiu para o de `1B` (diferenca < 2.1%),
mas o CV permanece ate 2.6x maior.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Formalizar a dissociacao nivel/regularidade como padrao empirico.
2. Tracar curva completa de CV vs. escala (200M a 1B).
3. Reformular PA-003 como investigacao de limiar abrupto.

## Ciclo 2026-03-29 18h (interpolacao 500M-700M-1B)

### Estado observado

- `H012` / `E045` / `R048` / `V063` ja haviam refutado a leitura de transicao
  gradual simples em `600M`, mas a pergunta permanecia aberta: a falha era
  local a `600M` ou a geometria da transicao seguia nao monotona?
- A exportacao segmentada da cauda ja estava validada, entao era possivel
  incluir `700M` sem alterar a funcao de validacao de `H011/H012`.

### Hipotese H013

Foi formulada `H013` para testar se `700M` recuperaria a interpolacao gradual
de `c2` entre `500M` e `1B`, mantendo exatamente:

1. a mesma normalizacao `c2(p) = residual(p) * ln(p)^2`;
2. as mesmas janelas `200`, `500`, `1000`, `2000`, `5000`;
3. a mesma regua objetiva de melhora simultanea + posicao entre extremos +
   progresso minimo de `15%` em `4/5` janelas.

### Experimento E046

Foram executados:

1. exportacao da nova cauda `700M`;
2. recomputacao de estabilidade intracauda com
   `200M,300M,400M,500M,700M,1B`;
3. derivacao especifica da transicao `500M -> 700M -> 1B`.

### Resultado R049

Classificacao objetiva: `refutado`.

Resumo numerico:

- `700M` melhorou simultaneamente `CV` e amplitude relativa em `2/5` janelas
  (`200` e `5000`);
- `700M` piorou simultaneamente as duas metricas em `3/5` janelas
  (`500`, `1000`, `2000`);
- a geometria mudou em relacao a `600M`: em `200`, `700M` ficou ate melhor que
  `1B`, enquanto em `5000` entrou corretamente entre os extremos.

Leitura: a falha de `600M` nao era um episodio isolado simples. A transicao
`500M -> 1B` continua sem intermediario gradual robusto, agora com indicio de
heterogeneidade por tamanho de janela.

### Verificacao V064

Artefato: `R049` / `H013`.
Metodo: recalculo independente em Python a partir dos brutos de `500M`, `700M`
e `1B`.

Resultado: **verificado sem problemas**.

Todos os pares `CV` / amplitude relativa foram reproduzidos com erro absoluto
abaixo de `1e-15`, e a classificacao `refutado` foi confirmada sem ajustes.

### Decisao sobre H013

`H013` foi movida para `01-hipoteses/refutadas/`.

A pergunta sucessora fica mais estreita: nao se trata mais de verificar se uma
escala intermediaria unica "conserta" a transicao, mas de localizar se existe
uma virada muito tardia perto de `1B` ou se a geometria permanece dependente da
janela/corte terminal.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Testar `800M` com o mesmo protocolo para decidir se a recuperacao so aparece
   muito perto de `1B`.
2. Repetir `700M` em janelas deslocadas para verificar se a falha em
   `500-2000` depende do corte terminal.
3. Manter a funcao de validacao atual intacta e nao promover leituras locais a
   formula global sem estabilidade robusta em multiplas escalas.

## Ciclo 2026-03-29 13h03 (H011 estabilidade intra-cauda de c2 em 1B)

### Estado observado

- Nao havia hipoteses ativas em `01-hipoteses/ativas/`.
- A linha global de segunda ordem ja estava bem delimitada: `R033`, `R034`,
  `R038` e `contracao-c2-escalas-2026-03-29.md` refutaram a leitura de `c2`
  como constante global ou envelope monotono robusto.
- Permanecia aberta, em `PA-001`, uma pergunta local mais fina: mesmo sem
  estabilidade do nivel medio, a cauda final de `c2` ficaria mais regular em
  escalas maiores?

### Hipotese aberta: H011

Foi criada `H011` para testar a contracao da variabilidade interna de
`c2 = residual * ln(p)^2` nas escalas `200M`, `300M`, `400M`, `500M` e `1B`.
O criterio objetivo separou nivel medio de rugosidade interna:

1. `1B` precisa fechar amplitude relativa minima em `5/5` janelas;
2. `1B` precisa fechar CV minimo em pelo menos `4/5` janelas;
3. contra `200M`, `1B` precisa reduzir simultaneamente CV e amplitude relativa
   em pelo menos `40%` em ao menos `4/5` janelas.

### Experimento principal: E043

Foi executado `scripts/pesquisa-estabilidade-intracauda-c2.js` reutilizando
exclusivamente as caudas brutas ja exportadas:

- escalas `200M`, `300M`, `400M`, `500M`, `1B`;
- janelas `200`, `500`, `1000`, `2000`, `5000`;
- metricas por escala e janela: media de `c2`, desvio padrao, CV e amplitude
  relativa.

Resultado principal:

| janela | `1B` tem CV minimo? | `1B` tem amplitude minima? | reducao CV `200M -> 1B` | reducao amplitude `200M -> 1B` |
| --- | --- | --- | ---: | ---: |
| `200` | nao | sim | `47.2166%` | `48.3652%` |
| `500` | sim | sim | `57.7629%` | `52.6285%` |
| `1000` | sim | sim | `67.3760%` | `60.6605%` |
| `2000` | sim | sim | `81.5539%` | `74.4645%` |
| `5000` | sim | sim | `81.4794%` | `78.2928%` |

`1B` fechou amplitude relativa minima em `5/5` janelas e CV minimo em `4/5`.
As reducoes simultaneas contra `200M` passaram de `40%` em `5/5` janelas.

### Verificacao V059

Artefato: `R046` / `H011`.
Metodo: recalculo independente em Python das metricas de media, desvio padrao,
CV, amplitude relativa e das reducoes terminais `200M -> 1B`.

Resultado: **verificado sem problemas**.

O erro absoluto maximo entre os numeros recalculados e o JSON processado ficou
abaixo de `1e-15`, e a classificacao objetiva `confirmado` foi reproduzida sem
discrepancias.

### Decisao sobre H011

`H011` foi promovida para `promovidas/`. O projeto ganha um padrao empirico
novo: a cauda de `1B` nao estabiliza o patamar medio de `c2`, mas estabiliza
sua forma interna em relacao ao baseline `200M`.

### Classificacao objetiva do ciclo

`confirmado`

### Proximos passos concretos

1. Exportar uma ou duas escalas intermediarias entre `500M` e `1B` e repetir
   `E043` para localizar onde a contracao intra-cauda aparece.
2. Verificar se a mesma regularizacao aparece ao reescrever o erro na
   coordenada `c_efetivo`.
3. Atualizar `PA-001` se a interpolacao mostrar transicao gradual.

## Ciclo 2026-03-29 12h23 (H010 microestrutura curta em n ate 1B)

### Estado observado

- Nao havia hipoteses ativas em `01-hipoteses/ativas/`.
- `R044` e `V056` haviam fechado a borda `275-325` em `n`, mas seguia aberta
  a pergunta sobre o pacote completo `100-300` da microestrutura curta na
  quinta escala `1B`.
- Os dados brutos das cinco caudas necessarias ja estavam disponiveis, entao o
  teste podia reaproveitar integralmente o protocolo de `E037`.

### Hipotese aberta: H010

Foi criada `H010` para perguntar de forma estrita se a extensao ampla de
`H007` em coordenada `n` sobrevivia ate `1B`, sem mudar a funcao local de
validacao nem relaxar a regua binaria de janelas fortes.

### Experimento principal: E042

Foi executado `scripts/pesquisa-gap-correlacao-janelas.js` com:

- coordenada `n`;
- escalas `200M`, `300M`, `400M`, `500M`, `1B`;
- janelas avaliadas `100`, `150`, `200`, `300`;
- janelas-alvo `100`, `150`, `200`, `300`;
- limiar `0.1`, fracao forte minima `0.6`;
- criterio proporcional de sucesso: `4/5` escalas com ao menos `2` janelas
  fortes.

Resultado principal:

| Escala | `100` | `150` | `200` | `300` | janelas fortes |
| --- | ---: | ---: | ---: | ---: | ---: |
| `200M` | `0.165289` | `0.142513` | `0.124526` | `0.089823` | `3/4` |
| `300M` | `0.177805` | `0.135691` | `0.117820` | `0.086842` | `3/4` |
| `400M` | `0.168909` | `0.132780` | `0.119503` | `0.104379` | `3/4` |
| `500M` | `0.169988` | `0.137842` | `0.134126` | `0.117397` | `4/4` |
| `1B` | `0.178265` | `0.142978` | `0.107351` | `0.094784` | `2/4` |

O vetor de janelas fortes por escala ficou `3, 3, 3, 4, 2`. A escala `1B`
nao reproduziu `4/4`, mas ainda superou o minimo de `2` janelas fortes, com
falha em `200` por fracao forte (`0.56`) e em `300` por mediana.

### Verificacao V057

Artefato: `R045` / `H010`.
Metodo: recalculo independente das janelas `100`, `150`, `200` e `300` nas
cinco escalas.

Resultado: **verificado sem problemas**.

Todos os erros absolutos para mediana, mediana absoluta, fracao forte e
fracao negativa ficaram em `0`.

### Decisao sobre H010

`H010` foi promovida para `promovidas/`. O pacote-base da microestrutura curta
em coordenada `n` passa a ser lido como padrao empirico local robusto tambem
na quinta escala `1B`, embora a borda de degradacao continue concentrada nas
janelas `200-300`.

### Classificacao objetiva do ciclo

`confirmado`

### Proximos passos concretos

1. Consolidar `H007`, `H008`, `H009` e `H010` em uma sintese unica da
   microestrutura curta robusta em `p` e `n`.
2. Registrar separadamente a assimetria recorrente da escala `300M`, para nao
   confundi-la com dependencia de coordenada.
3. Manter separada a frente do bloco `200M-500M` em `delta(p)`, que continua
   como pergunta aberta independente.

## Ciclo 2026-03-29 12h41 (revisao leve de consolidacao)

### Estado observado

- `R044`, `R045`, `V056` e `V057` ja tinham fechado a linha curta
  `H007-H010`; nao restavam hipoteses ativas em `01-hipoteses/ativas/`.
- `backlog.md` e `avancos.md` ja refletiam corretamente o estado pos-`A-015`.
- `problemas-abertos.md` ainda carregava uma formulacao residual antiga:
  sugeria "estender `H007` para `1B`", passo ja consumido por `H010`.

### Verificacao V058

Artefato: consistencia cruzada entre `R044`, `R045`, `avancos.md`,
`problemas-abertos.md`, `backlog.md` e ausencia de hipoteses ativas.

Resultado: **problemas menores**.

Nao houve erro numerico nem conflito de classificacao. O unico desvio era
documental: o proximo passo remanescente em `problemas-abertos.md` estava
defasado em relacao a `R045`.

### Acoes deste ciclo

1. Registrada `V058-2026-03-29-12.md`.
2. Registrada a revisao consolidada `pesquisa/05-revisoes/2026-03-29-12.md`.
3. Atualizado `pesquisa/06-sintese/problemas-abertos.md` para trocar a
   extensao de `H007` para `1B` pela consolidacao unica `H007-H010`.

### Classificacao objetiva do ciclo

`confirmado`

### Proximos passos concretos

1. Consolidar a sintese unica da microestrutura curta em `p` e `n`, separando
   pacote-base, borda `275-325` e fragilidade recorrente de `300M`.
2. Se a pesquisa voltar ao eixo experimental, reabrir apenas `PA-001` com o
   comando:

```bash
node scripts/pesquisa-confronto-cefetivo-cauda.js \
  pesquisa/03-dados/processados/confronto-teorico-logratio-1B-2026-03-29.json \
  pesquisa/03-dados/processados/confronto-cefetivo-cauda-200M-1B-reabertura.json \
  pesquisa/04-resultados/inconclusivos/confronto-cefetivo-cauda-200M-1B-reabertura.md \
  200000000,300000000,400000000,500000000,1000000000 \
  0.035 \
  0.05
```

3. Tratar qualquer sucessora futura do bloco `200M-500M` como hipotese local,
   sem linguagem de envelope global.

## Ciclo 2026-03-29 12h02 (H009 por indice ate 1B)

### Estado observado

- Nao havia hipoteses ativas em `01-hipoteses/ativas/`.
- `R043` e `V054` haviam confirmado a faixa `275-325` em `p`, mas seguia
  aberta a pergunta residual sobre robustez da borda em `n`.
- Os dados brutos da cauda `1B` ja estavam disponiveis, entao a extensao podia
  ser feita sem gerar novo corte bruto.

### Experimento E041

Foi executado `scripts/pesquisa-gap-correlacao-janelas.js` com:

- coordenada `n`;
- escalas `200M`, `300M`, `400M`, `500M`, `1B`;
- janelas avaliadas `250`, `275`, `300`, `325`, `350`;
- janelas-alvo `275`, `325`;
- limiar `0.1`, fracao forte minima `0.6`;
- criterio proporcional de sucesso: `4/5` escalas com ao menos `1` janela
  forte em `275-325`.

Resultado principal:

| Escala | `275` forte? | `325` forte? |
| --- | --- | --- |
| `200M` | Sim | Nao |
| `300M` | Nao | Nao |
| `400M` | Sim | Nao |
| `500M` | Nao | Sim |
| `1B` | Sim | Sim |

O vetor de janelas fortes por escala ficou `1, 0, 1, 1, 2`, reproduzindo
exatamente o padrao de `R043`.

### Verificacao V056

Artefato: `R044` / `H009`.
Metodo: recalculo independente das janelas `275` e `325` na coordenada `n`.

Resultado: **verificado sem problemas**.

Todos os erros absolutos para mediana, mediana absoluta, fracao forte e
fracao negativa ficaram em `0`.

### Decisao sobre H009

`H009` foi promovida para `promovidas/`. A borda `275-325` passa a ser lida
como padrao empirico local robusto nas duas coordenadas (`p` e `n`), embora
continue dependente da escala.

### Classificacao objetiva do ciclo

`confirmado`

### Proximos passos concretos

1. Estender `H007` para `1B` na coordenada `n`, cobrindo novamente as janelas
   `100`, `150`, `200` e `300`.
2. Consolidar `H007`, `H008` e `H009` em uma sintese unica de microestrutura
   curta robusta em duas coordenadas.
3. Manter separada a frente do bloco `200M-500M` em `delta(p)`, que segue como
   unica pergunta aberta material.

## Ciclo 2026-03-28T15-47-20-546Z

- limite: 100000
- quantidade de primos: 9592
- ultimo primo: 99991
- total_inf final: 0.951247082149
- media da cauda para restante * ln(p): 0.561295213291
- constante de referencia e^-gamma: 0.561459483567
- residual final: 0.000015214506
- correlacao gap/oscilacao: 0.000090355030
- arquivos: `pesquisa/dados/sequencia-100000-2026-03-28T15-47-20-546Z.json`, `pesquisa/relatorios/analise-100000-2026-03-28T15-47-20-546Z.md`

## Ciclo 2026-03-28T15-47-55-130Z

- limite: 1000000
- quantidade de primos: 78498
- ultimo primo: 999983
- total_inf final: 0.959361789828
- media da cauda para restante * ln(p): 0.561434594575
- constante de referencia e^-gamma: 0.561459483567
- residual final: 0.000001632424
- correlacao gap/oscilacao: 0.000357034225
- arquivos: `pesquisa/dados/sequencia-1000000-2026-03-28T15-47-55-130Z.json`, `pesquisa/relatorios/analise-1000000-2026-03-28T15-47-55-130Z.md`

## Ciclo 2026-03-28T16-05 (revisao automatica)

### Estado atual lido dos arquivos

- Ultimo limite testado nos relatorios anteriores: `10^7` (segunda ordem + escalas).
- H3b refutada nos cortes ate `10^7`: c2 variou por fator de 17x a 23x entre `10^5` e `10^7`.
- H3 (local) confirmada: `c/ln(p)^2` reduz MAE em todas as escalas testadas.
- H2 (escalamento de `inf`) estava marcada como plausivel mas sem medicao sistematica.

### Experimentos executados neste ciclo

#### Experimento 1: segunda ordem em 50M

Resultado em `/pesquisa/relatorios/segunda-ordem-50000000-*.md`:

| janela | c2 local     | mae baseline  | mae corrigida  | razao |
|-------:|-------------:|--------------:|---------------:|------:|
| 200    | 0.0000857666 | 2.729e-07     | 1.909e-09      | 0.007 |
| 500    | 0.0000866258 | 2.756e-07     | 2.985e-09      | 0.011 |
| 1000   | 0.0000887263 | 2.823e-07     | 6.795e-09      | 0.024 |
| 2000   | 0.0000879537 | 2.799e-07     | 6.335e-09      | 0.023 |
| 5000   | 0.0000873378 | 2.779e-07     | 6.203e-09      | 0.022 |

**Achado principal**: variacao interna de c2 em 50M = apenas 3,5% (razao 1.034).
Em 10M a variacao interna era 35% (razao 1.352). Melhora dramatica de estabilidade local.

A razao corrigida/baseline em 50M e menor que 2,5% em todas as janelas. Em 10M era de 3-11%.
O ansatz `c/ln(p)^2` esta se tornando MAIS eficaz com o crescimento da escala.

#### Experimento 2: comparacao cruzada de escalas (100K, 1M, 10M, 50M)

| janela | c2 min       | c2 max       | razao max/min |
|-------:|-------------:|-------------:|--------------:|
| 200    | 0.0000858    | 0.001889     | 22.0          |
| 500    | 0.0000866    | 0.002091     | 24.1          |

A razao global aumentou levemente com a inclusao de 50M (antes era 20-23x, agora 22-24x),
pois o valor em 50M e ligeiramente menor que 10M. C2 diminuiu de ~0.000091 para ~0.000086.

#### Experimento 3: medicao de H2 em quatro escalas

`inf(p) * p * ln(p)` (equivalente a `R(p^-) * ln(p)`) converge para `e^-gamma`:

| escala | janela 200 | ratio      | desvio      |
|-------:|-----------:|-----------:|------------:|
| 10^5   | 0.56130089 | 0.99971753 | 0.000012    |
| 10^6   | 0.56143516 | 0.99995667 | 0.0000010   |
| 10^7   | 0.56145390 | 0.99999006 | 1.87e-07    |
| 5x10^7 | 0.56145466 | 0.99999140 | 4.62e-08    |

H2 confirmada empiricamente ate 50M com ratio = 0.99999140. Nota: H2 e consequencia
direta de H1 por construcao (`inf(p)*p = R(p^-)`), portanto nao e achado independente.

### Anomalia observada em 5M

No ciclo anterior, c2 em 5M era ~0.000333, quase identico ao valor em 10^6 (~0.000344),
antes de cair abruptamente para ~0.000091 em 10M. Possivel componente oscilatoria.
A nao-monotonicidade de c2 entre escalas merece investigacao.

### Sub-objetivos para o proximo ciclo

1. **Executar segunda ordem em 100M** para determinar se c2 esta convergindo. Se o valor
   em 100M ficar proximo de 50M (~0.000085), isso sustentaria que c2 pode ser tratado como
   (aproximadamente) constante no regime assintotico (digamos p > 10^7).
   Criterio de sucesso: variacao entre 50M e 100M menor que 10%.

2. **Investigar a anomalia de 5M** - executar comparacao em pontos intermediarios
   (1M, 2M, 3M, 5M, 7M, 10M) para mapear o perfil de c2 entre 1M e 10M. Verificar se
   ha oscilacoes periodicas ou se a queda e monotona mas nao uniforme.
   Criterio de sucesso: conseguir descrever o comportamento de c2(p) nessa regiao.

3. **Testar correcao de terceira ordem** - depois de subtrair `c2/ln(p)^2` do residual,
   analisar o residuo restante para um termo `d3/ln(p)^3`. Se d3 for mais estavel que c2
   entre escalas, seria evidencia de uma hierarquia `c2/ln(p)^2 + d3/ln(p)^3`.
   Criterio de sucesso: variacao de d3 menor que 50% entre 10M e 100M.

4. **Caracterizar c2(p) ponto a ponto** - calcular `residual(p) * ln(p)^2` como serie
   temporal para detectar oscilacoes. Isso exigiria um script novo que exporta a serie
   em vez de apenas a media da cauda.

## Ciclo 2026-03-28T23-00 (revisao automatica)

### Estado observado

- Ultimo ciclo com resultado (revisao 19h): foco em transicao de suavizacao
  entre janelas 20000 e 40000 para subregimes de eps. 16 verificacoes
  realizadas ate agora, todas sem problemas graves.
- Sub-objetivo #1 do ciclo 16h (segunda ordem em 100M) nunca foi executado.
- package.json estava truncado/corrompido, impedindo execucao de scripts npm.

### Acoes deste ciclo

1. Corrigido `package.json` (reconstruido a secao scripts a partir dos
   arquivos existentes).

2. **Verificacao V017** — recalculo independente em Python dos avancos A-002,
   A-003 e A-004 usando dados brutos de 1M. Resultado: verificado sem
   problemas. Discrepancias numericas zero.

3. **Experimento principal: segunda ordem em 100M** — resultado em
   `R014-H003-2026-03-28.md`.

### Resultado principal

| Escala | c2 (janela 200) | MAE baseline | variacao vs anterior |
| ---: | ---: | ---: | ---: |
| 10M | 0.000091 | 3.50e-07 | — |
| 50M | 0.000086 | 2.73e-07 | -5.6% |
| 100M | 0.000042 | 1.25e-07 | **-50.5%** |

**Achado significativo**: c2 caiu ~50% de 50M para 100M, muito alem do
criterio de 10%. O "plateau" aparente entre 10M e 50M (variacao de apenas
5.6%) era coincidencia local, similar ao plateau entre 1M e 5M documentado
anteriormente.

### Teste de reparametrizacoes

Nenhuma potencia c2 * ln(p)^k estabilizou o coeficiente (ratio assintotico
minimo = 1.80 para k=3). Ajuste log-log global deu c2 ~ K/ln(p)^7.64 com
residuos grandes. A forma funcional `c/ln(p)^2` com c constante esta
refutada ate 10^8.

### Sub-objetivos para o proximo ciclo

1. Testar expansao assintotica truncada do terceiro teorema de Mertens
2. Exportar c2(p) ponto a ponto entre 50M e 100M
3. Considerar parametrizacao por indice n em vez de primo p
4. Comparar com resultados analiticos da literatura (Rosser-Schoenfeld)

### Resultado da verificacao V017

Verificado sem problemas: A-002, A-003, A-004 todos reproduzidos
independentemente para 1M.

### Proximo passo

Pivotar H003 de "encontrar c constante" para "encontrar a forma funcional
correta do termo de segunda ordem".

---

## Ciclo 2026-03-28 (revisao automatica — ciclo pos-23h)

### Estado observado

- Ultimo ciclo documentado (23h): c2 caiu 50% de 50M para 100M, hipotese
  de c constante refutada. Backlog com 3 prioridades altas pendentes.
- Arquivos `06-sintese/avancos.md` e `06-sintese/problemas-abertos.md`
  encontrados TRUNCADOS neste ciclo — corrigidos.
- Bug em `lib/pesquisa.js` (Math.max spread) causando stack overflow para
  n >= ~130K — corrigido.

### Verificacao V019

- c2(10M) recalculado independentemente: 0.00009088 (0.134% de diferenca
  vs. reportado 0.000091) — **verificado sem problemas**.
- Teste de forma MULTIPLICATIVA `restante = e^{-gamma}/ln(p) * exp(a1/ln(p))`:
  a1 muda de sinal entre escalas (100K: +0.149, 1M: -0.134, 10M: +0.071).
  **Refutado** — pior que o aditivo em termos de estabilidade.
- Problemas graves: truncagem dos arquivos de sintese (corrigidos neste ciclo).

### Experimento executado

Dados de 10M gerados (`pesquisa/03-dados/brutos/sequencia-10000000-*.json`).
Segunda ordem em 10M: c2 = 0.000090878 (janela 200), confirma valor do diario.
Analise log-ratio em 3 escalas: forma multiplicativa refutada.

### Resultado principal

| Escala | c2 aditivo | a1 multiplicativo | estavel? |
| ---: | ---: | ---: | ---: |
| 100K | 0.001889 | +0.149 | nao |
| 1M | 0.000344 | -0.134 | nao (mudou de sinal) |
| 10M | 0.000091 | +0.071 | nao (mudou de sinal novamente) |

Conclusao: nem o ansatz aditivo nem o multiplicativo produzem coeficiente
estavel entre escalas. A instabilidade e estrutural.

### Sub-objetivos para o proximo ciclo

1. Consultar expansao analitica de Mertens via constantes de Stieltjes (gamma_1,
   gamma_2) e comparar coeficientes previstos com observados.
2. Testar se o desvio relativo `restante(p)*ln(p)/e^{-gamma} - 1` segue lei de
   potencia em 1/ln(p) com expoente especifico.
3. Exportar c2(p) ponto a ponto entre 50M e 100M para mapear o padrao de
   "oscillation larga" nessa faixa e verificar se ha periodicidade em ln(p).
4. Investigar os "plateaus falsos" de c2 — documentar os dois episodios
   (1M-5M, 10M-50M) e verificar se ha periodicidade.

### Resultado da verificacao V019

- Verificado: c2(10M) = 0.000091 correto.
- Problemas graves encontrados: arquivos truncados (corrigidos).
- Novo resultado: forma multiplicativa refutada.

### Proximo passo

Comparar comportamento de Mertens com expansao analitica conhecida.
Consultar termos de Rosser-Schoenfeld e constantes de Stieltjes.

---

## Ciclo 2026-03-29 07h (revisao automatica)

### Estado observado

- Ultimo ciclo com resultado (04h): confirmou geometria 200M < 300M < 400M < 500M
  na banda alta do logRatio (R032). 40 verificacoes realizadas, todas sem
  problemas graves.
- Backlog com "trocar normalizacao da banda alta" como prioridade alta.
- Itens de media prioridade nao-executados: lei de potencia do desvio de
  Mertens, parametrizacao por indice n, plateaus falsos de c2.

### Verificacao V041

Recalculo independente em 100M (729 entradas da cauda): monotonia de total_inf
verificada, recorrencia de restante verificada, residual verificado, c2(janela
200) = 0.000042449188 (erro 0.0000% vs reportado). Consistencia cruzada entre
diario e relatorios: sem discrepancias. Validacao logica: avancos e hipoteses
corretamente classificados.

### Experimento principal: desvio relativo de Mertens (R033)

delta(p) = restante(p)*ln(p)/e^{-gamma} - 1 medido em 9 escalas (100K a 500M).

| Escala | ln(p) | |delta| | c2 previsto |
| ---: | ---: | ---: | ---: |
| 100K | 11.50 | 2.926e-4 | 1.889e-3 |
| 1M | 13.81 | 4.433e-5 | 3.438e-4 |
| 10M | 16.12 | 1.004e-5 | 9.088e-5 |
| 50M | 17.73 | 8.617e-6 | 8.577e-5 |
| 100M | 18.42 | 4.104e-6 | 4.245e-5 |
| 200M | 19.11 | 2.744e-6 | 2.945e-5 |
| 300M | 19.52 | 2.669e-6 | 2.926e-5 |
| 400M | 19.81 | 2.689e-6 | 2.990e-5 |
| 500M | 20.03 | 2.820e-6 | 3.171e-5 |

**Achados principais**:

1. A relacao exata c2 = e^{-gamma} * |delta| * ln(p) reproduz todos os c2
   reportados com erro < 0.1%. Registrada como A-008 (identidade exata).

2. |delta| decai subpolinomialmente, compativel com exp(-c*sqrt(ln p)), c ~2.4-2.9.
   Registrada como A-009 (heuristica conhecida).

3. c2 tem minimo perto de 300M (~2.93e-5) e depois SOBE (3.17e-5 em 500M).
   A contracao monotona observada de 100K a 200M reverte direcao.
   Registrada como A-010 (padrao empirico).

4. Gamma_1/ln(p) (Stieltjes) sobrestima |delta| por fator ~500 — a expansao
   de Stieltjes descreve sum 1/p, nao o produto prod(1-1/p).

### Sub-objetivos para o proximo ciclo

1. Avaliar se delta(p) alem de 500M continua subindo ou retoma queda (requer 1B).
2. Comparar delta(p) com estimativas condicionais a RH (se disponivel na literatura).
3. Considerar se H003 deve ser parcialmente promovida a "resolvida" no que diz
   respeito a forma funcional, mantendo aberta apenas a oscilacao fina.
4. Retomar H004 (influencia dos gaps) agora que o background teorico esta mais
   claro.

### Resultado da verificacao V041

Verificado sem problemas em todas as 6 dimensoes testadas.

### Proximo passo

Decidir se H003 migra para promovida (parcialmente) ou se permanece ativa com
escopo reduzido. Avaliar necessidade de escalada para 1B.

---

## Ciclo 2026-03-29 07h24 (validacao automatica)

### Estado observado

- `R033` ja havia mostrado que o erro de Mertens e subpolinomial e que
  `c2 = e^{-gamma} * |delta| * ln(p)`.
- O backlog ainda pedia uma ultima checagem operacional: trocar a coordenada da
  banda alta sem gerar novo limite bruto.
- `H003` seguia ativa por inercia documental, apesar de o enunciado original
  ja estar empiricamente derrotado.

### Verificacao V042

Recalculo independente de `c_efetivo = -ln(|logRatio|)/sqrt(ln p)` a partir de
`confronto-teorico-logratio-400M-2026-03-29.json`.

Resultado: os `16` valores de `c_efetivo` bateram com erro `< 1e-12` e as
`4/4` janelas preservaram a ordem estrita `200M > 300M > 400M > 500M`.

### Experimento principal: E031

Nova normalizacao da mesma banda `200M-500M`:

| janela | `c_efetivo(200M)` | `300M` | `400M` | `500M` | amplitude relativa |
| --- | ---: | ---: | ---: | ---: | ---: |
| 200 | 2.929153 | 2.904811 | 2.882014 | 2.855279 | 2.587% |
| 500 | 2.929697 | 2.902891 | 2.882372 | 2.856641 | 2.557% |
| 1000 | 2.930966 | 2.898513 | 2.884114 | 2.856201 | 2.618% |
| 5000 | 2.942769 | 2.902755 | 2.884248 | 2.857865 | 2.971% |

**Achado principal**: a subida interna de `c2` some na coordenada
subpolinomial. Em `4/4` janelas, `c_efetivo` cai monotonamente de `200M` para
`500M`.

### Decisao de workflow

- `H003` movida para `01-hipoteses/refutadas/`.
- `R034-H003-2026-03-29.md` registrado com classificacao objetiva:
  **refutado**.
- Novo avanco confirmado registrado como `A-011`: monotonicidade da banda alta
  em `c_efetivo`.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Abrir hipotese sucessora diretamente sobre `delta(p)` ou sobre o envelope de
   `c_efetivo`, sem reciclar o modelo `c / ln(p)^2`.
2. Se a automacao seguinte quiser ampliar escala, usar `1B` para observar a
   oscilacao de `delta(p)`, nao para tentar estabilizar `c2`.
3. Alternativamente, retomar `H004` agora que o fundo teorico de `H003` foi
   encerrado.

## Ciclo 2026-03-29 08h00 (revisao automatica)

### Estado observado

- Nao houve novo resultado experimental material depois de `R033` e `R034`.
- A unica hipotese ativa restante e `H004`; `H003` segue encerrada como
  `refutada`.
- O backlog e `PA-001` ainda carregavam formulacoes de transicao da fase em
  que `H003` estava sendo fechada.

### Verificacao V043

Consistencia cruzada e validacao logica entre revisao `07h`, backlog,
`problemas-abertos.md`, `H004` e `R034`.

Resultado: **problemas menores**. Nao havia erro numerico nem classificacao
pendente, mas a linguagem documental ainda misturava legado de `H003` com
frente ativa.

### Acoes deste ciclo

1. Atualizado `pesquisa/backlog.md` para priorizar a sucessora de `H003`, a
   extensao da cauda para `1B` e o retorno de `H004` com metrica local.
2. Atualizado `pesquisa/06-sintese/problemas-abertos.md` para nomear o problema
   aberto real como envelope de `delta(p)` apos a refutacao de `H003`.
3. Preparado o proximo experimento reproduzivel
   `E032-extensao-cauda-1B-delta.md`.
4. Registrada a revisao leve `pesquisa/05-revisoes/2026-03-29-08.md`.

### Classificacao objetiva do ciclo

`inconclusivo`

### Proximos passos concretos

1. Abrir a hipotese sucessora sobre `delta(p)` ou `c_efetivo`.
2. Executar `E032` para incluir `1B` no baseline unico da cauda.
3. Retomar `H004` apenas depois disso, com janelas moveis de `500`, `1000` e
   `2000` primos.

## Ciclo 2026-03-29 08h04 (experimento automatizado)

### Estado observado

- `H003` ja estava encerrada como `refutada`, mas a sucessora ainda nao tinha
  formulacao propria.
- `A-011` existia como achado confirmado, porem sem hipotese formal dedicada.
- O baseline auditado `confronto-teorico-logratio-400M-2026-03-29.json`
  continuava suficiente para testar a banda alta sem novo limite bruto.

### Verificacao V044

Recalculo independente de `c_efetivo = -ln(|logRatio|)/sqrt(ln p)` a partir do
baseline `200M-500M`.

Resultado: **verificado sem problemas**. Os `16` valores foram reproduzidos com
erro `< 1e-12` e as `4/4` janelas preservaram a ordem estrita
`200M > 300M > 400M > 500M`.

### Experimento principal: E033

Nova hipotese aberta: `H006` - envelope monotono de `c_efetivo` na banda alta.

Resultado observado:

| janela | `c_efetivo(200M)` | `300M` | `400M` | `500M` | amplitude relativa |
| --- | ---: | ---: | ---: | ---: | ---: |
| 200 | 2.929153 | 2.904811 | 2.882014 | 2.855279 | 2.587% |
| 500 | 2.929697 | 2.902891 | 2.882372 | 2.856641 | 2.557% |
| 1000 | 2.930966 | 2.898513 | 2.884114 | 2.856201 | 2.618% |
| 5000 | 2.942769 | 2.902755 | 2.884248 | 2.857865 | 2.971% |

**Achado principal**: a banda `200M-500M` continua monotona na coordenada
subpolinomial e permanece estreita entre janelas. O limite objetivo de
estabilidade (`<= 3.5%`) foi satisfeito em `4/4` janelas.

### Decisao de workflow

- Criada a hipotese sucessora `H006-envelope-cefetivo-banda-alta.md`.
- Registrado o experimento `E033-envelope-cefetivo-banda-alta.md`.
- Gerado o dado processado
  `pesquisa/03-dados/processados/envelope-cefetivo-banda-alta-2026-03-29.json`.
- Registrado o resultado `R035-H006-2026-03-29.md` com classificacao objetiva:
  **confirmado**.
- Atualizado o backlog para trocar a abertura da sucessora pela extensao de
  `H006` a `1B`.

### Classificacao objetiva do ciclo

`confirmado`

### Proximos passos concretos

1. Executar `E032` ou um sucessor direto para incluir `1B` na mesma leitura de
   `c_efetivo`.
2. Verificar se `1B` preserva a ordem monotona local ou produz nova reabertura
   da banda.
3. So depois disso retomar `H004` com janelas moveis de `500`, `1000` e
   `2000` primos.

## Ciclo 2026-03-29 08h24 (validacao automatica)

### Estado observado

- `H006` tinha confirmacao local forte em `R035`, mas ainda sem teste de
  robustez fora da sub-banda `200M-500M`.
- `E032` seguia pendente porque a escala `1B` ainda nao foi gerada com o crivo
  atual.
- O baseline auditado `confronto-teorico-logratio-400M-2026-03-29.json` ja
  continha `100M`, permitindo uma extensao controlada sem novo dado bruto.

### Verificacao V045

Recalculo independente de `c_efetivo` para `100M`, `200M`, `300M`, `400M` e
`500M`, usando `20` combinacoes escala/janela.

Resultado: **verificado sem problemas**. Erro maximo `< 1e-12`; as `4/4`
janelas reproduziram exatamente `estritamenteDecrescente = false`.

### Experimento principal: E034

Ampliacao da banda de `H006` para `100M-500M` na mesma coordenada
`c_efetivo = -ln(|logRatio|)/sqrt(ln p)`.

| janela | `100M` | `200M` | `300M` | `400M` | `500M` | `delta(200M-100M)` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 200 | 2.889947 | 2.929153 | 2.904811 | 2.882014 | 2.855279 | +0.039205 |
| 500 | 2.891204 | 2.929697 | 2.902891 | 2.882372 | 2.856641 | +0.038493 |
| 1000 | 2.892136 | 2.930966 | 2.898513 | 2.884114 | 2.856201 | +0.038831 |
| 5000 | 2.900534 | 2.942769 | 2.902755 | 2.884248 | 2.857865 | +0.042235 |

**Achado principal**: a extensao esquerda falha em `4/4` janelas. O envelope
permanece estreito, mas nao monotono: aparece um pico consistente em `200M`.

### Decisao de workflow

- `H006` **nao** foi promovida: a validacao robusta em multiplas escalas falhou
  no primeiro teste fora da sub-banda local.
- `H006` permanece em `01-hipoteses/ativas/` com status `ativo`: o bloco
  `200M-500M` segue confirmado, mas sua persistencia ficou aberta.
- Registrados `E034`, `R036` e `V045`.
- `E032` foi mantido como proximo teste relevante, agora explicitamente focado
  na extensao a direita para `1B`.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Executar `E032` para incluir `1B` e medir se a ordem
   `200M > 300M > 400M > 500M` persiste a direita.
2. Se `1B` quebrar a ordem, reescrever `H006` como fenomeno local fechado e
   nao como envelope persistente.
3. Se `1B` preservar a ordem, reavaliar promocao com criterio explicitamente
   assimetrico e documentado.

## Ciclo 2026-03-29 05h00 (revisao automatica)

### Estado observado

- Nao houve novo artefato experimental depois do bloco `R035` / `R036` /
  `V045`, todos de 2026-03-29.
- `E032` permanece como proximo experimento reproduzivel relevante.
- A principal inconsistência remanescente era de classificacao documental:
  `H006` ainda aparecia como `padrao empirico` apesar de seguir ativa.

### Verificacao V046

Validacao logica e consistencia cruzada entre `H006`, `R035`, `R036`,
`2026-03-29-08.md`, `backlog.md` e `problemas-abertos.md`.

Resultado: **problemas menores**. Sem erro numerico nem classificacao pendente
de resultados; apenas a necessidade de separar melhor a linha ativa do
subresultado local confirmado.

### Acoes deste ciclo

1. Harmonizada `H006` para `Classificacao: conjectura nova`.
2. Explicita no estado atual a separacao entre:
   `R035` = padrao empirico local;
   `R036` = refutacao da extensao esquerda;
   `E032` = proximo teste decisivo.
3. Registrada a revisao leve `pesquisa/05-revisoes/2026-03-29-05.md`.

### Classificacao objetiva do ciclo

`inconclusivo`

### Proximos passos concretos

1. Executar `E032` para incluir `1B` na leitura de `c_efetivo`.
2. Decidir se `H006` continua como envelope maior ou vira apenas bloco local.
3. Retomar `H004` so depois dessa decisao.

## Ciclo 2026-03-29 09h04 (experimento automatizado)

### Estado observado

- `H006` continua dependente de `E032`, mas o limite `1B` segue inviavel com o
  crivo atual em memoria (`Uint8Array(max + 1)`).
- A outra frente ativa era `H004`, ainda sem teste local reproduzivel nas
  janelas moveis altas pedidas pelo backlog.
- As caudas auditadas de `200M`, `300M`, `400M` e `500M` ja existiam em
  `5000` primos e bastavam para um teste novo sem apagar historico.

### Verificacao V047

Recalculo independente em Node de dois pontos do experimento novo:

- `200M`, janela `500`: correlacao global `-0.026452847989` e mediana
  `-0.090270225070`, com `3/10` blocos fortes.
- `500M`, janela `500`: correlacao global `-0.033664891104` e mediana
  `-0.071905153244`, com `3/10` blocos fortes.

Resultado: **verificado sem problemas**. Os numeros bateram exatamente com o
JSON processado de `E035`.

### Experimento principal: E035

Nova analise local da cauda alta para `H004`:
correlacao entre `gap / ln(p)` e `residual * ln(p)^2` em janelas moveis de
`200`, `500`, `1000` e `2000` primos.

| escala | mediana `|r|` em `200` | `500` | `1000` | `2000` |
| --- | ---: | ---: | ---: | ---: |
| `200M` | `0.1245` | `0.0903` | `0.0723` | `0.0516` |
| `300M` | `0.1178` | `0.0537` | `0.0555` | `0.0478` |
| `400M` | `0.1195` | `0.0888` | `0.0525` | `0.0541` |
| `500M` | `0.1341` | `0.0719` | `0.0546` | `0.0533` |

**Achado principal**: a anti-correlacao local existe de forma repetida apenas
na janela curta de `200` primos. Ao suavizar para `500`, `1000` e `2000`, a
mediana `|r|` cai abaixo do limiar objetivo `0.1` em `4/4` escalas.

### Decisao de workflow

- Criado o experimento reproduzivel
  `pesquisa/02-experimentos/em-andamento/E035-gap-residual-janelas-moveis-altas.md`.
- Gerado o dado processado
  `pesquisa/03-dados/processados/gap-correlacao-janelas-altas-2026-03-29.json`.
- Registrado o resultado `R037-H004-2026-03-29.md` com classificacao objetiva:
  **refutado**.
- `H004` movida de `01-hipoteses/ativas/` para
  `01-hipoteses/refutadas/`, por perda de suporte nas janelas-alvo.
- Backlog atualizado para, se necessario, abrir uma sucessora de
  microestrutura curta em vez de reciclar `H004`.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Manter `E032` como proximo teste pesado, mas so depois de viabilizar um
   metodo de exportacao de `1B` que nao dependa do crivo em memoria atual.
2. Se a automacao seguinte precisar manter a funcao de experimento sem mexer
   no crivo, abrir uma hipotese nova curta sobre a anti-correlacao em janelas
   `100-300` primos nas caudas `200M-500M`.
3. Nao reabrir `H004` com a formulacao antiga: os dados de `500-2000` ja
   contradizem essa versao de forma suficiente.

## Ciclo 2026-03-29 06h24 (validacao automatica)

### Estado observado

- `H006` seguia aberta apenas por falta do teste a direita em `1B`.
- `R036` ja havia refutado a extensao esquerda `100M-500M`.
- O gargalo pratico era tecnico: o exportador padrao de sequencia inteira para
  `1B` estourava heap; foi necessario usar a exportacao de cauda com
  `NODE_OPTIONS=--max-old-space-size=8192`.

### Verificacao V048

Recalculo independente com
`verificar-cefetivo-banda-ampliada.js` sobre a banda
`200M, 300M, 400M, 500M, 1B`.

Resultado: **verificado sem problemas**. Os `20` valores de `c_efetivo`
bateram com erro maximo `0`, e as `4/4` janelas reproduziram exatamente
`estritamenteDecrescente = false`.

### Experimento principal: E032

Extensao da cauda para `1B` mantendo a mesma funcao de validacao:
`c_efetivo = -ln(|logRatio|)/sqrt(ln p)`.

| janela | `200M` | `300M` | `400M` | `500M` | `1B` | `delta(1B-500M)` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 200 | 2.929153 | 2.904811 | 2.882014 | 2.855279 | 2.947507 | +0.092229 |
| 500 | 2.929697 | 2.902891 | 2.882372 | 2.856641 | 2.947329 | +0.090688 |
| 1000 | 2.930966 | 2.898513 | 2.884114 | 2.856201 | 2.947024 | +0.090823 |
| 5000 | 2.942769 | 2.902755 | 2.884248 | 2.857865 | 2.947333 | +0.089468 |

**Achado principal**: `1B` reabre a banda em `4/4` janelas. A coordenada
subpolinomial continua estreita (amplitude relativa `3.1306%-3.2301%`), mas a
monotonicidade robusta falha tanto a esquerda (`100M`) quanto a direita (`1B`).

### Decisao de workflow

- `E032` movido para `02-experimentos/concluidos/`.
- Registrado `R038-H006-2026-03-29.md` com classificacao objetiva:
  **refutado**.
- `H006` movida de `01-hipoteses/ativas/` para
  `01-hipoteses/refutadas/`.
- Registrada a verificacao `V048-2026-03-29-06.md`.

### Classificacao objetiva do ciclo

`refutado`

### Proximos passos concretos

1. Se a automacao seguinte continuar nessa frente, abrir uma hipotese nova
   explicitamente local sobre o bloco `200M-500M`, sem linguagem de envelope
   persistente.
2. Alternativamente, estudar a transicao `500M -> 1B` diretamente no
   `logRatio`, sem impor monotonicidade como premissa.
3. Manter a funcao de validacao atual (`c_efetivo`) apenas como coordenada de
   leitura; nao promovela a formula global.

## Ciclo 2026-03-29 09h (revisao automatica)

### Estado observado

- Depois de `R037` e `R038`, nao restaram hipoteses ativas em
  `01-hipoteses/ativas/`.
- `problemas-abertos.md` ainda carregava a formulacao intermediaria em que
  `H006` aparecia como ativa e `E032` como proximo teste.
- `E033`, `E034` e `E035` estavam concluidos no cabecalho, mas ainda nao
  tinham sido movidos para `02-experimentos/concluidos/`.

### Verificacao V049

Validacao logica e consistencia cruzada entre `01-hipoteses/`, `02-experimentos/`,
`R037`, `R038`, `backlog.md` e `problemas-abertos.md`.

Resultado: **problemas menores**. Nao houve erro numerico nem reclassificacao
de achados; apenas inconsistencias documentais entre estado atual e sintese.

### Acoes deste ciclo

1. Movidos `E033`, `E034` e `E035` para `02-experimentos/concluidos/`.
2. Atualizado `problemas-abertos.md` para refletir que `H006` e `H004` estao
   encerradas e que nao ha hipoteses ativas no momento.
3. Repriorizado `backlog.md` com foco em duas frentes curtas e reproduziveis:
   microestrutura de gaps (`100-300` primos) e parametrizacao por indice `n`.
4. Registrada a revisao consolidada em `pesquisa/05-revisoes/2026-03-29-09.md`.

### Classificacao objetiva do ciclo

`inconclusivo`

### Proximos passos concretos

1. Executar o teste curto de microestrutura com
   `scripts/pesquisa-gap-correlacao-janelas.js` nas janelas
   `100`, `150`, `200` e `300`.
2. Se o sinal persistir em mais de um corte curto, abrir a sucessora de
   microestrutura para `H004`; se nao persistir, arquivar definitivamente essa
   frente.
3. Em seguida, subir ou nao a parametrizacao por indice `n` para hipotese nova.
## Ciclo 2026-03-29 10h02 (microestrutura curta gaps vs residual)

### Estado observado

- Depois da revisao `09h`, o repositorio estava sem hipoteses ativas, mas com
  um proximo passo claro: decidir se o resquicio negativo em `200` primos
  deixado por `R037` era ruido local ou microestrutura curta reproduzivel.
- As caudas `200M`, `300M`, `400M` e `500M` ja estavam auditadas, entao o
  ciclo podia avançar sem gerar novo limite bruto.

### Hipotese aberta: H007

Foi criada `H007` para testar explicitamente a anti-correlacao curta entre
`gap / ln(p)` e `residual * ln(p)^2` em janelas `100-300`, exigindo pelo menos
`2` janelas fortes por escala e suporte em `3/4` escalas.

### Experimento principal: E036

O script `scripts/pesquisa-gap-correlacao-janelas.js` foi generalizado para
aceitar `--janelas-alvo`, `--fracao-forte-sucesso`,
`--min-janelas-fortes-por-escala`, `--min-escalas-com-sinal` e `--sinal-alvo`,
de modo que a classificacao deixasse de estar acoplada apenas ao caso antigo
`500-2000`.

Comando executado:

```bash
node scripts/pesquisa-gap-correlacao-janelas.js \
  pesquisa/03-dados/brutos/sequencia-200000000-2026-03-29T05-23-56-913Z.json \
  pesquisa/03-dados/brutos/sequencia-300000000-2026-03-29T06-21-39-880Z.json \
  pesquisa/03-dados/brutos/sequencia-400000000-2026-03-29T07-01-19-666Z.json \
  pesquisa/03-dados/brutos/sequencia-500000000-2026-03-29T06-01-09-185Z.json \
  --janelas=100,150,200,300 \
  --janelas-alvo=100,150,200,300 \
  --limiar=0.1 \
  --fracao-forte-sucesso=0.6 \
  --min-janelas-fortes-por-escala=2 \
  --min-escalas-com-sinal=3 \
  --sinal-alvo=negativo \
  --saida-json=pesquisa/03-dados/processados/gap-correlacao-microestrutura-2026-03-29.json \
  --saida-md=pesquisa/04-resultados/confirmados/R039-H007-2026-03-29.md
```

### Metricas decisivas

| escala | `100` | `150` | `200` | `300` | janelas fortes |
| --- | ---: | ---: | ---: | ---: | ---: |
| `200M` | `0.165289` | `0.142513` | `0.124526` | `0.089823` | `3/4` |
| `300M` | `0.177805` | `0.135691` | `0.117821` | `0.086842` | `3/4` |
| `400M` | `0.168909` | `0.132779` | `0.119504` | `0.104379` | `4/4` |
| `500M` | `0.169989` | `0.137842` | `0.134126` | `0.117397` | `4/4` |

As correlacoes globais permaneceram pequenas (`-0.039811` a `-0.018099`), mas
o sinal mediano foi negativo em todas as janelas e escalas.

### Decisao de workflow

- Criada a h
