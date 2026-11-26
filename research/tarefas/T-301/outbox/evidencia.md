---
id: EVD-RASCUNHO-T-301
tipo_documento: evidencia.dossie
estado_documental: rascunho
autoria: Guilherme Farias Lima
alvo: "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
relacoes:
  apoia:
    - "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# Rascunho de dossiê — forma fechada do ruído de Kummer de P-007 (revisão R3 de `EVD-RASCUNHO-T-299`)

> **Rascunho de proposta, não é dossiê criado.** O `alvo` não tem ID: quem escolhe ID e cria o claim é o `revisor-integrador`, pelo rito de `research/governanca/protocolos/claim-nativo.md` §6, e só se a barra de `AGENTS.md` §2.5 estiver cumprida e o rigor for R3 ou R4 (§8 do protocolo). O campo `rigor: R3` abaixo é **proposta** com a justificativa da seção "Classificação proposta"; se o crítico a rebaixar a R2, este arquivo fica na `outbox` e não ganha ID.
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
6. **Busca de errata:** nenhuma errata, corrigenda ou citação corretiva achada nas fontes abertas consultadas (`resultado.md` §3); ausência **parcial**.

## Controles e ground truth

`reproduzir-forma.js`, cabeçalho da saída (falha aborta o programa): `π(10^6) = 78498` e `π(10^7) = 664579`; `ζ(1/2)` e `ζ(2)`; `v_p` Kummer = `BigInt` exato em 138 pares; Kummer = Legendre-por-`g` em 16812 pares (`N ~ 10^9`); `C(75)` por `BigInt` = por Kummer; `lim(1/2,1/2) = 1,1048986434`. **O ancoramento exercita crivo, `ζ`, `v_p` e a previsão em `θ = 1/2`; não exercita a cota de Sander nem o Teorema A (OP-447).**

**Controle de poder (o teste pode falhar):** previsões rivais testadas nas mesmas linhas de `N ≥ 10^14` (38 linhas com `N ≥ 1e14` exato), critério `|C/prev − 1| > 0,5 %`: forma testada `0/38` rejeitadas; sem o termo `(k−1)/2`, `38/38`; com `Σθ_j` no lugar de `Σ√θ_j` (`c_2 = 0`), `38/38`; `lim` sem a cauda `i ≥ 3`, `0/38` (previsto no pré-registro: em `10^12` rejeita `9/21`, em `10^10` `21/21`). Controle nulo da distribuição de `{N/p}`: `RES-T-288` §4.4 (compatível, não prova nada). Controle estatístico de dependência (shuffle, jitter, binning) **não se aplica**: a quantidade é uma soma determinística exata, sem estimador de dependência.

## Resultado esperado e obtido

Esperado (pré-registro): `|C/pred − 1| ≤ 0,3 %` em `N ≥ 10^13`, sem morte (a) nem (b). Obtido: `max |C/pred − 1| = 0,115 %`; `estado_execucao: passou`; critério de morte da tarefa **não disparou** nas duas cláusulas (numérica e errata). **Anomalia declarada:** em `N ≈ 10^10`, `11` das `21` linhas têm `|C/pred − 1| > 0,5 %` (até `0,679 %`); fora da faixa pré-registrada e compatível com termos `N^(−1/4)` e com a flutuação de `H`, mas **não explicada** além disso. Para esta tarefa, `passou` é estado de execução; não é teorema, claim confirmado nem publicação.

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`): depende de um teorema publicado como caixa-preta, com uniformidade lida. `teorema` exige prova válida completa e rastreabilidade a `formal.prova`, que não há (`prova.md` é `formal.rascunho_demonstracao`). `limite` seria também válido (descreve o enunciado) mas esconde a dependência |
| `estado_epistemico` | `apoiado` | há dedução revista (`RC-T-298`, `RC-T-299`) e reprodução numérica; `confirmado_no_escopo` fica fora porque a prova é condicional e `δ` não é efetivo |
| `rigor` | **`R3`** (proposta) | `revisor-integrador.md` §5: "R3 exige reprodução: 2+ escalas, ou 3+ configurações, ou método alternativo independente, ou 5+ pontos de dados". Cumpridos: 4 escalas, 7 configurações, 84 pontos. **Método alternativo independente não conta** (a rota LWY segue condicional a preprint v1 e a partes lidas, `resultado.md` §5.1) e o R3 **não se apoia nele**. O que R3 não cobre: a cota de Sander não é testada pela numérica; L1 é parcial; a composição foi revista em `T-299`, e a reprodução, a errata e as correções desta tarefa precisam de parecer de mérito próprio. Se esse parecer ou o integrador exigirem mais, o rigor é R2 e o dossiê não nasce |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` e `demonstra` proibidas sem `formal.prova` completa (`relacoes.md`); Sander é fonte primária; a reprodução é computacional |
| `originalidade` | `nao_avaliada` | só decisão humana após busca; o `1/2` e a forma geral não foram achados, mas é "zero hits" e não ausência (`RES-T-291`). `η(1/2)` de `θ = 1/2` é de Sárközy (1985, via Sander) |

