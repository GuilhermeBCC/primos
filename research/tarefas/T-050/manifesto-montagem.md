---
id: montagem:T-050:3f6a1c48-95d2-4e07-b1a9-2c7d40e6b5aa
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-15
atualizado_em: 2026-08-15
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-050
papel: agente-cientifico
tarefa_sha256: 30bd8d49ff98fcaeec50ca76efd773c7253523e1f0cce15c0a93c66ac5381443
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano de contexto — T-050

## Instrucoes

Oportunidade de origem: `OP-085`
(`research/oportunidades/OP-085-escada-de-paley-item-s1-311-graus-e-caudas-de-j-p-com-gate-c.md`).
O item e o proximo passo escrito pelo proprio lab, e esta orfao: a fila do `SCHEDULER` legado
nao tem mais quem a execute.

### O enunciado que voce tem de cumprir, verbatim da fila autoritativa

`SCHEDULER_PESQUISA.md`, linha 458, item `S1-311`, estado `READY`:

> Testar graus/caudas com gate completo apos falha por `negs` simples. Usar `p=61,73,89,97`
> para testar graus individuais e caudas `8..14`; criterio: candidato deve fechar nos quatro
> primos e declarar se depende de massa all-positive; se falhar ou colapsar para identidade,
> pivotar para orbitas; sem `X_k` ou `W_3`.

O "gate completo" ja tem definicao operacional no lab, e ela e o codigo congelado em
`arquivos/.../validacoes/mapa_estratos_nao_globais_s1_309.py`: para cada agrupamento, somar a
contribuicao por estrato, reduzir `mod (p-5)` em cada um dos quatro primos, e declarar `FECHA`
somente se os **quatro** residuos forem zero. Voce reusa esse criterio; nao invente outro.

### O que foi medido NA MONTAGEM, e que voce nao precisa remedir

Cada item abaixo diz o que foi medido e **em que amostra**. Nenhum deles e conclusao sobre o
objeto da tarefa — a pergunta de `S1-311` continua inteira e e sua.

**1. O gate reproduz hoje.** Rodei `mapa_estratos_nao_globais_s1_309.py` sobre as tres CSVs de
entrada congeladas neste bundle, em copia fora de `obsidian/`. Saida:
`primos_com_estratos=[61, 73, 89, 97]`, `gate_completo=True`, `linhas_resumo=29`,
`fecham_no_gate=0`, `falham_no_gate=29`, `status_global: PASSOU_NEGATIVO`. A CSV que a
reexecucao produziu e **identica linha a linha** a
`resultados/mapa_estratos_nao_globais_s1_309.csv`, com uma unica diferenca: a reexecucao gravou
CRLF e o arquivo do repositorio esta em LF. Isso e ambiente (`csv` em Windows), nao conteudo.
Consequencia direta para voce: a clausula de **falha formal** do criterio de morte — "os
artefatos do gate nao reproduzirem" — **nao esta disparada** para este artefato. Se voce
encontrar o contrario, e achado, e devolve.

**Nao reexecutei o enumerador C++** (`granular_p97_estratos_sinais.cpp`). O que fiz sobre a
saida dele foi a conferencia do item 2, que e independente e mais forte para o seu uso.

**2. A contribuicao por grau e forma fechada, e vale para os quatro primos.**
`validacoes/contra_auditoria_p61_e7_e8.py` define `elementary_coeff(nonzero, negs, degree)`, que
depende **so** de `(nonzero, negs, degree)` — nao do primo. Conferi contra as tabelas congeladas,
grau a grau e linha a linha:

| conferencia | linhas batidas | divergencias |
|---|--:|--:|
| `p=97`: `count * elementary_coeff(14-zeros, negs, d)` contra `coeff_sum_e7` e `coeff_sum_e8` | 30 | 0 |
| `p=61`: `elementary_coeff(14-zeros, negs, d)` contra `coeff_e7` e `coeff_e8` | 28 | 0 |
| `p=73` e `p=89`: graus 7+8 contra `coeff_e7_e8`, e `count *` isso contra `contribution_e7e8` | 28 | 0 |
| **total** | **86** | **0** |

