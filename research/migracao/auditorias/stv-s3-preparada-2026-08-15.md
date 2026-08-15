---
id: research.migracao.auditoria.stv-s3-preparada-2026-08-15
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-039
prefixo: STV
lote: sato-s3
fase: preparada
criado_em: 2026-08-15
atualizado_em: 2026-08-15
destino_canonico_pretendido: research/migracao/auditorias/stv-s3-preparada-2026-08-15.md
---

# Auditoria de fidelidade — lote s3 da linhagem STV (T-039, ato 1)

> **Integrado no destino canônico.** Escrito pelo executor na `outbox/` de `T-039` — nenhum
> papel do fluxo escreve em `research/migracao/auditorias/` — e movido para cá por `agente-3`
> (`revisor-integrador`) em 15/ago, no segundo ato, junto do `preparar-linhagem.js aplicar`.
> O corpo abaixo é o entregue, sem alteração: só esta nota de localização foi reescrita.
>
> **Parecer de mérito:** `RC-T-039` (`research/revisoes/`), severidade `maior`, **não
> bloqueante**, emitida por `agente-2`. Ela reconferiu os 8 critérios contra a origem viva e
> os deu por conferidos — inclusive o critério 4, cuja qualificação o executor recusou
> assinar: medida contra o escopo escrito em `bundle/instrucoes.md:103-106` (`em cabecalho
> nas primeiras 80 linhas`), a afirmação da montagem é verdadeira e o critério confere
> inteiro. O achado `maior` da revisão é contra `OP-082`, não contra esta entrega, e o
> reparo cabe a quem tem autoridade sobre a fila de oportunidades.
>
> **Reverificação do integrador**, independente da entrega e da revisão: 70/70 corpos
> `verbatim` contra a origem viva em `obsidian/`, 70/70 digests SHA-256 recomputados e
> conferidos, 70/70 front matter com apenas os 6 campos permitidos (zero campo
> epistemológico), conjunto de origens idêntico às 70 linhas `migrar=sim` de
> `sato-s3.jsonl` (zero sobra, zero falta), zero colisão de destino em
> `research/linhagens/stv/`. A fase integrada é `preparada`: o legado segue autoritativo,
> nada foi promovido e nenhum claim foi tocado.

## 1. O que foi auditado

Os **70** documentos `migrar=sim` do lote `sato-s3.jsonl`, preparados para a fase
`preparada` em `research/tarefas/T-039/outbox/linhagens/stv/`, contra as copias congeladas
do bundle em `bundle/arquivos/` e contra a origem **viva** em `obsidian/`.

O lote **nao tem `talvez`**: 70 linhas, 70 `sim`, 0 `talvez`, 0 `nao`.

## 2. A cadeia de digest, conferida ponta a ponta

Quatro representacoes do mesmo digest existem neste ato, e nenhuma delas confere a si mesma.
Comparei as quatro, aos pares:

| # | comparacao | resultado |
|--:|---|---|
| 1 | tabela `LEG-STV-S3-01..70` do `manifesto-montagem.md` x copias congeladas em `bundle/arquivos/` | **70/70 identicas** |
| 2 | tabela `LEG-STV-S3-01..70` x origem **viva** em `obsidian/` | **70/70 identicas** — nenhuma deriva desde a montagem de 15/ago 04:10 |
| 3 | digest citado no cabecalho de cada preparado (16 hex + elisao) x copia congelada | **70/70 conferem no prefixo** |
| 4 | digest integral (64 hex) de `outbox/propriedade-pendente.md` x copia congelada | **70/70 identicas** |

A lista de trabalho foi conferida antes de rodar a ferramenta:

    sha256(research/migracao/inventario-bruto/sato-s3.jsonl)
      = 4a416602afd8df183938bcf96f7d880e42629c78983be118838064a05db7875e
      46322 bytes | 70 linhas | 70 `sim` | 0 fora de obsidian/labs/sato_tate_vertical_cliques/

