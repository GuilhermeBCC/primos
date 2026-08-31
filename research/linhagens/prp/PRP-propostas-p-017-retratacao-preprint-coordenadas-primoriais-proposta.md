---
id: PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md`
> - **digest da origem:** `5a55516495610475…`
> - **o original declara:** *"Status:** ⏳ **aguardando aprovação explícita do dono no chat** (`AGENTS.md` §41)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp04_parseval_identity.js, ck_k11_v2.cpp, ck_estabilidade_N.cpp, audit.js, rebuild_db.js; o original qualifica isso — "*"Status:** ⏳ **aguardando aprovação explícita do dono no chat** (`AGENTS.md` §41)"*" — não tratar como confirmação limpa

---
# P-017. Retratação parcial do preprint "Primorial Hyperplane Geometry" — a equivalência RH ⟺ entropia tensorial é circular

**Autor da pesquisa:** Guilherme Farias Lima
**Tipo:** Proposta de Retratação (`R-14`) — **parcial**, não do preprint inteiro
**Data:** 2026-08-02
**Origem:** auditoria de `brain/concluidas/coordenadas_primoriais/` a pedido do dono
**Status:** ⏳ **aguardando aprovação explícita do dono no chat** (`AGENTS.md` §41)

---

## 1. O que se propõe retratar

Duas seções do preprint `obsidian/artigos/coordenadas_primoriais/{en,pt_br}/preprint_v1.0.tex`
(mai/2026), **e as afirmações correspondentes no abstract**:

| # | Alvo | Localização |
|---|---|---|
| **A** | *"the Riemann Hypothesis is equivalent to the conservation of tensorial entropy in primorial moduli"* | `§Equivalence: Riemann Hypothesis and Tensorial Entropy Conservation` (linha ~347) + abstract item (iii) + `Novelty` item (v) |
| **B** | O "isomorfismo de Mellin" apresentado como contribuição original | `§The Mellin Isomorphism` (linha ~305) + abstract item (i) + `Novelty` item (iv) |

Documentos-fonte correspondentes, na pasta da pesquisa concluída:
`resolucao_lacuna_3_RH_consequencia.md` (A) e
`derivacao_ponte_multiplicativa_aditiva.md` (B);
`prova_assintotica_Ck_tensorial.md` é o suporte de (A) e cai junto.

**Não se propõe retratar:** a derivação de `S₂(d)`, a fórmula `S_k`, a dualidade
Twin↔Goldbach, a estrutura de variância, a detecção espectral dos 30 zeros, a
reconstrução via fórmula explícita, o `x_max ≈ 110.000`, os 6 teoremas
`T1`–`T6`, nem a linha experimental `mask8`/`B_excesso`. Essa metade é honesta,
está corretamente atribuída como clássica onde é clássica, e é o objeto do lab
novo `labs/informacao_crivo_gaps/`.

---

## 2. Motivo — o argumento é circular, e o próprio projeto já o fechou

### 2.1 `C_k ≤ k log k` **é** a GRH, não uma reformulação dela

Por Parseval em `(Z/qZ)*`, a média não-trivial `avg_{χ≠χ₀}|S(χ)|²` é da ordem de
`x log x`. Logo um bound `C_k ≤ k log k` equivale a

```txt
max_{χ≠χ₀} |ψ(x,χ)|  ≪  sqrt( k log k · x log x )  =  x^{1/2+o(1)}
```

que é **GRH mod `P_k#`**. A seção A, portanto, demonstra "GRH ⟹ GRH". Ela não
transporta a RH para um domínio novo: reescreve-a com outro vocabulário.

### 2.2 `C-109` já provou isso formalmente, dois meses depois

`C-109` (20/jul, F-04, teorema R4) estabelece a identidade exata de Parseval para
`V_q` e conclui: `V_q ≪ x log^B x ⟺ RH ∧ GRH(mod q)` — **estritamente mais forte
que RH** — e que, sendo a base resíduos↔caracteres **unitária**,
`σ_eff(PRIM) = σ_eff(GEN)` é **forçado**: nenhuma reorganização primorial/CRT
reduz `V_q`. É exatamente a manobra que a seção A tenta fazer.

`C-111` registra a consequência em texto: *"por `C-109` a hipótese CUN carrega
peso de GRH — **não é rota não-circular para RH**"*.

### 2.3 O suporte de (A) depende de um claim já retratado, e do que sobrou não se
tira bound incondicional

