# Scheduler de Pesquisa - Sato-Tate Vertical & Cliques

Autor intelectual da frente: Guilherme Farias Lima.

Status: gerenciamento operacional da pesquisa.

Data de inicio: 2026-06-06.

Regra de escopo: todos os artefatos deste scheduler devem permanecer em `obsidian/labs/sato_tate_vertical_cliques/`, salvo autorizacao explicita.

Fusao 2026-07-19: o lab `c6_paley_modular` foi absorvido como subarvore
`exploratorio_c6/`. Ela **nao** e governada por este scheduler: e material
exploratorio R1-R2 preservado como esta, com retratacoes proprias. Tarefas
deste scheduler que consumirem dados de la devem declarar isso explicitamente
e revalidar sob o protocolo R0-R4. Ver `README.md` e
`teorias/preparacao_c6_w3_bloqueada.md`.

## Objetivo do scheduler

Gerenciar a pesquisa para maximizar extracao de informacao da relacao proposta entre:

- contagens de cliques em grafos de Paley `P_p`;
- momentos verticais de tracos de Frobenius da familia de Legendre;
- somas de caracteres, funcoes hipergeometricas finitas e formas modulares;
- anomalias residuais, em especial a hipotese mod 7.

Este arquivo nao valida claims. Ele controla fila, prioridade, bloqueios, criterios de rigor e proximas entregas.

## Regras de operacao

1. Uma tarefa so entra em `R1+` se tiver hipotese testavel, predicao e criterio de morte.
2. Nenhuma tarefa gera documento final antes de validacao minima e red team.
3. Toda tarefa que produzir resultado tecnico deve atualizar `LOG.md`.
4. Toda formula nova deve ter um caminho de validacao: prova, computacao exata, benchmark ou contraexemplo.
5. Toda comparacao estatistica deve incluir controles do protocolo: shuffle, jitter ou sensibilidade de bins quando aplicavel.
6. Toda alegacao de originalidade deve ser comparada com `referencias/INDEX.md` e fichamentos futuros.

## Estados das tarefas

| Estado | Significado | Saida exigida |
| --- | --- | --- |
| `BACKLOG` | Tarefa identificada, ainda sem execucao | Hipotese ou motivo claro |
| `READY` | Pode iniciar sem nova informacao externa | Entrada, metodo e criterio de sucesso |
| `WIP` | Em execucao | Atualizacao curta no LOG se durar mais de uma sessao |
| `BLOCKED` | Bloqueada por referencia, ferramenta, dado ou decisao | Motivo e proximo desbloqueio |
| `REVIEW` | Resultado precisa de checagem/red team | Perguntas de red team respondidas |
| `DONE` | Entrega concluida sem pendencia imediata | Arquivo, status e limitacao |
| `PIVOT` | Caminho deve mudar | Razao e novo caminho |

## Prioridades

| Prioridade | Uso |
| --- | --- |
| `P0` | Necessario para nao repetir erro ou validar base da frente |
| `P1` | Desbloqueia derivacoes centrais |
| `P2` | Aumenta cobertura, robustez ou estado da arte |
| `P3` | Exploratorio ou especulativo |

## Trilhas paralelas

### T1 - Estado da arte e precedencia

Objetivo: fichar literatura e separar o que ja e conhecido do que e hipotese interna.

Saidas:

- `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`
- lista de formulas conhecidas para `K_3`, `K_4`, generalized Paley e Peisert
- lista de referencias primarias pendentes

Gate de conclusao: cada PDF baixado deve ter definicoes, formulas aplicaveis, normalizacoes e relacao com a frente.

### T2 - Validacao combinatoria pequena

Objetivo: reproduzir contagens diretas de cliques e formulas por character sums para `p == 1 mod 4`.

Saidas:

- `validacoes/validacao_c3_c4_character_sums.py`
- `resultados/validacao_c3_c4_character_sums.txt`

Gate de conclusao: pelo menos 5 primos pequenos com diferenca exata zero por dois caminhos.

### T3 - Ponte Legendre-Frobenius

Objetivo: derivar e validar a igualdade entre somas de cliques e momentos verticais/torcidos.

Saidas:

- `teorias/ponte_legendre_cliques_v1_beta.md`
- `validacoes/validacao_momentos_legendre_c5.py`
- `resultados/validacao_momentos_legendre_c5.txt`

Gate de conclusao: `c_5` ou subexpressao equivalente validada em 5 primos por contagem direta e por tracos `a_v`.

### T4 - Residuo modular e `W_3(p)`

Objetivo: isolar o residuo de `c_6`, comparar com `3F2`/formas modulares e evitar match numerico espurio.

Saidas:

- `teorias/residuo_w3_c6_v1_beta.md`
- `validacoes/validacao_residuo_w3_c6.py`
- `resultados/residuo_w3_c6.csv`

Gate de conclusao: normalizacao explicita, comparacao em multiplos primos, e controle contra constantes escolhidas por proximidade.

### T5 - Red Team da anomalia mod 7

Objetivo: testar se os primos desviantes refletem estrutura aritmetica real ou artefato estatistico/congruencial.

Saidas:

- `red_team/anomalia_mod7_red_team.md`
- `validacoes/red_team_mod7_controles.py`
- `resultados/red_team_mod7_controles.txt`

Gate de conclusao: controles por classes aleatorias, congruencias alternativas e multiplas faixas.

### T6 - Compressao por orbitas hipergeometricas

Objetivo: aplicar a abordagem de orbitas de McCarthy-Springfield para reduzir somas redundantes.

Saidas:

- `teorias/orbitas_3f2_c6_v1_beta.md`
- `validacoes/validacao_orbitas_3f2.py`

Gate de conclusao: reducao reproduzivel do numero de termos sem alterar o valor das somas.

## Sprint inicial

### Sprint 0 - 2026-06-06 a 2026-06-09

