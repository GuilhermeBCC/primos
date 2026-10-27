---
id: bundle:ab5bbc42-8007-4467-9e57-4d6414b90168:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ab5bbc42-8007-4467-9e57-4d6414b90168
---

# Instrucoes

Origem: pedido do dono em 2026-10-27 ('procure pelos novos papers que a OpenIA divulgou'); precedentes T-225 (`fontes-t225/`), T-270 (`fontes-t270/`, `research/tarefas/T-270/fontes-externas/`), T-226 (Jacobsthal, tabelas de Ziller) e OP-876, OP-897. Fontes externas: `https://github.com/openai/PrimeGaps186` (commit `61340d0b74163003b32756bb16e91d9209a5e330`), `https://github.com/openai/LongGapsBetweenPrimes` (`03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b`), `https://github.com/openai/ten-proofs` (`94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6`), resolvidos por `git ls-remote ... HEAD` em 2026-10-27. Baixado em diretorio vazio do scratchpad; nada baixado foi executado (inclui `prime_gap_186_certificate.py`, que nem foi baixado). Proveniencia, licenca e profundidade de leitura em `fontes-t275/ext/README.md`. A etapa 1 nao usa rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS

Tarefa de literatura e de mapeamento, nao experimento numerico. Para cada um dos tres resultados: (a) dizer o enunciado e a profundidade de leitura; (b) compara-lo com o estado da arte publicado que o proprio bundle sustenta; (c) mapear, por objetivo de `research/objetivos/OBJETIVOS.md` (1 a 6), se alguma afirmacao do projeto fica superada, contradita, sem precedencia, complementada ou intocada; (d) dar o criterio de morte e dizer se disparou.