Bate com o valor pre-registrado nas instrucoes do bundle. A checagem OP-048 (populacao
unica) passa: as 70 origens vem todas do mesmo lab.

Soma dos 70 corpos legados: **199.304 bytes** — o mesmo numero que a montagem registrou.

## 3. Os 8 criterios de aceitacao

| # | criterio | medido |
|--:|---|---|
| 1 | 70 preparados, IDs exatamente os 70 da allowlist, sem renumeracao | **confere** — conjunto identico, zero sobra, zero falta; nenhum ID historico renumerado (os basenames nao casam `B-`/`N-`/`P-`/`exp-`, entao os IDs vem do slug, com truncamento deterministico em 50 chars) |
| 2 | corpo verbatim (`dest.endsWith(orig)`) contra as copias congeladas | **70/70** |
| 3 | digest SHA-256 da origem registrado e conferido | **70/70**, em quatro representacoes — 2 |
| 4 | 185 declaracoes, nem perdidas nem promovidas; o zero de `decomposicao_nucleos_x_par_grande_red_team` declarado como verdade conferida | **185 confere**, e 1 arquivo com zero confere — **mas a qualificacao "verdade conferida" NAO confere**, e eu nao a assino: ver 5 |
| 5 | nenhum campo epistemologico atribuido | **confere** — o front matter dos 70 tem exatamente `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`, e nada mais |
| 6 | nada fora da `outbox/`, nada em `obsidian/` | **confere** — 7 |
| 7 | auditoria de fidelidade com destino canonico declarado | este documento |
| 8 | `resultado.md` declara medido, nao medido e limite | `outbox/resultado.md` |

## 4. R-13 e as outras 12 retratacoes

**Varredura por termo exato sobre os 70 corpos legados**, em ASCII e em Unicode, com 38
termos cobrindo as **13** retratacoes de `RETRACTIONS.md` — nao so `R-13`. A extensao as 13
e aplicacao direta de `OP-074`: resultado negativo e propriedade da lista de termos, e uma
lista montada so a partir de `R-13` nao pode falsear as outras doze.

Termos de `R-13`: `c5(Gamma)`, `c_5(Gamma)`, `c₅(Γ)`, `c5(Γ)`, `O256`, `O_256`, `O₂₅₆`,
`O11`, `O_11`, `O₁₁`, `14712`, `43560`, `3p^5`, `3p⁵`, `315p^3`, `315p³`, `0_rep0x0_sz1`,
`T[0]`, `c7`, `c₇`. Das outras doze: `Selberg`, `Duplication`, `Weil`, `Cramer`, `Cramér`,
`GUE`, `disp_min`, `0.3921`, `θ_S1`, `theta_S1`, `0.363`, `5.38M`, `3.62M`,
`delta_selecao`, `ln ln X`, `H·T`, `C_k = O(k)`, `a_p/√p`.

**36 dos 38 termos: zero ocorrencias.** Dois batem, e os dois sao colisao de notacao:

- **`O11` — 4 arquivos**, exatamente os 4 que a montagem pre-registrou
  (`refino_orbitas_risco_complemento_v1_beta`, `refino_orbitas_triangulo_bordas_v1_beta`,
  `refino_l0_assinaturas_21_31_v1_beta`, `refino_assinatura_32_v1_beta`). E **rotulo de
  orbita em tabela de enumeracao** — `O11 tamanho 3, rep 495, formula 1=-12, u=-6` —, nao o
  polinomio agregado `O₁₁` da identidade retratada. Confirmacao independente: `O256`,
  `c5(Gamma)`, `14712` e `43560` tem **zero** ocorrencias em todo o lote, entao os quatro nao
  podem estar montando a identidade;