**O que isso te compra, e e a razao de estar aqui:** as quatro CSVs de entrada ja trazem
`(p, mod, zeros, negs, count)`. Como o coeficiente e funcao fechada de `(nonzero, negs, degree)`,
**os graus individuais e as caudas `8..14` sao derivaveis das tabelas congeladas, nos quatro
primos, sem reenumerar `D4`**. A enumeracao de `p=97` sozinha percorre `95*94*93*92` quadruplas.
Nao a refaca por habito.

**3. O que as tabelas de entrada trazem, e o que nao trazem.** Medido coluna a coluna:

| primo | arquivo congelado | colunas por grau | agregado |
|---|---|---|---|
| 61 | `contra_auditoria_p61_e7_e8_padroes.csv` | `coeff_e7`, `coeff_e8` | `coeff_e7_e8` |
| 73, 89 | `classificacao_excecoes_agregados_e7_padroes.csv` | **nenhuma** | `coeff_e7_e8` |
| 97 | `granular_p97_estratos_sinais.csv` | `coeff_sum_e7`, `coeff_sum_e8` | `coeff_sum_e7e8` |

Nenhuma das quatro traz grau acima de 8. Isto e limite dos **artefatos**, e o item (2) e a rota
que o contorna sem reenumerar. `count` esta presente nas quatro.

**4. O enumerador ja calcula todos os graus; so nao os grava por estrato.** Em
`granular_p97_estratos_sinais.cpp`, `elementary_coeffs()` devolve `coeff[0..14]`, e o laco
acumula `totals[d]` para `d=0..14` — mas por estrato acumula **so** `e7[z][n]` e `e8[z][n]`, e a
CSV so emite esses dois. Se voce decidir reenumerar em vez de usar a forma fechada, a mudanca e
trocar os dois acumuladores por um array sobre graus. Registre qual das duas rotas escolheu.

**5. Nada no registro mede o que voce vai medir.** Portao de precedencia, detalhado abaixo.

### Portao de precedencia — o que foi buscado, como, e o que saiu

Busca por **constante e termo exato**, nao por tema, e em **todas as grafias que o corpus usa**:
unicode com subscrito, ASCII plano e LaTeX. A lista foi derivada dos simbolos em que a
**conclusao desta tarefa** vai estar escrita — que e a licao de `OP-074` —, e a cobertura de
notacao e a de `OP-093`.

Alvos varridos: `obsidian/brain/REGISTRY.md` (30.251 B), `obsidian/brain/.research/RETRACTIONS.md`
(2.593 B), `obsidian/brain/.research/STATE.md` (3.326 B). Os tres estao congelados em `arquivos/`.

| simbolo da conclusao | grafias buscadas | REGISTRY | RETRACTIONS | STATE |
|---|---|--:|--:|--:|
| grau 7 | `e7`, `e_7`, `e₇`, `$e_{7}$`, `grau 7`, `grau_7` | 0 | 0 | 0 |
| grau 8 | `e8`, `e_8`, `e₈`, `$e_{8}$`, `grau 8`, `grau_8` | 0 | 0 | 0 |
| agregado | `e7+e8`, `e_7+e_8`, `e₇+e₈` | 0 | 0 | 0 |
| caudas `8..14` | `cauda`, `e9`..`e14`, `e_9`..`e_14`, `e₉`..`e₁₄` | 0 | 0 | 0 |
| `c₄(Γ_e)` | `c4(Gamma`, `c_4(\Gamma`, `c₄(Γ`, `$c_4`, `c4_gamma` | 0 | 0 | 0 |
| `J(p)=2u` | `J(p)`, `J=2u`, `2u`, `J_{p}` | 0 | 0 | 0 |
| os itens da fila | `S1-311`, `S1-309` | 0 | 0 | 0 |
| estratos | `negs`, `estrato`, `all_positive`, `all-positive` | 0 | 0 | 0 |
| o modulo | `8 mod 92`, `mod 92`, `(mod 92)` | 0 | 0 | 0 |
| o tema | `Paley` | **11** | 0 | 0 |

