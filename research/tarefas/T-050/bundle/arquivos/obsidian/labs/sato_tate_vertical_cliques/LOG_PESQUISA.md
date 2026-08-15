# LOG DE PESQUISA — Sato-Tate Vertical & Espectro de Cliques (Escada de Paley)

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer
> experimento neste lab (`AGENTS.md` §1 e §45.3).
> **Relação com os outros arquivos:** `LOG.md` é o diário cronológico (572 KB);
> `SCHEDULER_PESQUISA.md` é a fila operacional e os bloqueios; `README.md` é a
> exposição teórica. **Este arquivo é o índice curado**: o que já sabemos, o que
> não repetir, e por quê. Com 990 arquivos no lab, ele é o ponto de entrada.
> **Autor intelectual da frente:** Guilherme Farias Lima.

---

## O objeto

Para `p ≡ 1 (mod 4)`, as contagens de `k`-cliques em `P_p` são **momentos
verticais** dos traços de Frobenius `a_v` da família de Legendre
`E_v: Y² = X(X−1)(X−v)`. Inverte-se o Sato-Tate clássico: em vez de variar `p`
com a curva fixa, fixa-se `p` e varre-se a família sobre `F_p`.

**Divisão de rigor — a coisa mais importante deste lab:**

| | raiz do lab | `exploratorio_c6/` |
|---|---|---|
| método | prova formal + auditoria independente | regressão, LOOCV, busca de features |
| escopo | `c₃`–`c₅`, cadeia Selberg, `J=2u` | `c₆`, `c₇`, `W₃`, WHT, genus-2 |
| rigor | **R3** nos elos fechados | **R1–R2**, com retratações registradas |
| como citar | teorema | hipótese / mapa de terreno |

Aproximar fisicamente os arquivos (fusão de 19/jul) **não promoveu status**.

---

## Escada por camada — estado real

| camada | fórmula / objeto | status | precedência |
|---|---|:---:|---|
| `c₃`, `c₄` | `c₃(P_p) = p(p−1)(p−5)/48` | ✅ validado | **CONHECIDO** — Dawsey–McCarthy, EPS 1981 |
| `J(p)` | `J(p) = 2u` | ✅ **R3 interno** (6 elos R3 + lema de paridade, 18/jul) | valor conhecido via Jacobi/Jacobsthal; a contribuição é a **rota de prova**, não o valor |
| `c₅` | `S_512 = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15T₅`<br>`c₃(Γ) = S_512/3072`<br>`K₅(P_p) = p(p−1)·S_512/122880` | **fórmula:** ✅ confirmada como **C-075**<br>**derivação formal deste lab:** 🟡 beta | **precedente interno direto: `C-075`** (`REGISTRY.md`, F-09, `labs_archive/ramsey_paley_clique/`, ✅ 24/mai/2026) — **mesma fórmula**, verificada termo a termo em `pesquisa/lab/notas/N-001-*` (12 termos, 0 divergências; erro absoluto 0 em 15 primos). Na literatura **externa**, EPS/Wage/Atanasov param em `K₄`. Ver item 9 e item 10 |
| `c₆` / `W₃` | `c₆ = p(p−1)c₄(Γ)/60`; `W₃` como soma de traços de genus-2 | ⛔ **BLOQUEADA** | não promover antes dos gates |
| `c₇` | momentos duplamente torcidos | ⚠️ histórico de **retratação** (P-016/R-13) | ver "O que NÃO fazer" |

**Claims promovidos:** 1 — `R5 = (p−4)R4` e o fechamento do par residual pequeno
`00b7 + 03ff = 0` para `p ≡ 1 mod 4`, via prova por Legendre + auditoria final.

---

## O que NÃO fazer

1. **⛔ Não desbloquear `c₆`/`W₃` por aproximação de arquivos.** A fusão de
   19/jul preservou 240 arquivos byte-a-byte justamente para deixar claro que
   mover não promove. Os gates estão em
   `teorias/preparacao_c6_w3_bloqueada.md` e são a única porta.