O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-275/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*`.

### 2. PROFUNDIDADE DE LEITURA (AGENTS.md 2.11)

Marque toda citacao de fonte externa `[LIDO — excerto <arquivo>, linha n do excerto]`, `[LIDO — README integral]` ou equivalente. O bundle tem **excertos**, nao os PDFs: `excertos/long_gaps.excerto.txt` (resumo, introducao, Teorema 1.1, Proposicao 1.2, intervalo dos primos auxiliares e a prova do Teorema 1.1 a partir da Proposicao 1.2, §3 ate (3.1) e o inicio da escolha de b), `excertos/ten-proofs-cap9.excerto.txt` (resumo do capitulo 9, introducao, Teorema 1.1, esboco da prova §1.1 e inicio de §2), `excertos/fkm-prop2.excerto.txt` (Teorema 1 e Proposicao 2 de FKM), mais README, `formalization.yaml`, `Challenge.lean` e `LICENSE` integrais dos tres repositorios.

O executor da etapa 0 leu **alem do bundle**: `long_gaps.pdf` inteiro (8 paginas, incluindo §4 e a lista de referencias), o capitulo 9 de `ten-proofs-oai.pdf` inteiro (§1-§3), o resumo e o inicio de §1 de `short_gaps_numerics.pdf`. Essa leitura vale como informacao sobre o que os excertos omitem; **toda afirmacao citada tem de estar no bundle**. A prova do §4 de `long_gaps.pdf` e a prova do capitulo 9 de `ten-proofs-oai.pdf` nao foram verificadas por ninguem neste projeto.

Afirmacao de **ausencia** sobre um artigo so como 'o excerto nao menciona X; o corpo nao esta no bundle'. Para `long_gaps.pdf` ha uma varredura do texto completo (`varreduras/long_gaps-ausencia.txt`: zero hits para Jacobsthal, covering system, primorial, Maier, Pomerance, Iwaniec; controles Konyagin e Erdős–Rankin reencontrados) e para `ten-proofs-oai.pdf` outra (`varreduras/ten-proofs-termos.txt`: zero hits para Paley, Jacobsthal, quadratic residue, circulant, clique, R(3, 10); controle Shannon reencontrado); cite-as com o motor (`rg-harness`, ripgrep 14.1.1), o denominador (1 arquivo cada) e o controle, e diga que sao varreduras do texto `pdftotext`, nao do PDF.

**Nao lidos, nenhuma afirmacao:** `PrimeGaps186.lean`, `LongGapsBetweenPrimes.lean`, `MulticolorTriangleRamsey.lean`, `prime_gap_186_certificate.py`, o artigo principal 'Improved short gaps between primes' (ref. [8] do certificado; **nao esta no repositorio nem foi achado**), os capitulos 1-8 e 10 de `ten-proofs-oai.pdf`, `long_gaps_abridged_cot.pdf`, o corpo de Polymath 8b e de FGKMT. As cotas de FGKMT e de Rankin que o resultado cita sao **as que `long_gaps.pdf` atribui a eles** (excerto, l.14-28), nao leitura dos artigos deles. O 246 e o 6 de Polymath 8b estao em `fontes-externas/README.md` com o marcador `[LIDO — abstract, via resumo parafraseado]`; o bundle nao tem o abstract verbatim.

Verificacao de qualquer dos tres resultados: **nenhuma por este projeto.** Os `formalization.yaml` dizem `review: status: self-assessed` (PrimeGaps186, LongGaps) e `agent-reviewed` (ten-proofs); o Lean nao foi compilado aqui. Toda classificacao e condicional a correcao dos resultados.

### 3. AS TRES PERGUNTAS DE MERITO DA TAREFA

(a) **PrimeGaps186.** O resultado e **condicional**. Diga quais sao os tres axiomas (`kloosterman3_bound`, `kloosterman2_correlation_bound`, `physical_integral_bounds`), de onde o README diz que vem cada um e, para cada um, se e teorema publicado (Deligne via Katz; Fouvry–Kowalski–Michel Proposicao 2 — compare o enunciado de `Challenge.lean` com o do excerto FKM, incluindo normalizacao e 'for any prime p') ou **nao** e teorema (a terceira e entrada numerica, com o certificado Python, nao executado, e o PDF de 23 paginas). Compare 186 com Polymath 8b (246 incondicional; 6 sob Elliott–Halberstam generalizada) **sem** chamar 186 de incondicional e sem dizer que 'bate' 246: o 186 depende de um axioma numerico que o Lean nao prova. Diga que o artigo principal nao foi lido.

(b) **LongGapsBetweenPrimes.** Compare a cota de `Teorema 1.1` com Rankin, FGKMT e a do 'GPT 5.6 Sol' **como `long_gaps.pdf` as cita** (excerto, l.14-32 do excerto): a razao entre a nova e a de FGKMT e log_2 X / log_3 X, e a razao contra a de Rankin e log_2 X (o artigo diz isso na linha seguinte ao Teorema 1.1). **Anomalia a reportar antes de interpretar:** a cota atribuida ao 'GPT 5.6 Sol' na introducao e escrita `log X · log_2 X / log_4 X`, com o `log_4 X` no denominador, o que seria **menor** que a de FGKMT e contradiz 'improving the work of Ford, Green, Konyagin and Tao'; o texto nao resolve (erro de digitacao do artigo ou outra leitura); nao a use como cota. Diga se o projeto tem afirmacao sobre gaps grandes que fique superada: o candidato pre-registrado e `draft_artigo_fase1.tex` l.218 ('state-of-the-art lower bounds on maximal prime gaps ... Ford, Green, Konyagin, Maynard, and Tao'). **Jacobsthal:** o artigo nao contem a palavra (varredura). A construcao escolhe uma classe residual `a_p` por primo `p <= x` para cobrir quase todas as posicoes de `[1, H]` (secao 3, excerto) e **termina** com a Proposicao 1.2, que usa primos auxiliares em `(z, y]` com `y = exp((log x)^C)` **acima** de `x` (excerto, l.47): logo o intervalo composto NAO e coberto so por primos `<= x` e o resultado **nao** e uma cota para `j(P_k)`. Relacione com o `K_crit` de C-020 (`~0.43·pi(B)^2`) e o `1.93·p_B` de CCL so no que o corpo lido sustentar; o que o corpo nao sustenta, diga que nao sustenta.

(c) **ten-proofs, item 9.** Enunciado: `R_k(3) >= (c·k^{1/3}/log k)^k` (Teorema 1.1 do capitulo 9) e `R_k(3) = k^{Theta(k)}` com o limite superior fatorial (2). Diga qual e o objeto (k cores, triangulo monocromatico, k grande) e que **nao e** o objeto de Paley/clique do projeto (`artigos/09_paley_clique_ramsey`, que trata de cliques em grafos de Paley e cotas inferiores para `R(k,k)` de duas cores; `C-086`, `R(3,10)`, duas cores). A varredura de `ten-proofs-oai.pdf` nao acha `Paley`, `clique` nem `quadratic residue`. A precedencia da 'escada de Paley' (memoria do projeto: carro-chefe, Tier 1) deve ser conferida contra o que o capitulo 9 de fato usa, e o executor diz o que o capitulo 9 usa (matrizes saturadas, cobertura de coordenadas, paletas; excerto §1.1) e que nao tem relacao com resíduos quadraticos.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

- **superada**: a afirmacao do projeto apresenta como estado da arte, ou como valor aberto, o que o resultado externo (se correto) melhora ou fecha.
- **contradita**: o resultado externo (se correto) implica a negacao da afirmacao do projeto.
- **sem precedencia**: o projeto apresenta como descoberta ou novidade algo que o texto lido atribui a literatura anterior ou declara conhecido.
- **complementada**: ha relacao tematica sem dependencia logica; **intocada**: nenhuma; **nao depende**.
Em empate, vale a classe mais conservadora que o trecho citado sustentar. Uma classe diferente de 'intocada' exige o trecho do resultado e o trecho da afirmacao do projeto, ambos verbatim, com arquivo e linha.

**Afirmacoes do projeto a classificar (lista minima, derivada das varreduras de `fontes-externas/varreduras/`, nao escolhida a mao):**
- (G1) `draft_artigo_fase1.tex` l.218 (e l.278): FGKMT como 'state-of-the-art lower bounds on maximal prime gaps'.
- (G2) `conexao_cramer_crt.md`: 'Teorema Descoberto' `R(g,p) = sum_{q <= sqrt(g)} 1/q + delta`; 'gaps maximais naturais SAO bacias CRT naturais'; mapa de equivalencias, incluindo 'gap_real / Jacobsthal ~ 12.5x'.
- (G3) `RESUMO.md` de `primos_gaps` (Frente G): itens 1, 8 e 'proximos passos' 6 ('Comparar com literatura: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin'); `Bacias Compostas Induzidas por CRT.md`; `bacias_compostas_crt.tex` l.358 e l.374-382.
- (G4) C-020, Frente C: `K_crit ~ 0.43·pi(B)^2` e `RESUMO.md` de `complexidade_np_bacias_crt`; CCL 'K_crit(B) ~ 1.93 * p_B' (`sintese_experimental.md` l.218; `p14_ponte_crt` l.73; `revisao_final.md` l.97). T-226 ja tratou da tabela publicada de Jacobsthal; nao refaca, cite-a.
- (G5) `uniformidade_elliott_halberstam.md` §3 e §5 ('Territorio novo', 'Ingrediente para gaps'), `artigos/06_tensorial_uniformity/en/main.tex` l.318 (problema aberto 3), `paper_primorial_dilation.md` (condicao P4, Zhang 2014).
- (G6) `primos_ramsey_inevitabilidade_estrutural.md` l.110 e `compilado_literatura.md` l.42 ('S(n) <= R_n(3) - 2').
- (G7) `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` (tabela de cotas de Ramsey; 'R(22,22) > 5273'), `C-021` (isomorfismo crivo-clique), `C-086` (SAT + FWL para R(3,10)), `lab.md` de `inevitabilidade-estrutural-primos-ramsey`.
- (G8) Varra `REGISTRY.md` inteiro (claims C-NNN e R-NN) por outra afirmacao sobre gaps, Jacobsthal ou Ramsey; o que acrescentar declara onde achou (candidatos de partida: C-050, C-051, C-020, C-021, C-086).
- (G9) Objetivos 1 a 6 em `OBJETIVOS.md`: diga, com o controle de `varreduras/objetivos-termos.txt` (zero hits para gap, lacuna, Jacobsthal, Ramsey, Paley, cobertura, bacia, Erdős, Cramér; controle `primorial` reencontrado), que o texto do dono nao nomeia esses temas, e diga que ligacao por dossie ou nota de objetivo existe, se existir (por exemplo, a roda primorial do Objetivo 1 e o Objetivo 6 / `paper_primorial_dilation.md` citam Zhang).

**Leitura pre-registrada do criterio de morte.** `tarefa.md` diz 'nenhuma afirmacao do projeto **sob os objetivos**'. Para esta tarefa, conta para o criterio so afirmacao atribuivel a um dos seis objetivos por ligacao declarada no texto do dono (`OBJETIVOS.md`) ou no dossie do claim; afirmacao sem essa ligacao e **registrada e classificada**, mas nao conta. O executor escreve qual leitura aplicou, diz se o criterio disparou, e entrega o resultado como registro congelado mais os achados fora dos objetivos. Se o executor achar que a leitura estrita esconde um achado que o dono quereria ver, diz isso em frase propria: nao reescreve o criterio.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (do dono, T-275):** se os tres resultados estiverem corretos, ao menos uma afirmacao do projeto sob os objetivos fica superada, contradita ou sem precedencia.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita), com a leitura de §4.**
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis e varreduras de presenca; nada e medido numericamente).
- **Estado de execucao:** `passou` se o criterio nao disparar OU se disparar mas o resultado for entregue como registro; descreva qual caso.

### 6. CONTROLES

- Leitura: para cada trecho citado de excerto ou README, confira com `busca-literal.js` (ou `node`, nunca `grep -i -F`) que o trecho existe verbatim no arquivo do bundle e publique o comando. Cuidado com ligaduras (`ﬁ`, `ﬀ`) no `pdftotext`: a busca por 'sufficient' falha onde o texto tem 'suﬃcient'.
- Classificacao: cada classe diferente de 'intocada' cita os dois trechos.
- Ausencia sobre o PROJETO: so com motor, denominador e controle positivo (as varreduras de `fontes-externas/varreduras/COMANDOS.md` ja trazem os tres: 2156 arquivos legiveis, 82 ilegiveis, sete raizes). Rode um controle positivo proprio sobre `bundle/arquivos/` antes de afirmar que um termo e ausente de um arquivo.
- Tente refutar o 'nada sob os objetivos': procure no bundle passagem em que gaps, Jacobsthal, K_crit, Ramsey ou Paley sejam usados como premissa de afirmacao sobre sieve primorial, primalidade O(1), fatoracao, ECDLP, entropia ou RH (Objetivos 1-6), e diga se achou.
- Opcional (`outbox/codigo/*.js`): o fator `log_2 X / log_3 X` e `log_2 X` numericamente em alguns `X` (por exemplo `X = e^{e^{e^{t}}}`), so para dar ordem de grandeza do ganho; o ganho e assintotico e cresce de forma lentissima, e o executor diz isso. Nao e medicao de nada do projeto.

### 7. PROIBICOES

Sem rede. Nao julgar se os resultados estao corretos. Nao promover nem retratar claim; retratacao, rebaixamento ou nota so como proposta em `outbox/propostas.md` via `propor.js`. Nao editar `PSQ-*`, `artigos/`, `research/objetivos/`, `fontes-legadas/`, `fontes-t275/`; nota sobreposta, se couber, so pelo integrador via `sobrepor-nota.js` (proponha, nao crie). Nao usar `grep -i -F` juntos. Nao dizer 'descobri', 'percebi' nem 'nossa teoria'. Nao chamar de 'resolvido', 'provado' ou 'bate o estado da arte' nenhum dos tres resultados; 'o manuscrito declara', 'o catalogo Lean declara'. O 186 e **condicional**; o 246 e **incondicional**; nao os compare sem dizer isso na mesma frase.

## Equivalencias de caminhos legados

- `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` (sha256 `99c4869b3d091c871cd31c495b07fb89ce08e5dbe504714d3c7d28ca75a9fd94`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