**Leia a ultima linha com cuidado, porque ela e a unica diferente de zero.** As 11 ocorrencias
sao de **tema** (`Paley`), nao de constante: fronteiras `F-08`/`F-09` e claims da familia. Tema
nao e precedente — foi busca por tema que deixou uma cadeia algebricamente identica passar meses
como inedita, e por isso a tabela acima existe. **Ausencia de precedente nao prova
originalidade**; ela diz que estes simbolos nao aparecem nestes tres arquivos.

**Uma primeira varredura, por normalizacao agressiva** (remover `$`, `_`, `{}`, subscritos e
espacos antes de comparar), **devolveu 5 falsos positivos em `REGISTRY.md`** — `e7`/`e12`/`e13`
casando com "V58 → cluster", "12.346 grafos", "formas 2+3". Descartados um a um por leitura do
contexto, e a tabela acima e a varredura refeita com variantes explicitas. Registro isso porque
e o modo de falha que `OP-093` preve na direcao oposta: normalizar demais apaga a distincao
entre citar e colidir de notacao.

**Duas colisoes de notacao que voce NAO deve cruzar.** Estao registradas aqui, no formato que
`OP-074` cobra, porque cada uma cai sobre um simbolo vizinho ao da sua conclusao:

- **`c₄`** — `C-074` (confirmado, 23/mai) e *"formula fechada `c₄(P_p)` via Somas de Jacobi:
  polinomial em `(p, u)` onde `p = a² + b²`"*. O `u` ali **e o mesmo `u`** de `J(p) = 2u`. Mas o
  objeto desta tarefa e `c₄(Γ_e)` — a decomposicao por estratos de sinais dos **14 fatores** do
  dominio `D4` —, e nao a formula fechada de `C-074`. Mesmo simbolo `c₄`, dois objetos;
- **`c₅`/`Γ`** — `R-13` (retratado, 06/jun) mata a formula *derivada*
  `3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560`, por **erro semantico**: os termos
  eram polinomios puros em `p`, logo identidade formal em `Z[p]`, valida ate para `p` composto ou
  negativo. `C-075` (`c₅(P_p)` via Frobenius) **nao** foi retratado. Nenhum dos dois e o seu
  objeto, e a razao de estarem aqui e o paragrafo seguinte.

**`R-13` e o seu modelo de falha, nao um bloqueio.** `S1-311` manda pivotar se o candidato
"colapsar para identidade". `R-13` e exatamente esse colapso ja consumado neste mesmo lab, e o
registro diz como ele escapou: *"5 predicoes cegas out-of-sample com erro zero nao pegam erro
semantico"*. Fechar nos quatro primos do gate **nao** distingue um sinal aritmetico de uma
identidade formal em `Z[p]`. Ver o controle obrigatorio abaixo.

### Controle obrigatorio: o modelo nulo, pre-registrado

Qualquer candidato que **feche** nos quatro primos so conta como candidato depois de medido
contra **≥1 modelo nulo, no mesmo conjunto de pontos**. Sem isso a entrega se perde na revisao.
Dois controles, e o segundo e o que `R-13` cobra:

1. **nulo de emparelhamento** — permutar a coluna `count` entre os estratos, dentro de cada
   primo, preservando a soma total (`|D4|`) e a forma fechada dos coeficientes. Reaplicar o gate
   por **≥20 permutacoes** e reportar quantas fecham, com `⟨·⟩ ± σ` mais min e max. Se o
   candidato real fechar e as permutacoes tambem fecharem com frequencia apreciavel, o
   fechamento e da estrutura da marginal, nao do emparelhamento estrato-contagem;
2. **teste de identidade formal (anti-`R-13`)** — avaliar o candidato como expressao em `p`
   **fora** do gate: em primos `p ≡ 1 mod 4` nao usados no gate, e em valores de `p` onde a
   interpretacao aritmetica nao existe (composto, e negativo). Se a igualdade continuar valendo
   ali, o candidato e identidade formal em `Z[p]` — e **isso e o colapso que `S1-311` manda
   pivotar**, nao uma descoberta.