## Limitações

- Caixas-pretas: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (e Titchmarsh, Vaughan, Davenport); Mathematika 39, Lema 1; PNT, Chebyshev, fórmula de `ζ`, Legendre, Abel (`prova.md` §4).
- Dependência de leitura: uniformidade em `σ` do `O(·)` do Teorema 3. Base: `RC-T-298` (pp. 13–16), executor de `T-299` (pp. 14–16), `RC-T-299` (pp. 2, 13–16). **Não são três atores independentes** (`RC-T-299` achado 2).
- L1 (errata): sem errata achada nas fontes abertas (Crossref, OpenAlex, zbMATH API, arXiv); 619 itens do Crelle de 1992 a 1996 enumerados no Crossref, 59 sem título; `10` de `11` citantes do OpenAlex **não lidos no corpo**; MathSciNet e zbMATH HTML inacessíveis. Ausência parcial, não estabelecida.
- L2: Sárközy 1985 no original não lido (só crédito de `η(1/2)`). L3 (composição sem revisão independente) foi coberta por `RC-T-299` para a cadeia de T-299; a reprodução e as correções de T-301 ainda não têm parecer.
- `δ` e `c` não explícitos; nenhuma taxa. O Teorema 3 é sem constante explícita e não testável em `N ≤ 8·10^15`. A numérica mede convergência lenta (`C − lim ≈ 2e−3` em `10^15`) e não separa `lim` de `lim + O(N^(−1/4))` nessa escala.
- `θ_j` irracional e identidade com `C-091` (`OP-1000`) fora de escopo.
- **Rota LWY não é método alternativo independente** (`resultado.md` §5.1): `T-290` condicional a preprint v1; `T-292` e `T-295` falharam por critério de morte; Ma–Wu, LWY publicado, Vaughan no original e Graham–Kolesnik A.6 não lidos (`OP-985`).
- Autoria: forma e hipótese de Guilherme Farias Lima; crédito externo a Sander (H1\*) e a Sárközy (`η(1/2)`, via Sander).
- **Bloqueantes (condição 2):** `node research/ferramentas/revisao-critica.js bloqueios` (Node v26.7.0) em 2026-11-26: `25 entidade(s) bloqueada(s)`; nenhuma casa com `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`, GNU grep 3.0); controle positivo: `T-155` e `T-160` aparecem na saída. O integrador repete no instante da criação (`claim-nativo.md` §5).

## Proveniência e reprodução

- **Ambiente:** Node v26.7.0; GNU grep 3.0; Windows 11; sem dependências externas; sem rede no programa.
- **Comando:** `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (entradas: nenhuma além do código; determinístico, sem semente; tempo de parede `10,271 s`, informativo; uso de CPU não medido). `estado_execucao: passou`.
- **Digests (sha256, bytes LF, sem CR conferido):** código `ae3dff346218fe19ac3cbbc606b15041d1780328d707c37f4bc175696cdace45` (final; versão medida `5b27d5a4d1f58bd93c5b02b29007f530bd3e4be8ce6dec322f333f45747c0f90`, mesma saída exceto a linha `tempo`, ver `resultado.md` §6); saída `be50d37d833f49cd49f262aa467d093246b79b8950991f85531906b1f9a96232`. Agregado: `node research/tarefas/T-301/outbox/codigo/resumir-saida.js research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt > research/tarefas/T-301/outbox/tabelas/resumo-por-escala.tsv`.
- **Herdados:** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (`RES-T-288` §10); `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js` (código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`, saída `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`, reexecutada por `RC-T-299` e pelo integrador de T-299); `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- **Fontes externas (dados):** Sander, Crelle 430, `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39, `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (conferidos por `sha256sum` em T-299; nesta tarefa o PDF não foi reaberto). Consultas de errata: `resultado.md` §3 (APIs abertas do Crossref, OpenAlex e zbMATH; nenhum paywall contornado).
- `tarefa_id: T-301`; autor de execução `cientista-t301`; parecer de mérito a vir (`RC-T-301`); parecer anterior sobre a cadeia: `RC-T-299`.
