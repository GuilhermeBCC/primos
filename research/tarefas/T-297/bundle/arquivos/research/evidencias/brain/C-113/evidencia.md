---
id: EVD-A-BRAIN-C-113
tipo_documento: evidencia.dossie
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
alvo: "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
origem_claim: nativa
tarefa_origem: T-301
parecer_merito: RC-T-301
conformidade_evento: research/tarefas/T-301/eventos/000009-tarefa-transicao.md
ator_executor: cientista-t301
ator_critico: critico-t301
ator_criacao: integrador-t301
rascunho_sha256: 7471995022f6ade12cf66c0398fdee2d1d0260d6c0ebcc0cbba0d6e099ff7854
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
---

# C-113 — forma fechada do ruído de Kummer de P-007 (dossiê nativo, rigor R3 como afirmação condicional)

> [!afirmacao] A-BRAIN-C-113 — afirmacao_condicional
> **Forma fechada do ruído de Kummer (condicional a Sander, Crelle 430, Teorema 3):** para `θ_1, …, θ_k` racionais em `(0,1)` de soma 1, `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)` quando `N → ∞` em `Mℤ`, limite sem taxa
> Evidência: [[research/evidencias/brain/C-113/evidencia.md]]
^A-BRAIN-C-113

> **Origem.** Dossiê criado pelo rito de `research/governanca/protocolos/claim-nativo.md` a partir do candidato aceito de `T-301` (`research/tarefas/T-301/outbox/evidencia.md`, revisão R3 de `EVD-RASCUNHO-T-299`). Não tem `legado_id` nem linha em `propriedade.md` (`claim-nativo.md` §3). As edições feitas na criação estão na seção "Criação pelo rito de claim nativo", ao fim de "Proveniência e reprodução".
>
> **Mudanças em relação a `EVD-RASCUNHO-T-299`:** reprodução numérica (4 escalas, 7 configurações) acrescentada; lacuna L1 tratada (sem errata achada, parcial); correções de `RC-T-299` aplicadas (`N^(1/2−c/64)`, sem "três atores independentes", `tipo_enunciado` coerente, P1 fora, `Node` em ambiente, varredura de bloqueantes); rito de claim nativo existe agora e foi lido.

## Enunciado-alvo