Declare, como `S1-311` exige textualmente, **se o candidato depende de massa all-positive**
(`N_all_positive`, o estrato `(zeros=0, negs=0)`). A dependencia nao o mata; a omissao, sim.

### Multiplicidade — conte, e reporte

O gate de `S1-309` produziu 29 linhas de resumo a partir de 5 agrupamentos. Ao estender para
graus individuais e caudas `8..14`, o numero de candidatos testados cresce por um fator que
**voce tem de contar e reportar**, antes de interpretar qualquer fechamento. Um residuo nulo
simultaneo nos quatro primos e raro por acaso para **um** candidato, e deixa de ser raro quando
se testam centenas. Reporte o denominador: quantos candidatos foram ao gate, quantos fecharam.

### Criterio de morte, pre-registrado — e ele tem duas metades distintas

**Metade cientifica (isto e RESULTADO, e se registra como tal).** O gate completo reprovar
graus e caudas na faixa que `S1-311` declara — nenhum candidato fechando nos quatro primos, ou
todo candidato que fecha colapsando para identidade pelo teste (2) acima. Negativo limpo,
encerra a subcamada, e a saida e `falhou --por-criterio-de-morte`. **Tentativas antes de
pivotar: uma bateria.** Esgotada a faixa de graus `7..14` por graus individuais e por caudas,
nos cinco agrupamentos ja definidos, nao ha segunda rodada com agrupamento novo inventado depois
de ver o resultado — isso e o que `S1-311` chama de pivotar para orbitas, e orbitas **nao** sao
desta tarefa.

**Metade formal (isto NAO e ciencia, e devolve).** Os artefatos do gate nao reproduzirem. A
montagem ja mediu que o artefato principal reproduz (item 1); se algo mais quebrar na sua mao,
devolva com ponto-alvo em vez de contornar.

### Conflito registrado, e a montagem NAO o resolveu

`LOG.md` (900.264 B) **ficou de fora**, e nao foi truncado: sozinho consome 90% do teto de
1.000.000 B. As duas entradas que sustentam esta tarefa estao nas linhas 9397-9444 e dizem o
gate reprovando estratos simples e o proximo passo `S1-311`. O que elas afirmam esta em
documentos que **estao** no bundle (`mapa_estratos_nao_globais_s1_309_v1.md`,
`STATUS_GLOBAL_POS_512.md`, `SCHEDULER_PESQUISA.md`). **Se voce precisar de `LOG.md` para
responder, isso e falha desta montagem, nao sua**: devolva com o ponto-alvo, nomeando a linha.

Segundo conflito, de datacao e nao de conteudo: o resumo de fila em `LOG_PESQUISA.md` esta
carimbado **04/ago** e o proprio documento avisa que envelhece a ~10 tarefas/dia e ja mandou um
ciclo do loop para uma linha fechada. A autoritativa e a "Fila atual priorizada" do
`SCHEDULER_PESQUISA.md`, e as duas concordam em `S1-311 READY` na data congelada. **A montagem
nao verificou se o lab avancou depois de 04/ago** — nao ha fonte no bundle que permita — e
`S1-311` pode ter sido executado no legado desde entao. Se voce achar sinal disso, e achado, e
registra-se como oportunidade.

### Escrita autorizada, e so ela

- `outbox/resultado.md` — obrigatorio;
- `outbox/propostas.md` — opcional, quando houver tarefa ou oportunidade a propor, via
  `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-050`.

Codigo e tabelas que voce gerar ficam **dentro da outbox**. Nada em `obsidian/`, nunca — o
legado carrega 461 hashes registrados e 374 entidades certificadas contra eles, e os scripts
deste bundle gravam por caminho **hardcoded** dentro de `obsidian/labs/sato_tate_vertical_cliques/`
(`granular_p97_estratos_sinais.cpp` monta o caminho na variavel `base`;
`mapa_estratos_nao_globais_s1_309.py` deriva `RESULTADOS` de `__file__`). **Se voce rodar
qualquer um deles a partir da copia congelada sem redirecionar a saida, voce escreve no legado.**
Copie para a outbox e redirecione, que foi o que a montagem fez.