| ID | Trilha | Prioridade | Estado | Tarefa | Entrega |
| --- | --- | --- | --- | --- | --- |
| S0-01 | T1 | P0 | DONE | Fichar Dawsey-McCarthy 2020 com foco em `K_3`, `K_4`, `3F2`, normalizacao de caracteres e caso `k=2` | `referencias/FICHAMENTO_ESTADO_DA_ARTE.md` |
| S0-02 | T1 | P0 | DONE | Fichar McCarthy-Springfield 2024 com foco em orbitas e reducao de termos | `referencias/FICHAMENTO_ESTADO_DA_ARTE.md` |
| S0-03 | T2 | P0 | DONE | Criar subpastas `validacoes/` e `resultados/` e validar contagem direta de `c_3`, `c_4` para primos pequenos | `validacoes/validacao_c3_c4_character_sums.py` + `resultados/validacao_c3_c4_character_sums.txt` |
| S0-04 | T2 | P0 | DONE | Implementar formula independente de `K_4(P_p)` a partir da literatura | `validacoes/validacao_c3_c4_character_expansion.py` + `resultados/validacao_c3_c4_character_expansion.txt` |
| S0-05 | T3 | P1 | DONE | Escrever derivacao beta de `a_v` e momentos verticais | `teorias/ponte_legendre_cliques_v1_beta.md` |
| S0-06 | T5 | P1 | DONE | Formalizar hipotese mod 7 com criterio de morte | `red_team/anomalia_mod7_red_team.md` |

### Sprint 1 - 2026-06-10 a 2026-06-16

