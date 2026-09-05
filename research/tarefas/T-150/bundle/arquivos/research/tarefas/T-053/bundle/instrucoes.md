---
id: bundle:b6e95384-f0b5-4f46-9bfd-c0629a544c86:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:b6e95384-f0b5-4f46-9bfd-c0629a544c86
---

# Instrucoes

Origem: proposta do executor de `T-050` (`research/tarefas/T-050/outbox/propostas.md`, bloco
`### tarefa: orbitas de D4 sob o estabilizador dos 14 fatores`), confirmada por `agente-1` em
2026-08-16. A proposta esta congelada neste bundle: leia-a, e o enunciado da sua tarefa
escrito por quem mediu o resultado anterior.

### O enunciado da fila, verbatim

`SCHEDULER_PESQUISA.md`, linha 458, item `S1-311`, estado `READY`:

> Testar graus/caudas com gate completo apos falha por `negs` simples. Usar `p=61,73,89,97`
> para testar graus individuais e caudas `8..14`; criterio: candidato deve fechar nos quatro
> primos e declarar se depende de massa all-positive; **se falhar ou colapsar para
> identidade, pivotar para orbitas**; sem `X_k` ou `W_3`.

`T-050` executou a primeira metade e disparou as DUAS condicoes do pivo de uma vez: 464
candidatos ao gate, 11 fecham nos quatro primos, e os 11 colapsam para identidade formal.
Voce esta na clausula final — **orbitas**.

**Leia com cuidado, porque muda o que voce tem de fazer:** a fila NAO tem item proprio para
orbitas. Nao existe `S1-312`. O unico enunciado pre-registrado para esta linha e a clausula
de sete palavras acima, e ela nomeia o pivo sem definir a familia de candidatos. Medido na
montagem: `SCHEDULER_PESQUISA.md` tem `S1-309` (linha 456, `DONE`) e `S1-311` (linha 458,
`READY`) e nenhuma outra linha `S1-3xx`. Por isso a secao "A familia de candidatos" abaixo
esta **pre-registrada nesta montagem, antes de voce ver qualquer resultado**, e nao e sua
para reescrever depois.

### O que foi medido NA MONTAGEM, e que voce nao precisa remedir

Cada item diz o que foi rodado e sobre que amostra. Nenhum e conclusao sobre o objeto da
tarefa — a pergunta continua inteira e e sua. **Se algum estiver errado, isso e achado, e se
registra; nao se repete.**

**1. O grupo que a tarefa nomeia ja existe em codigo congelado, e nao precisa ser inventado.**
`validacoes/auditoria_classificacao_quadratica_c4_gamma.py` (neste bundle) implementa:

- `all_factors()` os 14 fatores: `("A", i, 0)` e `("A", i, 1)` para `i=0..3` (isto e `x_i` e
  `x_i - 1`), mais `("E", i, j)` para `0<=i<j<=3` (isto e `x_i - x_j`). 8 + 6 = 14;
- `transform_factor(f, perm, swap_anchor)` a acao de `perm` em `S4` sobre os indices e da
  troca global `0 <-> 1` (`swap_anchor`) sobre o lado do ancora. **Este e o grupo que permuta
  os 14 fatores**: `G = S4 x C2`, ordem 48;
- `pair_orbit(pair)` a orbita de um par sob `G`, ja usada para particionar os
  `C(14,2) = 91` pares em 7 classes `Q1..Q7`.

Rodei `grep -nE '^(import|from) '` sobre os scripts deste bundle e segui o fecho transitivo de
imports (o conserto que `OP-117` pede). Fecho completo, todos incluidos:
`contra_auditoria_p61_e7_e8.py` e `classificacao_excecoes_agregados_e7.py` importam
`auditoria_classificacao_quadratica_c4_gamma`, que importa `tabela_bruta_c4_gamma_k6`, que
importa `auditoria_incidencia_k6_fator_60`, que nao tem import local.
`mapa_estratos_nao_globais_s1_309.py`, `auditoria_gates_c6_w3.py` e
`explicacao_soma_positiva_produto_sinais.py`: nenhum import local. **Nenhuma dependencia nao
declarada sobrou.** Em `T-050` faltava o primeiro desses modulos, e o executor teve de
contornar reenumerando; `OP-117` esta congelada aqui.

