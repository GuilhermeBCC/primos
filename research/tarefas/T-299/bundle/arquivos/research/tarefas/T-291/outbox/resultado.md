---
id: RES-T-291
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-291
ator: cientista-t291
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# RES-T-291 — Precedência local e externa da forma C_inf(θ) (OP-981)

**Estado de execução: `passou`, com ressalvas (§7). Rigor: R1.** `passou` significa só que o critério de morte pré-registrado da tarefa foi aplicado à letra (§2); não é hipótese provada nem claim confirmado. **Esta entrega não aplica nada**: não toquei em dossiê, lab, `fontes-externas/`, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`; as notas saem prontas em `propostas.md`, com o lugar exato. A forma `C_inf` e a linha de pesquisa são de **Guilherme Farias Lima**; o resultado de Sárközy citado abaixo é de Sárközy (1985), lido só em fonte secundária.

## 1. Veredito

1. **A constante `C_inf(1/2) = 1/2 + η(1/2) = 1,1048986…` (C-091) e a forma geral `C_inf(θ_1..θ_k)` NÃO foram achadas** em nenhuma fonte local nem externa que eu tenha aberto. Isso é "não achada", não "inédita" (§3, §4, §6: as consultas, os 26 949 arquivos, os controles e o que não foi lido).
2. **Uma parcela do caso θ = 1/2 foi achada em fonte SECUNDÁRIA.** MathWorld, verbete "Sárközy's Theorem" (`[LIDO — página, via resumo de WebFetch; fórmula em alt-text de imagem]`), diz: "Sárközy (1985) showed that if s(n) is the square part of the binomial coefficient (2n; n), then" `ln s(n) ~ (√2 − 2) ζ(1/2) √n`, referência J. Number Theory 20 (1985) 70–80. Algebricamente `(√2 − 2)ζ(1/2)·√n = (1 − √2)ζ(1/2)·√(2n) = η(1/2)·√N` com `N = 2n` (comando: `sarkozy-conferencia.js`, saída `tabelas/sarkozy-conferencia.saida.txt`, linhas "identidade"). Ou seja, é o `η(1/2)` de `C_inf(1/2) = 1/2 + η(1/2)`, **sem o `1/2`**, e o objeto é o log do maior quadrado que divide `C(2n,n)`, não a parte `√N`-lisa inteira.
3. **O original de Sárközy NÃO foi lido** (ScienceDirect HTTP 403; não contornei). Portanto o enunciado, a definição exata de "square part" e a página do teorema são desconhecidos; a atribuição é de MathWorld, não verificada no original.
4. **Conferência numérica própria** (§5): lendo "square part" como o maior quadrado que divide `C(2n,n)`, a razão `S_sq/√n` converge para `(√2 − 2)ζ(1/2) = 0,855456` com erro relativo `11,0 % → 4,5 % → 1,8 % → 1,1 % → 0,39 %` em `N` médio `1,5e6 … 1,6e14`; a leitura "raiz do quadrado" fica a `−49,8 %`. A parte livre de quadrados dos primos `≤ √N`, `S_sf/√N`, mede `0,49992` em `N ≈ 1,6e14`, ou seja `1/2`.
5. **Mudança de rumo, parcial (critério de morte, §2):** para a parcela `η(1/2)` do caso θ = 1/2 o trabalho passa a **citação** (Sárközy 1985, via MathWorld, original não lido); para `C_inf(1/2)` inteira, para θ ≠ 1/2 e para multinomiais, o resultado é o **zero registrado**.

## 2. Pré-registro e critério de morte (à letra)

Critério da tarefa: *"encerra com o zero registrado (consultas, raízes, controles) se nenhuma fonte tiver a constante; muda de rumo para citação se alguma tiver."* Instrução da montagem: se só um caso particular ou uma parcela aparecer, dizer exatamente isso.

- Aplicação: nenhuma fonte aberta traz `C_inf(θ)` nem `C_inf(1/2)`. Uma fonte secundária atribui a Sárközy o coeficiente `η(1/2)` para o log do quadrado de `C(2n,n)`. Logo: **zero registrado** para a forma geral e para `1/2 + η(1/2)`; **citação** para a parcela `η(1/2)` em θ = 1/2, com a ressalva de que o original não foi lido.
- Pré-registro da conferência numérica no cabeçalho de `codigo/sarkozy-conferencia.js`, escrito antes de rodar: sucesso se, em `N ≥ 1e12`, a média de 20 amostras estiver a `1,0 %` da expressão da fonte em alguma das duas leituras; morte da conferência se nenhuma estiver a `3 %`. O script também previu que só a leitura A (maior quadrado) coincidiria.

## 3. Portão local (etapa 0)

**Motor:** `research/ferramentas/portao-precedencia.js`, função `buscar` (a mesma que a CLI chama), Node v26.7.0, chamada por um driver (`portao-t291.js`, sha256 `f0194a08025fc9df6e9d2f264eb08b21b49f0a2cb1ce1d0ea7f74288a4e4e838`). Motivo do driver: a CLI sobre `research` e `fontes-legadas` falhou com `ARQUIVOS_IGNORADOS` por 93 arquivos não-UTF-8 (comando: `node research/ferramentas/portao-precedencia.js buscar --termo C_inf --em research --em fontes-legadas --controle C-091::…`, saída `[PORTAO_PRECEDENCIA:ARQUIVOS_IGNORADOS]`); o driver passa 675 raízes que excluem exatamente esses 93.

**Denominador** (`tabelas/portao-denominador.txt`): `26 949` arquivos UTF-8 varridos sob `research/` e `fontes-legadas/`; `93` arquivos não-UTF-8 **não lidos** (26 pdf, 50 png, 2 exe, 10 pyc, 4 olean, 1 txt) — o Portão não busca dentro de PDF; duas rodadas: 47 termos e 32 termos (`tabelas/portao-consultas-locais.tsv`, com a consulta efetiva e os code points de cada termo); brutos por sha256 em `Exclusões` do manifesto. A segunda rodada nasceu de achados da primeira e da literatura (Sárközy, "square part"…), e está marcada como rodada 2.

**Controles positivos** (`tabelas/portao-controles.tsv`, 24 linhas, todas `true`): `C-091`, `C_inf`, `ζ(1/2)`, `zeta(1/2)`, `η(1/2)`, `eta(1/2)`, `1.1048986` e `1,1048986`, `ruído de Kummer`, `Kummer`, `v_p`, `binomial`, `Lagarias`, `Yangjit`, `2112.14422`, `2006.15439`, `Ma–Wu`, `Granville–Ramaré`, `Liu–Wu–Yang`, `sqrt(theta)`, `η(1/2)` (rodada 2), mais `C-091`, `Kummer` e `binomial`. Cada um foi reencontrado em um arquivo nomeado.

**Resultado, por classe** (contagens de `tabelas/portao-consultas-locais.tsv`; "fora de bundle" exclui cópias congeladas em `bundle/`):

| classe | termos | resultado |
|---|---|---|
| a constante e a forma | `C_inf`, `ζ(1/2)`, `η(1/2)`, `(1−√2)ζ(1/2)`, `1.1048986` | só a linhagem do próprio projeto. `C_inf`: 108 hits em 41 arquivos, 9 fora de `research/tarefas/` (dossiê C-091, nota e experimentos do lab p007, OP-974, OP-981, OP-992); `η(1/2)`: 2 arquivos fora de tarefas (C-091 e a nota). Nada anterior de outra fonte |
| a parte lisa | `parte lisa`, `smooth part`, `smooth divisor`, `√N-lisa`, `sqrt(N)-smooth`, `parte friável`, `largest smooth divisor` | `parte lisa`: 2 hits, ambos em cópias de bundle do README legado de P-007 (a definição `ln(parte lisa) = Σ_{p≤√mn} v_p ln p ∼ C(θ)√mn`, do projeto); `smooth part`, `parte friável`, `√N-lisa`: 0 |
| os termos de Sárközy | `Sárközy`, `Sarkozy` (mesma consulta efetiva `sarkozy`), `square part`, `squarefull`, `squarefree part`, `Broughan`, `Jutila` | `Sárközy`: 516 hits em 500 arquivos, 19 fora de bundle, 14 fora de `research/tarefas/`; lendo as linhas devolvidas, são Erdős–Sárközy–Szemerédi (grafos) e a linha `C-094` do REGISTRY ("Lit. próxima: Sárközy; Granville–Ramaré"); nenhuma com `ζ(1/2)` ou com a fórmula. `square part`, `Broughan`, `Jutila`: 0 |
| outras fontes | `Lagarias`, `Yangjit`, `2112.14422`, `Zhang`, `2303.12347`, `Ma–Wu`, `Granville–Ramaré`, `Liu–Wu–Yang` | todas já citadas no projeto (lab, dossiê, T-288 e seguintes); `Yangjit`: 0 arquivos fora de `research/tarefas/` |

**Zeros que são artefato do instrumento, e não ausência.** O Portão casa por **token inteiro**: `1.10489` (0 hits) não casa com `1.1048986` (646 hits); `1.4603545` (0) não casa `-1.4603545088`; `partial factorization` (0) não casa `partial factorizations` (39); `ζ(0.5)` tem 0 e `zeta(0.5)` tem 10. Esses zeros não sustentam ausência. A consulta `(√2 − 2)ζ(1/2)` foi normalizada para `2 2 ζ 1 2` (o `√` some); seus 5 hits são de `RES-T-288` (a linha do Lema G) e cópias, ou seja, não são a fórmula de Sárközy. `√θ` normaliza para `theta` (22 693 hits) e não foi usado como evidência.

**Zeros sem controle da mesma grafia.** `smooth part`, `parte friável`, `Kummer noise`, `square part`, `Broughan`, `Jutila`, `A361077`, `Pluntz`, `harmonic prime number theorem`: 0 hits e **nenhum controle positivo da mesma grafia** (não há caso conhecido no repositório). O controle indireto é que `smooth` (847 hits) e `smooth divisor` (6) casam: o instrumento lê a classe, mas isso **não** prova que `smooth part` esteja ausente.

**Leitura do zero local:** *"zero hits para estas consultas, nestes 26 949 arquivos"*. Ausência de precedente local de outra fonte para a forma não está estabelecida além disso; não prova originalidade.

## 4. Literatura externa, com profundidade

Tabelas completas: `tabelas/consultas-externas.tsv` (22 consultas e respostas, com motor e data) e `tabelas/leituras-externas.tsv` (profundidade, onde, sha256 do PDF). Resumo:

- **Du–Lagarias, arXiv 2006.15439v2** `[LIDO — texto completo extraído, 27 pp.; abstract, §1 inteira, Lema 2.1, §5 (pp. 22–23) e Apêndice A (pp. 23–26) lidos linha a linha; §§2.2–4 só varridos por palavra-chave]`. Objeto: produto `G_n` da linha de Pascal e fatoração parcial `p ≤ x = αn`. §5 trata a central binomial: Kummer só para `√(2n) < p ≤ 2n` (eq. 5.3, p. 22) e `f_BC` de escala `n`, com `f_BC(0) = 0`. Apêndice A (Teoremas A.1 e A.2, pp. 24–25; Obs. A.4, p. 26) cobre `n^{1/2} < x ≤ n` para `G_n`, não a parte `√N`-lisa de `C(2n,n)`, nem multinomial, nem traz `ζ(1/2)`. **Não traz a constante.** Afirmação restrita ao que foi lido: nas partes lidas linha a linha, não há resultado sobre `p ≤ √N` para `C(2n,n)`; as provas dos §§2.2–4 não foram lidas linha a linha.
- **Du–Lagarias–Yangjit, arXiv 2112.14422v2** `[LIDO — 45 pp. extraídas; abstract, §1, início de §3.1 e §10 lidos; §§4–9 só por palavra-chave]`. Objeto: produto de binomiais estendidos (Bhargava), termos `n² log n`; `ζ` só como constantes de Stieltjes em `s = 1` e como observação de região livre de zeros (p. 6). **Não traz a constante.** A palavra `multinomial` aparece uma vez, no título da referência [26] (Kellner), e não no corpo.
- **Zhang, arXiv 2303.12347v4** `[LIDO — abstract e introdução; palavra-chave no texto completo]`: soma `Σ Λ(⌊x/n⌋)`, outra grandeza. **Ma–Wu**: arXiv 2205.08773 `[LIDO — abstract; palavra-chave]`; o artigo de Period. Math. Hungar. **NÃO LIDO** (paywall; só snippet). Estas duas (Zhang e Ma–Wu) são aparato de somas exponenciais para `Σ f(⌊x/n⌋)`, não resultado sobre `v_p`.
- **Pomerance (AMM 2014)** `[LIDO — §§1–4]`; **Ford–Konyagin 1909.03903** `[LIDO — só palavra-chave e snippet]`; **Just–Schneider 2102.00944** `[LIDO — só palavra-chave]`: sem constante.
- **Broughan–Casey, "Harmonic sets" (2004)** `[LIDO — pp. 1–3]`: cita Broughan, Integers 2 (2002) A10, `log a_n = n log 2 + O(√n)` para a parte livre de quadrados de `n!`, apoiado numa "boa estimativa para a parte quadrada cheia de `C(2n,n)`" de Sárközy 1985 (p. 1). É escala `√n` **sem constante**. Broughan A10 `NÃO LIDO` (HTTP 503).
- **Sárközy 1985, Granville–Ramaré 1996, Erdős–Graham–Ruzsa–Straus 1975: NÃO LIDOS** (403, paywall, verificação automatizada). Isso inclui o item que pode ser a fonte: o teorema de Sárközy.
- **OEIS** (busca direta, 5 consultas por dígitos, `tabelas/consultas-externas.tsv` linhas 17–21): `1,1,0,4,8,9,8,6,4,3,4` → "No results."; `6,0,4,8,9,8,6,4,3,4` → A113024 (`η(1/2) = (1−√2)ζ(1/2)`, sem comentário sobre binomiais, primos ou Sárközy); `1,4,6,0,3,5,4,5,0,8,8` → A059750 (controle positivo do motor OEIS); `8,5,5,4,5,5,8,6,5` → "no results". A361077 (parte `√(2n)`-lisa de `C(2n,n)`) existe com a fórmula e **sem assintótica**. Profundidade: verbetes via resumo de WebFetch, não texto bruto.
- **(b), `ζ(1/2)` ou `η(1/2)` em somas de partes fracionárias sobre primos:** além de Sárközy (secundário), as buscas devolveram só somas de `{x/p}` e `((x/p))` sobre `p ≤ x` (arXiv 1005.4708, de la Vallée Poussin) `[LIDO — só snippet]`, escala `x` e não `√x`.

**Leitura do zero externo:** *"não achada nas fontes listadas, com a profundidade declarada, nas buscas de 2026-11-23 e 24"*. O original de Sárközy e Broughan A10 estão entre as não lidas; **a ausência não está estabelecida** (AGENTS §2.11).

## 5. O que a constante de Sárközy diz, medido (código próprio)

Comando: `node codigo/sarkozy-conferencia.js` (saída `tabelas/sarkozy-conferencia.saida.txt`; 1,8 s de parede; Node v26.7.0; seed 291, 20 amostras de `n ∈ [n0, 2·n0]` por escala, `N = 2n`).

- **Ground truth na saída:** `π(10⁶) = 78498`, `π(10⁷) = 664579` conferem; `ζ(2)` contra `π²/6` a `1,8e−15`; `ζ(1/2)` por Euler–Maclaurin `= −1,46035450880964` contra o valor tabelado `−1,4603545088095868` (`5e−14`; o tabelado entra só como controle). Validação interna: `v_p` por Legendre contra carries de Kummer, `n = 1..3000`, todos os primos: `0` discordâncias.
- **Decomposição exata** `S_smooth = S_sq + S_sf` (`S_sq` = log do maior quadrado, `S_sf` = soma de `(v mod 2) ln p`, ambas sobre `p ≤ √N`).
- **Resultado** (médias de 20; `N` médio):

| N médio | S_smooth/√N | S_sq/√N | erro de `S_sq/√n` contra `(√2−2)ζ(1/2)` (leitura A) | leitura B, `(S_sq/2)/√n` | S_sf/√N |
|---|---|---|---|---|---|
| 1,459e6 | 1,15139 | 0,67159 | +11,02 % | −44,49 % | 0,47981 |
| 1,438e8 | 1,12853 | 0,63239 | +4,55 % | −47,73 % | 0,49614 |
| 1,498e10 | 1,11442 | 0,61601 | +1,84 % | −49,08 % | 0,49841 |
| 1,363e12 | 1,11009 | 0,61143 | +1,08 % | −49,46 % | 0,49866 |
| 1,564e14 | 1,10716 | 0,60725 | +0,39 % | −49,81 % | 0,49992 |

- **Critério pré-registrado:** a leitura A **não cumpriu o limiar de 1,0 % em `N ≈ 1,4e12`** (1,08 %, por 0,08 ponto percentual) e cumpriu em `N ≈ 1,6e14` (0,39 %). O script imprime "falhou" por esse motivo e eu **não alterei o critério**. O critério de morte da conferência (3 %) não disparou. A leitura B ficou a cerca de `−50 %`, como o pré-registro previa. Leitura: o rótulo `s(n)` de MathWorld coincide numericamente com o **log do maior quadrado**, não com o log da raiz.
- **Tendência (exploratória, escrita depois de ver a saída, não pré-registrada):** `codigo/tendencia-sarkozy.js` → `tabelas/tendencia-sarkozy.saida.txt`. O erro cai monotonicamente em 5 escalas; o expoente médio em `N` é `−0,182` contra `−1/6 = −0,167` da heurística de `T-288`; o passo `1,84 % → 1,08 %` é mais lento (razão `0,587` contra ~`0,40` dos vizinhos). Com 5 pontos, é só descritivo. **Anomalia registrada e não explicada.**
- **Consistência com `C-091`:** `S_smooth/(√N·(1/2 + η(1/2))) = 1,00205` em `N ≈ 1,6e14`; `S_sf/√N = 0,49992`; parcela `i = 1`, `S_g1/√N = 0,49981`. A diferença `C_inf(1/2) − η(1/2) = 1/2` é a parte livre de quadrados, e é a mesma natureza de H1 (equidistribuição de `N/p` módulo 2 perto de `√N`).

**O que isso permite dizer, e o que não.** Dado um teorema do tipo "ln(maior quadrado) `∼ η(1/2)√N`", `C_inf(1/2) = 1/2 + η(1/2)` equivale a `S_sf/√N → 1/2`, que **não** vem dele. Se o teorema de Sárközy for esse e se sua prova cobrir a paridade de `⌊N/p⌋` para `p` perto de `√N` (o snippet MaRDI diz que ele usa estimativas de Jutila para somas exponenciais; **não li**), é um **candidato a fonte de H1 em θ = 1/2**. Isso é hipótese minha, não achado.

## 6. Afirmações de ausência, com motor, denominador e controle (AGENTS §2.10)

1. **"Nenhum arquivo local, fora a linhagem do projeto, traz `C_inf`/`ζ(1/2)`/`η(1/2)` com `1,1048986`."** Motor: `portao-precedencia.js`/`buscar`, Node v26.7.0. Denominador: 26 949 arquivos UTF-8; 93 não-UTF-8 não lidos. Controle: 20 positivos da mesma grafia, todos reencontrados (`tabelas/portao-controles.tsv`). Vale para texto UTF-8; não vale para o conteúdo dos 26 PDFs.
2. **"Sem `smooth part` / `parte friável` / `square part` / `Broughan` / `Jutila` local."** Mesmo motor e denominador; **sem controle de mesma grafia** (§3). Fica como zero sem controle, não como ausência atestada.
3. **"Sem fonte externa aberta que traga a constante."** Não há comando que o prove: é leitura de 22 consultas e das fontes de §4; as não lidas estão listadas.

## 7. Ressalvas

- Sárközy vem de uma página de enciclopédia, por resumo de ferramenta. A fórmula está numa imagem, e o texto vem do alt-text. "Square part" não está definido na página; a leitura A é **escolha minha confirmada numericamente**, pelo critério fixado antes de rodar, e não leitura do original.
- A conferência numérica passa só em `N ≈ 1,6e14` (0,39 %) e falha o limiar pré-registrado em `N ≈ 1,4e12` (1,08 %). A convergência é lenta e compatível com `N^{-1/6}`, não demonstrada.
- Duas escolhas minhas de Portão: o driver (a CLI recusa o corpus por binários) e a segunda rodada, nascida depois de achar Sárközy. Os zeros de termos novos da segunda rodada não têm controle de mesma grafia (§3).
- Não li as provas de Du–Lagarias §§2.2–4, de DLY §§4–9, o original de Ma–Wu, Granville–Ramaré, EGRS, Broughan A10 nem Sárközy 1985.
- `OP-982` (o enunciado de C-091 omite o `1/2` na segunda igualdade) continua aberta; esta tarefa não a toca.

## 8. Transferência (AGENTS: "a estrutura abstrata deste resultado se aplica a outra frente?")

**Sim.** Estrutura: o log da parte de um coeficiente binomial que vem de `p² ≤ N` decompõe-se em (paridade/média da parcela `i = 1`) + (Mellin das partes fracionárias, `ζ(1/i)`, para `i ≥ 2`), e a literatura de "parte quadrada" de `C(2n,n)` (Sárközy, Granville–Ramaré, Broughan) trata a mesma escala `√N`. Frentes candidatas: `C-094` (binomiais livres de quadrados; o REGISTRY já nomeia "Sárközy; Granville–Ramaré") e `C-073` (Kummer, expoente `D−1`). Custo real de testar: baixo para a decomposição numérica `S_sq`/`S_sf` em `C(n,k)` com `k` fixo (uma hora de código); alto para ler Sárközy. Risco de falsa analogia: `C-094` mede densidade de `n` com `C(n,k)` livre de quadrados, não a constante de `√N`; só a linguagem de carries coincide. Transferência gera hipótese, não prova.

## 9. Arquivos

`outbox/resultado.md`, `outbox/propostas.md`; `outbox/codigo/` (`sarkozy-conferencia.js`, `tendencia-sarkozy.js`, `resumo-portao.js`); `outbox/tabelas/` (`portao-consultas-locais.tsv`, `portao-controles.tsv`, `portao-denominador.txt`, `portao-exemplos-fora-de-bundle.tsv`, `resumo-portao.saida.txt`, `consultas-externas.tsv`, `leituras-externas.tsv`, `sarkozy-conferencia.saida.txt`, `sarkozy-conferencia.tempo.txt`, `tendencia-sarkozy.saida.txt`).

## 10. Origem dos números (AGENTS §2.4)

Todo número desta entrega é transcrição de uma saída listada em §9, com vírgula decimal aqui e ponto na saída. Conferido nesta sessão por `sed`/`awk` sobre os arquivos: a tabela de §5 vem das linhas de `tabelas/sarkozy-conferencia.saida.txt` (colunas `smooth/sqrtN`, `sq/sqrtN`, `sf/sqrtN` e os erros relativos da "Leitura A/B"); `26949` e `93` vêm de `tabelas/portao-denominador.txt`; `847` (`smooth`) e `22693` (`√θ`) vêm da coluna `hits` de `tabelas/portao-consultas-locais.tsv`; `0,587` é a razão do passo 1,84 % → 1,08 % em `tabelas/tendencia-sarkozy.saida.txt`. Os identificadores arXiv `1005.4708` e `2102.00944` vêm de resultados de WebSearch e WebFetch listados em `tabelas/consultas-externas.tsv` e `tabelas/leituras-externas.tsv` [relato: resultado do buscador]. `1.4603545` em §3 é um termo de consulta, não um resultado.