| ID | Trilha | Prioridade | Estado | Tarefa | Entrega |
| --- | --- | --- | --- | --- | --- |
| S1-01 | T2 | P0 | DONE | Expandir validacao para `c_5` por contagem direta e formula intermediaria | `validacoes/validacao_momentos_legendre_c5.py` + `resultados/validacao_momentos_legendre_c5.txt` |
| S1-02 | T3 | P1 | DONE | Comparar `sum chi(v) a_v^2` com termo de `c_5` | `status_global: PASSOU` em `validacao_momentos_legendre_c5.txt` |
| S1-03 | T1 | P1 | REVIEW | Localizar referencias historicas primarias e precedencia para `c_5/T_5` | `referencias/PRECEDENCIA_C5_T5.md`; Parnami 1982 e Katre-Rajwade 1985/1987 baixados/renderizados; sem precedente direto na leitura visual minima |
| S1-04 | T6 | P2 | DONE | Construir mapa de indices/orbitas `3F2` para `k=2..8` | `teorias/orbitas_3f2_mapa_v1_beta.md` + `resultados/validacao_orbitas_3f2.txt` |
| S1-05 | T3 | P1 | DONE | Formalizar `c_3(Gamma)` como soma de indicadores quadraticos/ciclotomicos e validar contra `T_5` | `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md` + `resultados/validacao_c3_gamma_ciclotomica.txt` |
| S1-06 | T3 | P1 | DONE | Expandir numericamente os 512 monomios da soma de indicadores de `c_3(Gamma)` | `validacoes/analise_expansao_c3_gamma_monomios.py` + `resultados/analise_expansao_c3_gamma_monomios.txt` |
| S1-07 | T3 | P1 | DONE | Ajustar grupos dos 512 monomios contra `p,u,T5` e localizar assinaturas que carregam `T5` | `validacoes/analise_grupos_monomios_vs_t5.py` + `resultados/analise_grupos_monomios_vs_t5.txt` |
| S1-08 | T3 | P1 | DONE | Validar diretamente o bloco candidato `S_T5 = 15T5 - 42u - 84` | `validacoes/validacao_bloco_t5_assinaturas.py` + `resultados/validacao_bloco_t5_assinaturas.txt` |
| S1-09 | T3 | P1 | DONE | Localizar os 15 monomios individuais que carregam `T5` | `validacoes/analise_monomios_individuais_vs_t5.py` + `resultados/analise_monomios_individuais_vs_t5.txt` |
| S1-10 | T3 | P1 | DONE | Agrupar os 15 monomios `T5` por orbitas de `S_3` em `x,y,z` | `validacoes/analise_orbitas_15_monomios_t5.py` + `resultados/analise_orbitas_15_monomios_t5.txt` |
| S1-11 | T3 | P1 | DONE | Separar o suporte `T5` puro das 4 orbitas e a correcao sem `T5` das tres assinaturas | `validacoes/analise_orbitas_t5_vs_formula.py` + `resultados/analise_orbitas_t5_vs_formula.txt` |
| S1-12 | T3 | P1 | DONE | Listar e agrupar os 21 monomios corretivos sem `T5` por orbitas de `S_3` | `validacoes/analise_orbitas_21_corretivos.py` + `resultados/analise_orbitas_21_corretivos.txt` |
| S1-13 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 3 e isolar o papel das restricoes `chi^2` | `validacoes/validacao_reparam_orbita_corretiva_3.py` + `resultados/validacao_reparam_orbita_corretiva_3.txt` |
| S1-14 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 4 por `y=xv` e separar parte linear em `a_v` da borda | `validacoes/validacao_reparam_orbita_corretiva_4.py` + `resultados/validacao_reparam_orbita_corretiva_4.txt` |
| S1-15 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 5 como transladada da orbita 4 | `validacoes/validacao_reparam_orbita_corretiva_5.py` + `resultados/validacao_reparam_orbita_corretiva_5.txt` |
| S1-16 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 1 por `y=xv,z=xt` e separar parte linear em `a_{1/v}` da borda | `validacoes/validacao_reparam_orbita_corretiva_1.py` + `resultados/validacao_reparam_orbita_corretiva_1.txt` |
| S1-17 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 2 e comparar com a decomposicao da orbita 1 | `validacoes/validacao_reparam_orbita_corretiva_2.py` + `resultados/validacao_reparam_orbita_corretiva_2.txt` |
| S1-18 | T3 | P1 | DONE | Consolidar nota de prova beta das 5 orbitas corretivas e identidades auxiliares pendentes | `teorias/prova_beta_orbitas_corretivas_c3_gamma.md` |
| S1-19 | T3 | P1 | DONE | Validar e isolar a identidade auxiliar `J=2u` como momento linear torcido de Legendre | `teorias/prova_beta_j_2u.md` + `validacoes/validacao_identidade_j_2u.py` + `resultados/validacao_identidade_j_2u.txt` |
| S1-20 | T1/T3 | P1 | DONE | Transcrever seletivamente Katre-Rajwade 1987 para ancorar `u` em Jacobsthal de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` |
| S1-21 | T3 | P1 | DONE | Comparar `J=2u` com `Phi_2(a;p^2)` em classes de ordem 4 de `F_{p^2}` | `validacoes/validacao_j_vs_phi2_p2.py` + `resultados/validacao_j_vs_phi2_p2.txt` |
| S1-22 | T3 | P1 | DONE | Isolar a combinacao de soma de Jacobi quartica que reproduz `J=2u` | `validacoes/validacao_j_quartic_jacobi.py` + `resultados/validacao_j_quartic_jacobi.txt` + `teorias/prova_beta_j_2u.md` |
| S1-23 | T3 | P1 | DONE | Separar a ponte quartica global `J=S4+conj(S4)` e refutar o caminho linha-a-linha | `validacoes/validacao_ponte_quartica_global_j.py` + `resultados/validacao_ponte_quartica_global_j.txt` + `teorias/prova_beta_j_2u.md` |
| S1-24 | T3 | P1 | DONE | Red team dos caminhos locais para a ponte global: fibra, diagonal e involucao `x -> 1-x` | `validacoes/validacao_red_team_ponte_global_j.py` + `resultados/validacao_red_team_ponte_global_j.txt` |
| S1-25 | T3 | P1 | DONE | Validar a rota Fourier-Gauss para reescrever `J` como soma global `G(chi)^-1 sum chi(t)H(t)H(-t)` | `validacoes/validacao_rota_fourier_ponte_j.py` + `resultados/validacao_rota_fourier_ponte_j.txt` |
| S1-26 | T3 | P1 | DONE | Reduzir `H(t)` por transformada multiplicativa e colapsar a soma em `t` para uma soma unidimensional em caracteres | `validacoes/validacao_reducao_multiplicativa_Ht.py` + `resultados/validacao_reducao_multiplicativa_Ht.txt` |
| S1-27 | T3 | P1 | DONE | Red team da hipotese de suporte esparso quartico na soma unidimensional em `A` | `validacoes/validacao_red_team_soma_A_nao_esparsa.py` + `resultados/validacao_red_team_soma_A_nao_esparsa.txt` |
| S1-28 | T3 | P1 | DONE | Validar a involucao natural `A -> chi A^{-1}` na soma unidimensional e seu limite | `validacoes/validacao_involucao_soma_A.py` + `resultados/validacao_involucao_soma_A.txt` |
| S1-29 | T3 | P1 | DONE | Validar que o grupo gerado por conjugacao `A -> A^{-1}` e involucao `A -> chi A^{-1}` torna as orbitas reais | `validacoes/validacao_grupo_conjugacao_soma_A.py` + `resultados/validacao_grupo_conjugacao_soma_A.txt` |
| S1-30 | T3 | P1 | DONE | Medir o perfil dos valores reais por orbita e refutar formulas apenas por tamanho/excepcionais | `validacoes/validacao_perfil_valores_orbitas_A.py` + `resultados/validacao_perfil_valores_orbitas_A.txt` |
| S1-31 | T3 | P1 | DONE | Validar conjugacao termo a termo `T(A^{-1})=conjugado(T(A))` e reduzir orbitas genericas a `4Re(T(A))` | `validacoes/validacao_conjugacao_termos_A.py` + `resultados/validacao_conjugacao_termos_A.txt` |
| S1-32 | T3 | P1 | DONE | Reduzir `Re(T(A))` a traco real de unidade de fase `U(A)=T(A)/|T(A)|` e refutar raiz da unidade simples | `validacoes/validacao_unidade_fase_ReTA.py` + `resultados/validacao_unidade_fase_ReTA.txt` |
| S1-33 | T3 | P1 | DONE | Decompor `U(A)` como produto normalizado de fases de Gauss/Jacobi | `validacoes/validacao_decomposicao_fase_UA.py` + `resultados/validacao_decomposicao_fase_UA.txt` |
| S1-34 | T3 | P1 | DONE | Simplificar `U(A)` para uma expressao apenas em somas de Gauss usando `J(C,D)=G(C)G(D)/G(CD)` | `validacoes/validacao_simplificacao_UA_por_gauss.py` + `resultados/validacao_simplificacao_UA_por_gauss.txt` |
| S1-35 | T3 | P1 | DONE | Reduzir `U(A)` por reflexao de Gauss ao cubo do par misto `M(A)=gamma(A^{-1})gamma(chi A)` e red-teamar Hasse-Davenport direto | `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py` + `resultados/validacao_reflexao_gauss_mixed_pair_UA.txt` |
| S1-36 | T3 | P1 | DONE | Medir orbitas do par misto e refutar formulas por tamanho, ordem de `A`, ordem de `A^2` ou classe quartica isolada | `validacoes/validacao_orbitas_par_misto_MA.py` + `resultados/validacao_orbitas_par_misto_MA.txt` |
| S1-37 | T3 | P1 | DONE | Parametrizar a soma orbital de `V(A)` como cosseno da fase mista cubica e red-teamar fases isoladas | `validacoes/validacao_parametrizacao_trig_orbital_VA.py` + `resultados/validacao_parametrizacao_trig_orbital_VA.txt` |
| S1-38 | T3 | P1 | DONE | Validar a decomposicao global `J=T(1)+T(chi)+p^(3/2)/(p-1)gamma(chi)sum V(A)` e a parte excepcional `-2/(p-1)` | `validacoes/validacao_momento_cubico_global_VA.py` + `resultados/validacao_momento_cubico_global_VA.txt` |
| S1-39 | T3 | P1 | DONE | Isolar e validar o sublema excepcional `T(1)=T(chi)=-1/(p-1)` por fatores `G(1)`, `J(chi,chi)` e `J(1,chi)` | `validacoes/validacao_sublema_excepcionais_T1_Tchi.py` + `resultados/validacao_sublema_excepcionais_T1_Tchi.txt` |
| S1-40 | T3 | P1 | DONE | Expandir `sum_A V(A)` por ortogonalidade multiplicativa e obter a restricao `x1x2x3=-y1y2y3` | `validacoes/validacao_expansao_ortogonal_sumVA.py` + `resultados/validacao_expansao_ortogonal_sumVA.txt` |
| S1-41 | T3 | P1 | DONE | Reduzir a soma restrita `x1x2x3=-y1y2y3` por `y_i=-x_i t_i` para uma soma torica dupla de Legendre | `validacoes/validacao_reducao_torica_sumVA.py` + `resultados/validacao_reducao_torica_sumVA.txt` |
| S1-42 | T3 | P1 | DONE | Identificar a soma torica `Q(p)` como soma afim `sum chi(a(1-a)b(1-b)(ab-1))` e como momento torcido de Legendre `-sum chi(v(v-1))a_v=2u` | `validacoes/validacao_Qp_superficie_legendre.py` + `resultados/validacao_Qp_superficie_legendre.txt` |
| S1-43 | T3 | P1 | DONE | Red team formal da cadeia `sum_A V(A) -> Q(p) -> J(p)`, auditando sinais, dominios e termos excepcionais | `red_team/red_team_cadeia_sumV_Qp_J.md` |
| S1-44 | T3/T1 | P1 | DONE | Validar a normalizacao quartica `J(rho,rho)=A+Bi`, `A^2+B^2=p`, `A == -1 mod 4`, e registrar limite de OCR historico | `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py` + `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt` |
| S1-45 | T3 | P1 | DONE | Redigir a prova formal beta de `J(p)=2u` a partir de `J=2Re(J(rho,rho)^2)` e da normalizacao `A == -1 mod 4` | `teorias/prova_formal_beta_j_2u_v1.md` |
| S1-46 | T3 | P1 | REVIEW | Isolar o sublema global como avaliacao Selberg/Dixon finita `S(chi,chi,chi)=J(rho,rho)^2+J(rho^-1,rho^-1)^2` e validar a forma candidata | `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md` + `validacoes/validacao_sublema_selberg_dixon_j.py` + `resultados/validacao_sublema_selberg_dixon_j.txt` |
| S1-47 | T1/T3 | P1 | DONE | Red-teamar se a Selberg sum total de Evans/Patterson prova diretamente o lema global de `J` | `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md` + `validacoes/red_team_selberg_split_vs_full.py` + `resultados/red_team_selberg_split_vs_full.txt` |
| S1-48 | T3 | P1 | DONE | Provar condicionalmente a passagem Selberg total -> locus split -> `J=2Re(Jrho^2)` e validar a decomposicao split/irredutivel | `teorias/prova_beta_split_selberg_j_v1.md` superada; elo promovido a R3 em S1-63 |
| S1-49 | T3 | P1 | REVIEW | Reduzir a Selberg total a soma explicita `sum_AB chi(AB)rho^-1((B-A-1)^2-4A)` e validar contra `J(rho^-1,rho^-1)^2` | `teorias/prova_beta_avaliacao_total_selberg_j_v1.md` + `validacoes/validacao_reducao_total_selberg_por_ab.py` + `resultados/validacao_reducao_total_selberg_por_ab.txt` |
| S1-50 | T3 | P1 | REVIEW | Reduzir a soma `A,B` por fibras de discriminante e red-teamar se `N_D` depende apenas de `chi(D)` | `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md` + `validacoes/validacao_fibras_discriminante_selberg_ab.py` + `resultados/validacao_fibras_discriminante_selberg_ab.txt` |
| S1-51 | T3 | P1 | REVIEW | Avaliar `N_D=sum_u chi((u^2-D)((u+2)^2-D))` como traco de Legendre torcido e validar a soma transformada contra `J(rho^-1,rho^-1)^2` | `teorias/prova_beta_ND_legendre_v1.md` + `validacoes/validacao_ND_legendre_transform.py` + `resultados/validacao_ND_legendre_transform.txt` |
| S1-52 | T3 | P1 | REVIEW | Expandir a identidade transformada e isolar o sublema Dixon/Jacobi `U=B(-1)(J(B,B)^2+1)` | `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md` + `validacoes/validacao_identidade_transformada_dixon_jacobi.py` + `resultados/validacao_identidade_transformada_dixon_jacobi.txt` |
| S1-53 | T3 | P1 | REVIEW | Reparametrizar o sublema `U` como soma Appell `sum_xy B(x)chi(1-x)B(y)chi(1-y)B(1-xy)` | `teorias/prova_beta_reparam_appell_sublema_U_v1.md` + `validacoes/validacao_reparam_appell_sublema_U.py` + `resultados/validacao_reparam_appell_sublema_U.txt` |
| S1-54 | T3/T1 | P1 | REVIEW | Identificar a soma Appell como momento ponderado de `2F1(rho,rho^-1;rho)` de Greene usando Fuselier 2007 | `teorias/prova_beta_appell_para_greene_2f1_v1.md` + `validacoes/validacao_appell_para_greene_2f1.py` + `resultados/validacao_appell_para_greene_2f1.txt` |
| S1-55 | T3/T1 | P1 | PIVOT | Interpretacao v1 `U=p^2 3F2(chi,chi,chi;epsilon,B|1)` invalidada: (3.6) foi transcrita com `C*bar(E)` em vez de `bar(C)*E` | Artefatos v1 preservados com aviso; nao reutilizar os quintuplos v1 |
| S1-56 | T3/T1 | P1 | PIVOT | Auditoria de Greene 4.37 executada sobre o quintuplo v1 incorreto | A transcricao de 4.37 permanece valida; a conclusao orbital nao se aplica ao `U` corrigido |
| S1-57 | T3/T1 | P1 | DONE | Corrigir (3.6), identificar `U=p^2 3F2(chi,chi,epsilon;epsilon,B|1)` e provar por Greene (3.8), (3.18), 4.9 e Jacobi | `teorias/prova_3f2_sublema_U_v2.md` + validacao v2 em 15 primos |
| S1-58 | T3/T1 | P1 | DONE | Auditar independentemente o `3F2` pela Definicao 3.10 no anel ciclotomico, sem usar (3.6), (3.8) ou 4.9 | `teorias/auditoria_independente_definicao_3_10_U_v1.md` + `validacoes/auditoria_definicao_3_10_U.py` + `resultados/auditoria_definicao_3_10_U.txt`; 8/8 primos, quatro controles exatos por escala |
| S1-59 | T3 | P1 | DONE | Auditar termo a termo `Se=-1+B(-1)U` e combinar com o sublema R3 | `teorias/prova_identidade_transformada_para_U_v1.md` + `validacoes/auditoria_identidade_transformada_para_U.py` + `resultados/auditoria_identidade_transformada_para_U.txt`; zero falhas por `lambda` em 15 primos |
| S1-60 | T3 | P1 | DONE | Provar `N_D -> Se` por decomposicao quadratica, 2-isogenia e transformacoes de Legendre, com singulares separados | `teorias/prova_ND_para_identidade_transformada_v1.md` + `validacoes/auditoria_ND_para_identidade_transformada.py` + `resultados/auditoria_ND_para_identidade_transformada.txt`; zero falhas por `D` em 13 primos |
| S1-61 | T3 | P1 | DONE | Auditar exaustivamente a bijecao `(A,B)<->(D,u)` e a preservacao de `chi(AB)` | `teorias/prova_fibras_discriminante_AB_v1.md` + `validacoes/auditoria_fibras_discriminante_AB.py` + `resultados/auditoria_fibras_discriminante_AB.txt`; todos os `p^2` pares em 13 primos |
| S1-62 | T3 | P1 | DONE | Auditar ponto a ponto a reducao da soma de Selberg total para a soma em coordenadas `(A,B)`, incluindo `D=0` | `teorias/prova_selberg_total_para_AB_v1.md` + auditoria exaustiva em todos os `p^2` pares para 14 primos; zero falhas |
| S1-63 | T3 | P1 | DONE | Auditar e promover a R3 a passagem split/irredutivel `J_ordered = 2 Se_split = 2 Re(Se_full)`, com cobertura 2:1 fibra a fibra e imaginaridade termo a termo do locus irredutivel | `teorias/prova_split_irred_selberg_j_v1.md` + `teorias/auditoria_split_irred_selberg_j_v1.md` + `validacoes/auditoria_split_irred_selberg_j.py` + `resultados/auditoria_split_irred_selberg_j.txt`; 21/21 primos, zero falhas |
| S1-64 | T3 | P1 | DONE | Consolidar a composicao ponta a ponta `J(p)=2u` pelos seis elos R3 e provar internamente o lema de paridade `Jrho == chi(2) mod 2Z[i]` | `teorias/prova_composicao_j_2u_v1.md` + `validacoes/validacao_composicao_j_2u_end_to_end.py` + `resultados/validacao_composicao_j_2u_end_to_end.txt`; 44/44 primos `p<500`; `J=2u` promovida a R3 |
| S1-65 | T3 | P1 | DONE | Fechar as identidades auxiliares das 5 orbitas corretivas: Lema 0 (soma quadratica), momentos lineares `sum a_v=-2`, `sum chi(v)a_v=-2`, `sum chi(v(v-1))a_v=-2u`, bordas `-2`, e involucao afim `orbita_2=orbita_1` | `teorias/prova_momentos_lineares_av_v1.md` + `validacoes/auditoria_momentos_lineares_av.py` + `resultados/auditoria_momentos_lineares_av.txt`; Lema 0 exaustivo em 6 primos, lemas em 20 primos, involucao termo a termo em 5 primos |
| S1-66 | T3 | P1 | DONE | Orbitas do bloco `15T5` sob o grupo afim `G = S3 x {id, t->1-t}`: colapso 4->3 orbitas; descoberta de que CADA monomio vale `T5(p)`; prova formal para as orbitas G1/G2 (9 monomios) via desacoplamento `(sum f)^2 - sum f^2` e twist `a_{1/v}=chi(v)a_v` | `teorias/prova_monomios_t5_g1_g2_v1.md` + `validacoes/validacao_grupo_afim_15_monomios_t5.py` + `validacoes/auditoria_monomios_t5_g1_g2.py` + resultados; 15/15=T5 numerico em 8 primos; 9/15 provados |
| S1-67 | T3 | P1 | DONE | Provar a orbita G3 do bloco `T5` por soma quartica e fibracao de cross-ratio, fechando os 6 monomios restantes e o bloco `15T5` | `teorias/prova_monomios_t5_g3_v1.md` + `validacoes/auditoria_monomios_t5_g3.py` + `resultados/auditoria_monomios_t5_g3.txt`; 11/11 primos, todos os pares `(y,z)`, fibras e soma tripla direta; bloco `15T5` fechado em R3 |
| S1-68 | T3 | P1 | DONE | Formalizar a contabilidade das 21 orbitas corretivas sem `T5`, preservando as bordas `chi(f)^2` e promovendo `soma_21_corretivos = -84 - 42u` a R3 | `teorias/prova_orbitas_corretivas_21_v1.md` + `validacoes/auditoria_contabilidade_21_corretivos.py` + `resultados/auditoria_contabilidade_21_corretivos.txt`; 11/11 primos, orbitas S3, decomposicoes e soma direta dos masks |
| S1-69 | T3 | P1 | DONE | Consolidar a prova `S_T5 = 15T5 - 42u - 84` nas 36 masks centrais das assinaturas `(4,3)`, `(5,2)`, `(6,2)` | `teorias/prova_ST5_36_monomios_v1.md` + `validacoes/auditoria_ST5_36_monomios.py` + `resultados/auditoria_ST5_36_monomios.txt`; 15/15 primos, particao 15+21, subtotais e soma direta agregada |
| S1-70 | T3 | P1 | DONE | Mapear o complemento das 512 masks por assinatura e maquina candidata, verificando ausencia de `T5` fora das 36 masks centrais | `teorias/mapa_complemento_512_masks_v1_beta.md` + `validacoes/mapa_maquinas_complemento_512.py` + `resultados/mapa_maquinas_complemento_512.txt`; 476 masks complementares, zero `T5` fora do bloco central, 52 masks de maior risco priorizadas |
| S1-71 | T3 | P1 | DONE | Refinar por orbitas `S_3` as 52 masks de maior risco no complemento, confirmando formulas por orbita e ausencia de `T5` | `teorias/refino_orbitas_risco_complemento_v1_beta.md` + `validacoes/refino_orbitas_risco_complemento.py` + `resultados/refino_orbitas_risco_complemento.txt`; 12 orbitas, zero ajustes falhos, zero orbitas com `T5`; alvo formal minimo: mask 511 = `2u(p-4)` |
| S1-72 | T3 | P1 | DONE | Provar a orbita unica `(6,3)`/mask `511` por soma quartica em `z` e fibras de cross-ratio, promovendo `S_511=2u(p-4)` a R3 | `teorias/prova_mask511_completa_v1.md` + `validacoes/auditoria_mask511_completa.py` + `resultados/auditoria_mask511_completa.txt`; 14/14 primos, soma direta, identidade quartica ponto a ponto, fibras e decomposicao final |
| S1-73 | T3 | P1 | DONE | Provar as duas orbitas `(5,3)` reps `479` e `495` no dominio restrito `D`, separando soma completa e borda nao selecionada | `teorias/prova_orbitas_5_3_479_495_v1.md` + `validacoes/auditoria_orbitas_5_3_479_495.py` + `resultados/auditoria_orbitas_5_3_479_495.txt`; 14/14 primos, reps `-4-2u`, orbitas `-12-6u`, involucao 479->495 sem falhas |
| S1-74 | T3 | P1 | DONE | Provar o bloco `p-7` das orbitas `(4,2)`: O01, O02, O05, O06 e O07 | `teorias/prova_orbitas_4_2_bloco_p7_v1.md` + `validacoes/auditoria_orbitas_4_2_bloco_p7.py` + `resultados/auditoria_orbitas_4_2_bloco_p7.txt`; 14/14 primos, reps-base com componentes `[-2,-2,p-3]`, orbitas `6p-42` ou `3p-21` |
| S1-75 | T3 | P1 | DONE | Provar as orbitas `(4,2)` polinomiais restantes O03 e O09 por componentes bidimensionais | `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md` + `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py` + `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`; 14/14 primos, O03=`12p-48`, O09=`9p-27` |
| S1-76 | T3 | P1 | DONE | Provar as orbitas `(4,2)` restantes com termo `u`: O04/O08 | `teorias/prova_orbitas_4_2_u_restantes_v1.md` + `validacoes/auditoria_orbitas_4_2_u_restantes.py` + `resultados/auditoria_orbitas_4_2_u_restantes.txt`; 14/14 primos, reps `[-2,-2u,-2]`, orbitas `-24-12u` |
| S1-77 | T3 | P1 | DONE | Consolidar as 12 orbitas de maior risco `((4,2),(5,3),(6,3))` em uma prova agregada R3 | `teorias/prova_agregada_12_orbitas_risco_v1.md` + `validacoes/auditoria_agregada_12_orbitas_risco.py` + `resultados/auditoria_agregada_12_orbitas_risco.txt`; 52 masks unicas, soma `45p-315+2up-44u`, 14/14 primos |
| S1-78 | T3 | P1 | DONE | Refinar por orbitas `S_3` a classe `triangulo_de_diferencas_com_bordas` | `teorias/refino_orbitas_triangulo_bordas_v1_beta.md` + `validacoes/refino_orbitas_triangulo_bordas.py` + `resultados/refino_orbitas_triangulo_bordas.txt`; 42 masks, 13 orbitas, zero ajustes falhos, zero `T5` |
| S1-79 | T3 | P1 | DONE | Provar as orbitas unitarias do refino `triangulo_de_diferencas_com_bordas`: O01, O10 e O13 | `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py` + `resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`; 14/14 primos, reps `448=-6`, `469=490=2u(p-4)` |
| S1-80 | T3 | P1 | DONE | Provar as quatro orbitas `-12-6u` do refino `triangulo_de_diferencas_com_bordas`: O05, O08, O11 e O12 | `teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py` + `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`; 14/14 primos, reps `453/458/470/474=-4-2u`, orbitas `-12-6u` |
| S1-81 | T3 | P1 | DONE | Provar as seis orbitas polinomiais restantes do refino `triangulo_de_diferencas_com_bordas`: O02/O03/O04 e O06/O07/O09 | `teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py` + `resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`; 14/14 primos, reps `449/450/451=2p-8`, reps `454/455/459=p-7`, orbitas `6p-24` e `6p-42` |
| S1-82 | T3 | P1 | DONE | Consolidar as 13 orbitas da classe `triangulo_de_diferencas_com_bordas` em prova agregada R3 | `teorias/prova_agregada_triangulo_bordas_v1.md` + `validacoes/auditoria_agregada_triangulo_bordas.py` + `resultados/auditoria_agregada_triangulo_bordas.txt`; 42 masks unicos, soma `36p-252+4u(p-10)`, 14/14 primos |
| S1-83 | T3 | P1 | DONE | Atualizar o mapa complementar dos 512 masks incorporando os blocos R3 central, risco 52 e triangulo com bordas | `teorias/mapa_complemento_512_masks_v2_beta.md` + `validacoes/auditoria_mapa_complemento_512_v2.py` + `resultados/auditoria_mapa_complemento_512_v2.txt`; 130 masks R3 unicos, saldo 382, soma direta `15T5+81p-651+6up-126u`, 14/14 primos |
| S1-84 | T3 | P1 | DONE | Refinar por orbitas `S_3` o bloco L0 nas assinaturas `(2,1)` e `(3,1)` | `teorias/refino_l0_assinaturas_21_31_v1_beta.md` + `validacoes/refino_l0_assinaturas_21_31.py` + `resultados/refino_l0_assinaturas_21_31.txt`; 105 masks, 21 orbitas, zero ajustes falhos, zero `T5`; O03 isolada como anomalia estrutural `-6p^2+42p-72` |

## Fila atual priorizada

1. Provar as tres orbitas constantes do refino L0 `(2,1)/(3,1)`: O12 rep `90`, O16 rep `101`, O19 rep `112`, todas com formula `-18`.
2. Localizar fonte primaria Evans-Pulham-Sheehan 1981 e conferir se a ponte soma-dupla `J_ordered=2Re(Jrho^2)` e lema interno de la (rodada de precedencia 2026-07-18: valor `2u` e leitura modular 16.3.c.a ja sao conhecidos; ver `referencias/PRECEDENCIA_C5_T5.md`).
3. Transcrever Props 1 & 2 de Katre-Rajwade 1987 (PNGs ja renderizados) para ancorar a normalizacao quartica; OCR de Carlitz 1956 e Parnami 1982 segue pendente para precedencia de `c_3(Gamma)/T_5`. Buscar "K5 Paley graph" e "pairwise square differences" externamente.
4. Definir uma metrica nao-`T_5` se a anomalia mod 7 ainda for usada como motivacao.
5. Mapear qualquer formula futura de `c_6/W_3` para indices exatamente no formato `X_k` antes de aplicar orbitas.
6. Desbloquear `c_6/W_3` apenas depois dos gates em `teorias/preparacao_c6_w3_bloqueada.md`.

### GATE DE TAUTOLOGIA (obrigatorio para todo o trabalho de c_6/W_3 em `exploratorio_c6/`)

> Adicionado em 2026-07-20 apos recuperar a retratacao do c_7 (P-016/R-13). AGENTS.md §44.

Antes de QUALQUER regressao/LLL/busca orbital que pretenda identificar invariante
modular em `c_6/W_3/c_7`:

1. Rodar `validacoes/detector_tautologia_polinomial.js` sobre os candidatos; qualquer
   campo com residuo polinomial < 1e-9 e **tautologico** (poly puro em `p`, sem conteudo
   aritmetico) e deve ser **excluido** — foi assim que a formula falsa do c_7 nasceu.
2. Pre-filtro herdado e validado (re-derivado do `exp16_wht5_results.json` cru, 2026-07-20):
   das **12208 orbitas, 1062 sao poly puro em `p` (excluir), 11146 tem conteudo aritmetico**.
   (O rotulo gravado no dado, `orbitsFittingPoly=513`, usa classificacao diferente — usar 1062.)
3. Auditar qualquer formula candidata por contagem bruta com
   `exploratorio_c6/codigo/c7_independent_audit.py` (template 8 camadas, recuperado do c_7)
   e avalia-la em `p` NAO-primo. Se valer para composto/negativo/zero, e identidade formal — R0.
4. Verificacao ja feita (positiva): o dataset `W_3` (34 primos) passou no detector — `u`, `T5`,
   `I1..I3` sao aritmeticos, 0 tautologicos (`validacoes/auditoria_tautologia_c6_resultado.md`).
   Isso descarta a classe de erro do c_7; NAO valida `W_3(p)`.

## Checklist por sessao

Antes de iniciar:

- Verificar `SCHEDULER_PESQUISA.md`.
- Verificar `LOG.md`.
- Verificar se a tarefa esta `READY` ou justificar execucao.
- Declarar nivel de rigor esperado.

Durante:

- Manter artefatos dentro do lab.
- Separar hipotese, evidencia e conclusao.
- Registrar anomalias em vez de suaviza-las.

Antes de concluir:

- Atualizar estado da tarefa.
- Atualizar `LOG.md` se houve pesquisa tecnica.
- Listar arquivos criados/alterados.
- Registrar limitacao e proximo passo.

## Bloqueios conhecidos

| Bloqueio | Impacto | Desbloqueio |
| --- | --- | --- |
| `STATE.md` e `CLAIMS.md` globais ausentes | Nao ha auditoria contra registry de claims/retratacoes | Tratar README como hipotese interna e nao promover claims |
| Referencias historicas primarias ausentes | Risco de atribuir novidade a resultado conhecido | Localizar PDFs ou metadados verificaveis |
| Busca local por `K_5/c_3(Gamma)/T_5` sem precedente direto | Aumenta confianca negativa apenas no corpus local, nao na literatura total | Exige OCR completo de Carlitz e busca externa em cyclotomic numbers/quadratic residue patterns |
| Parnami-Agrawal-Rajwade 1982 sem OCR pesquisavel | Precedente primario forte para `A_ij`/Jacobi sums, mas leitura visual minima nao basta para auditoria completa | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Katre-Rajwade 1985/1987 sem OCR pesquisavel | Precedentes primarios fortes para problema ciclotomico, ordem 4/Jacobsthal e ordem 5, mas leitura visual minima nao basta para equivalencia com `c_3(Gamma)` | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Falta validacao `c_3/c_4` local | Resolvido para contagem direta, formulas fechadas e expansao por caracteres em 9 primos | Proximo: usar como baseline para `c_6` |
| Normalizacao `c_5` no README difere da incidencia | Red team R1 concluiu que `/20` falha na normalizacao nao orientada; `/40` passou | Nao editar README sem autorizacao |
| Carlitz 1956 sem OCR pesquisavel | Leitura visual minima nao achou precedente direto, mas a auditoria ainda nao e completa | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Anomalia mod 7 na camada `T_5` | Red team R1 falhou: efeito mod 7 nao superou shuffle | Nao usar `T_5` como evidencia positiva; definir outra metrica se necessario |
| Orbitas `3F2` ainda sem valores hipergeometricos | Infraestrutura reproduz a tabela de orbitas para `k=2..8`, mas nao avalia `3F2` nem prova modularidade | Usar apenas como compressao quando houver termos internos mapeados para `X_k` |
| Possivel confusao entre `clique number` e numero de `k`-cliques | Pode misturar problemas distintos | Marcar explicitamente `omega(P_p)` vs `K_k(P_p)` nos fichamentos |

## Metricas de progresso

| Metrica | Alvo minimo |
| --- | --- |
| PDFs fichados | 10 |
| Formulas extraidas com normalizacao | 5 |
| Validacoes exatas pequenas | 61 atingidas: `K_3/K_4` por formula fechada, `K_3/K_4` por expansao de caracteres, `c_5/T_5`, normalizacao `c_5`, orbitas `3F2`, `c_3(Gamma)` por indicadores ciclotomicos, expansao numerica dos 512 monomios, ajuste por grupos contra `p,u,T5`, validacao direta do bloco candidato `T5`, localizacao dos 15 monomios individuais, orbitas `S_3` dos 15 monomios, separacao `15T5` versus `-42u-84`, orbitas dos 21 corretivos, reparametrizacoes das 5 orbitas corretivas, comparacao `J` vs `Phi_2` em `F_{p^2}`, reducao quartica `J = 2 Re(J(rho,rho)^2)`, normalizacao quartica `J(rho,rho)=A+Bi` com `A == -1 mod 4`, ponte global `J=S4+conj(S4)`, red team de caminhos locais, rota Fourier-Gauss para `J`, reducao multiplicativa de `H(t)`, red team de suporte nao esparso na soma em `A`, involucao `A -> chi A^{-1}`, grupo conjugacao+involucao com orbitas reais, perfil dos valores orbitais, conjugacao termo a termo, unidade de fase para `Re(T(A))`, decomposicao de `U(A)` em fases Gauss/Jacobi, simplificacao de `U(A)` para razao/produto de Gauss sums, reducao por reflexao ao par misto `M(A)`, analise orbital/red team de invariantes rasos para `V(A)`, parametrizacao trigonometrica da soma orbital por `arg M(A)`, decomposicao global como momento cubico com excepcionais `-2/(p-1)`, sublema excepcional `T(1)=T(chi)=-1/(p-1)`, expansao ortogonal de `sum_A V(A)`, reducao torica dupla da soma restrita, identificacao de `Q(p)` por fibras de Legendre, validacao do sublema Selberg/Dixon candidato para `J`, red team Selberg total versus locus split, decomposicao split/irredutivel da Selberg quadratica, reducao `A,B` da Selberg total, reducao por fibras de discriminante, reducao de `N_D` a traco de Legendre torcido, isolamento do sublema Dixon/Jacobi transformado, reparametrizacao Appell do sublema `U` , identificacao como momento de Greene `2F1` e reducao para o par especial/degenerado `3F2`, prova/auditoria da mask completa `511`, prova/auditoria das orbitas `(5,3)` reps `479` e `495`, prova/auditoria do bloco `p-7` das orbitas `(4,2)`, prova/auditoria de O03/O09 polinomiais, prova/auditoria de O04/O08 com termo `u`, auditoria agregada das 12 orbitas de maior risco, prova/auditoria das seis orbitas polinomiais triangulares, auditoria agregada da classe triangular, auditoria de cobertura do mapa v2, refino orbital L0 `(2,1)/(3,1)`; 13 notas beta consolidadas; 2 red teams formais (`sum_A V(A)->Q(p)->J(p)`, Selberg split/full) |
| Primos testados por validacao | 9 em cada validacao `c_3/c_4`; 8 na validacao `c_5/T_5` |
| Red teams executados | 4: normalizacao `c_5`; mod 7 em `T_5`; protocolo mod 7 geral formalizado; falha inicial/correcao de dominio em orbitas `3F2` |
| Claims promovidos | 0 ate prova/validacao independente |

## Regra de promocao

- `R0`: ideia ou conexao sem teste.
- `R1`: validacao minima em casos pequenos.
- `R2`: sinal positivo com reproducao parcial e documento beta.
- `R3`: prova formal completa ou reproducao independente conforme protocolo.
- `R4`: pronto para artigo, com referencias, red team, reproducao e comparacao rigorosa.

Estado atual da frente pelo scheduler: `R1` para a base combinatoria `K_3/K_4(P_p)` e para a ponte beta `c_5/T_5`; a identidade auxiliar `J(p)=2u` esta em `R3` (composicao de seis elos R3 + lema de paridade interno, 2026-07-18); anomalia mod 7 falhou na metrica `T_5`; `c_6+` e `W_3(p)` permanecem `R0/R1` e bloqueados.