2. **⛔ Não usar `T₅` como evidência positiva da anomalia mod 7.** O red team R1
   **falhou**: o efeito mod 7 não superou o shuffle
   (`red_team/anomalia_mod7_red_team.md`). Se a anomalia for reusada como
   motivação, exige-se uma métrica **não-`T₅`** — é o item 4 da fila atual.
   *Custo real:* uma direção de pesquisa inteira ficou sem base empírica.

3. **⛔ Não rodar regressão/LLL/busca orbital em `c₆`/`W₃`/`c₇` sem o gate de
   tautologia.** Foi exatamente assim que nasceu a fórmula falsa do `c₇`:
   declarada R3 com **erro absoluto zero em 35 primos, incluindo 5 predições
   cegas out-of-sample**, e era uma identidade polinomial em `Z[p]` — a
   quantidade medida não era `c₅(Γ)`, era `T[0] = (p−2)(p−3)(p−4)(p−5)(p−6)`.
   *Custo real:* um R3 retratado (P-016/R-13) e ~6 semanas de perda, porque o
   lab foi arquivado no mesmo período. Deu origem ao `AGENTS.md` §44.
   - ferramenta: `validacoes/detector_tautologia_polinomial.js`
   - pré-filtro validado: das **12208 órbitas, 1062 são polinômio puro em `p`
     (excluir), 11146 têm conteúdo aritmético**
   - ⚠️ o rótulo gravado no dado, `orbitsFittingPoly=513`, usa classificação
     diferente — **usar 1062**
   - auditoria por contagem bruta: `exploratorio_c6/codigo/c7_independent_audit.py`
   - já verificado (positivo): o dataset `W₃` (34 primos) passou no detector,
     0 tautológicos. **Isso descarta a classe de erro do `c₇`; NÃO valida `W₃(p)`.**

4. **⛔ Não reabrir normalizações já refutadas do `c₅`.** As alternativas `/512`,
   `/20` e soma ordenada como triângulos **falham** na convenção não-orientada
   deste lab; `/40` passou (`red_team/normalizacao_c5_red_team.md`,
   `red_team/normalizacao_s512_c3_gamma_red_team.md`). E **não editar o README**
   para "corrigir" a divergência sem autorização — está registrada de propósito.

5. **⛔ Não perseguir rotas já refutadas do par residual grande.** Já caíram: a
   rota direta de subconstituinte via `Γ` SRG (`red_team/gamma_srg_red_team.md`),
   as órbitas `S_3` em `uv`, e as classes anarmônicas simples em `uv`. O par
   grande foi fechado por outro caminho: 6 núcleos zero, 8 cópias de
   `A_x = −6u_p − 12` e um excepcional `−8A_x`.

6. **⛔ Não tratar "sem precedente localizado" como originalidade.** §17. A regra
   geral continua valendo para qualquer cadeia deste lab, e quatro fontes
   primárias fortes seguem **sem OCR pesquisável**: Parnami–Agrawal–Rajwade 1982,
   Katre–Rajwade 1985 e 1987, Carlitz 1956 — ressalva bibliográfica **externa**
   ainda válida.
   ⚠️ **`K₅(P_p)`/`c₃(Γ)`/`S_512` deixaram de ser exemplo desta regra:** para
   essa cadeia **há precedente direto**, interno — o claim **C-075** (ver item 9).
   A formulação obrigatória para ela é *"validação numérica de C-075, com notação
   própria do lab"*, **nunca** "sem precedente direto localizado". Este item
   contradizia o item 9 desde 27/jul; corrigido em 29/jul pelo diretor do loop,
   após a nota `N-001` confirmar a identidade termo a termo.

7. **⛔ Não confundir `ω(P_p)` (clique number) com `K_k(P_p)` (número de
   k-cliques).** São problemas distintos e a literatura mistura os dois; marcar
   explicitamente em todo fichamento.