### Criterio de aceitacao

1. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma**;
2. todo numero cita a fonte congelada de onde saiu, com caminho em `arquivos/`;
3. todo candidato que fechar traz os dois modelos nulos, medidos no mesmo conjunto de pontos, e
   a declaracao sobre dependencia de massa all-positive;
4. a contagem de multiplicidade aparece: quantos candidatos foram ao gate, quantos fecharam;
5. a rota escolhida no item (2) de "o que foi medido" — forma fechada ou reenumeracao — esta
   declarada;
6. **se a montagem errou, diga.** Os itens 1-4 sao medicoes minhas, com a amostra nomeada em
   cada uma. Conferi-las e barato, e nenhuma delas e criterio de aceitacao disfarcado: se alguma
   estiver errada, o certo e registrar o achado, nao repetir a afirmacao.

### Voce NUNCA

- **promove claim, classifica, nem conclui a tarefa.** A barra e `AGENTS.md` §2.5 e quem a
  atravessa e o `revisor-integrador`;
- **escreve em `obsidian/`** — ver a secao de escrita autorizada, que nomeia o risco concreto;
- **usa `X_k` ou `W_3`.** `S1-311` os exclui por escrito, e os gates que os bloqueiam estao
  congelados em `auditoria_gates_c6_w3.py` para voce ver que o bloqueio e vivo;
- **inventa agrupamento novo depois de ver o resultado.** Os cinco agrupamentos estao
  pre-registrados no codigo congelado; a extensao autorizada e sobre **graus e caudas**, nao
  sobre familias de agrupamento;
- **pivota para orbitas dentro desta tarefa.** Se o gate reprovar, isso e o resultado, e a
  orbita e proposta em `propostas.md` — nao executada aqui.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | ee1c03ccab36167913fe37999a4beb4c30de2a3018fe2a05d56eea5346a6033f | portao de precedencia: C-074 (c4 via Jacobi, em (p,u)) e C-075 (c5), fronteira F-09 |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | portao de precedencia: R-13 retrata formula derivada de c5(Gamma) — colisao de notacao registrada abaixo |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | estado global do registro |
