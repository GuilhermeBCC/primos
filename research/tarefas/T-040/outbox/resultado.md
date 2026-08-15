---
id: research.tarefas.t-040.resultado
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-040
lote: sato-s4
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-040 — resultado do ato 1 (lote s4 da linhagem STV)

## 1. O que foi feito

Um comando, o do bundle, rodado da raiz do repositorio:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s4.jsonl \
      --destino research/tarefas/T-040/outbox/linhagens \
      --ator agente-1

Saida: **65 documentos preparados** em `outbox/linhagens/stv/`, **65 com declaracao de
estado transcrita**, e o pedido de integracao em `outbox/propriedade-pendente.md`.
`research/migracao/propriedade.md` **nao foi tocado**.

O **ato 2 nao e meu**: `preparar-linhagem.js aplicar` e do `revisor-integrador`, e e ele
quem reverifica a procedencia contra o legado antes de mover qualquer coisa para
`research/linhagens/` e a auditoria para `research/migracao/auditorias/`.

## 2. O que foi medido

Detalhe integral em `outbox/auditoria-fidelidade-stv-s4.md`. Em resumo:

| o que | medido |
|---|---|
| preparados x allowlist | **65 = 65**, conjunto identico, nenhum ID historico renumerado |
| corpo verbatim (`dest.endsWith(orig)`) x copias congeladas | **65/65** |
| digest SHA-256 | **65/65** em quatro representacoes (tabela `LEG-STV-S4-01..65`, copia congelada, cabecalho do preparado, `propriedade-pendente.md`) |
| copia congelada x origem **viva** em `obsidian/` | **65/65** — nenhuma deriva desde a montagem |
| declaracoes transcritas | **155**, e **nenhum** arquivo devolveu zero — bate com o pre-medido |
| front matter | so `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`; **zero campo epistemologico** atribuido; `tipo_documento` = o da linha da lista, 65/65 |
| escrita | so dentro de `outbox/`; `obsidian/`, `research/linhagens/`, `propriedade.md` e `auditorias/` intactos |
| lista de trabalho | `sha256 = 65057901543dbbc7656cd5193a9ae0f2dc0f34c4f483950cb1a8ed367ae03ee3`, 43169 bytes, 68 linhas (65 `sim`, 3 `talvez`) — bate com o pre-registrado |
| soma dos corpos legados | **203.622 bytes** — o mesmo numero da montagem |

**R-13, conferida arquivo a arquivo: zero ocorrencias.** Nenhuma das 65 origens cita a
identidade retratada (`14712`, `43560`, `315p`, `3p^5`, `O256`, `O11`, `c5(Gamma)`, `R-13`
— zero cada, em grafia ASCII e unicode).

**Populacao cruzada, e por que nao bloqueia.** Os 65 `sim` cruzam tres valores no campo
`populacao` (59 `cientifico`, 3 `espinha`, 3 `operacional`), mas a checagem OP-048 agrupa
por **prefixo de caminho** e as 65 origens vem todas de
`obsidian/labs/sato_tate_vertical_cliques/`. A lista passou direta, sem
`--aceitar-multi-populacao`. Detalhe pre-registrado na montagem; reconferido aqui.

**Portao de precedencia: a transcricao nao afirma novidade.** `C-075` esta **confirmado** e
cobre a linha (formula fechada de `c5(P_p)` via Frobenius); os 65 sao camada interna da
mesma linha. Nada aqui vira claim ativo, o legado segue autoritativo, e os `beta` / `R3` /
vereditos que os documentos carregam entram como **declaracao do original**. Nenhuma
afirmacao deste ato se apoia em `C-097`, cujo parecer bloqueante segue aberto.

## 3. Os 3 `talvez` — pendencia do dono, nao cobertura

Os 3 `migrar=talvez` do lote **nao foram preparados** e **nao estao cobertos** por esta
entrega:

- `teorias/bloco_quartico_total_c4_gamma_v1.md`
- `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md`
- `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md`

**E vale dizer por que, porque nao e detalhe de volume:** os tres foram marcados `talvez`
pelo **mesmo padrao estrutural** que motivou `R-13` — familia orbital que fecha em polinomio
puro na variavel de escala `p`. O risco que `R-13` nomeia esta concentrado justamente na
parte do lote que ficou de fora. Decidir os tres e decidir sobre esse risco, e a decisao e
do dono — nao deste papel, nem deste ato.

## 4. O que este ato NAO afirma

- **nao valida, nao classifica, nao promove.** Fase `preparada`; avancar para `validada` ou
  `migrada` exige, respectivamente, a auditoria integrada e a classificacao canonica por
  revisor com decisao do dono;
- **nao decide os 3 `talvez`**;
- **nao integra.** A `outbox/` e pedido, nao superficie canonica;
- **a varredura de `R-13` e negativa dentro da lista de termos que usei.** Medi tambem fora
  dela (secao 4 da auditoria) e o negativo se manteve, mas `OP-074` continua valendo como
  limite de metodo: negativo de lista escolhida a mao nao e negativo do objeto.

## 5. Divergencias — tres, todas ja abertas na fila

Nenhuma aberta como nova (nao criei duplicata); todas com `papel_alvo: montador-contexto`:

1. **`OP-070`** — a outbox termina com **133** arquivos e a allowlist preve **68**: os 65
   `.log.md` que a ferramenta emite por contrato de `historico-de-arquivo.md` sao negados
   por `validate-outbox`. Reproduzido e medido aqui. Residuo previsivel, um por preparado;
   fora deles, **zero** caminho fora da allowlist;
2. **`OP-071`** — **65 de 65** origens sem front matter, entao todos os preparados carregam
   `criado_em: 2026-08-15`, a data da migracao. Exposicao de 100% neste lote;
3. **`OP-075`** — uma declaracao incompleta sem marca de elisao, em
   `STV-normalizacao-global-s512-c3-gamma-k5-v2.md`: o cabecalho cita *"Nivel de Rigor: R3
   local para a cadeia:"* e perde o objeto (`S_512 -> c_3(Gamma) -> K_5(P_p)`), que na
   origem esta em bloco cercado. O corpo esta verbatim; a perda e do resumo.

**Nao ocorreu neste lote:** nenhum arquivo com zero declaracoes, logo a negacao *"nada sobre
status ou rigor"* (`OP-080`) e o encadeamento que `OP-082` descreve **nao apareceram** nem
uma vez aqui.

## 6. Criterio de morte

`tarefa.md` pre-registrou falha se o bundle do lote ultrapassasse 1.000.000 bytes textuais.
**Nao disparou** — a montagem mediu 100 fontes / 512.049 bytes resolvidos (51% do teto). A
execucao e transcricao verbatim e nao testa hipotese (isencao ja registrada no front matter
da tarefa): o que a interromperia seria divergencia de digest ou de corpo, e nao houve
nenhuma.
