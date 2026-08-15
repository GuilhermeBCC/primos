---
id: LAB-P007-LEI-PARABOLICA-R3
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/p007_lei_parabolica_r3/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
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

Lab legado em `obsidian/labs/p007_lei_parabolica_r3/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) a forma fechada de `C_infinito(theta)` existir e passar no teste fora da amostra com `r > 1` (`theta = 2/5` via `binom(5n,2n)`, `theta = 3/7`) — desfecho `resolvida`, e só então há R3;
(b) se demonstrar que a estatística de carries não produz forma fechada para `theta` geral — desfecho `abandonada`, com o obstáculo escrito.
Gate obrigatório por construção (§44): a palavra "lei" sugere fórmula fechada sobre quantidade aritmética, e **toda** candidata tem de ser avaliada FORA do domínio antes de qualquer promoção — erro semântico é invisível a controle estatístico (`LT-003`, já custou um R3 retratado ao lab `STV`).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Extrapolação assintótica ancorada `C(theta,n) = C_infinito(theta) + a/ln(mn)`: **refutada numericamente** neste lab. A medição robusta de `C(1/2,N)` estabiliza em ~1,14 e **não** converge para 1,1049 entre `N=10^4` e `3.10^6` (erro 2,7-4,4%); a extrapolação é instável (1,115 com 6 escalas, 1,075 com as 3 maiores). Critério pré-registrado `< 0,5%`: **FALHOU**. Escalar para `10^8-10^9` não resolve — a convergência é logarítmica-lenta e o erro ficaria em ~2%.

- A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

- Lei linear homogênea `(k-1)C` para o multinomial: **REFUTADA** (desvios de até 11,3% em `k=5,6`) e retratada em `R-04`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
