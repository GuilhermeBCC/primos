---
id: STV-preparacao-c6-w3-bloqueada
tipo_documento: governanca.protocolo
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md`
> - **digest da origem:** `fe355b19d007ceef…`
> - **o original declara:** *"Status: preparacao operacional, nao validacao."*

---
# Preparacao c6/W3 - Bloqueada por Gates

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


Autor intelectual da frente: Guilherme Farias Lima.

Status: preparacao operacional, nao validacao.

## Atualizacao 2026-07-19 - fusao do lab c6_paley_modular

O lab `obsidian/labs/c6_paley_modular/` foi absorvido como subarvore
`exploratorio_c6/` deste lab. **Isso nao altera este bloqueio.**

O material agora fisicamente presente em `exploratorio_c6/` e exploratorio
(R1-R2, regressao/LOOCV) e inclui retratacoes explicitas: `invH*u`,
`P1_sq`, `tw_quad` e `T1^2/p` foram identificados como espurios ao passar
de 56 para 82 primos; e o lab `langlands_geometric_bridge` (H-002)
registra que as "formulas exatas" de `W_3` por `3F2` e por newforms de
peso 3 obtidas la eram sobreajuste.

Consequencia operacional: os gates abaixo continuam valendo integralmente.
A proximidade fisica dos dados **aumenta** o risco de promocao acidental,
entao vale uma regra adicional:

- Nenhum valor, coeficiente ou "invariante" de `exploratorio_c6/` pode ser
  usado como evidencia positiva na raiz do lab sem revalidacao propria sob
  o protocolo R0-R4.
- Ao reusar qualquer serie de la, aplicar primeiro o controle de forma CM
  registrado em 2026-07-18: regredir contra `{1, p, p^2, u, u^2, alpha(p)}`
  (alpha = coeficiente da newform CM 16.3.c.a) antes de comparar com
  qualquer candidata nao-CM como 20.3.d.a.

## Motivo do bloqueio

A preparacao de `c_6/W_3` so deve avancar apos:

1. red team da normalizacao de `c_5`;
2. busca adicional de precedencia para `c_3(Gamma)/T_5`;
3. execucao do protocolo `red_team/anomalia_mod7_red_team.md`, se a anomalia mod 7 for usada como motivacao.

Atualizacao 2026-06-08: o red team mod 7 na metrica `T_5` foi executado e falhou. Portanto `T_5` nao deve ser usado como evidencia positiva para motivar `c_6/W_3`.

Atualizacao 2026-06-08: a infraestrutura de orbitas `3F2` passou em `k=2..8` contra a tabela de McCarthy-Springfield (`resultados/validacao_orbitas_3f2.txt`). Isso desbloqueia apenas compressao de termos ja mapeados para `X_k`; nao desbloqueia, por si so, a hipotese modular de `W_3(p)`.

## Entrada minima quando desbloquear

1. Formula estabilizada de `K_5`.
2. Expansao por caracteres de `c_3(Gamma)` derivada simbolicamente.
3. Lista de primos e resultados `T_5`.
4. Definicao do residuo esperado para `c_6`.
5. Definicao de quais termos sao polinomiais, Gaussianos, hipergeometricos e modulares.
6. Se houver uso de anomalia mod 7, uma metrica diferente de `T_5` deve ser definida e testada; a metrica `T_5` falhou.
7. Mapa explicito dos termos hipergeometricos internos para indices `X_k`, se a compressao por orbitas for usada.

## Hipotese futura

Se `K_6(P_p)` for reduzido por incidencia a 4-cliques em uma estrutura condicionada, entao o residuo nao polinomial deve envolver somas de genero 2 ou termos `3F2`/formas modulares, possivelmente comprimiveis por orbitas do tipo McCarthy-Springfield.

## Teste minimo futuro

1. Fixar uma estrutura comum por transitividade.
2. Contar `c_4` na estrutura condicionada por metodo direto para primos pequenos.
3. Expandir por caracteres.
4. Separar termos conhecidos.
5. Apenas depois comparar com `W_3(p)` ou formas modulares.

## Proibido nesta fase

- Declarar `W_3(p)` confirmado.
- Criar preprint.
- Atualizar README/compilados.
- Usar anomalia mod 7 como evidencia sem red team executado.