| STV-LEGADO-README-MD | obsidian/labs/sato_tate_vertical_cliques/README.md | e97851e1243d35e7fb3b0f46496179db9f63d322ed05746f9d704efc197e67b5 | escada de Paley: escopo do lab e a tabela que declara J(p)=2u como R3 interno |
| STV-LEGADO-LOG-PESQUISA-MD | obsidian/labs/sato_tate_vertical_cliques/LOG_PESQUISA.md | db17b1f53007bf2ba655eb123beede7be30d51ae2a58c15acd00dadb0b48ab0f | item S1-311 (linha 208) e a lista "O que NAO fazer" (secao da linha 48) |
| STV-SCHEDULER-PESQUISA | obsidian/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51 | fila autoritativa: a linha 458 traz o enunciado integral de S1-311 |
| STV-STATUS-GLOBAL-POS-512 | obsidian/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | estado do gate apos S1-309/S1-310 |
| STV-ESTADO | obsidian/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | D-003 morta na forma enunciada; ponteiro S1-311 READY |
| STV-DIRECOES | obsidian/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md | 82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1 | regra de convivencia lab/loop; registro de que o grau 7 nao fechou |
| STV-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-V1 | obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md | 8a6e6d33f0b254189a1590934ca9493f0ad6be7ab6fdc2039fce2925decd9c30 | nota teorica do gate S1-309, que declara o proximo passo (graus/caudas) |
| STV-LEGADO-VALIDACOES-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-PY | obsidian/labs/sato_tate_vertical_cliques/validacoes/mapa_estratos_nao_globais_s1_309.py | 10077507f0b4c9ff476bc536f3f83514e3ddf6fc59c7668fae0a1aa3c0e5bf70 | o gate completo em codigo: 5 agrupamentos, criterio FECHA/FALHA |
| STV-LEGADO-RESULTADOS-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-CSV | obsidian/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.csv | b3b7098ac977c3ff619294b908ea97a4b64c766f37a588c358c84be6372304d7 | residuos por agrupamento nos 4 primos do gate |
| STV-LEGADO-TEORIAS-GRANULAR-P97-ESTRATOS-SINAIS-V1-MD | obsidian/labs/sato_tate_vertical_cliques/teorias/granular_p97_estratos_sinais_v1.md | 94e6b5f92d3b6f3cdce40b2af7ea2343a651b1bfafef5072268e0760c1f1aa8a | nota teorica da tabela granular p=97 |
| STV-LEGADO-VALIDACOES-GRANULAR-P97-ESTRATOS-SINAIS-CPP | obsidian/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp | 21f6b85626b868adf106d2f4884c913ee6a5e465108e4c1d902e65f4027ced5d | enumerador D4 de p=97; elementary_coeffs ja calcula coeff[0..14] |
| STV-LEGADO-RESULTADOS-GRANULAR-P97-ESTRATOS-SINAIS-TXT | obsidian/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.txt | 78e25df2a8537ad40988e4a93568b3da76d0df7fa4dc838bed8e1b4eea458677 | PASSOU: d4_ok, grau7_res=68, grau8_res=48, todos_graus e produto = 8 mod 92 |
| STV-LEGADO-RESULTADOS-GRANULAR-P97-ESTRATOS-SINAIS-CSV | obsidian/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.csv | 499e6092db2a5c685be9ba1c6cf7172cef8e487f8536af822d1537cdf9848422 | ENTRADA DO GATE, p=97 — traz coeff_sum_e7 e coeff_sum_e8 por estrato |
| STV-LEGADO-RESULTADOS-CONTRA-AUDITORIA-P61-E7-E8-PADROES-CSV | obsidian/labs/sato_tate_vertical_cliques/resultados/contra_auditoria_p61_e7_e8_padroes.csv | 95f44eea2fb22add2ecaf73f13250a259e41fd580714e80c0b43043a8897ce34 | ENTRADA DO GATE, p=61 — traz coeff_e7 e coeff_e8 separados |
| STV-LEGADO-VALIDACOES-CONTRA-AUDITORIA-P61-E7-E8-PY | obsidian/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py | 37f8509383c360e0461f41fe1f4a11c03e3b10b8c804c765011ec714102653db | define elementary_coeff(nonzero, negs, degree): a forma fechada por estrato |
| STV-LEGADO-TEORIAS-CONTRA-AUDITORIA-P61-E7-E8-V1-MD | obsidian/labs/sato_tate_vertical_cliques/teorias/contra_auditoria_p61_e7_e8_v1.md | abe70bc17a042168b7cd69e8b320b73f3db109d752d3a858342c16060cf2d9c0 | nota teorica de p=61 |
| STV-LEGADO-RESULTADOS-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-PADROES-CSV | obsidian/labs/sato_tate_vertical_cliques/resultados/classificacao_excecoes_agregados_e7_padroes.csv | 3fe8f5e1c0da5747d915952238f281d15fefb0779f3bfb7963f816a7736d712c | ENTRADA DO GATE, p=73 e p=89 — SO o agregado coeff_e7_e8, sem graus separados |
| STV-LEGADO-VALIDACOES-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-PY | obsidian/labs/sato_tate_vertical_cliques/validacoes/classificacao_excecoes_agregados_e7.py | a01f6f49fe537c8385ce4f62e575ba821d200cc63bce7abe7df1eaa9245ebba8 | gerador das linhas de p=73 e p=89 |
| STV-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-V1 | obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md | 24b5fa76f92ac41dc285d6b60a115029c094e23b0eee223813068b9012d2dd0e | nota teorica de p=73/89 |
| STV-LEGADO-RESULTADOS-EXPLICACAO-SOMA-POSITIVA-PRODUTO-SINAIS-CSV | obsidian/labs/sato_tate_vertical_cliques/resultados/explicacao_soma_positiva_produto_sinais.csv | c4e9e5b6bce658da235e65500027b1174bd0c5a55004a1c3010d499292497392 | rota produto-de-sinais, ja classificada tautologica — serve de controle negativo |
| STV-LEGADO-VALIDACOES-EXPLICACAO-SOMA-POSITIVA-PRODUTO-SINAIS-PY | obsidian/labs/sato_tate_vertical_cliques/validacoes/explicacao_soma_positiva_produto_sinais.py | 4298bd48b9f9d9114c1b4bf7cc32ae619c49b5cae86a4a4e6c5502f83cb50bea | o codigo da rota tautologica |
| STV-PROVA-COMPOSICAO-J-2U-V1 | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md | 97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e | a camada J(p)=2u: cadeia de 6 elos R3 e o lema de paridade |
| STV-LEGADO-TEORIAS-PROVA-FORMAL-BETA-J-2U-V1-MD | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_formal_beta_j_2u_v1.md | 01d7e3e5c4ce98d1d69ca4a477b820091f273615617a0e51d6a97cbec9d6d2ab | prova formal beta de J(p)=2u |
| STV-LEGADO-TEORIAS-PROVA-BETA-J-2U-MD | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_beta_j_2u.md | cda32fe9b3dcd8cf983844ab3f611021aaf58b4881442aec15134578790cd99d | desenvolvimento completo de J(p)=2u |
| STV-RED-TEAM-CADEIA-SUMV-QP-J | obsidian/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md | c7f26d78b7a10db6e7dcaf1d5feafdcf372f7126d6a1daa44cdb52e869f3bf4f | red team da cadeia que sustenta J |
| STV-LEGADO-VALIDACOES-AUDITORIA-GATES-C6-W3-PY | obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_gates_c6_w3.py | 7f672621910ed0a788c6b22a4d56206f1e4a6141233c0db2590631eae3a8267e | os gates que mantem X_k e W_3 bloqueados — S1-311 proibe usa-los |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs/sato_tate_vertical_cliques/LOG.md | 900.264 B — sozinho consome 90% do teto de 1.000.000 B. As duas entradas que sustentam a tarefa (linhas 9397-9444) estao referenciadas na secao Instrucoes. NAO foi truncado: foi excluido inteiro, e a exclusao esta registrada aqui. |
| obsidian/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.txt | CONFLITO: arquivo em UTF-16LE (BOM ff fe); montar-contexto.js recusa com INVALID_TEXT e converter esta fora do papel (exigiria escrever em obsidian/). Perda contida: a saida foi reproduzida na montagem e seus numeros estao transcritos no item 1 das Instrucoes, e a tabela equivalente esta no .csv incluido, que e UTF-8. Registrado em OP-098. |
| obsidian/labs/sato_tate_vertical_cliques/resultados/auditoria_gates_c6_w3.txt | CONFLITO: mesmo defeito de encoding (UTF-16LE). O .py que a produz esta incluido e e UTF-8. Registrado em OP-098. |
| obsidian/labs/sato_tate_vertical_cliques/resultados/ — 250 arquivos | CONFLITO SISTEMICO, medido na montagem: dos 1.195 arquivos textuais do lab, 250 estao em UTF-16LE e todos sob resultados/; nenhum outro arquivo do lab e nao-UTF8. So os dois acima alcancam esta tarefa, mas o defeito alcanca qualquer montagem futura deste lab. Registrado em OP-098. |
| obsidian/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.exe | binario de 78.426 B, nao e texto UTF-8; a fonte .cpp esta incluida |
| obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/ e w3_langlands/ | territorio de c6/c7/W_3, que S1-311 exclui por escrito ("sem X_k ou W_3") |
| obsidian/labs/sato_tate_vertical_cliques/resultados/diagnostico_nucleos_residuais_grau34.txt e diagnostico_tracos_completos_grau34.txt | 71.300 B de diagnostico de graus 3-4, fora da faixa 7..14 que S1-311 declara — e tambem UTF-16LE |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
