---
id: LAB-ECDLP-ORBIT-INVESTIGATION
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: abandonada
origem_legada: legacy/labs_archive/ecdlp_orbit_investigation/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-ECDLP-ORBIT-INVESTIGATION — ecdlp_orbit_investigation

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/ecdlp_orbit_investigation/README.md`, `status_2026_05_22.md` e `exp19_alternative_paths_report.md`, congelados no bundle de `T-034`:

A **soma telescópica `S(M) = soma_k c_k = 2G_y . soma_j 1/(G_x - x(jG))`** em secp256k1 admite avaliação em `O(polylog M)` — ou seja, existe para a SOMA a forma fechada que o PRODUTO já tem (`prod c_k = (2G_y)^M . psi_3 . psi_{M+2} / (psi_2 . psi_{M+3})`, computável em `O(log M)`)?

Essa é a quantidade de que o ECDLP depende, e o legado a mede como barreira: 5 candidatos rejeitados no Exp 18, 5 direções alternativas testadas no Exp 19, e a Barreira 7 registra que `PROD -> SUM` requer `log` em `F_p`, que é o próprio DLP.

## O que este lab NÃO é


- Não é o oráculo de projeção `X mod W` — objeto de `LAB-CAMINHO-B`, refutado lá;
- Não é a Lei do Ressonador CM nem o algoritmo de Schoof — objeto de `LAB-CURVAS-ELIPTICAS-SCHOOF`;
- Não é a dinâmica caótica de slopes como dual de Langlands (Frente E do lab de Langlands): hipótese narrativa, sem critério de morte no legado;
- Não é ataque criptográfico prático a chaves reais: o lab é sobre a **estrutura algébrica**, e as 8 barreiras registradas dizem por que o prático não decorre dela.

## Herança

Lab legado em `legacy/labs_archive/ecdlp_orbit_investigation/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Objeto: S(M) = soma c_k admite avaliacao em O(polylog M), como o produto ja admite? Resolvido em
2026-08-31 (OP-065), conferindo status_2026_05_22.md congelado no bundle de T-034: a tabela de
barreiras rotula a Barreira 7 (PROD->SUM requer log em F_p = DLP) como "Estrutural", nao como
"Demonstrada" -- e nenhum dos dois documentos legados (status_2026_05_22.md,
exp19_alternative_paths_report.md) contem prova formal da barreira, so o argumento
autorreferente (cruzar a barreira resolveria o proprio DLP) e a rejeicao empirica de 5
candidatos no Exp 18/19. Pela hierarquia de evidencia de revisor-critico.md §4 (endossada pelo
revisor em 2026-08-15), barreira declarada nao e demonstracao formal, e 'refutada' afirmaria
mais do que 'estrutural' sustenta. Desfecho: abandonada -- objeto respondido negativamente ao
nivel de evidencia disponivel (nenhuma das 5 rotas alternativas produziu forma fechada), sem
alegar no-go provado.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Cinco direções alternativas para contornar `PROD -> SUM` (Exp 19): (A) doubling `S(2M) = f(S(M), janelas psi)` — sem padrão, o chunk envolve `psi_j` para `j = M+1..2M`, que o ladder pula; (B) chunk sum `F(psi_{a-1}, psi_a, psi_b, psi_{b+1})` — existe em princípio, mas cada tupla de fronteira é única (zero redundância para inferir `F`) e o grau cresce com `b-a`; (C) somas alternativas que telescopam — só as triviais telescopam.

- Procurar rastro da órbita EC na roda primorial: a distribuição nos spokes é **UNIFORME** (`chi^2 = 3,14` contra crítico 14,07 em 5.000 pontos, `W=30`). A inversão de Fermat é mixer perfeito (Barreira 1). O contraste com os primos é o ponto: primos têm estrutura tautológica nos spokes porque são definidos pelo crivo; a órbita não tem nenhuma.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