**2. O gate completo e o mesmo de `S1-309`, e voce o reusa sem alterar.**
`validacoes/mapa_estratos_nao_globais_s1_309.py`, funcao `summarize_grouping`: somar a
contribuicao por estrato dentro do agrupamento, reduzir `mod (p-5)` em cada primo, e declarar
`FECHA` **somente** se os quatro residuos forem zero. Nao invente outro criterio.

**3. `N_all_positive` e o unico eixo all-positive, e seus valores sugerem contagem de orbitas.**
Medido em `T-050` e congelado em `OP-115` (neste bundle): `N_all_positive(p)` mede
`0, 0, 0, 1680, 0, 1680, 2520` para `p = 61, 73, 89, 97, 101, 109, 113`. Os tres valores
nao-nulos sao divisiveis por `24 = 4!`. `OP-115` registra isso textualmente como sugestivo de
contagem de orbitas. **Isto e pista, nao resultado**: `S1-311` exige que voce declare se o
candidato depende de massa all-positive, e a dependencia nao mata o candidato — a omissao, sim.

**4. O portao de precedencia, e ele achou uma coisa que voce precisa ler.** Secao propria abaixo.

### Portao de precedencia — o que foi buscado, como, e o que saiu

Busca por **constante e termo exato**, em todas as grafias que o corpus usa (a licao de
`OP-074` e `OP-093`), sobre `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md`
e `legacy/brain/.research/STATE.md` — os tres congelados em `arquivos/`. Rodado por contagem de
substring em Node (`grep` aborta neste ambiente; registrado abaixo como conflito menor).

Termos com resultado **zero nos tres arquivos**: `estabilizador`, `stabilizer`, `S_4`, `S4`,
`Sym(4)`, `grupo de simetria`, `acao de grupo`, `Burnside`, `Polya`, `N_all_positive`,
`all_positive`, `all-positive`, `c4(Gamma`, `c_4(\Gamma`, `c₄(Γ`, `c4_gamma`,
`Gamma_e`, `Γ_e`, `D4`, `D_4`, `S1-311`, `S1-309`, `quadrupla`, `14 fatores`,
`91 termos`, `Q1_anchor`, `swap_anchor`, `transform_factor`, `pair_orbit`, `e7`, `e_7`,
`e₇`, `cauda`.

Termos com resultado **nao-zero**:

| termo | REGISTRY | RETRACTIONS | STATE |
|---|--:|--:|--:|
| `orbita` / `órbita` / `orbit` | 4 | 1 | 0 |
| `Paley` | 10 | 0 | 0 |
| `c₄` | 2 | 0 | 0 |
| `c₅` / `c5` | 12 | 3 | 0 |
| `Jacobi` | 1 | 0 | 0 |
| `R-13` | 2 | 1 | 0 |

**O achado que importa, e ele nao e formalidade: `R-13`, o claim RETRATADO deste mesmo lab,
E ELE PROPRIO UM RESULTADO DE ORBITAS.** Verbatim de
`legacy/brain/.research/RETRACTIONS.md`, linha 21, campo de causa:

> Erro semântico: órbita 0_rep0x0_sz1 é T[0]=(p-2)...(p-6), não c₅(Γ); O₂₅₆/O₁₁ são polinômios
> puros em p → identidade formal em Z[p] (vale composto/negativo/zero), sem conteúdo
> aritmético. 5 predições cegas out-of-sample com erro zero não pegam erro semântico

Leia o que isso diz: a tentativa anterior de tirar sinal aritmetico deste lab **por somas de
orbita** (`O₂₅₆`, `O₁₁`, e a orbita rotulada `0_rep0x0_sz1`) morreu por colapso em identidade
formal, e morreu **depois** de sobreviver a cinco predicoes cegas com erro zero.