- **`Selberg` — 1 arquivo**, `prova_local_r5_r4_red_team.md`, linhas 99 e 120:
  *"Vandermonde/Selberg finita"* e *"Selberg finita com todos os expoentes `1/2`"*. E a
  integral/identidade **finita** de Selberg; `R-11` retratou a **Selberg Duplication**,
  identidade de Fourier na formula explicita de Weil. Objetos distintos, e `Weil` e
  `Duplication` tem zero ocorrencias no lote. **Nao estava pre-registrado pela montagem** —
  apareceu por causa da extensao as 13, e e o segundo achado do mesmo tipo (`T-038` achou a
  colisao `Selberg` em `auditoria_split_irred_selberg_j_v1`).

**Nenhum dos 70 documentos usa ou depende da identidade retratada por R-13.**

**O limite desta varredura, e ele e real:** ela e **lexical**. Exclui citacao e reuso de
simbolo; **nao** exclui, sozinha, dependencia conceitual escrita em vocabulario disjunto. O
criterio da tarefa diz *"cite ou dependa"* — a primeira metade foi medida por varredura, a
segunda por leitura do objeto de cada documento, que e evidencia mais fraca e eu a declaro
como tal.

## 5. O criterio 4 nao confere inteiro — e o defeito e da montagem, nao da entrega

O numero confere: **185 declaracoes**, e **1** arquivo com zero, que e
`decomposicao_nucleos_x_par_grande_red_team.md`, exatamente como pre-medido.

A **qualificacao** nao confere. O bundle chamou esse zero de *"verdade conferida"* e o
criterio 4 obriga o executor a declara-lo assim. Fui conferir, e a origem declara rigor —
em prosa, nas linhas 44-45 de um arquivo de 47 linhas:

    O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
    forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem

O preparado correspondente afirma *"o original declara: nada sobre status ou rigor"*. **A
negacao e falsa.** O corte de 80 linhas de `transcrever()` nao explica — o arquivo inteiro
cabe nele. O que explica e o vocabulario de rotulos, que e o defeito ja aberto **`OP-080`**.

Registrei **`OP-082`** (`papel_alvo: montador-contexto`, classe `conclusao-alem-da-amostra`)
para o que `OP-080` **nao** cobre: a montagem converteu uma varredura de cabecalho em
predicado sobre o arquivo inteiro e gravou isso num **criterio de aceitacao vinculante** —
de modo que o executor que cumprisse o criterio ao pe da letra assinaria a afirmacao falsa,
e a revisao veria as duas metades casando. `OP-080` conserta a ferramenta; `OP-082` e sobre
o encadeamento montagem -> criterio.

**Nao bloqueia a entrega.** O corpo dos 70 e verbatim e o digest confere; o defeito esta no
bloco de citacao, nao na transcricao. E e conservador na direcao certa: o preparado **nega**
um rigor que a origem afirma — nao promove nada.

## 6. OP-075: 33 declaracoes saem cortadas, em 23 dos 70

Medido com o proprio `PADROES_CABECALHO` da ferramenta: dos **132** cabecalhos casados nas
primeiras 80 linhas das 70 origens, **33** tem o valor num paragrafo de **mais de uma linha
fisica**, e `transcrever()` leva so a primeira, **sem marca de elisao**. Afeta **23 dos 70**
preparados.

`T-038` mediu zero casos; este lote e o primeiro em que a classe se manifesta em volume, e o
corte muda leitura. Os casos que mais importam:

| origem | rotulo | transcrito | perdido |
|---|---|---|---|
| `mapa_complemento_512_masks_v2_beta` | `## Nivel de Rigor` | *"R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente"* | *"provados e auditados."* |
| `mapa_complemento_512_masks_v2_beta` | `## Status` | *"Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o"* | *"saldo complementar permanece diagnostico."* |
| `metrica_nao_t5_anomalia_mod7_v1` | `## Status` | *"Decisao de red team: nenhuma metrica nao-`T5` admissivel foi fixada nesta"* | *"sessao."* |

