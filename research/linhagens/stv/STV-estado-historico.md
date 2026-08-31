---
id: STV-estado-historico
tipo_documento: operacao.historico_arquivo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md`
> - **digest da origem:** `ba7d60c60df5bcf7…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Historico do loop — STV

> **O diretor NAO le este arquivo.** Ele existe para respeitar o teto de 150
> linhas do `estado.md` (`_governanca/protocolo.md`, "Tetos de tamanho") sem
> perder registro datado (`AGENTS.md` §43: log datado se clarifica com nota,
> nao se reescreve). Movido para ca em 2026-08-01, integralmente, sem edicao
> de conteudo.

---

## Achado do portao do brain (ciclo do diretor, 2026-07-27) — texto integral

Consultados nesta ordem, conforme AGENTS.md §1 e o Passo 3d do protocolo:
`obsidian/brain/.research/STATE.md`, `obsidian/brain/.research/RETRACTIONS.md`
(R-01..R-13, nenhuma toca `c₅`/`S_512`/`K₅`), `obsidian/brain/REGISTRY.md`
(grep por `Paley`, `clique`, `c3.*gamma`, `K_5`, `S_512`).

**Achado:** `REGISTRY.md` linha 124, claim **C-075**, fronteira **F-09**
(`labs_archive/ramsey_paley_clique/`), confirmado ✅ em **24/mai/2026**:

```
c₅(P_p) = p(p-1)/40 · c₃(Γ)
3072 · c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅
T₅ = Σ χ(x)·a_x² + (p−3),  a_x = traço de Frobenius de E_x: Y²=z(z−1)(z−x)
```

Verificado por `c5_final_verify.js` (`labs_archive/ramsey_paley_clique/src/`),
**147/147 primos, p≤1997, concordância inteira exata**. Comparação algébrica
direta: substituindo `c₃(Γ)=S_512/3072` na fórmula de C-075 dá
`c₅=p(p-1)·S_512/122880`, **idêntico** à `K₅(P_p)` deste lab. As constantes
(3072, 40, 122880, −3579, 866, −54, 12, 19, 15) e a construção (`T₅`, `u`,
traço de Frobenius de `E_x: Y²=z(z-1)(z-x)`) batem termo a termo com
`teorias/normalizacao_global_s512_c3_gamma_k5_v1.md` e
`teorias/auditoria_promocao_s512_c3_k5_v1.md` deste lab.

**Por que a busca de precedência do lab não achou isso:** toda a auditoria de
precedência (`referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`,
`referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`) buscou **apenas
literatura externa** (Katre-Rajwade, Dickson, Carlitz). Nunca consultou o
`REGISTRY.md` do próprio projeto — exatamente o furo que o protocolo (seção
"Memória entre labs e portão do brain") descreve.

**Consequência (AGENTS.md §1):** claim CONFIRMADO não se re-pesquisa. O item 1
da fila (`S1-228`, "redigir normalização v2 para candidata R3 local") não pode
ser tratado como buscando um resultado novo — é, na melhor hipótese,
**validação numérica do claim C-075** (Artigo 5.3 da constituição), nunca
descoberta. Redirecionado no briefing B-001.

**Não é gatilho do Artigo 7** (não é promoção final, não contradiz
`avancos.md` — que está vazio —, não anula veredito, não são 5 ciclos sem
ganho, não altera a constituição, não insere nada no `brain/`). Registrado
como pendência informativa, não bloqueante; os outros labs seguem normalmente.

---

## Historico de tarefas processadas

> Secao separada de proposito: um historico sob o mesmo cabecalho da tarefa viva
> ja quase fez um diretor reprocessar um veredito emitido (`research:verificar`).

### T-001 — PROCESSADA em 2026-07-29

- tipo: exploracao
- referencia: B-001 (`pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md`),
  redirecionando o item 1 da fila do scheduler (`S1-228`) à luz do achado do
  portão do brain acima
- instrucoes: ver o briefing na integra. Resumo: (1) verificar formalmente,
  linha a linha, a identidade algebrica entre a cadeia deste lab
  (`S_512`/`c_3(Gamma)`/`K_5(P_p)`, arquivos `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`
  e `teorias/auditoria_promocao_s512_c3_k5_v1.md`) e o claim **C-075** do
  REGISTRY (`c_5(P_p)=p(p-1)/40*c_3(Gamma)`, `3072*c_3(Gamma)=p^3-54p^2+866p-3579+12u(p-19)+15*T5`);
  (2) rodar `c5_final_verify.js` de `labs_archive/ramsey_paley_clique/src/`
  (leitura/comparacao, script ja existe e ja passou — nao e experimento novo)
  contra os proprios dados/validacoes ja existentes deste lab para confirmar
  concordancia numerica no range compartilhado; (3) redigir a nota `v2` como
  **validacao numerica do claim C-075** (Artigo 5.3), nunca como resultado
  novo, e recomendar a correcao de linguagem no README/LOG_PESQUISA do lab
  (remover "sem precedente direto localizado" para esta cadeia especifica).
  PROIBIDO tocar `c_6`/`W_3` ou qualquer trabalho fora desta cadeia. Scripts
  descartaveis SOMENTE em `pesquisa/lab/scratch/`. Gravar em
  `pesquisa/lab/notas/N-001-*.md`. Nao promover nada; promocao nao e papel do
  executor.