**Como isso decide a montagem, e a decisao e conservadora por construcao.** `R-13` fala de
`c5(Gamma)` — invariante **quintico**, dominio `Gamma`, territorio `exploratorio_c6`. Seu
objeto e `c4(Gamma_e)` — invariante **quartico**, dominio `Gamma_e`, os 14 fatores de `D4`.
Objetos distintos, grupos distintos: `R-13` **nao** e precedente do seu enunciado e **nao** mata
esta linha antes de nascer. Mas a colisao nao e de tema: e do **metodo**, no mesmo lab, com o
mesmo modo de falha que `S1-311` nomeia ao mandar pivotar "se colapsar para identidade".
Consequencia operacional, e ela e pre-registrada: **o teste anti-`R-13` deixa de ser um dos
dois controles e passa a ser o controle decisivo desta tarefa.** Ver a secao de controles.

Colisoes de notacao que voce **nao** deve cruzar, herdadas da montagem de `T-050` e
reconferidas aqui: `C-074` (confirmado, 23/mai) e `c4(P_p)` via Somas de Jacobi, polinomial em
`(p,u)` — mesmo simbolo `c4`, outro objeto; `C-075` (`c5(P_p)` via Frobenius) **nao** foi
retratado, e distinto de `R-13`. As 10 ocorrencias de `Paley` sao **tema**, nao constante:
fronteiras `F-08`/`F-09`. Tema nao e precedente — foi busca por tema que deixou uma cadeia
algebricamente identica passar meses como inedita.

**Ausencia de precedente nao prova originalidade.** Ela diz que estes simbolos nao aparecem
nestes tres arquivos, nesta data.

### A familia de candidatos — PRE-REGISTRADA AQUI, antes de qualquer resultado

A fila nao a definiu (ver "O enunciado da fila"), e criterio escrito depois de ver o resultado
nao e criterio. Ela e derivada **do codigo congelado**, nao de nenhum dado desta tarefa:

1. **O grupo e `G = S4 x C2`, ordem 48**, exatamente como `transform_factor(f, perm, swap_anchor)`
   o implementa. Nao e sua escolha e nao se troca no meio;
2. **Os candidatos sao as orbitas de subconjuntos dos 14 fatores sob `G`**, por grau
   `d = 1..14`. Para `d = 2` isso ja esta feito e conferido no legado: 91 pares em 7 classes
   (`pair_orbit` + `classify_pair`). Os outros graus sao a extensao autorizada;
3. **Para cada orbita `O`, o candidato e a soma de contribuicao sobre `D4`**, agregada por
   orbita em vez de por estrato `(zeros, negs)`. Esta e a razao declarada da tarefa: os
   estratos so retem `(zeros, negs)`, um invariante grosseiro que **agrega quadruplas que a
   orbita separa**;
4. **O gate e o de `S1-309`, sem alteracao** (item 2 acima): `FECHA` sse os quatro residuos
   `mod (p-5)` sao zero, em `p = 61, 73, 89, 97`;
5. **Os cinco agrupamentos de `S1-309`** (`individual`, `paridade`, `metade`, `complemento`,
   `faixa_central`) continuam pre-registrados e podem ser aplicados sobre rotulos de orbita.
   **Nenhum agrupamento novo inventado depois de ver residuo.** Se voce concluir que a familia
   pre-registrada esta mal posta, isso e achado e se registra em `propostas.md` — nao se
   conserta calado.

### Multiplicidade — conte antes de interpretar

O numero de orbitas cresce rapido com o grau, e um residuo nulo simultaneo nos quatro primos
deixa de ser raro quando se testam centenas. **Reporte o denominador antes de interpretar
qualquer fechamento**: quantas orbitas foram ao gate, por grau, e quantas fecharam. `T-050`
levou 464 candidatos ao gate; se o seu numero for de outra ordem, isso muda o que um
fechamento significa e tem de aparecer escrito.

### Controles obrigatorios, pre-registrados — e o primeiro deles ja e sabidamente fraco

**Nao herde de `T-050` a ideia de que sao "dois controles".** `RC-T-050` (parecer `maior`,
estado `aberta`, congelado neste bundle) mediu o contrario, e a medicao e reusavel:

1. **Nulo de emparelhamento — poder medido ZERO em `T-050`.** Permutar `count` entre estratos
   dentro de cada primo preserva a divisibilidade por 4, e `RC-T-050` achado 1 mediu
   **57 de 57 counts divisiveis por 4** nas quatro tabelas do gate. Consequencia: todo
   candidato que fechava, fechava em **toda** permutacao — probabilidade 1, nao "frequencia
   baixa". A terceira conjuncao do criterio de sucesso de `T-050` era **insatisfazivel por
   construcao**. Voce **mede** esse poder para a sua familia de orbitas em vez de assumir
   qualquer dos dois lados: reporte quantas orbitas fecham sob no minimo 20 permutacoes, com
   media, desvio, min e max, **e reporte o poder do teste**. Se der zero de novo, isso e
   resultado e se escreve; o que nao se pode e contar um teste sem poder como controle;
2. **Teste de identidade formal (anti-`R-13`) — ESTE e o controle decisivo.** Avalie o
   candidato como expressao em `p` **fora** do gate: em primos `p = 1 mod 4` nao usados no
   gate (`101, 109, 113`), e em valores onde a interpretacao aritmetica nao existe (composto,
   negativo, zero). Se a igualdade persistir ali, o candidato e identidade formal em `Z[p]` —
   e **isso e o colapso que `S1-311` manda pivotar**, nao descoberta. E o modo de falha exato
   de `R-13`, e a secao de precedencia explica por que ele pesa mais aqui;
3. **Ramo substituto, tambem pre-registrado, para candidato que nao e polinomio em `p`.**
   `RC-T-050` achado 2 registra que para `T_9` o teste anti-`R-13` "nao e nem formavel", e o
   que refutou os dois candidatos foi a avaliacao em `p=109` e `p=113` — primos **fora do gate
   declarado**. Se a sua orbita cair nesse caso, use esse ramo e **declare que usou**, com a
   diferenca entre veredito e criterio explicita. Nao a apresente como se o ramo pre-registrado
   principal tivesse disparado.

Declare, como `S1-311` exige textualmente, **se o candidato depende de massa all-positive**
(`N_all_positive`, o estrato `zeros=0, negs=0`).

### Criterio de morte, pre-registrado — duas metades distintas

**Metade cientifica (isto e RESULTADO, e sai por `falhou --por-criterio-de-morte`).** Verbatim
de `tarefa.md`: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de
coeficientes identicamente zero — o mesmo colapso que matou os 11 candidatos de graus/caudas
em `T-050`. Negativo limpo, encerra a linha vertical de `S1`. **Tentativas antes de pivotar:
uma bateria** — esgotados os graus `1..14` sob a familia pre-registrada, nao ha segunda rodada
com grupo ou agrupamento inventado depois de ver o resultado.

**Metade formal (isto NAO e ciencia, e DEVOLVE).** Os artefatos do gate nao reproduzirem, ou o
bundle nao bastar. Se faltar contexto, registre a lacuna com ponto-alvo e devolva — **nao
pesquise fora do bundle** e nao contorne calado. Falha de montagem e minha, nao sua.

### Conflitos registrados, e a montagem NAO os resolveu

**1. O enumerador parametrizado de `T-050` NAO pode ser congelado, e voce vai reescreve-lo.**
`research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp` percorre `D4` para sete
primos em 12,8 s e e a entrada que a propria `tarefa.md` nomeia como "ja disponivel". Ele
**nao esta neste bundle**. Medido na montagem, nao lido: coloquei a linha dele na tabela de
Arquivos de uma copia do manifesto em diretorio de trabalho e rodei `montar-contexto.js build`;
a saida devolveu `unresolvedReferences: [{referencia: "T-050-reenumera-counts-controle", motivo:
"entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/"}]` e
`exclusions: [{motivo: "propriedade nao resolvida"}]`, **sem erro** — o build teria produzido
bundle sem o arquivo e sem falhar. A causa e `OP-174`, ja aberta: o resolvedor casa a entidade
com o campo `id` do frontmatter, e `.cpp`/`.py`/`.csv` de outbox nao tem frontmatter. Mesma
causa exclui `codigo/gate_graus_caudas_s1_311.py`, `codigo/nulo2_fora_do_gate.py`,
`codigo/confere_counts_controle.py` e as tabelas `tabelas/*.csv` e `tabelas/*.txt` de `T-050`.