O primeiro e o que mais custa: o que some e **"provados e auditados"**, a qualificacao que
limita o `R3`. O fragmento truncado le-se como frase completa e **mais forte** que o
original. Nenhuma conferencia por digest ou por `endsWith` pega isto, porque o corpo abaixo
do cabecalho esta intacto.

`OP-075` **ja esta aberta e nao a reabri** — esta e medicao nova sobre ela.

## 7. O que nao foi tocado

- **`obsidian/`**: intocado. Nenhuma escrita, em nenhum caminho;
- **`research/linhagens/`**, **`research/migracao/propriedade.md`**,
  **`research/migracao/auditorias/`**: intocados. A ferramenta confirma na saida —
  *"propriedade.md NAO foi tocado"*;
- **o ato 2 (`aplicar`)**: nao executado. E do `revisor-integrador`, e e ele quem reverifica
  a procedencia contra o legado antes de mover;
- `--aceitar-multi-populacao`: **nao** passado, e a lista nao precisou.

Confirmado por `git status --porcelain`: as unicas mudancas na arvore estao dentro de
`research/tarefas/T-039/` (e os registros de fila que `oportunidades.js` cria por contrato).

## 8. Tabela documento a documento

Colunas: `#`, ID preparado, origem legada (basename), tipo declarado pela linha, bytes da
origem, digest (prefixo), verbatim, digest confere, declaracoes transcritas, declaracoes
cortadas por `OP-075`.