`prova_assintotica_Ck_tensorial.md` conclui `C_k = O(k)` (bound linear forte) via
hipercontratividade de Bonami–Beckner. Esse é exatamente `C-004` ❌ RETRATADO,
**por `R-04`** (red team: `β = 1,38` → `O(k^{1,4})` → depois `k log k`). O texto usa
"Postulamos" e "Se assumirmos" — é argumento condicional, não prova.

O que sobreviveu (`C-003`, cadeia `CRT→Gaussiano→Exp→C_k~k log k`) tem escopo
**subcrítico** declarado (`N < √(P_k#)`) e é a previsão do **modelo aleatório**,
não um bound provado. Para somas de caracteres, sabe-se que valores extremos
**excedem** o modelo gaussiano puro (método de ressonância de
Granville–Soundararajan; é o mesmo fenômeno por trás do problema do grafo de
Paley). Aplicar EVT gaussiana como se fosse teto é, no mínimo, otimista — e é
sobre esse teto que a seção A apoia a contradição.

> A auditoria também levantou que o argumento subcrítico pode não usar
> primalidade em lugar nenhum. Isso **não** faz parte desta retratação: virou
> `OP-046` no `ROADMAP` §4, encaminhada ao `CTB`, com falsificador próprio. São
> questões separadas e o desfecho de uma não depende da outra.

### 2.4 O alvo B é livro-texto, não contribuição

`ζ_W(s) = ζ(s)·∏_{p|W}(1 − p^{-s})` **é** `L(s, χ₀)` — o próprio documento-fonte
diz isso na linha 24. As raízes de `1 − p^{-s} = 0` em `s = 2πim/ln p` são os
zeros padrão do fator de Euler sobre `Re(s) = 0`, e a série de Fourier imaginária
que "cancela as potências de `p`" é o cálculo clássico. Apresentar isso como
"isomorfismo físico/geométrico" e listá-lo como contribuição (`Novelty` item iv)
viola §16 (chamar de consequência o que não foi demonstrado ser novo) e §17
(originalidade sem verificação externa).

### 2.5 Agravante processual

`C-109` foi **rebaixado no mesmo dia** por varredura de literatura: o objeto é a
**variância de Hooley**, e tanto a identidade quanto a consequência estão
publicadas — Fiorilli–Martin, *Disproving Hooley's Conjecture*
(arXiv:2008.05837), que enunciam a mesma identidade como *"Parseval's identity"*
(p. 2) e provam "upper bound ⟹ GRH" como passo de rotina do §2.

Ou seja: a rota que a seção A percorre **não só é circular como já está publicada
como circular**. Manter a alegação exporia o autor a um referee que conhece
Fiorilli–Martin.

---

## 3. Por que isto não foi pego antes

Sem valor de culpa — o padrão é reutilizável:

1. A pesquisa é de **mai/2026**, anterior à consolidação do `REGISTRY` como SSoT.
   Nenhum dos seus 58 resultados recebeu `C-ID`.
2. Por não ter `C-ID`, **não passou pelo gate de red team** (§33) que o resto do
   projeto passou — o mesmo gate que produziu `R-04`, `R-05` e `R-07` na mesma
   época, para claims vizinhos.
3. O preprint **não está** em `artigos/INDEX.md` (que lista 01–10). Ficou órfão do
   pipeline de publicação: nem promovido, nem retratado, nem indexado.
4. `C-109` chegou em **20/jul**, dois meses depois, dentro de outra fronteira
   (F-04) — e ninguém reconciliou as duas.

**Lição para o `LOG`/gates:** artefato permanente criado fora do fluxo de `C-ID`
não é pego por nenhum gate existente. O §33 exige red team antes de artefato
permanente, mas assume que o artefato nasce dentro do fluxo. O §44 tem um gate de
arquivamento ("ao arquivar ou fundir um lab, checar retratações pendentes") — o
caso aqui é o simétrico: **ao arquivar uma pesquisa, checar se ela deixou artefato
publicável com alegação não auditada.**

---

## 4. Red Team desta própria retratação (§29 — contra-auditoria)

Obrigatório antes de rebaixar qualquer coisa. Aqui não se rebaixa um R3 (a
alegação **nunca foi** claim registrado), mas a disciplina se aplica.

**O código/argumento da retratação está correto?** O núcleo é uma identidade de
Parseval e um cálculo de ordem de grandeza, ambos verificáveis à mão e já
verificados independentemente em `C-109` (`exp04_parseval_identity.js`, erro
relativo < 1e-9 em `q` = 30/210/2310).

