---
id: RES-T-301
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-301
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# RES-T-301 — Forma fechada de `C_inf`: reprodução numérica, busca de errata, correções de `RC-T-299`; rigor proposto R3

**Autoria.** A forma e a hipótese são de **Guilherme Farias Lima**. Crédito externo: J. W. Sander (Crelle 430, Teorema 3, para H1\*) e A. Sárközy (1985, via Sander, só a parcela `η(1/2)` de `θ = 1/2`). Originalidade: `nao_avaliada`. O agente reuniu, mediu e conferiu; nada aqui é descoberta do agente.

**Estado de execução: `passou`** (o critério de morte da tarefa não disparou em nenhuma das duas cláusulas; `passou` não é teorema nem claim). **Rigor proposto: R3**, com a justificativa e o que o limita na §5. Quem julga é o `revisor-critico`; quem cria o claim, se a barra passar, é o `revisor-integrador` pelo rito de `claim-nativo.md`. Nada foi escrito em `research/evidencias/`; `C-113` não foi criado.

## 1. Pré-registro e o que foi congelado

O pré-registro (hipótese, previsão, sucesso, morte, controle de poder, lista de configurações e escalas) está em `bundle/instrucoes.md` (congelado em `contexto_pronto`, antes de qualquer medição). Ele nomeia: critério de sucesso `|C/pred − 1| ≤ 0,3 %` em `N ≥ 10^13`; morte `|C/pred − 1| > 0,5 %` em `N ≥ 10^14` em qualquer configuração, ou deriva sistemática de mesmo sinal e crescente nas três maiores escalas em **todas** as configurações; controle de poder com três previsões rivais. Fonte da definição: `pred = lim + Σ_{i≥3} c_i N^(1/i−1/2)`, `c_i = −ζ(1/i)(Σθ_j^(1/i) − 1)`, `lim = (k−1)/2 + c_2` (`RES-T-288` §3 e `prova.md` §1). O termo de correção explícito `N^(−1/6)` é `c_3 N^(−1/6)`, o de `i = 3`.

## 2. Reprodução numérica (item 1)