| # | preparado | origem | tipo | bytes | sha256 | verbatim | digest | decl | cortadas |
|--:|---|---|---|--:|---|:-:|:-:|--:|--:|
| 01 | `STV-normalizacao-c5-red-team` | `normalizacao_c5_red_team.md` | avaliacao.red_team | 2130 | `1c4dc4f84bf36056…` | sim | sim | 2 | — |
| 02 | `STV-metrica-mod7-t5-residual` | `metrica_mod7_t5_residual.md` | investigacao.pre_registro | 1753 | `3a83acb23b40d40c…` | sim | sim | 2 | — |
| 03 | `STV-anomalia-mod7-red-team` | `anomalia_mod7_red_team.md` | avaliacao.red_team | 4975 | `ab8f0bafdd93f98f…` | sim | sim | 1 | — |
| 04 | `STV-red-team-cadeia-sumv-qp-j` | `red_team_cadeia_sumV_Qp_J.md` | avaliacao.red_team | 4751 | `c7f26d78b7a10db6…` | sim | sim | 2 | — |
| 05 | `STV-normalizacao-s512-c3-gamma-red-team` | `normalizacao_s512_c3_gamma_red_team.md` | avaliacao.red_team | 2949 | `4bf87b67ccad5234…` | sim | sim | 2 | — |
| 06 | `STV-gamma-srg-red-team` | `gamma_srg_red_team.md` | avaliacao.red_team | 2624 | `42faf0923e114d85…` | sim | sim | 3 | — |
| 07 | `STV-cancelamentos-residuais-t5-linear-red-team` | `cancelamentos_residuais_t5_linear_red_team.md` | avaliacao.red_team | 2227 | `3a5843e1e734aef6…` | sim | sim | 3 | — |
| 08 | `STV-identidades-residuais-srg-red-team` | `identidades_residuais_srg_red_team.md` | avaliacao.red_team | 2555 | `a0d472cf18562ec8…` | sim | sim | 2 | — |
| 09 | `STV-prova-local-r5-r4-red-team` | `prova_local_r5_r4_red_team.md` | avaliacao.red_team | 2313 | `320aabb8bf634c15…` | sim | sim | 2 | — |
| 10 | `STV-prova-r5-r4-legendre-red-team` | `prova_r5_r4_legendre_red_team.md` | avaliacao.red_team | 2910 | `1cab8239b12b072e…` | sim | sim | 3 | — |
| 11 | `STV-orbitas-s3-uv-par-grande-red-team` | `orbitas_s3_uv_par_grande_red_team.md` | avaliacao.red_team | 1956 | `409236b0b18c4777…` | sim | sim | 2 | — |
| 12 | `STV-orbitas-anharmonicas-uv-par-grande-red-team` | `orbitas_anharmonicas_uv_par_grande_red_team.md` | avaliacao.red_team | 1763 | `7c093b41d01cffe9…` | sim | sim | 2 | — |
| 13 | `STV-decomposicao-nucleos-x-par-grande-red-team` | `decomposicao_nucleos_x_par_grande_red_team.md` | avaliacao.red_team | 784 | `b6f8d5f93c200a63…` | sim | sim | 0 | — |
| 14 | `STV-prova-somas-duplas-kernel-x-red-team` | `prova_somas_duplas_kernel_x_red_team.md` | avaliacao.red_team | 2766 | `ee7513cb85ab683b…` | sim | sim | 2 | — |
| 15 | `STV-metrica-nao-t5-anomalia-mod7-v1` | `metrica_nao_t5_anomalia_mod7_v1.md` | avaliacao.red_team | 2907 | `546593bf826f56af…` | sim | sim | 3 | 1 |
| 16 | `STV-mapa-complemento-512-masks-v1-beta` | `mapa_complemento_512_masks_v1_beta.md` | formal.derivacao | 2891 | `37ad801c8ac56b01…` | sim | sim | 3 | — |
| 17 | `STV-mapa-complemento-512-masks-v2-beta` | `mapa_complemento_512_masks_v2_beta.md` | formal.derivacao | 3468 | `80ed43f5b53a296c…` | sim | sim | 3 | 2 |
| 18 | `STV-mapa-complemento-512-masks-v3-beta` | `mapa_complemento_512_masks_v3_beta.md` | formal.derivacao | 2930 | `b88e1f07bf259872…` | sim | sim | 3 | 2 |
| 19 | `STV-mapa-complemento-512-masks-v4-beta` | `mapa_complemento_512_masks_v4_beta.md` | formal.derivacao | 2862 | `a72a357be1276fd7…` | sim | sim | 3 | 2 |
| 20 | `STV-mapa-complemento-512-masks-v5-beta` | `mapa_complemento_512_masks_v5_beta.md` | formal.derivacao | 2906 | `0c056914ba8394f9…` | sim | sim | 3 | 2 |
| 21 | `STV-mapa-complemento-512-masks-v6-beta` | `mapa_complemento_512_masks_v6_beta.md` | formal.derivacao | 3130 | `055a8c7dedd49064…` | sim | sim | 3 | 2 |
| 22 | `STV-mapa-complemento-512-masks-v7-beta` | `mapa_complemento_512_masks_v7_beta.md` | formal.derivacao | 3274 | `badb91113823da16…` | sim | sim | 3 | 2 |
| 23 | `STV-mapa-complemento-512-masks-v8-beta` | `mapa_complemento_512_masks_v8_beta.md` | formal.derivacao | 3328 | `aea31251c47f0fca…` | sim | sim | 3 | 2 |
| 24 | `STV-mapa-complemento-512-masks-v9-beta` | `mapa_complemento_512_masks_v9_beta.md` | formal.derivacao | 3369 | `fa21b1955aced36b…` | sim | sim | 3 | 2 |
| 25 | `STV-mapa-complemento-512-masks-v10-beta` | `mapa_complemento_512_masks_v10_beta.md` | formal.derivacao | 3359 | `fc1dc820b022f02e…` | sim | sim | 3 | 2 |
| 26 | `STV-mapa-complemento-512-masks-v11-beta` | `mapa_complemento_512_masks_v11_beta.md` | formal.derivacao | 3319 | `3c841ecc6d2be8dc…` | sim | sim | 3 | 2 |
| 27 | `STV-mapa-complemento-512-masks-v12-beta` | `mapa_complemento_512_masks_v12_beta.md` | formal.derivacao | 2190 | `856f6e7908c4ca8d…` | sim | sim | 3 | 1 |
| 28 | `STV-mapa-complemento-512-masks-final-v1` | `mapa_complemento_512_masks_final_v1.md` | formal.derivacao | 2333 | `f954dc8eb3edd37e…` | sim | sim | 3 | — |
| 29 | `STV-mapa-rrrrr-vs-k5-v1-beta` | `mapa_rrrrr_vs_k5_v1_beta.md` | sintese.nota_tecnica | 3244 | `e055722ab124dba2…` | sim | sim | 2 | — |
| 30 | `STV-mapa-estratos-nao-globais-s1-309-v1` | `mapa_estratos_nao_globais_s1_309_v1.md` | estudo.relatorio | 2628 | `8a6e6d33f0b25418…` | sim | sim | 3 | — |
| 31 | `STV-refino-orbitas-risco-complemento-v1-beta` | `refino_orbitas_risco_complemento_v1_beta.md` | formal.derivacao | 4147 | `9f5ade38d95c5483…` | sim | sim | 3 | — |
| 32 | `STV-refino-orbitas-triangulo-bordas-v1-beta` | `refino_orbitas_triangulo_bordas_v1_beta.md` | formal.derivacao | 3448 | `0775e97b8c7be439…` | sim | sim | 3 | — |
| 33 | `STV-refino-l0-assinaturas-21-31-v1-beta` | `refino_l0_assinaturas_21_31_v1_beta.md` | formal.derivacao | 5559 | `9b3ee804b6d778e8…` | sim | sim | 3 | — |
| 34 | `STV-refino-l0-assinatura-41-v1-beta` | `refino_l0_assinatura_41_v1_beta.md` | formal.derivacao | 4253 | `86bef74cbbdfb228…` | sim | sim | 3 | 1 |
| 35 | `STV-refino-assinatura-32-v1-beta` | `refino_assinatura_32_v1_beta.md` | formal.derivacao | 4174 | `d396c5157d8f8fd0…` | sim | sim | 3 | 1 |
| 36 | `STV-refino-assinatura-22-v1-beta` | `refino_assinatura_22_v1_beta.md` | formal.derivacao | 4109 | `b4ea1854bfad75ec…` | sim | sim | 3 | 1 |
| 37 | `STV-refino-assinatura-30-v1-beta` | `refino_assinatura_30_v1_beta.md` | formal.derivacao | 3392 | `9a2977d4f37b0729…` | sim | sim | 3 | 1 |
| 38 | `STV-refino-assinatura-11-v1-beta` | `refino_assinatura_11_v1_beta.md` | formal.derivacao | 2986 | `e6258b3447fb8a39…` | sim | sim | 3 | 1 |
| 39 | `STV-refino-assinatura-12-v1-beta` | `refino_assinatura_12_v1_beta.md` | formal.derivacao | 2796 | `f005234a65da01d1…` | sim | sim | 3 | 1 |
| 40 | `STV-refino-assinatura-51-v1-beta` | `refino_assinatura_51_v1_beta.md` | formal.derivacao | 3610 | `0da2cb391b477b61…` | sim | sim | 3 | 1 |
| 41 | `STV-refino-bordas-puras-20-40-v1-beta` | `refino_bordas_puras_20_40_v1_beta.md` | formal.derivacao | 3435 | `360857e51a9d26ed…` | sim | sim | 3 | 1 |
| 42 | `STV-refino-extremos-10-50-v1-beta` | `refino_extremos_10_50_v1_beta.md` | formal.derivacao | 2907 | `0a1372a2a6ba6160…` | sim | sim | 3 | 1 |
| 43 | `STV-refino-saldo-v12-11-masks-v1-beta` | `refino_saldo_v12_11_masks_v1_beta.md` | formal.derivacao | 2577 | `1e11f2bf5870e7cd…` | sim | sim | 3 | 1 |
| 44 | `STV-formulas-quadraticas-ancoradas-c4-gamma-v1` | `formulas_quadraticas_ancoradas_c4_gamma_v1.md` | formal.derivacao | 3603 | `af86c7b4ec4c244f…` | sim | sim | 2 | — |
| 45 | `STV-formulas-quadraticas-internas-c4-gamma-v1` | `formulas_quadraticas_internas_c4_gamma_v1.md` | formal.derivacao | 4300 | `05794a267aafa44d…` | sim | sim | 2 | — |
| 46 | `STV-formulas-cubicas-tamanho48-c4-gamma-v1` | `formulas_cubicas_tamanho48_c4_gamma_v1.md` | formal.derivacao | 3461 | `40dacfba21c02030…` | sim | sim | 2 | — |
| 47 | `STV-formulas-cubicas-tamanho12-c4-gamma-v1` | `formulas_cubicas_tamanho12_c4_gamma_v1.md` | formal.derivacao | 2584 | `3b38608ab00cb4b6…` | sim | sim | 2 | — |
| 48 | `STV-formulas-cubicas-tamanho24-c4-gamma-v1` | `formulas_cubicas_tamanho24_c4_gamma_v1.md` | formal.derivacao | 3437 | `f07e3cb6d02f3ce5…` | sim | sim | 2 | — |
| 49 | `STV-formulas-quarticas-tamanho24-c4-gamma-v1` | `formulas_quarticas_tamanho24_c4_gamma_v1.md` | formal.derivacao | 2093 | `5789eb6a1b950e29…` | sim | sim | 3 | — |
| 50 | `STV-formulas-quarticas-tamanho48-c4-gamma-v1` | `formulas_quarticas_tamanho48_c4_gamma_v1.md` | formal.derivacao | 2433 | `18c59c1e35471969…` | sim | sim | 3 | — |
| 51 | `STV-formulas-quarticas-tamanho12-c4-gamma-v1` | `formulas_quarticas_tamanho12_c4_gamma_v1.md` | formal.derivacao | 2108 | `2805acccef847155…` | sim | sim | 3 | — |
| 52 | `STV-formulas-quinticas-tamanho24-c4-gamma-v1` | `formulas_quinticas_tamanho24_c4_gamma_v1.md` | formal.derivacao | 1969 | `68ee450efebadf30…` | sim | sim | 3 | — |
| 53 | `STV-formulas-quinticas-tamanho12-c4-gamma-v1` | `formulas_quinticas_tamanho12_c4_gamma_v1.md` | formal.derivacao | 1478 | `e57ea1e956e15adc…` | sim | sim | 3 | — |
| 54 | `STV-subtotal-cubico-fechado-c4-gamma-v1` | `subtotal_cubico_fechado_c4_gamma_v1.md` | formal.derivacao | 2406 | `46a2a6d98f258251…` | sim | sim | 2 | 1 |
| 55 | `STV-subtotal-quartico-48-24-c4-gamma-v1` | `subtotal_quartico_48_24_c4_gamma_v1.md` | formal.derivacao | 2064 | `1a6f4c6c6e9439b8…` | sim | sim | 3 | — |
| 56 | `STV-subtotal-quintico-tamanho48-c4-gamma-v1` | `subtotal_quintico_tamanho48_c4_gamma_v1.md` | formal.derivacao | 1904 | `c189e55858fa4e9c…` | sim | sim | 3 | — |
| 57 | `STV-subtotal-quintico-48-24-c4-gamma-v1` | `subtotal_quintico_48_24_c4_gamma_v1.md` | formal.derivacao | 1743 | `74a1eaf1152e924a…` | sim | sim | 3 | — |
| 58 | `STV-subtotal-quintico-48-24-12-c4-gamma-v1` | `subtotal_quintico_48_24_12_c4_gamma_v1.md` | formal.derivacao | 1878 | `462c5508ecbe812b…` | sim | sim | 3 | — |
| 59 | `STV-subtotal-sextico-tamanho48-c4-gamma-v1` | `subtotal_sextico_tamanho48_c4_gamma_v1.md` | formal.derivacao | 2116 | `1c397430cfeadbfa…` | sim | sim | 3 | — |
| 60 | `STV-subtotal-sextico-tamanho24-c4-gamma-v1` | `subtotal_sextico_tamanho24_c4_gamma_v1.md` | formal.derivacao | 2118 | `6fe9386b23fcade6…` | sim | sim | 3 | — |
| 61 | `STV-subtotal-sextico-48-24-c4-gamma-v1` | `subtotal_sextico_48_24_c4_gamma_v1.md` | formal.derivacao | 1896 | `8217f47a05715a8c…` | sim | sim | 3 | — |
| 62 | `STV-subtotal-sextico-48-24-12-c4-gamma-v1` | `subtotal_sextico_48_24_12_c4_gamma_v1.md` | formal.derivacao | 1772 | `4d63bd4bb2dc7104…` | sim | sim | 3 | — |
| 63 | `STV-classificacao-classes-suporte-t5-linear-v1-beta` | `classificacao_classes_suporte_t5_linear_v1_beta.md` | formal.derivacao | 2911 | `e073d46b88d78ce5…` | sim | sim | 2 | — |
| 64 | `STV-classificacao-quadratica-c4-gamma-v1` | `classificacao_quadratica_c4_gamma_v1.md` | formal.derivacao | 2943 | `78370d056f4380ca…` | sim | sim | 2 | — |
| 65 | `STV-classificacao-cubica-c4-gamma-v1` | `classificacao_cubica_c4_gamma_v1.md` | formal.derivacao | 2333 | `bc53914597575cd6…` | sim | sim | 2 | — |
| 66 | `STV-classificacao-quartica-c4-gamma-v1` | `classificacao_quartica_c4_gamma_v1.md` | formal.derivacao | 3312 | `4bba288f484ae443…` | sim | sim | 3 | — |
| 67 | `STV-classificacao-quintica-c4-gamma-v1` | `classificacao_quintica_c4_gamma_v1.md` | formal.derivacao | 2630 | `a5216999b1d7a2ab…` | sim | sim | 3 | — |
| 68 | `STV-classificacao-sextica-c4-gamma-v1` | `classificacao_sextica_c4_gamma_v1.md` | formal.derivacao | 2546 | `e3ff569c540ed590…` | sim | sim | 3 | — |
| 69 | `STV-classificacao-setima-c4-gamma-v1` | `classificacao_setima_c4_gamma_v1.md` | formal.derivacao | 2709 | `3d6c27255fc27c80…` | sim | sim | 3 | — |
| 70 | `STV-classificacao-excecoes-agregados-e7-v1` | `classificacao_excecoes_agregados_e7_v1.md` | formal.derivacao | 2570 | `24b5fa76f92ac41d…` | sim | sim | 2 | — |

**Totais:** 70 documentos | 199.304 bytes | verbatim **70/70** | digest **70/70** |
declaracoes **185** | cortadas por `OP-075` **33**, em 23 arquivos.

## 9. Para quem reconferir

O que vale medir de novo, sem confiar nesta auditoria: os 70 sha256 contra a origem **viva**
(nao contra as copias congeladas), o `endsWith` dos 70, e a contagem de 185 declaracoes. O
ponto que pode mudar leitura e o de 5 — se o zero de
`decomposicao_nucleos_x_par_grande_red_team` contar como **criterio 4 reprovado** e nao como
achado registrado a parte, o criterio 4 falha e a entrega vai a parecer com uma reprovacao.
Deixo a leitura para o parecer de merito em vez de decidi-la a meu favor.