**Existe leitura em que a seção A sobreviva?** Sim, uma, e ela deve constar da
retratação: como **enunciado condicional honesto** — *"se alguém provar
incondicionalmente `C_k = O(k log k)` para módulos primoriais, então GRH segue"*.
Isso é verdadeiro e não é ofensivo; simplesmente **não é** uma reformulação da RH
nem uma rota para prová-la, porque a hipótese é tão difícil quanto a conclusão. A
retratação deve preservar essa leitura e matar a alegação de equivalência
produtiva.

**Risco de retratar demais?** Real, e foi contido: a proposta é **parcial** por
desenho. Os resultados computacionais do preprint não dependem das seções A e B —
verificável pelo fato de que nenhum dos 16 programas listados em
`§Reproducibility` implementa a equivalência (os que tocam `C_k` —
`ck_k11_v2.cpp`, `ck_estabilidade_N.cpp` — **medem** o parâmetro, que continua
válido como medição).

**Explicação alternativa para a discrepância?** Que `C-109` esteja errado. Foi
verificado numericamente e bate com literatura publicada independente. Descartada.

**Conclusão:** retratar A e B; preservar o resto; republicar como preprint
computacional.

---

## 5. Enação proposta (só após aprovação no chat)

1. **`RETRACTIONS.md`** — acrescentar linha `R-14` no final (append-only, nunca
   editar linhas existentes):

   ```txt
   R-14 | mai/2026 (registro 02/ago/2026) | "RH ⟺ conservação de entropia tensorial em módulos primoriais" + "isomorfismo de Mellin" como contribuição | Circular: C_k ≤ k log k equivale a max|ψ(x,χ)| ≪ x^{1/2+o(1)}, que É GRH mod P_k# — a seção prova GRH⟹GRH. Fechado formalmente por C-109 (Parseval unitário: nenhuma reorganização primorial reduz V_q; V_q ≪ x log^B x ⟺ RH∧GRH), e C-109 por sua vez não é original (Fiorilli–Martin, arXiv:2008.05837). Suporte dependia de C-004 ❌ RETRATADO por R-04. O "isomorfismo de Mellin" é ζ_W(s)=L(s,χ₀) com os zeros padrão do fator de Euler em Re(s)=0 — clássico. Preprint nunca teve C-ID nem entrou em artigos/INDEX.md | artigos/coordenadas_primoriais/{en,pt_br}/preprint_v1.0.tex §§ Equivalence e Mellin; P-017
   ```

2. **`REGISTRY.md` §3** — linha `R-14` equivalente, com a nota de que **não há
   claim associado** (a alegação nunca entrou; a blindagem do §41 funcionou, como
   funcionou em `R-13`).

3. **Preprint** — criar `preprint_v2.0.tex` (§10: não sobrescrever `v1.0`) com:
   remoção das seções A e B; abstract sem os itens (i) e (iii); `Novelty` sem os
   itens (iv) e (v); **uma nova entrada na tabela `Retractions` já existente do
   preprint** — ele já reporta 3 retratações honestas, esta vira a quarta, o que é
   coerente com o tom do documento; e um parágrafo em `Open Problems` registrando a
   leitura condicional preservada (§4 desta proposta) com citação a
   Fiorilli–Martin.

4. **`artigos/INDEX.md`** — decidir o destino do preprint `v2.0`: indexar como
   artigo numerado, ou registrar explicitamente como não-publicável. Hoje ele não
   está em lugar nenhum, e é isso que permitiu a situação.

5. **`node obsidian/scripts/audit.js`** após cada passo (§40).

6. **`rebuild_db.js`** para regenerar `brain.db` a partir do `REGISTRY` — nunca
   escrever no db diretamente (§41).

---

## 6. O que **não** entra nesta proposta

- `OP-046` (auditoria do escopo subcrítico de `C-001`) — está no `ROADMAP` §4,
  encaminhada ao `CTB`, e é independente desta retratação.
- O lab `labs/informacao_crivo_gaps/` — herda a metade experimental, que **não**
  está em retratação.
- Qualquer alteração em `C-001`, `C-002`, `C-003`. Eles seguem ✅ com o escopo que
  já declaram. Esta proposta **não** os toca.

---

## 7. Decisão pedida ao dono

Aprovar, no chat, a enação de `R-14` conforme §5 — ou recusar com motivo. Sem
aprovação explícita, nada disto entra no `REGISTRY`, no `RETRACTIONS.md` ou no
`brain.db` (§41). O preprint `v1.0` permanece como está até a decisão.