8. **⛔ Não usar as órbitas `3F2` como validação de modularidade.** A
   infraestrutura reproduz a tabela de órbitas para `k=2..8`
   (`validacoes/validacao_orbitas_3f2.py`, PASSOU), mas **não avalia `3F2` nem
   prova modularidade** — serve só como compressão quando já existem termos
   internos mapeados para `X_k`.

9. **⛔ Não declarar "sem precedente direto localizado" para `c₅`/`S_512`/`K₅`
   sem checar o `REGISTRY.md` interno.** A busca de precedência desta cadeia
   (`referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`,
   `referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`) verificou só
   literatura **externa** (Katre-Rajwade, Dickson, Carlitz). O claim
   **C-075** do `REGISTRY.md` (fronteira F-09, `labs_archive/ramsey_paley_clique/`,
   confirmado 24/mai/2026) já contém **exatamente** esta fórmula —
   `c₅(P_p)=p(p-1)/40·c₃(Γ)`, `3072·c₃(Γ)=p³−54p²+866p−3579+12u(p−19)+15T₅` —
   mesmas constantes, mesma construção via traço de Frobenius de
   `E_x: Y²=z(z-1)(z-x)`, verificado em 147/147 primos (p≤1997). *Custo real:*
   dezenas de itens da fila (`S1-146`–`S1-227`, ~2 meses de trabalho) trataram
   como "beta, sem precedente" algo que já era R3 confirmado no próprio
   projeto — achado só em 27/jul, no portão do brain de um ciclo do diretor.
   O trabalho computacional continua correto; só a linguagem de originalidade
   estava errada (AGENTS.md §17). Qualquer formalização futura desta cadeia
   deve citar C-075 e enquadrar como "validação numérica" (Artigo 5.3), nunca
   descoberta. Ver `pesquisa/estado.md` ("Achado do portão do brain") e
   `obsidian/brain/ROADMAP.md` `OP-034`.

