---
id: research.tarefas.t-040.auditoria-fidelidade
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-040
lote: sato-s4
prefixo: STV
destino_canonico: research/migracao/auditorias/stv-s4-preparada-2026-08-15.md
criado_em: 2026-08-15
atualizado_em: 2026-08-25
---

# Auditoria de fidelidade — lote s4 da linhagem STV (T-040, ato 1)

> **Este arquivo esta na `outbox/`, nao no canonico.** O destino pretendido e
> `research/migracao/auditorias/stv-s4-preparada-2026-08-15.md`, e quem o move e o
> `revisor-integrador`, no ato 2 (`preparar-linhagem.js aplicar`). O executor deste ato
> **nao escreve** em `research/migracao/auditorias/`.

## 1. O que foi auditado

Os **65** documentos `migrar=sim` do lote `sato-s4.jsonl`, preparados para a fase
`preparada` em `research/tarefas/T-040/outbox/linhagens/stv/`, contra as copias congeladas
do bundle em `bundle/arquivos/` e contra a origem **viva** em `obsidian/`.

O lote tem tambem **3 `talvez`**, que **nao foram tocados** — dependem de decisao do dono
(secao 4). Total: 68 linhas, 65 `sim`, 3 `talvez`, 0 `nao`.

## 2. A cadeia de digest, conferida ponta a ponta

Quatro representacoes do mesmo digest existem neste ato, e nenhuma delas confere a si mesma.
Comparei as quatro, aos pares:

| # | comparacao | resultado |
|--:|---|---|
| 1 | tabela `LEG-STV-S4-01..65` do `manifesto-montagem.md` x copias congeladas em `bundle/arquivos/` | **65/65 identicas** |
| 2 | tabela `LEG-STV-S4-01..65` x origem **viva** em `obsidian/` | **65/65 identicas** — nenhuma deriva desde a montagem de 15/ago 04:13 |
| 3 | digest citado no cabecalho de cada preparado (16 hex + elisao) x copia congelada | **65/65 conferem no prefixo** |
| 4 | digest integral (64 hex) de `outbox/propriedade-pendente.md` x copia congelada | **65/65 identicas** |

A comparacao 2 importa porque a ferramenta le a origem **viva**, nao a copia congelada: o
digest que ela grava so tem lastro no bundle se as duas coincidirem. Coincidem.

A lista de trabalho foi conferida **antes** de rodar a ferramenta:

    sha256(research/migracao/inventario-bruto/sato-s4.jsonl)
      = 65057901543dbbc7656cd5193a9ae0f2dc0f34c4f483950cb1a8ed367ae03ee3
      43169 bytes | 68 linhas | 65 sim | 3 talvez | 0 sim fora de obsidian/labs/sato_tate_vertical_cliques/

Bate com o valor pre-registrado nas instrucoes do bundle. A checagem OP-048 (populacao
unica) passa por caminho: as 65 origens vem todas do mesmo lab, ainda que o campo
`populacao` cruze tres valores (59 `cientifico`, 3 `espinha`, 3 `operacional`) — detalhe
pre-registrado na montagem, reconferido aqui, e nao e bloqueio.

Soma dos 65 corpos legados: **203.622 bytes** — o mesmo numero que a montagem registrou.

## 3. Os 8 criterios de aceitacao

