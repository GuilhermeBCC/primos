---
id: LAB-GENERALIZACAO-RUIDO-CENTRAL
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: absorvida
origem_legada: legacy/labs/generalizacao_ruido_central/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-23
---

# LAB-GENERALIZACAO-RUIDO-CENTRAL — generalizacao_ruido_central

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md` e `LOG_PESQUISA.md`, congelados no bundle de `T-034`:

A constante de ruído **`C_k`** do multinomial k-central `M_k(n) = (kn)!/(n!)^k`, definida por `ln A_n^{(k)} ~ C_k sqrt(kn)` sobre o bloco ruidoso `p <= sqrt(kn)` — qual a forma fechada de `C_k`, sabendo que `C_2 = 1/2 + eta(1/2) = 1,1048986` é **exata** (`C-091`) e que a lei linear `C_k = (k-1)C` está **RETRATADA** (`R-04`: red team `beta = 1,38`, o correto é `k log k`)?

Os valores empíricos de `N=10.000` (`C_2 ~ 1,21`, `C_3 ~ 2,19`, `C_4 ~ 3,26`, `C_5 ~ 3,96`, `C_6 ~ 4,92`) são ponto de partida, **não** evidência da forma linear: `C_2` medido erra a âncora exata em ~9%.

## O que este lab NÃO é


- Não é a forma fechada de `C_infinito(theta)` do binomial geral `binom(mn, rn)` — objeto de `LAB-P007-LEI-PARABOLICA-R3`, que é **a montante** deste lab pela decomposição telescópica `M_k(n) = prod_{i=1}^{k-1} binom((i+1)n, n)`. **Sobreposição registrada**, não resolvida por este diretor: a conjectura `P-007` foi absorvida por aquele lab, que se declara "sede única da linha". Ver proposta de oportunidade em `research/tarefas/T-034/outbox/propostas.md`;
- Não é a densidade `K`-free multidimensional (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`);
- Não é o bloco liso `B_n` nem o estimador de Chebyshev (`LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`).

## Herança

Lab legado em `legacy/labs/generalizacao_ruido_central/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-1) em 2026-08-14: encerra por 'absorvida' se a resposta vier
inteira da forma fechada de C_infinito(theta) do lab LAB-P007-LEI-PARABOLICA-R3. Resolvido em
2026-08-31 (verificacao de OP-058): C_k E' caso particular estrito, provado pela decomposicao
telescopica ja citada neste lab, M_k(n) = prod_{i=1}^{k-1} binom((i+1)n, n) -- identidade
combinatoria exata (confere por cancelamento direto de fatoriais, nao depende de nenhuma
constante numerica). Tomando ln de ambos os lados, o ruido de M_k e a SOMA dos ruidos dos k-1
termos binom((i+1)n, n), cada um com theta = 1/(i+1) na convencao de LAB-P007-LEI-PARABOLICA-R3.
Igualando as duas assintoticas: C_k * sqrt(kn) ~ soma_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)n), ou
seja C_k = soma_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)/k) -- exatamente a formula ja escrita na
'## Oportunidade' de OP-058. C_k nao e objeto independente: e uma combinacao linear fechada de
valores de C(theta) em theta = 1/2, 1/3, ..., 1/k. Como C(1/2) ja tem ancora exata (C-091) mas
C(theta) geral ainda nao tem forma fechada derivada (LAB-P007-LEI-PARABOLICA-R3 continua aberto,
rota numerica e a lei parabolica ja refutadas la), C_k herda a mesma pendencia -- nao ha trabalho
proprio a fazer aqui que LAB-P007-LEI-PARABOLICA-R3 nao ja precise fazer. Este lab encerra;
generalizacao_ruido_central/01_modelo_ruido_k_central.md fica como historico legado, nao como
objeto vivo.

**Nota datada 2026-11-23 (T-288): a soma telescópica não é `C_k`.** Aplicada pelo `revisor-integrador`
como entregue em `RES-T-288` (seção 7, achado 3; parecer `RC-T-288`, sem bloqueante). O texto acima
não foi reescrito; o desfecho `absorvida` não foi alterado por esta nota, e o defeito está em `OP-983`.

A fórmula `C_k = Σ_{j=2..k} C(1/j) √(j/k)` deste critério **não vale**. Comando:
`node research/tarefas/T-288/outbox/codigo/telescopagem.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt`
(reexecutado pelo integrador, saída idêntica à guardada em `tabelas/telescopagem.saida.txt`). Em
`N ≈ 7,9e15`, com `C(θ)` pela forma candidata: `k = 3`, forma `2,06905`, soma telescópica `1,97730`
(`−4,43 %`), medido `2,07148`; `k = 4`: `−7,21 %`, medido `2,96383`; `k = 6`: `−10,68 %`, medido
`4,62132`; `k = 7`: `−11,88 %`, medido `5,40697`. A identidade `M_k(n) = ∏ binom((i+1)n, n)` é
exata, mas `C(θ)` de `LAB-P007-LEI-PARABOLICA-R3` soma o ruído de `binom(jn, n)` só até
`p ≤ √(jn)`, enquanto o multinomial usa `p ≤ √(kn)`; que os primos em `(√(jn), √(kn)]` expliquem
a diferença é **leitura** do executor, não medida em comando separado. A forma candidata dá
`C_k = (k−1)/2 − ζ(1/2)(√k − 1)` direto e concorda com a medida a `≤ 0,12 %` em `N ≈ 7,9e15`
(`telescopagem.js`, coluna `(c)/(a)−1`; condicional a H1 de `LAB-P007-LEI-PARABOLICA-R3`).
Os valores empíricos de `N = 10.000` listados no `## Objeto` ficam **acima** do valor da forma em
cada `k` (comparação aritmética por `node -e` com a forma: `k = 2..6` dá `1,10490; 2,06905; 2,96035;
3,80510; 4,61677`, contra `1,21; 2,19; 3,26; 3,96; 4,92`), no mesmo sentido do `relLim` positivo em
`N` pequeno na tabela A de `T-288`.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Lei linear homogênea `C_k = (k-1)C` (aditividade da decomposição telescópica): **RETRATADA em `R-04`** — red team mediu `beta = 1,38`, depois `k log k`; desvios de até 11,3% em `k=5,6`. Claim retratado não se reutiliza. A conclusão do próprio `01_modelo_ruido_k_central.md` ("o ruído se multiplica de forma linear-aditiva") está **do lado retratado** e não pode ser citada como resultado.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