**A rota que sobra, e ela e curta.** `validacoes/granular_p97_estratos_sinais.cpp` **esta**
neste bundle e e o ancestral direto: mesmo `all_factors()`, mesmo `factor_value`, mesmo laco
sobre `D4`. As duas mudancas sao (a) parametrizar `p` — trocar `std::array<int, 97> chi` por
`std::vector<int> chi(p, 0)` e receber `p` como argumento — e (b) trocar o acumulador
`count[zeros][negs]` por um acumulador **sobre orbitas**. Note que (b) voce teria de fazer de
qualquer jeito, inclusive partindo do arquivo de `T-050`, porque aquele tambem agrega por
`(zeros, negs)`. **A perda real e (a), e ela sao poucas linhas.** Se voce medir que e maior que
isso, e achado e devolve.

**2. O gate que voce vai reusar tem defeito conhecido e ABERTO — `OP-116`, neste bundle.**
`mapa_estratos_nao_globais_s1_309.py` **ignora estrato ausente** em vez de registra-lo, entao
um grupo que existe em um unico primo recebe UM residuo e mesmo assim sai na coluna
`status_gate` ao lado dos grupos que fecharam nos quatro. `S1-311` exige "fechar nos quatro
primos" e o artefato nao distingue. Em `S1-309` era latente; sob graus e caudas **acordou**, e
os dois grupos afetados (`individual::n=0` e `complemento::pair=0`, que so existem em `p=97`
porque `N_all_positive = 0` nos outros tres) viraram `FECHA` com residuo unico em `T-050`.
**Sob orbitas o risco e maior, nao menor**, porque orbitas separam quadruplas e produzem mais
grupos de suporte estreito. Voce **tem de** emitir `primos_presentes` por linha e marcar
`INCOMPLETO` quando for diferente de 4, e nao contar linha `INCOMPLETO` como fechamento. Isso
nao e conserto do legado — e instrumentacao da sua propria saida, dentro da sua outbox.

**3. `T-050/outbox/resultado.md` esta congelado aqui COM SETE DEFEITOS DE TEXTO ABERTOS.**
`RC-T-050` e `maior` e `aberta`, e `T-050` esta `bloqueada` esperando essas edicoes. Leia os
dois lado a lado. Os que mudam numero ou leitura: (a) `resultado.md:105` publica
`464 / 29.399.424` e o produto correto e `29.428.224`; (b) `resultado.md:167` chama o nulo de
emparelhamento de "via independente", e ele teve poder zero; (c) `resultado.md:20` diz "R2 com
dois controles"; (d) `tabelas/saida_gate_graus_caudas_s1_311.txt:94` publica
`veredito_do_gate: HA_CANDIDATO` contra o "nenhum candidato sobreviveu" da secao 0 — esse
arquivo **nao** esta no bundle (conflito 1), e o registro esta aqui para voce nao ser
surpreendido se topar com o rotulo por outra via. **Nao cite numero de `T-050` sem conferir
contra `RC-T-050`.** E **nao conserte `T-050`**: nao e sua tarefa, e a outbox dela nao e sua.

**4. Datacao do lab, herdada e nao resolvida.** `SCHEDULER_PESQUISA.md` mantem `S1-311` como
`READY` — o lab legado nunca registrou que `T-050` o executou. O resumo de fila em
`LOG_PESQUISA.md` esta carimbado 04/ago e o proprio documento avisa que envelhece. **A
montagem nao verificou se o lab avancou por fora desde entao**, e nao ha fonte no bundle que
permita. Se voce achar sinal de que orbitas ja foram rodadas no legado, isso e achado e vira
oportunidade — nao e motivo para parar calado.

**5. `LOG.md` (900.264 B) ficou de fora, e nao foi truncado.** Sozinho consome 90% do teto de
1.000.000 B. Herdado da montagem de `T-050`, que registrou as entradas de sustentacao nas
linhas 9397-9444; o que elas afirmam esta em documentos que **estao** aqui
(`mapa_estratos_nao_globais_s1_309_v1.md`, `STATUS_GLOBAL_POS_512.md`, `SCHEDULER_PESQUISA.md`).
Se voce precisar de `LOG.md` para responder, **isso e falha desta montagem, nao sua**: devolva
nomeando a linha.