| # | criterio | medido |
|--:|---|---|
| 1 | 65 preparados, IDs exatamente os 65 da allowlist, sem renumeracao | **confere** — conjunto identico ao de `bundle/outbox/MANIFESTO.md`, zero sobra, zero falta; nenhum ID historico renumerado (os basenames nao casam `B-`/`N-`/`P-`/`exp-`, entao os IDs vem do slug, com truncamento deterministico em 50 chars) |
| 2 | corpo verbatim (`dest.endsWith(orig)`) contra as copias congeladas | **65/65** |
| 3 | digest SHA-256 da origem registrado e conferido | **65/65**, nas quatro representacoes da secao 2 |
| 4 | 155 declaracoes transcritas, nem perdidas (OP-039) nem promovidas | **155 ao todo, e nenhum arquivo devolveu zero** — bate com o pre-medido. Uma delas esta **incompleta**: secao 5, item c |
| 5 | nenhum campo epistemologico atribuido alem do `tipo_documento` da lista | **confere** — o front matter dos 65 tem exatamente `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`; nenhum campo extra. O `tipo_documento` de cada preparado bate com o que a linha da lista declara, 65/65 |
| 6 | nenhuma escrita fora de `outbox/`, nenhuma em `obsidian/`, 3 `talvez` intocados | **confere** — `git status` acusa mudanca apenas na propria `outbox/` e nos arquivos que o proprio fluxo escreve (`tarefa.md`, `eventos/`, `lease/`); `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` e `research/migracao/auditorias/` intactos; nenhum dos 3 `talvez` aparece na outbox |
| 7 | auditoria de fidelidade na outbox, com destino canonico declarado | **este arquivo** |
| 8 | `resultado.md` declara o medido, o nao medido e o limite | `outbox/resultado.md` |

## 4. R-13, e o que a varredura de fato mede

`R-13` retratou, por erro semantico, a formula "exata"
`3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560`.

Varri as **65 copias congeladas**, arquivo a arquivo, por termo exato, nas grafias ASCII e
unicode:

| termo | arquivos com ocorrencia |
|---|--:|
| `14712`, `43560`, `315p`, `3p^5` / `3p⁵` | **0** cada |
| `O256` / `O_256` / `O₂₅₆`, `O11` / `O_11` / `O₁₁` | **0** cada |
| `c5(Gamma)` / `c₅(Γ)`, `R-13` | **0** cada |

**Zero ocorrencias da identidade retratada.** Confirma o que a montagem mediu.

**O limite desta varredura, e ele e o de `OP-074`:** um negativo obtido de lista de termos
escolhida a mao e propriedade da lista, ate que se meca fora dela. Entao medi tambem, fora
da lista da montagem:

- **simbolo `c_5` / `c₅` em qualquer uso: 3 arquivos.** Conferidos um a um — sao a linha
  `c_5(P_p) = p(p-1)c_3(Gamma)/20` e a ponte Legendre / `T_5`, que e a linha **`C-075`,
  confirmada**, e nao a identidade de `R-13`;
- **simbolo `c_7` / `c₇`: 2 arquivos** — descarte de classe de erro em `gates_c6_w3_v1`, sem
  a identidade;
- **a palavra `retrat`: 3 arquivos.** Um deles, `preparacao_c6_w3_bloqueada.md:19`, declara
  retratacoes **proprias** (`invH*u`, `P1_sq`, `tw_quad`, `T1^2/p` espurios ao passar de 56
  para 82 primos; formulas de `W_3` por `3F2` e newforms de peso 3 como sobreajuste).
  Nenhuma delas e `R-13`; todas seguem no corpo, verbatim.

**Onde o classificador declarou ver o padrao de `R-13` neste lote: nos 3 `talvez`, e por isso
eles estao fora.** Ele marcou os tres pelo **mesmo padrao estrutural** que motivou `R-13` —
familia orbital que fecha em polinomio puro na variavel de escala `p`:

| origem (`talvez`, NAO preparada) | motivo declarado na lista |
|---|---|
| `teorias/bloco_quartico_total_c4_gamma_v1.md` | `S4_small` fecha em `-3(p-5)(3p^2-33p+112)`, polinomio puro em `p` |
| `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md` | `C3_04=3(p-3)(p-5)`, `C3_16=C3_17=-6(p-5)`, polinomios puros em `p` |
| `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md` | familia de 3 orbitas `-6(p-5)`, polinomio puro em `p` |

