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
atualizado_em: 2026-08-31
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

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Lei linear homogênea `C_k = (k-1)C` (aditividade da decomposição telescópica): **RETRATADA em `R-04`** — red team mediu `beta = 1,38`, depois `k log k`; desvios de até 11,3% em `k=5,6`. Claim retratado não se reutiliza. A conclusão do próprio `01_modelo_ruido_k_central.md` ("o ruído se multiplica de forma linear-aditiva") está **do lado retratado** e não pode ser citada como resultado.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
