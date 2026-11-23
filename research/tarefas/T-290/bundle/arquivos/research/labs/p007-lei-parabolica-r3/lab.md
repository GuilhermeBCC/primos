---
id: LAB-P007-LEI-PARABOLICA-R3
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/p007_lei_parabolica_r3/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-23
---

# LAB-P007-LEI-PARABOLICA-R3 — p007_lei_parabolica_r3

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/p007_lei_parabolica_r3/README.md` (que absorveu a proposta `P-007` e se declara sede única da linha) e `LOG_PESQUISA.md`, congelados no bundle de `T-034`:

**`C_infinito(theta)`**, a constante de ruído de Kummer do binomial geral `binom(mn, rn)` com `theta = r/m`, definida por `ln(bloco ruidoso) = soma_{p<=sqrt(mn)} v_p . ln p ~ C(theta) sqrt(mn)` — existe **forma fechada** de `C_infinito(theta)`, derivada da estatística de carries, que reproduza **exatamente** a âncora `C_infinito(1/2) = 1/2 + eta(1/2) = 1,1048986` (`C-091`) e sobreviva a teste fora da amostra com `r > 1`?

A rota numérica para responder isso está **fechada**: é resultado do próprio lab, não hipótese.

## O que este lab NÃO é


- Não é a rota numérica de extrapolação — **refutada aqui** (passo 1);
- Não é a medição de `C_k` do multinomial k-central — objeto de `LAB-GENERALIZACAO-RUIDO-CENTRAL`, que consome `C(theta)` daqui pela decomposição telescópica. **Sobreposição registrada** e não resolvida por este diretor (ver `research/tarefas/T-034/outbox/propostas.md`);
- Não é a densidade `K`-free multidimensional (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`);
- Não é curadoria nem redação: o legado é explícito em que a linha está travada em **trabalho analítico**, e nenhuma quantidade de ciclo de curadoria a destrava.

## Herança

Lab legado em `legacy/labs/p007_lei_parabolica_r3/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) a forma fechada de `C_infinito(theta)` existir e passar no teste fora da amostra com `r > 1` (`theta = 2/5` via `binom(5n,2n)`, `theta = 3/7`) — desfecho `resolvida`, e só então há R3;
(b) se demonstrar que a estatística de carries não produz forma fechada para `theta` geral — desfecho `abandonada`, com o obstáculo escrito.
Gate obrigatório por construção (§44): a palavra "lei" sugere fórmula fechada sobre quantidade aritmética, e **toda** candidata tem de ser avaliada FORA do domínio antes de qualquer promoção — erro semântico é invisível a controle estatístico (`LT-003`, já custou um R3 retratado ao lab `STV`).

## Resultado intermediário (T-288, OP-981, 2026-11-23)

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-288` (parecer `RC-T-288`,
sem bloqueante). Não altera o critério de encerramento acima.

`T-288` levou pela barra a hipótese de `OP-981` (nota `forma-fechada-ruido-2026-11-23.md`). Estado em `RES-T-288`: o critério (a) **não está cumprido**, porque a forma é **condicional** a uma hipótese explícita H1.

- **Provado** (Teorema A de `RES-T-288`, seção 3): para todo `i ≥ 2` fixo, `Σ_{p≤N^(1/i)} ln p · g(N/p^i) = c_i N^(1/i) + o(N^(1/i))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`; só usa o teorema dos números primos e a fórmula de Mellin de ζ. Em `i = 2` é o termo `−ζ(1/2)(Σ√θ_j − 1)`. A soma das parcelas `i ≥ 3` é `O(N^(1/3) ln N)`. Leitura linha a linha pelo `revisor-critico` (`RC-T-288`), sem comando para a prova em si.
- **Provado** (Proposição B, seção 4.2): a média sobre `n` da parcela `i = 1`, `(1/X) Σ_{X≤n<2X} S_1(mn)/√(mn)`, tende a `(k−1)/2`.
- **Hipótese H1** (aberta): `S_1(N)/√N → (k−1)/2` para cada `N`. Suficiente: `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)` para `a ∈ {θ_j, 1}` (soma exponencial sobre primos em `p ≤ √N`). Profundidade: [LIDO — Apêndice A integral de Du–Lagarias, arXiv 2006.15439] trata a faixa complementar `m > √n` (Granville–Ramaré, Teorema 9', só pelo enunciado citado ali; Ma–Wu, Proposição 3.1, não lido); o resto do corpo foi só varrido por palavra-chave. Isso não estabelece que a literatura não cobre este lado.
- **Numérico** (código independente, `RES-T-288` seção 6): 18 casos, `N` de `1e8` a `7,9e15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`, estas heurísticas), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 1e13` e `≤ 0,05 %` em `N ≈ 7,9e15`. O limiar de 0,3 % é **descritivo**, não pré-registrado: `RES-T-288` o apresenta como pré-registro gravado no cabeçalho do código, mas `ls -l --time-style=full-iso` dá ao código mtime 16:37:23 e à saída 16:28:40, e `git log` só o mostra a partir do commit `e492d781` (16:40:32); a ordem em relação à primeira medição não é verificável (`RC-T-288`, achado 1), e 0,29 % cai a 0,01 ponto do limiar. Isso apoia a forma; não prova H1.
- **Precedência:** a constante não foi achada publicada, em oito consultas de buscador e um corpo lido parcialmente. **Não** é negativo (`RES-T-288` seção 5); `T-291` continua a busca.

A forma continua hipótese do Guilherme Farias Lima até H1 passar pela barra. Próximos passos abertos: `T-289` (H1 em média quadrática), `T-290` (H1 pontual), `T-291` (precedência).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Extrapolação assintótica ancorada `C(theta,n) = C_infinito(theta) + a/ln(mn)`: **refutada numericamente** neste lab. A medição robusta de `C(1/2,N)` estabiliza em ~1,14 e **não** converge para 1,1049 entre `N=10^4` e `3.10^6` (erro 2,7-4,4%); a extrapolação é instável (1,115 com 6 escalas, 1,075 com as 3 maiores). Critério pré-registrado `< 0,5%`: **FALHOU**. Escalar para `10^8-10^9` não resolve — a convergência é logarítmica-lenta e o erro ficaria em ~2%.

- A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

- Lei linear homogênea `(k-1)C` para o multinomial: **REFUTADA** (desvios de até 11,3% em `k=5,6`) e retratada em `R-04`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