10. **⛔ Não citar `147/147 PASS` de `c5_final_verify.js` como validação da
    cadeia inteira.** O script **calcula** `c5_formula` (linha 48) mas o critério
    de aprovação compara **apenas** `c3_formula` contra `d.c3`. Logo o "147/147,
    p≤1997" é concordância inteira exata em **`c₃(Γ)` e só nela** — o elo
    `c₅ = p(p−1)/40 · c₃(Γ)` **não entra no teste**. Quem valida esse elo é
    `validacoes/auditoria_incidencia_k5_fator_40.py` deste lab, por dupla
    contagem de incidências com `K₅` direto, em `p ∈ {29,37,41,53}` — quatro
    primos, não 147. **Enunciado correto:** *"`c₃(Γ)` verificada em 147 primos
    (p≤1997); o fator de incidência `/40` verificado por contagem direta em 4
    primos"*. Os dois lados juntos cobrem a cadeia; nenhum dos dois sozinho.
    *Custo real: zero até agora* — pego pela ressalva §43 da nota `N-001`
    (29/jul), **antes** de virar frase de proposta ou de README. O custo evitado
    é o de reivindicar cobertura 147 para um elo verificado em 4 pontos, que é
    exatamente o tipo de alegação que uma auditoria externa desmonta.
    Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-014`.

11. **⛔ Não deixar a trilha T1 (precedência) rodar sem o achado do portão do
    brain.** As tarefas `S1-229`–`S1-233` do `SCHEDULER_PESQUISA.md` (27–28/jul)
    continuaram procurando precedência **externa** para `K₄(G₂(q))`/`K₅` e
    fecharam em `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md`
    com *"originalidade não provada"* — documento que **não cita C-075**, embora
    o precedente interno já estivesse registrado em `pesquisa/estado.md` desde
    27/jul. Não invalida as buscas (o objeto externo é legítimo e a colisão de
    notação `G₂(q)` achada em `S1-231` é um resultado real), mas o enquadramento
    ficou errado: para esta cadeia a originalidade não está "não provada", está
    **resolvida negativamente** por C-075.
    *Custo real:* pelo menos as 3 tarefas de 28/jul (`S1-231`–`S1-233`) foram
    enquadradas sob uma pergunta já respondida no dia anterior. **Regra:** achado
    do portão do brain do loop entra no `SCHEDULER_PESQUISA.md` **e** aqui no
    mesmo ciclo — o scheduler manda na agenda (regra de convivência), mas não lê
    `pesquisa/estado.md` sozinho.

12. **⛔ Não reabrir `e7+e8` nem `sum_{d≥1} e_d` como fechamento modular de
    `c₄(Γ_e)`.** Os dois caíram, por mecanismos diferentes, entre 31/jul e 03/ago:
    - `e7+e8 ≡ 0 (mod p−5)` foi estabelecido em `S1-298`/`S1-299` nos seis primos
      `{13,17,29,37,41,53}` e **refutado na primeira extensão genuína** — `p=61`,
      `S1-302`: `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`, com `d4_ok=True`.
      A contra-auditoria P0 `S1-303` **confirmou** o contraexemplo
      (`direct_pattern_match=True`, `previous_csv_mismatches=[]`); `S1-304`
      reproduziu em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`);
    - `sum_{d≥1} e_d` é **tautológico** (`S1-305`,
      `validacoes/explicacao_soma_positiva_produto_sinais.py`): em `p=61,73,89`
      todo padrão tem `zeros=0` e `negs>0`, logo `prod_i(1+s_i)−1 = −1` ponto a
      ponto e a soma é `−|D4|` — divisível por `p−5` por escala finita, não por
      aritmética. E em `p=97` (primeiro primo com `c₄>0`, `c4=70`) ele **falha**:
      resíduo `8 mod 92` (`S1-306`). `S1-308` está `PIVOT`; `S1-309` reprovou cinco
      agrupamentos por `(zeros,negs)` em `29/29` linhas.

    *Custo real:* **nove tarefas do scheduler** (`S1-300`–`S1-308`) para estabelecer,
    estender e desmontar a rota. A coluna que decidiu a questão — a distribuição de
    `(zeros, negs)` sobre os pontos medidos — já era computável na primeira delas.
    **Gate herdado de `S1-307`, e ele vale para qualquer candidato futuro:** deve
    sobreviver a `p = 61, 73, 89, 97` **e** declarar dependência de `|D4|`/`c₄(Γ_e)`.
    Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-021` e registrado como
    `OP-052`; a `D-003` de `pesquisa/direcoes.md` está morta na forma enunciada
    porque o pré-requisito dela (`R_ge7 → 0`) foi refutado, não adiado.

---

## Bloqueios conhecidos (do `SCHEDULER_PESQUISA.md`)

| bloqueio | impacto | desbloqueio |
|---|---|---|
| 4 fontes primárias sem OCR (PAR 1982, KR 1985/1987, Carlitz 1956) | auditoria de precedência incompleta | páginas PNG já extraídas; falta OCR/transcrição seletiva |
| `STATE.md`/`CLAIMS.md` globais ausentes no início | sem auditoria contra registry | tratar README como hipótese interna, não promover |
| anomalia mod 7 em `T₅` | red team falhou | definir métrica alternativa |
| órbitas `3F2` sem valores hipergeométricos | não prova modularidade | usar só como compressão |

---

## Fila atual (resumo — a autoritativa é `SCHEDULER_PESQUISA.md`)

> **Atualizado em 04/ago** (antes: 29/jul). Este resumo envelhece a ~10
> tarefas/dia e **já mandou um ciclo do loop para uma linha fechada** — por isso é
> refrescado a cada ciclo do diretor, e por isso a autoritativa continua sendo a
> "Fila atual priorizada" do `SCHEDULER_PESQUISA.md`. Espelho de 04/ago
> (ponteiro do scheduler: **`S1-311`, `READY`**):

1. Testar graus/caudas com gate completo após falha por `negs` simples (`S1-311`, **READY**).
2. Se graus/caudas falharem, pivotar para órbitas ou decomposições que **não**
   dependam apenas de contagem de negativos.
3. Manter `e7+e8`, `sum_{d≥1} e_d`, correções globais óbvias e agrupamentos
   simples por `negs` como recortes **refutados/tautológicos** (ver item 12 de
   "O que NÃO fazer").
4. Manter `X_k`/`W₃` bloqueados até haver prova local e validação além de seis primos.
5. Desbloquear `c₆`/`W₃` **apenas** após os gates.

**Onde o loop está nisto: em lugar nenhum, de propósito.** Os itens 1-2 estão
sendo executados pelo próprio lab; os 3-5 são bloqueios. Pela regra de
convivência, o diretor do loop não despacha aqui. Ver `pesquisa/direcoes.md`,
observação de 04/ago.

**Itens de 29/jul e onde foram parar:** `S1-248` (classes cúbicas por fibra)
**DONE**; a tabela bruta não precisou ser ampliada; `c₆`/`W₃` seguem bloqueados.

**Itens antigos deste resumo, e onde foram parar** (não reabrir sem motivo novo):

| item antigo | desfecho |
|---|---|
| normalização global `S_512 → c₃(Γ) → K₅` | **encerrada** — `S1-228` DONE; é o claim `C-075` (ver itens 6, 9 e 10) |
| `S_512` com menos dependências beta | `S1-227` DONE |
| buscar `K₄(G₂(q))` / "four cliques…" | `S1-229`–`S1-233` DONE — sem fórmula fechada externa; achada a **colisão de notação** `G₂(q)` |
| métrica **não-`T₅`** para a anomalia mod 7 | `S1-234` DONE — **nenhuma métrica admissível fixada; anomalia mod 7 abandonada como motivação ativa** |
| mapear `c₆`/`W₃` para índices `X_k` antes das órbitas | `S1-237` DONE — contrato `X_k` PASSOU, `termos_admitidos=0` |

---

## Estado atual (2026-07-29)

**Correção de fato:** o parágrafo abaixo dizia "Lab **não inscrito** no loop
autônomo" — isso deixou de ser verdade em **26/jul/2026**, quando o dono
inscreveu `IPR` e `STV` (`_governanca/LABS-INSCRITOS.md`). O lab **está
inscrito**, com prefixo `STV` e script de veredito compartilhado
(`_governanca/ferramentas/veredito.js`). A convivência com o
`SCHEDULER_PESQUISA.md` foi resolvida, não pendente: **o scheduler manda na
agenda; o loop manda no rito de promoção** (pré-registro → revisão adversarial →
confirmação → veredito), e o diretor do loop **não inventa agenda nem desbloqueia
`c₆`/`W₃`**. Contadores do loop começaram em zero — as 178 validações, 7 red
teams e 1 claim promovido são anteriores e não entram neles.
Ciclos do loop até aqui: **1** (`B-001` → `N-001`, encerrado em 29/jul).

### Registro histórico (redigido em 2026-07-26)

Pelo scheduler: **R1** para a base combinatória `K₃/K₄(P_p)` e para a ponte beta
`c₅/T₅`; **R3** para `J(p) = 2u`; `c₆+` e `W₃(p)` em **R0/R1 e bloqueados**;
anomalia mod 7 falhou na métrica `T₅`.

Métricas acumuladas: 16 PDFs fichados · 178 validações exatas pequenas · 7 red
teams formais · 1 claim promovido.

Lab **não inscrito** no loop autônomo (`_governanca/LABS-INSCRITOS.md`, prefixo
sugerido `STV`). Tem `SCHEDULER_PESQUISA.md` próprio, com estados, trilhas e
fila incompatíveis com o modelo de tarefa do loop — inscrever exigiria conciliar
os dois modelos, decisão do dono. A cultura de rigor já existe aqui e é, em
vários aspectos, mais madura que a do loop: red teams nomeados, gates de
bloqueio, e uma retratação assumida que virou regra global do projeto.