- status: concluida
- resultado: `pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md`.
  Tarefa 1 (identidade formal): IDENTICAS, 12 termos comparados um a um contra
  o codigo dos dois lados, sem divergencia de sinal/constante/termo/limite.
  Tarefa 2 (checagem numerica): erro maximo absoluto zero em 15 primos
  ja tabelados do lab (13..149, dentro da faixa autorizada p<=200), contra
  u/T5/S_512/c_3(Gamma)/c_5(K_5) pelos tres caminhos (tabela do lab, c3 do
  `c5_data_2000.json`, K5_40 da auditoria de incidencia). `c5_final_verify.js`
  re-executado nesta sessao: 147/147 PASS, p<=1997 (§30 ground truth).
  Classificacao recomendada: validacao numerica de C-075 (nao descoberta).
  Recomendacao: nota informativa, sem propor STV-P-001. Duas ressalvas
  registradas na nota para o diretor: (1) `c5_final_verify.js` so testa
  concordancia em `c_3(Gamma)`, nao em `c_5` diretamente — o passo `c_5 =
  p(p-1)/40*c_3(Gamma)` fica validado pelo lado do STV via dupla contagem de
  incidencias em p em {29,37,41,53}; (2) o item 6 do "O que NAO fazer" do
  LOG_PESQUISA.md contradiz o item 9 (ja corrigido) e a tabela da linha 39 —
  precisa de correcao de linguagem, nao aplicada (arquivo protegido). 5
  trechos de README.md/LOG_PESQUISA.md listados na nota com redacao sugerida,
  nao aplicados. Nada tocado em c_6/W_3/c_7/exploratorio_c6/ nem em brain/;
  nada promovido; nenhum veredito emitido.
- **decisao do diretor (29/jul):** nota **ACEITA**; classificada como
  **validacao numerica de C-075** (Artigo 5.3), nunca descoberta.
  **NAO formalizar `STV-P-001`** sobre esta cadeia — nao ha pergunta de pesquisa
  aberta nela: a identidade e exata e algebrica, o precedente e interno e ja
  confirmado (§1: claim CONFIRMADO nao se re-pesquisa), e a concordancia numerica
  e zero-erro. Uma proposta aqui gastaria uma confirmacao para revalidar um R3
  existente. **Linha encerrada como candidata a proposta**; permanece como
  registro informativo. As duas ressalvas da nota foram tratadas: a (1) virou
  item 10 do "O que NAO fazer" + `LT-014`; a (2) virou a correcao dos itens 6 e
  da linha 39 do `LOG_PESQUISA.md`, aplicada neste ciclo.

---

## Primeiro passo sugerido ao diretor — versoes superadas

~~O item mais maduro da fila do scheduler para virar pré-registro é o **item 1:
normalização global `S_512 → c₃(Γ) → K₅(P_p)`**~~ — **superado pelo achado
acima**, e em 29/jul **resolvido**: a `N-001` fechou a questao e o diretor
decidiu **nao** abrir `STV-P-001` sobre esta cadeia. A linha `c₅`/`S_512`/`K₅`
esta **encerrada** como objeto de pesquisa do loop.

**Saida (b), recomendada em 29/jul e EXECUTADA em 01/ago:** verificar se
`S1-248` continuava `READY` antes de gastar briefing. **Nao continuava** — ver
`estado.md`, secao "Ultimo ciclo".

---

## Pendencias de escalada RESOLVIDAS (movidas do `estado.md` em 2026-08-04, teto de 150 linhas)

- **2026-07-27 — precedencia interna (`C-075`).** ✅ **RESOLVIDA em 30/jul** por
  decisao delegada do dono: (a) correcoes de linguagem aplicadas — `README.md`
  linhas 47, 66 e 104 e `LOG_PESQUISA.md` itens 6/9 **conferidos aplicados em
  01/ago**; (b) a varredura de duplicacao silenciosa vira **uma passada unica**
  sob `OP-034`, decidida pelo curador, **nao vira lab**. Texto integral acima,
  na secao do ciclo de 27/jul.
- **2026-07-29 — autorizacao para editar 3 trechos do `README.md`.** ✅
  **RESOLVIDA** — autorizada pelo dono e aplicada em 30/jul; verificado no ciclo
  de 01/ago. Nenhuma alegacao de "sem precedente" sobrou sem o qualificador
  *externo*.