Sejam `k ≥ 2` e `θ_1, …, θ_k` racionais em `(0,1)` com `Σ θ_j = 1`; seja `M` o menor inteiro positivo com `Mθ_j ∈ ℤ` para todo `j`; para `N ∈ Mℤ_{>0}` seja `x_j = θ_j N` e

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`.

Então, quando `N → ∞` em `Mℤ`,

`C(N) → (k−1)/2 − ζ(1/2) · ( Σ_j √θ_j − 1 )`.

Condicional a: (a) Sander, J. reine angew. Math. 430 (1992), Teorema 3, **tomado como publicado**, com a uniformidade em `σ` **lida da prova** (não enunciada) por leitores nomeados em `prova.md` §4; (b) o teorema dos números primos e os resultados de livro-texto de `prova.md` §4. O `δ` de `H(x) = O(N^(1/2−δ))` é **não efetivo**: o enunciado é um limite, sem taxa.

## Escopo

`θ_j` racionais fixos; `N` múltiplo de `M`; limite, sem taxa. Não cobre `θ_j` irracional, nem a identidade de quantidades com a de `C-091` (`ln A_n/√(2n)`; `OP-1000`), nem originalidade. Casos particulares: `k = 2`, `θ = (1/2,1/2)` dá `1/2 + η(1/2) = 1,1048986`; central com `k` partes iguais dá `(k−1)/2 − ζ(1/2)(√k − 1)`.

## Evidências

1. **Demonstração (rascunho, com caixas-pretas):** `research/tarefas/T-301/outbox/prova.md` (revisão de `PROVA-T-299`), cadeia de 7 passos, cada um com fonte. Peças: Teorema A, redução e Cor. A1/A2 (`RES-T-288` §3–4, parecer `RC-T-288`); H1\* por Sander Teorema 3 (`RES-T-298` §5, parecer `RC-T-298`, com as três correções); composição revista por `RC-T-299` (seis menores, nenhum bloqueante), cujas correções entram em `prova.md`.
2. **Fonte primária lida:** Sander, Crelle 430, pp. 2, 13 a 16, pelos leitores e páginas de `prova.md` §4 `[LIDO — por RC-T-298 pp. 13–16, executor de T-299 pp. 14–16, RC-T-299 pp. 2, 13–16; sha256 do PDF d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6; esta tarefa NÃO releu]`. Lemas 1–8, Teorema 2 e Karatsuba: caixa-preta.
3. **Reprodução numérica nova (T-301):** `research/tarefas/T-301/outbox/codigo/reproduzir-forma.js`, saída em `tabelas/reproduzir-forma.saida.txt` e agregado `tabelas/resumo-por-escala.tsv`; `v_p` por dígitos de Kummer (independente do `g` de `T-288`/`T-299`). 7 configurações (`θ = 1/2, 2/5, 3/7, 4/9`; `k = 3` `1:3:5`; `k = 4` `5:7:11:13`; `k = 5` central), 4 escalas (`N ≈ 10^10, 10^12, 10^14, 10^15`), 3 `N` por escala, 84 pontos. Pré-registro congelado antes de medir (`bundle/instrucoes.md`). Resultado pré-registrado: em `N ≥ 10^13` (42 pontos), `max |C/pred − 1| = 0,115 %` contra o limiar de `0,300 %`; cláusulas de morte (a) e (b): não dispararam. Detalhe, com a tabela por configuração e escala, em `research/tarefas/T-301/outbox/resultado.md` §2.
4. **Conferência numérica herdada (não refeita):** `RES-T-288` §6, 18 casos, `N` de `10^8` a `7,9·10^15`; reproduzido com contador independente em 6 casos novos por `RC-T-288`. As duas implementações (g e Kummer) coincidem nos algarismos impressos em 4 casos comparados por `grep` (`resultado.md` §2).
5. **Conferência algébrica exata da cadeia (T-299):** `research/tarefas/T-299/outbox/codigo/verificar-cadeia.js`; só P2 e P3 medem algo; P1 era tautológica e **não é citada** como evidência (`RC-T-299` achado 3). Não exercita Sander.
6. **Busca de errata:** nenhuma errata, corrigenda ou citação corretiva achada nas fontes abertas consultadas (`resultado.md` §3); ausência **parcial**: dos 11 citantes do OpenAlex, 5 fechados e 5 abertos **não obtidos em forma extraível** (tentativa do crítico: `HTTP 403`, página vazia, PDF de imagem sem texto); o vão é `OP-1009`.

## Controles e ground truth

`reproduzir-forma.js`, cabeçalho da saída (falha aborta o programa): `π(10^6) = 78498` e `π(10^7) = 664579`; `ζ(1/2)` e `ζ(2)`; `v_p` Kummer = `BigInt` exato em 138 pares; Kummer = Legendre-por-`g` em 16812 pares (`N ~ 10^9`); `C(75)` por `BigInt` = por Kummer; `lim(1/2,1/2) = 1,1048986434`. **O ancoramento exercita crivo, `ζ`, `v_p` e a previsão em `θ = 1/2`; não exercita a cota de Sander nem o Teorema A (OP-447).**

**Controle de poder, com o alcance real (`RC-T-301` achado 5):** previsões rivais testadas nas mesmas linhas de `N ≥ 10^14` (38 linhas com `N ≥ 1e14` exato), critério `|C/prev − 1| > 0,5 %`: forma testada `0/38` rejeitadas; sem o termo `(k−1)/2`, `38/38` (maior desvio `110,366 %`); com `Σθ_j` no lugar de `Σ√θ_j` (`c_2 = 0`), `38/38` (`120,561 %`); `lim` sem a cauda `i ≥ 3`, `0/38` (maior desvio `0,235 %`). Os rivais (a) e (b) são **grosseiros**: qualquer previsão errada por ordem de grandeza os rejeita, e o teste não mede com eles agudeza nenhuma. O único rival fino é `lim` sem cauda, e ele **não é separado** em `N ≥ 10^14` (`0/38`, abaixo do critério de rejeição de `0,5 %` e do limiar de aceitação de `0,3 %`); em `10^12` rejeita `9/21` e em `10^10` `21/21`, como o pré-registro previa. **A sensibilidade real da numérica é a do limiar, `0,3 %` de `C`**: ela não distingue `lim` de `lim + O(10^(−3))`, e o resíduo observado, `0,115 %` de `C`, é da mesma ordem. Controle nulo da distribuição de `{N/p}`: `RES-T-288` §4.4 (compatível, não prova nada). Controle estatístico de dependência (shuffle, jitter, binning) **não se aplica**: a quantidade é uma soma determinística exata, sem estimador de dependência.

## Resultado esperado e obtido

Esperado (pré-registro): `|C/pred − 1| ≤ 0,3 %` em `N ≥ 10^13`, sem morte (a) nem (b). Obtido: `max |C/pred − 1| = 0,115 %`; `estado_execucao: passou`; critério de morte da tarefa **não disparou** nas duas cláusulas (numérica e errata). **Anomalia declarada:** em `N ≈ 10^10`, `11` das `21` linhas têm `|C/pred − 1| > 0,5 %` (até `0,679 %`); fora da faixa pré-registrada. **Não explicada.** A hipótese de que ela seja de ordem `N^(−1/4)` não vale: `pred` já inclui `c_4 N^(−1/4)` e todos os `i ≥ 3` (função `cauda` de `reproduzir-forma.js`). O que fica fora de `pred` são os erros `o(N^(1/i))` de cada parcela `S_i`, não somados, e a flutuação de `H`; é compatível com isso, e não está demonstrado. O erro cai de `0,679` a `0,196`, `0,115` e `0,04 %` (máximos por escala, `RC-T-301`). Para esta tarefa, `passou` é estado de execução; não é teorema, claim confirmado nem publicação.

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`): depende de um teorema publicado como caixa-preta, com uniformidade lida. `teorema` exige prova válida completa e rastreabilidade a `formal.prova`, que não há (`prova.md` é `formal.rascunho_demonstracao`). `limite` seria também válido (descreve o enunciado) mas esconde a dependência |
| `estado_epistemico` | `apoiado` | há dedução revista (`RC-T-298`, `RC-T-299`) e reprodução numérica; `confirmado_no_escopo` fica fora porque a prova é condicional e `δ` não é efetivo |
| `rigor` | **`R3`** | `revisor-integrador.md` §5: "R3 exige reprodução: 2+ escalas, ou 3+ configurações, ou método alternativo independente, ou 5+ pontos de dados". Cumpridos: 4 escalas, 7 configurações, 84 pontos. **O que R3 significa aqui:** dedução condicional revista sem bloqueante (`RC-T-298`, `RC-T-299`) mais a reprodução numérica da **consequência** da dedução a `0,115 %` de `C` em `N ≤ 10^15`; **não** significa "limite verificado numericamente", nem que a lacuna L1 esteja fechada, nem que a numérica teste a hipótese de que a dedução depende (a cota de Sander). A reprodução é a condição que o §5 exige; o que sustenta o enunciado é a dedução condicional, e `confirmado_no_escopo` continua fora. **Método alternativo independente não conta** (a rota LWY segue condicional a preprint v1 e a partes lidas, `resultado.md` §5.1) e o R3 **não se apoia nele**. O parecer de mérito `RC-T-301` (ator distinto do executor) julgou R3 sustentável pela letra do §5 com os consertos de texto que entram aqui. Se alguém exigir L1 fechada ou método alternativo independente, o rigor cai a R2, e isso não está no texto do §5 |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` e `demonstra` proibidas sem `formal.prova` completa (`relacoes.md`); Sander é fonte primária; a reprodução é computacional |
| `originalidade` | `nao_avaliada` | só decisão humana após busca; o `1/2` e a forma geral não foram achados, mas é "zero hits" e não ausência (`RES-T-291`). `η(1/2)` de `θ = 1/2` é de Sárközy (1985, via Sander, Mathematika 39) |

## Limitações

- Caixas-pretas: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (e Titchmarsh, Vaughan, Davenport); Mathematika 39, Lema 1; PNT, Chebyshev, fórmula de `ζ`, Legendre, Abel (`prova.md` §4).
- Dependência de leitura: uniformidade em `σ` do `O(·)` do Teorema 3. Base: `RC-T-298` (pp. 13–16), executor de `T-299` (pp. 14–16), `RC-T-299` (pp. 2, 13–16). **Não são três atores independentes** (`RC-T-299` achado 2).
- L1 (errata): sem errata achada nas fontes abertas (Crossref, OpenAlex, zbMATH API, arXiv); 619 itens do Crelle de 1992 a 1996 enumerados no Crossref, 59 sem título; MathSciNet e zbMATH HTML inacessíveis. Dos 11 citantes do OpenAlex, **10 não foram lidos no corpo**: 5 fechados e 5 abertos **não obtidos em forma extraível** (tentativa do crítico: `HTTP 403`, página vazia, PDF de imagem sem texto), e o único arXiv aberto foi lido. Ausência parcial, **não estabelecida**; PDF não extraível é vão de literatura, não licença (`AGENTS.md` §2.11). Vão registrado em `OP-1009`.
- **L1, nota datada de 2026-11-27** (`T-303`, executor `cientista-t303`; parecer de mérito `RC-T-303`, `critico-t303`, sem bloqueante, achado 1 `maior` de escopo; aplicada pelo `revisor-integrador` `integrador-t303`; não altera o texto de L1 acima nem grau algum, e a contagem "10 não lidos" dele fica **substituída** pela abaixo). Dos 13 citantes de Sander 1992 listados (OpenAlex 11, mais 2 do Semantic Scholar; Crossref e OpenCitations devolvem zero), **5 obras foram lidas no corpo** (`[LIDO - texto completo]`, Teorema 3 conferido por imagem em `c430.pdf` p. 14), mas só **4 delas citam Sander 1992 no texto**: o preprint arXiv 2004.05376 v1 (Sanna) não o cita (`grep -c -E "Sander|Sárk|Sark"` = `0`; a atribuição vem só do Semantic Scholar e a versão publicada não foi obtida). Entre as 4 que citam: **2 reenunciam o Teorema 3 sem restringi-lo** (Sander, Mathematika 39, Lema 1, e Granville 1999, preprint do autor, Lema 2, `J=1` e `J=2`), das quais só Granville é terceiro, e por OCR; **1 usa outro resultado** de Sander 1992 (Sander, Math. Proc. Cambridge 1993, estimativa de somas exponenciais, não o Teorema 3); **1 só menciona** o artigo numa lista (arXiv 2606.29062). Nenhuma das 5 corrige, restringe ou contesta o Teorema 3 na faixa `J=1`, `P=⌊√N⌋`, `x ≥ θ0 N`, mas isto é **aceitação por reenunciação, não verificação**, e é o resultado esperado também se houvesse defeito não detectado. **8 não foram lidas**: 3 de acesso aberto bloqueadas por captcha (Kolesnik 2001, Erdős–Kolesnik 1999, Acta Math. 174, 1995; `OP-1014`) e 5 fechadas pelo flag do OpenAlex (Granville–Ramaré 1996, Monthly 1995, *Divisibility*, Math. Programming 1995, IJNT 2007; para Granville–Ramaré só duas vias foram tentadas). Fonte: `research/tarefas/T-303/outbox/resultado.md` §4 e §7, `tabelas/citantes.tsv`, `tabelas/trechos.tsv`, `codigo/varrer-citacoes.sh` (GNU grep 3.0, `-E`). Ausência parcial, não estabelecida.
- L2: Sárközy 1985 no original não lido (só crédito de `η(1/2)`). L3 (composição sem revisão independente) foi coberta por `RC-T-299` para a cadeia de T-299, e a reprodução, a errata e as correções de T-301 foram cobertas por `RC-T-301`, de ator distinto do executor; os seis menores de `RC-T-299` entraram em `prova.md`.
- `δ` e `c` não explícitos; nenhuma taxa. O Teorema 3 é sem constante explícita e não testável em `N ≤ 8·10^15`. A numérica mede convergência lenta (`C − lim ≈ 2e−3` em `10^15`) e não separa `lim` de `lim + O(N^(−1/4))` nessa escala; a sensibilidade real é a do limiar (ver "Controles e ground truth").
- A contagem `42` contra `38` (limiar de aceitação sobre `N ≥ 10^13`, `42` linhas; morte (a) e tabela C sobre `N ≥ 10^14` exato, `38` linhas) é declarada e não muda o veredito (`RC-T-301` achado 6).
- `θ_j` irracional e identidade com `C-091` (`OP-1000`) fora de escopo.
- **Identidade com `C-091`, nota datada de 2026-11-27** (`T-306`, executor `executor-t306`; parecer de mérito `RC-T-306`, `critico-t306`, sem bloqueante, achados `maior` 1 e 2 de escopo; aplicada pelo `revisor-integrador` `integrador-t306`; não altera o item anterior, enunciado, `estado_epistemico`, `rigor` nem campos de proveniência). Em `θ = (1/2, 1/2)` e `N = 2n`, `ln A_n = √N · C(N)` **exatamente**, para todo `n ≥ 1`: por Legendre `v_p(N!/(n!)²) = v_p(C(2n,n))`, e os conjuntos `p ≤ √(2n)` e `p ≤ √N` coincidem (`research/tarefas/T-306/outbox/prova.md`); é identidade de definição, e `ln A_n/√(2n) = C(N)`. A definição de `A_n` usada é a do script `06_central_binomial_factorization.py` citado por `P-012` e `C-091`, com `sha256` 9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46, conferido por git antes da exclusão de `legacy/` (`git show 329f324e^:legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py | sha256sum`, igual ao de `sha256sum research/tarefas/T-144/outbox/codigo/06_central_binomial_factorization.py`, ambos rodados pelo integrador; `RC-T-306` achado 1); o preprint legado em `artigos/` repete a definição (leitura do crítico, não relida pelo integrador). Medição: `ln A_n − √N · C(N) = 0` em 11 escalas, `n = 1e3` a `4e15`, por três rotas de `v_p` em inteiros (`node research/tarefas/T-306/outbox/codigo/t306-medicao.js`, saída `sha256` 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc, reexecutada pelo integrador com `sha256` igual). **Não prova nem refuta** `C(N) → C_inf`: a condicionalidade deste dossiê passa inteira a `ln A_n/√(2n)`. Fora de escopo continuam `θ_j` irracional e `k > 2`. Fonte: `research/tarefas/T-306/outbox/resultado.md` §§1–3, lido com `RC-T-306` (que substitui a ressalva de proveniência de §1 e §7).
- **Rota LWY não é método alternativo independente** (`resultado.md` §5.1): `T-290` condicional a preprint v1; `T-292` e `T-295` falharam por critério de morte; Ma–Wu, LWY publicado, Vaughan no original e Graham–Kolesnik A.6 não lidos (`OP-985`).
- Autoria: forma e hipótese de Guilherme Farias Lima; crédito externo a J. W. Sander (H1\*, Crelle 430, Teorema 3) e a A. Sárközy (`η(1/2)`, 1985, via Sander, Mathematika 39).
- **Bloqueantes (condição 2):** `node research/ferramentas/revisao-critica.js bloqueios` (Node v26.7.0) em 2026-11-26: `25 entidade(s) bloqueada(s)`; nenhuma casa com `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`, GNU grep 3.0); controle positivo: `T-155` e `T-160` aparecem na saída. Repetido pelo integrador no instante da criação (seção de criação, abaixo).

## Proveniência e reprodução

- **Ambiente:** Node v26.7.0; GNU grep 3.0; Windows 11; sem dependências externas; sem rede no programa.
- **Comando:** `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (entradas: nenhuma além do código; determinístico, sem semente, **exceto a última linha `tempo`**, que é de parede e não é critério; uso de CPU não medido). `estado_execucao: passou`.
- **Digests (sha256, bytes LF, sem CR conferido):** código `ae3dff346218fe19ac3cbbc606b15041d1780328d707c37f4bc175696cdace45` (final; versão medida `5b27d5a4d1f58bd93c5b02b29007f530bd3e4be8ce6dec322f333f45747c0f90`, mesma saída exceto a linha `tempo`, ver `resultado.md` §6). **Saída, sem a linha `tempo`:** `grep -v '^tempo' research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt | sha256sum` = `95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22`, reproduzido pelo crítico e pelo integrador em execuções com `tempo` diferente (`24,066 s` e `17,614 s`, contra `10,271 s` na entrega). O digest do arquivo inteiro da entrega (`be50d37d833f49cd49f262aa467d093246b79b8950991f85531906b1f9a96232`) inclui a linha `tempo` e **não é reproduzível** por quem reexecutar. Agregado: `node research/tarefas/T-301/outbox/codigo/resumir-saida.js research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt > research/tarefas/T-301/outbox/tabelas/resumo-por-escala.tsv` (sha256 `f184f33e2a57a27f56ebc62ab8fe76c5eb87deab1b119080b768d5e32abbe722`).
- **Herdados:** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (`RES-T-288` §10); `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js` (código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`, saída `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`, reexecutada por `RC-T-299` e pelo integrador de T-299); `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- **Fontes externas (dados):** Sander, Crelle 430, `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39, `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (conferidos por `sha256sum` em T-299; nesta tarefa o PDF não foi reaberto). Consultas de errata: `resultado.md` §3 (APIs abertas do Crossref, OpenAlex e zbMATH; nenhum paywall contornado).
- `tarefa_id: T-301`; autor de execução `cientista-t301`; parecer de mérito `RC-T-301` (`critico-t301`, severidade menor, sem bloqueante); parecer anterior sobre a cadeia: `RC-T-299`.

### Criação pelo rito de claim nativo

Criado (segundo ato de criação, depois do desfazer causado por OP-1011; o primeiro ato foi desfeito em 2026-11-26) em 2026-11-26 por `integrador-t301` (`claim-nativo.md` §6), em ato posterior ao aceite de `T-301` (`research/tarefas/T-301/eventos/000009-tarefa-transicao.md`, `concluida`). `rascunho_sha256` é o do `outbox/evidencia.md` antes das edições. Condições de `AGENTS.md` §2.5, reconferidas no instante:

1. **Artefato regenerável:** `reproduzir-forma.js` reexecutado (Node v26.7.0): `grep -v '^tempo' <saída> | sha256sum` = `95bcd315…7f22`; código `ae3dff34…ce45`; `estado_execucao: passou`.
2. **Nenhum bloqueante aberto:** `node research/ferramentas/revisao-critica.js bloqueios` = `25 entidade(s) bloqueada(s)`; nenhuma contra `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`); controle positivo `T-155` e `T-160`.
3. **Parecer de mérito:** `RC-T-301`, `alvo_entidade: T-301`, `critico-t301` distinto de `cientista-t301`; nenhum achado `maior` ou `bloqueante`.
4. **Conformidade:** `integrador-t301`, distinto dos dois; `tarefas.js verify` = `status concluida`, `events 9`.

Edições feitas na criação (`claim-nativo.md` §7), cada uma ditada por achado de `RC-T-301`: A1 (frase do que R3 significa, na linha `rigor` da classificação), A2 (L1: 5 fechados, 5 abertos não obtidos; `OP-1009`), A3 (digest da saída sem a linha `tempo`, com o comando), A4 (L3 revista por ator distinto), A5 (controle de poder com o alcance real; explicação de `10^10` corrigida). A6 (`42` contra `38`) entrou como limitação sem mudar número. Mecânicas: cabeçalho do molde, título, bloco `[!afirmacao]`, nota de origem. Enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade` e `modo_sustentacao` **não foram alterados**.