Isto **nao** e veredito sobre eles — nao e ato deste papel. E **nao** sustenta que o risco
esteja concentrado ali. `RC-T-040` achado 1 mediu o contrario: `bloco_quadratico_total_c4_gamma_v1`
(`migrar=sim`, preparado como `STV-bloco-quadratico-total-c4-gamma-v1`) fecha em
`B2 = (p-4)(p-5)(234-52p)` — polinomio puro na mesma variavel de escala `p` — e entrou como
`sim` por **salvaguarda explicita** contra `W_3`/`3F2`/orbitas `X_k`, cujo motivo declarado
afirma pertencimento a `familia relacionada ao resultado retratado`, nao ausencia da
assinatura. O discriminante existe e foi aplicado a irmaos da mesma familia — `bloco_sextico_total_c4_gamma_v1`
e `sim` com o motivo *"formula depende de u_p, nao e polinomio puro em p"* —, mas nao ao
quadratico. Portanto o padrao aparece tambem em ao menos **1 dos 65 preparados**, e decidir os
tres `talvez` **nao** delimita o risco `R-13` deste lote. Registrado em `OP-102`
(`papel_alvo: revisor-integrador`); a triagem dos demais preparados nao e ato desta auditoria.

## 5. Divergencias medidas — todas ja registradas e abertas

Nenhuma e defeito desta execucao; as tres reproduzem oportunidades abertas com
`papel_alvo: montador-contexto`. Nao abri duplicata.

**(a) `OP-070` — a outbox tem 133 arquivos e a allowlist preve 68.** A ferramenta emite, por
documento, o preparado **e** o historico `.log.md` que `historico-de-arquivo.md` exige; a
allowlist enumera so o primeiro. Medido aqui:

    validate-outbox --path linhagens/stv/STV-gates-c6-w3-v1.md
      -> { "path": ".../outbox/linhagens/stv/STV-gates-c6-w3-v1.md" }
    validate-outbox --path linhagens/stv/STV-gates-c6-w3-v1.log.md
      -> [OUTBOX_DENIED] Saida nao autorizada

65 preparados + 65 `.log.md` + `propriedade-pendente.md` + esta auditoria + `resultado.md`.
Os 65 `.log.md` sao **residuo previsivel**, nao escrita avulsa: um por preparado, mesmo
basename. Fora deles, **zero** caminho na outbox esta fora da allowlist.

**(b) `OP-071` — a datacao original se perde, e neste lote em 65 de 65.** Nenhuma das 65
origens tem front matter, entao todos os preparados carregam `criado_em: 2026-08-15`, que e
a data da **migracao**. Este lote e o pior caso possivel da oportunidade: 100% de exposicao.

**(c) `OP-075` — uma declaracao transcrita incompleta, sem marca de elisao.** Em
`STV-normalizacao-global-s512-c3-gamma-k5-v2.md` o cabecalho cita
*"Nivel de Rigor: R3 local para a cadeia:"* e para ali. A origem
(`normalizacao_global_s512_c3_gamma_k5_v2.md`, linhas 11-17) continua em bloco cercado, e o
que se perde e **qual** cadeia: `S_512 -> c_3(Gamma) -> K_5(P_p)`. Um `R3 local` sem o
objeto ao qual e local e declaracao mais forte que a original, e o cabecalho nao marca o
corte. **O corpo esta verbatim** — a perda e do resumo, nao do documento: quem ler o
preparado inteiro le a cadeia.

**O que NAO ocorreu aqui:** nenhum arquivo devolveu zero declaracoes, entao a negacao
*"nada sobre status ou rigor"* — `OP-080`, e o encadeamento de `OP-082` — nao foi emitida
neste lote uma unica vez.

## 6. O que esta auditoria nao afirma

- **nao valida nenhum enunciado.** Os 65 entram na fase `preparada` como camada interna da
  linha `C-075` / `F-09`; o legado segue autoritativo;
- **nao classifica.** `tipo_documento` e o que a linha da lista declara, nao escolha minha;
- **nao promove.** Os `beta`, os `R3` e os vereditos que os documentos carregam sao
  **declaracao do original**, transcrita como declaracao;
- **nao apoia nada em `C-097`**, cujo parecer critico bloqueante segue aberto;
- **nao decide os 3 `talvez`**, e nao le a leitura conservadora como equivalente a
  aprovacao.