**Comando:** `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (Node v26.7.0; tempo de parede `10,271 s`, informativo). Agregado por `node research/tarefas/T-301/outbox/codigo/resumir-saida.js research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt > research/tarefas/T-301/outbox/tabelas/resumo-por-escala.tsv`. O agregado só faz média sobre os 3 `N` de cada célula e não recalcula `C`.

**Independência do método.** `v_p(N!/∏x_j!)` por soma de dígitos de Kummer; `T-288` e `T-299` usam `g(u) = ⌊u⌋ − Σ⌊θ_j u⌋` (Legendre). Crivo e `ζ` reescritos neste arquivo, sem importar nada de `T-288`. Concordância medida entre as duas rotas: no mesmo `N`, o `C` de `T-288` (`tabelas/ruido-kummer-componentes.saida.txt`) e o desta tarefa coincidem nos algarismos impressos: `θ = 1/2` em `N = 10^10`: `1,12798` contra `1,127976`; em `N = 10^12`: `1,10968` contra `1,109677`; `θ = 2/5`, `10^10`: `1,10962` contra `1,109620`; `θ = 3/7`, `N = 9999999996`: `1,11774` contra `1,117743` (conferido por `grep -E` nas duas saídas). Isto verifica que as duas implementações medem a mesma quantidade; **não** verifica que a quantidade é a certa (isso é a §1 de `prova.md`).

**Ground truth e controles (no cabeçalho da saída, falha aborta a execução):** `π(10^6) = 78498` OK, `π(10^7) = 664579` OK; `ζ(1/2) = −1,4603545088096` e `ζ(2) = π²/6` OK; Kummer = `BigInt` exato em 138 pares (8 multinomiais pequenos) OK; Kummer = Legendre-por-`g` em 16812 pares com `N ~ 10^9` OK; `C(75)` por `BigInt` = por Kummer OK; `lim(1/2,1/2) = 1,1048986434` (= `1/2 + η(1/2)`, valor de `C-091`) OK. O ancoramento exercita crivo, `ζ`, `v_p` e a previsão em `θ = 1/2`; **não** exercita a cota de Sander (OP-447).

**Tabela (média sobre 3 valores de `N` por célula; `tabelas/resumo-por-escala.tsv`; `diferença` = `C − lim`, `termo` = `c_3 N^(−1/6)`, `resíduo` = `C − lim − c_3 N^(−1/6)`; `rel` = `C/pred − 1`, `pred` inclui `i ≥ 3`):**

| configuração | `N ≈` | `C` medido | `lim` previsto | diferença | termo `N^(−1/6)` | resíduo | `rel` (%) |
|---|---|---|---|---|---|---|---|
| `θ = 1/2` | `10^10` | 1,128053 | 1,104899 | 0,023154 | 0,012318 | 0,010836 | +0,671 |
| | `10^12` | 1,109690 | | 0,004791 | 0,005718 | −0,000927 | −0,162 |
| | `10^14` | 1,106520 | | 0,001622 | 0,002654 | −0,001032 | −0,115 |
| | `10^15` | 1,107076 | | 0,002178 | 0,001808 | +0,000370 | +0,022 |
| `θ = 2/5` | `10^10` | 1,109258 | 1,094441 | 0,014817 | 0,012168 | 0,002650 | −0,057 |
| | `10^12` | 1,101934 | | 0,007494 | 0,005648 | 0,001846 | +0,089 |
| | `10^14` | 1,097007 | | 0,002566 | 0,002621 | −0,000055 | −0,027 |
| | `10^15` | 1,096189 | | 0,001748 | 0,001786 | −0,000038 | −0,015 |
| `θ = 3/7` | `10^10` | 1,118210 | 1,099596 | 0,018614 | 0,012242 | 0,006372 | +0,276 |
| | `10^12` | 1,108266 | | 0,008670 | 0,005682 | 0,002988 | +0,192 |
| | `10^14` | 1,101459 | | 0,001863 | 0,002637 | −0,000775 | −0,092 |
| | `10^15` | 1,101569 | | 0,001972 | 0,001797 | +0,000175 | +0,004 |
| `θ = 4/9` (fora de `T-288`) | `10^10` | 1,124315 | 1,101699 | 0,022615 | 0,012272 | 0,010343 | +0,630 |
| | `10^12` | 1,108297 | | 0,006598 | 0,005696 | 0,000902 | +0,003 |
| | `10^14` | 1,103714 | | 0,002015 | 0,002644 | −0,000629 | −0,079 |
| | `10^15` | 1,103266 | | 0,001567 | 0,001801 | −0,000234 | −0,033 |
| `k = 3`, `1:3:5` (fora de `T-288`) | `10^10` | 1,979474 | 1,958050 | 0,021424 | 0,020890 | 0,000534 | −0,275 |
| | `10^12` | 1,965920 | | 0,007869 | 0,009696 | −0,001827 | −0,172 |
| | `10^14` | 1,961321 | | 0,003271 | 0,004501 | −0,001230 | −0,085 |
| | `10^15` | 1,960571 | | 0,002520 | 0,003066 | −0,000546 | −0,040 |
| `k = 4`, `5:7:11:13` (fora) | `10^10` | 2,938492 | 2,912648 | 0,025844 | 0,031096 | −0,005252 | −0,481 |
| | `10^12` | 2,926289 | | 0,013640 | 0,014434 | −0,000793 | −0,107 |
| | `10^14` | 2,917434 | | 0,004786 | 0,006699 | −0,001913 | −0,087 |
| | `10^15` | 2,917008 | | 0,004359 | 0,004564 | −0,000205 | −0,019 |
| `k = 5` central (fora) | `10^10` | 3,833708 | 3,805097 | 0,028610 | 0,040347 | −0,011737 | −0,609 |
| | `10^12` | 3,821556 | | 0,016459 | 0,018728 | −0,002269 | −0,139 |
| | `10^14` | 3,811954 | | 0,006857 | 0,008693 | −0,001836 | −0,070 |
| | `10^15` | 3,810716 | | 0,005619 | 0,005922 | −0,000303 | −0,020 |

(A tabela por `N` individual, com 84 linhas, está em `tabelas/reproduzir-forma.saida.txt`, tabela A. As configurações `θ = 2/5` e `3/7` **já estavam entre os 18 casos de `T-288`**; o que as torna "fora da amostra" é só que a forma saiu da âncora `θ = 1/2`. As quatro seguintes não estão na lista de `T-288`.)

**Leitura (o que a tabela mede).**

- Critério pré-registrado em `N ≥ 10^13`: entram só as escalas `10^14` e `10^15` (a de `10^12` fica fora), 7 configurações × 3 `N` × 2 escalas = 42 pontos: `max |C/pred − 1|` na saída = `0,115 %`; limiar `0,300 %` **cumprido**. Cláusula de morte (a), `N ≥ 10^14`: **não disparou** (maior `0,115 %`). Cláusula (b), deriva sistemática em todas as configurações: **não disparou** (quatro das sete configurações mudam de sinal entre as três maiores escalas; as outras três têm mesmo sinal mas `|rel|` **decrescente**). `estado_execucao: passou`.
- **Anomalia declarada, fora da faixa pré-registrada.** Em `N ≈ 10^10`, `11` das `21` linhas têm `|C/pred − 1| > 0,5 %` (até `0,679 %`, em `θ = 1/2`, `θ = 4/9`, `k = 4`, `k = 5`); em `10^12`, nenhuma. O pré-registro só cobra `N ≥ 10^13`, então isto não decide nada; mas o erro `~ 0,6 %` em `10^10` com o sinal positivo em `θ = 1/2` e `4/9` e negativo em `k ≥ 3` é compatível com termos de ordem `N^(−1/4)` e com a flutuação de `H` (`RES-T-288` §6.3 mede resíduos `~ N^(−0,24)`), e **não foi explicado além disso**.
- **O termo `N^(−1/6)` é necessário na faixa medida.** Em `10^14`, `C − lim` é `0,0016`–`0,0069` e o termo `c_3 N^(−1/6)` é `0,0026`–`0,0087` (mesma ordem e mesmo sinal em 7 de 7); o limite sozinho erra até `0,235 %` em `10^14` e `~ 0,2 %` em `10^15`, e a previsão com cauda erra até `0,115 %`. O resíduo `C − lim − c_3 N^(−1/6)`, médias por célula, fica em módulo `≤ 1,9e−3` em `N ≥ 10^14` (máximo na tabela de médias: `k = 4`, `10^14`, `−0,001913`), compatível com `c_4 N^(−1/4) + ruído`; este número **não** é critério.
- **Poder do teste (controle).** Sobre as 38 linhas com `N ≥ 10^14` exato (as outras 4 das 42 têm `N` poucas unidades abaixo de `10^14`, ver §6) a previsão testada rejeita `0/38`; o rival (a) sem `(k−1)/2` rejeita `38/38` (maior erro `110,366 %`); o rival (b) com `Σθ_j` no lugar de `Σ√θ_j` (isto é, `c_2 = 0`) rejeita `38/38` (maior `120,561 %`); o rival (c) `lim` sem a cauda `i ≥ 3` rejeita `0/38` (maior `0,235 %`): como o pré-registro previu, o limite sem cauda **não** é separado da forma em `N ≥ 10^14` pelo limiar de `0,5 %`; em `N = 10^12` ele é rejeitado em `9/21` linhas e em `10^10` em `21/21`. Portanto os rivais (a) e (b) são discriminados com folga, e a cauda `N^(−1/6)` só é discriminada nas escalas menores.
- A numérica **não substitui a prova**: mede convergência lenta (`C − lim ~ 2e−3` em `10^15`), não testa a cota de Sander (não efetiva) e não distingue `lim` de `lim + O(N^(−1/4))` em `10^15`.

## 3. Errata e citações posteriores de Sander, Crelle 430 (item 2, lacuna L1)

**Pergunta.** Há errata, corrigenda, retratação ou citação posterior que invalide ou restrinja o Teorema 3 (`J = 1`, `P = ⌊√N⌋`, `x ≥ θ_0 N`)? **Resposta: nenhuma achada nas fontes abertas consultadas; a ausência é parcial e declarada como tal (AGENTS §2.10, §2.11).** O critério de morte (cláusula 1) **não disparou**, porque nada achado o aciona; isso não prova que não existe.

Motor, denominador e controle, por fonte (todas as consultas em 2026-11-26, por `curl` ou `WebFetch`, só leitura; nenhum paywall contornado; nenhum PDF novo guardado no repositório; o HTML do arXiv foi lido no scratchpad e tratado como dado):

| fonte | motor | denominador | achado | controle positivo |
|---|---|---|---|---|
| Crossref, registro de `10.1515/crll.1992.430.1` | API `api.crossref.org/works/<doi>` | 1 registro | sem `update-to`, `relation` vazia | n/a (um registro) |
| Crossref, itens do Crelle (ISSN 0075-4102), 1992 a 1996 | API com `cursor`, 500 por página, filtro de data; regex sobre títulos (`berichtigung|corrigend|errat|correction|retract|comment on|remark|reprise|addendum`) | 619 itens enumerados (119, 131, 118, 125, 126 por ano), dos quais 59 sem título | 10 títulos casam; nenhum cita Sander. Os casos: duas correções não relacionadas (`Correction to the paper: Simultaneous uniformisation`, 1996; `Correction to the paper. On unitary representations of Jacobi groups (J. reine angew. Math. 430 (1992), 139-149)`, 1993), seis títulos de "remark(s)" não relacionados, um "Scott's correction" (física matemática) e `Prime power divisors of binomial coefficients: Reprise` (1993) | a correção a um artigo do volume 430 (mesmo volume de Sander) é encontrada pelo mesmo caminho; o artigo de Sander e o `Reprise` são encontrados. **Limite do denominador:** o Crelle publicou mais que 619 itens nesses cinco anos; o Crossref cobre parte. 59 itens sem título não foram avaliados. |
| OpenAlex, `W4230804751` | API | `cited_by_count = 11`; `is_retracted = false` | 11 obras citantes listadas (Granville–Ramaré 1996; cinco obras de Sander, de 1992, 1993 e três de 1995; Erdős–Kolesnik 1999; Granville 1999; Kolesnik 2001; Guy 1994; preprint arXiv 2606.29062 de 2026) | a lista contém citações conhecidas, como Granville–Ramaré |
| zbMATH Open, consulta `Sander prime power divisors binomial` | API `api.zbmath.org/v1/document/_search` | 6 documentos devolvidos; 2 lidos (1992 e o `Reprise`) | revisão de A. Granville do artigo de 1992 enuncia o resultado sem ressalva; `Reprise` é continuação do artigo de 1991 (J. Number Theory 39), **não errata** | o artigo de 1992 é achado pela consulta |
| arXiv, HTML do único citante aberto (`2606.29062`) e de um segundo preprint achado por busca (`2605.21221`, **não** consta dos 11 do OpenAlex) | `curl -sL` em `arxiv.org/html/<id>` e `grep -c -E` (GNU grep 3.0) | 1 de 11 citantes lidos no corpo (mais 1 preprint extra) | `Sander`: 6 ocorrências em `2606.29062`, 0 em `2605.21221`; dos trechos impressos, os visíveis falam de "Sander's 1993 paper" e de listas de autores; **não classifiquei** a qual obra de Sander cada uma das 6 se refere, então não afirmo que `2606.29062` use ou não o Teorema 3; `Erd`: 141 e 17 (controle de que o texto foi lido) | `Erd` presente nos dois |

**Não consultável (aberto e declarado):** MathSciNet (redireciona para login), zbMATH página HTML (HTTP 403, só a API foi lida), os corpos dos 10 citantes restantes (a maioria em acesso fechado: Mathematika, Amer. Math. Monthly, Acta Math., J. Number Theory, Discrete Math., Math. Proc. Cambridge; não tentei obter cada um por via aberta). Sem esses corpos não se afirma que nenhum deles corrige o Teorema 3. **L1 fica: "sem errata achada; 10 de 11 citantes não lidos no corpo".**

Uma observação lateral, sem peso para a conclusão: as obras de Granville–Ramaré (1996) e Erdős–Kolesnik (1999) aplicam resultados da mesma família a coeficientes binomiais e foram publicadas **depois** de 1992 sem nota de erro no que o OpenAlex e o zbMATH expõem; isto é compatível com o teorema ter resistido, mas é ausência de sinal em metadados, não leitura.

## 4. Correções vinculantes de `RC-T-299` (item 3)

| achado | correção | onde |
|---|---|---|
| 1 (expoente) | `N^(1/2 − c/64)`, derivado em `prova.md` §3 passo 5d(iii); `δ > 0` não efetivo; `c/32` não aparece como resultado em nenhum lugar (as menções são à correção) | `prova.md` passo 5d(iii), §5 |
| 2 (três atores) | frase removida; base nomeada: `RC-T-298` pp. 13–16, executor de `T-299` pp. 14–16, `RC-T-299` pp. 2, 13–16; esta tarefa **não releu** o PDF | `prova.md` §4 |
| 3 (P1 tautológica) | coluna P1 fora; passo 0 conferido por contador independente (Kummer) | `prova.md` passo 0 e §8; `evidencia.md` |
| 4 (varredura de bloqueantes) | feita por `revisao-critica.js bloqueios`, com denominador e controle (§6) | `evidencia.md` |
| 5b (`tipo_enunciado`) | `afirmacao_condicional` no front matter de `prova.md` e de `evidencia.md` | ambos |
| 5c (Node) | `Node v26.7.0` em "ambiente" | `evidencia.md` |
| 5d (ausência de rito) | superada: existe `research/governanca/protocolos/claim-nativo.md`; não se afirma mais ausência | `evidencia.md` |

## 5. Rigor proposto e por quê (item 4)

**Proposto: R3**, pela **letra** de `revisor-integrador.md` §5 ("R3 exige reprodução: 2+ escalas, **ou** 3+ configurações, **ou** método alternativo independente, **ou** 5+ pontos de dados"):

- **2+ escalas: cumprido** (4 escalas, `10^10` a `10^15`; a faixa pré-registrada `N ≥ 10^13` tem 2 escalas, `10^14` e `10^15`).
- **3+ configurações: cumprido** (7; quatro fora da lista de 18 casos de `T-288`, entre elas `k = 3`, `k = 4`, `k = 5`).
- **5+ pontos de dados: cumprido** (84; 42 na faixa pré-registrada).
- **Método alternativo independente: NÃO conta**, e isto é dito expressamente (§5.1). O R3 não se apoia nele.

O que sustenta R3 é, então, **só a reprodução numérica da forma**, que é o que o texto de §5 pede. O que **não** sustenta e o crítico deve pesar: (i) a numérica não toca a cota de Sander, que é não efetiva e não testável em `N ≤ 8·10^15`; (ii) a cadeia continua condicional ao Teorema 3 de Sander (caixa-preta Karatsuba) e a uniformidade em `σ` é leitura de prova, não enunciado; (iii) L1 está parcial (10 de 11 citantes não lidos no corpo); (iv) a composição como um todo foi revista por `RC-T-299` (ator distinto do executor), mas esta entrega é a **segunda** execução do mesmo mérito, e o mérito novo (reprodução em 4 escalas, errata, correções) ainda precisa de parecer. **Se o crítico ou o integrador julgarem que R3 exige também fechar L1 ou o método alternativo, o rigor cai para R2 e esta entrega fica na `outbox`** (`claim-nativo.md` §6 passo 4 e §8): isto não é uma retirada, é a decisão que o rito prevê.

`tipo_enunciado` proposto: `afirmacao_condicional`; `estado_epistemico: apoiado`; `originalidade: nao_avaliada`; `modo_sustentacao: argumento_teorico, referencia_primaria, evidencia_computacional`. `confirmado_no_escopo` fica fora, porque a prova é condicional.

### 5.1 A rota LWY conta como método alternativo independente? **Não.**

Fontes: Atualizações `T-290`, `T-292` a `T-296` de `research/labs/p007-lei-parabolica-r3/lab.md` (lidas no bundle; resultados integrais de `T-292`, `T-293` a `T-296` **não** estão no bundle, só o resumo do integrador, e a posição abaixo vale por esse resumo).

- `T-290`: H1\* sai da Proposição 4.1 de Liu–Wu–Yang, **preprint v1** (arXiv 2105.10844, sem versão publicada achada pelo crítico), com o termo tipo I delegado a Ma–Wu eq. (5.16), **não lido**. Expoente `6/13`. Cobertura **condicional**.
- `T-292` **falhou** por critério de morte (Ma–Wu atrás de paywall); a prova própria `11/24` é R2, resultado excedente, não integrada.
- `T-293`: Perron fechado e Lema C no lugar de Fouvry–Iwaniec (só `α = β = 1`); `T-294`: Vaaler e van der Corput lidos no original, com dois textos de `RES-T-292` que não valem como escritos; `T-295` **falhou** por critério de morte (a identidade de Vaughan reproduzida, a classificação em tipos I e II continua leitura); `T-296` conferiu cotas de coeficiente por enumeração e provas curtas.
- **Aberto, segundo o próprio lab:** Ma–Wu e LWY publicado não lidos (`OP-985`); a identidade de Vaughan não comparada ao texto de Vaughan; a classificação em tipos I e II e as cotas de soma de `RES-T-292` §§4.2–4.3 "dadas as cotas"; Teorema A.6 de Graham–Kolesnik não lido; a derivação inteira é "reconstrução de um agente". O lab diz textualmente que H1\* segue **hipótese** por essa rota.

Conclusão: a rota LWY é uma **segunda via, com expoente explícito, mas não fechada** (leitura, citação de preprint, partes R2). Contar isso como "método alternativo independente" do §5 inflaria o rigor. Ela **serve** como informação de que H1\* tem duas rotas parciais, e a de Sander é a que está sustentada no mérito (`RC-T-298`, `RC-T-299`). Os dois métodos também **não são independentes de tudo**: ambos usam o Teorema A de `T-288` para o passo `i ≥ 2`.

## 6. Controles e varreduras do repositório (comandos)

- **Condição 2 da barra, no instante desta entrega:** `node research/ferramentas/revisao-critica.js bloqueios` (Node v26.7.0), saída guardada no scratchpad desta sessão: última linha `25 entidade(s) bloqueada(s) para 'migrada'`; `grep -c -E "T-(288|290|291|298|299|301)|OP-981|C-091"` sobre a saída: `0`; controle positivo: a saída lista `T-155` e `T-160` (alvos bloqueados conhecidos) e cinco entidades `CCL-*`/`CTB-*`/`PROP-*`/`PSQ-*`. **Nenhum bloqueio contra a cadeia.** O comando e o denominador (25) devem ser repetidos pelo integrador no instante da criação (`claim-nativo.md` §5); esta é a conferência da entrega.
- **Contagem de pontos.** A saída traz 42 linhas em `N ≥ 10^13` (7 configurações × 3 `N` × 2 escalas, `10^14` e `10^15`) e 38 na tabela C e na cláusula de morte (a), cujo filtro é `N ≥ 1e14` exato: as 4 linhas restantes têm `N` poucas unidades abaixo de `10^14` (`n` arredondado para baixo; por exemplo `θ = 3/7` dá `N = 99999999999998` na tabela da saída). Isto é um defeito de escopo do filtro do script, que **não** muda nenhum veredito: o limiar de `0,3 %` usa as 42 linhas, e o máximo de `|C/pred − 1|` sobre elas é `0,115 %`, bem abaixo do limiar de morte de `0,5 %`. Registro sem conserto, porque o código foi congelado pelo digest antes da medição.
- Digests (sha256, bytes LF, sem CR conferido): código `reproduzir-forma.js` `ae3dff346218fe19ac3cbbc606b15041d1780328d707c37f4bc175696cdace45` (versão final; a versão medida difere só por trocar a última linha `main();` por `module.exports = {...}` e `if (require.main === module) main();`, exigência do portão `CODIGO_SEM_INTERFACE`, e a reexecução produz saída idêntica exceto a linha `tempo`; digest da versão medida: `5b27d5a4d1f58bd93c5b02b29007f530bd3e4be8ce6dec322f333f45747c0f90`); saída `reproduzir-forma.saida.txt` `be50d37d833f49cd49f262aa467d093246b79b8950991f85531906b1f9a96232` (`sha256sum` na outbox).

## 7. Resposta de transferência (papel §8)

**Sim.** Estrutura abstrata: soma `Σ_{p ≤ √N} ln p · F(N/p)` com `F` periódica de variação limitada; o termo de `i = 1` por equidistribuição de `{x/p}` (Sander) e o de `i ≥ 2` por Mellin e TNP. Frentes candidatas: ruído de Kummer em dimensão maior (`C-073`, `C-094`, `OP-978`). Custo de testar: horas, trocando `g`; requer conferir que `x ∈ [θ_0 N, N]`. Risco de falsa analogia: médio (a forma de `F` muda, e a cota de Sander é não efetiva). Gera hipótese, não claim.

## 8. Propostas

Nenhuma proposta nova. (Defeito de nota do filtro `1e14` registrado na §6, sem conserto; o crítico decide se vira oportunidade.)

## 9. Nota sobre a allowlist da outbox

`bundle/outbox/MANIFESTO.md` autoriza `resultado.md`, `propostas.md`, `codigo/*` e `tabelas/*`, mas **não** `prova.md` nem `evidencia.md`, que o contrato pede e que `T-299` também gravou na `outbox`. Gravei os dois ali, na pasta, como em `T-299`; `validate-outbox` devolve `OUTBOX_DENIED` para eles. Isto é um vão entre contrato e allowlist, não uma escrita fora da `outbox`; o integrador decide se aceita.