**6. `resultados/` do lab tem 250 arquivos em UTF-16LE (`OP-098`, aberta).** `montar-contexto.js`
os recusa com `INVALID_TEXT`. Conferi o encoding dos 32 arquivos que esta montagem acrescentou:
**todos UTF-8, nenhum recusado**. O defeito nao alcancou este bundle, e o registro fica porque
alcanca a proxima montagem deste lab.

**7. Conflito menor de ferramenta, registrado por honestidade.** `grep` aborta neste ambiente
(`Aborted`, exit 134) sobre `legacy/brain/REGISTRY.md`. A varredura do portao de precedencia
foi refeita por contagem de substring em Node sobre o conteudo dos tres arquivos congelados.
Contagem por substring, nao por linha — e a mesma distincao que `OP-147` cobra.

### Escrita autorizada, e so ela

- `outbox/resultado.md` — **obrigatorio**;
- `outbox/propostas.md` — opcional, quando houver o que propor, via
  `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-053`.

**A allowlist esta em `bundle/outbox/MANIFESTO.md`, mas a entrega e resolvida em
`research/tarefas/T-053/outbox/` — fora do bundle** (`OP-179`, aberta). Escrever no caminho
errado e indistinguivel de outbox vazia. Codigo e tabelas que voce gerar ficam dentro dessa
outbox.

**Nada em `legacy/` nem em `obsidian/`, nunca** — o legado carrega 461 hashes registrados e
374 entidades certificadas contra eles. Risco concreto e nomeado: `granular_p97_estratos_sinais.cpp`
monta caminho de saida na variavel `base` e `mapa_estratos_nao_globais_s1_309.py` deriva
`RESULTADOS` de `__file__`. **Se voce rodar qualquer um deles a partir da copia congelada sem
redirecionar a saida, voce escreve no legado.** Copie para a outbox e redirecione.

### Criterio de aceitacao

1. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma**;
2. todo numero cita a fonte congelada de onde saiu, com caminho em `arquivos/`;
3. a familia de candidatos usada e a pre-registrada nesta montagem, e qualquer desvio esta
   declarado como desvio — nao apresentado como se fosse o plano;
4. a contagem de multiplicidade aparece: quantas orbitas ao gate por grau, quantas fecharam;
5. toda linha do seu gate traz `primos_presentes`, e nenhuma linha `INCOMPLETO` e contada como
   fechamento (conflito 2 / `OP-116`);
6. todo candidato que fechar traz o nulo de emparelhamento **com o poder do teste medido** e o
   teste anti-`R-13` (ou o ramo substituto declarado como tal), mais a declaracao sobre
   dependencia de massa all-positive;
7. a rota do enumerador esta declarada: o que voce reescreveu a partir de
   `granular_p97_estratos_sinais.cpp` e por que (conflito 1 / `OP-174`);
8. **se a montagem errou, diga.** Os itens de "o que foi medido" trazem a amostra em cada um.
   Conferi-los e barato, e nenhum e criterio de aceitacao disfarcado: se algum estiver errado,
   o certo e registrar o achado, nao repetir a afirmacao.

### Voce NUNCA

- **promove claim, classifica, nem conclui a tarefa.** A barra e `AGENTS.md` secao 2.5 e quem
  a atravessa e o `revisor-integrador`;
- **escreve em `legacy/` ou `obsidian/`** — ver a secao de escrita autorizada;
- **usa `X_k` ou `W_3`.** `S1-311` os exclui por escrito, e os gates que os bloqueiam estao
  congelados em `auditoria_gates_c6_w3.py` para voce ver que o bloqueio e vivo;
- **inventa grupo ou agrupamento novo depois de ver residuo.** A familia esta pre-registrada
  acima; desvio se propoe, nao se aplica;
- **edita `T-050`, `RC-T-050` ou qualquer oportunidade.** Elas estao aqui como leitura.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
