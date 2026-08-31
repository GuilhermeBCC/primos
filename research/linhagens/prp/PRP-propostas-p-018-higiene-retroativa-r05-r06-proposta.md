---
id: PRP-propostas-p-018-higiene-retroativa-r05-r06-proposta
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
> - **origem legada:** `obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md`
> - **digest da origem:** `a81b626ebeddec47…`
> - **o original declara:** *"Status:** ⏳ **aguardando aprovação explícita do dono no chat** (§41)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 7 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# P-018. Higiene retroativa de `R-05` e `R-06` — fontes recuperadas, e a acusação de fabricação não se sustenta

**Autor da pesquisa:** Guilherme Farias Lima
**Tipo:** Proposta de correção documental (§43 higiene retroativa + §46.6)
**Data:** 2026-08-02
**Status:** ⏳ **aguardando aprovação explícita do dono no chat** (§41)

> Nenhuma retratação é revertida aqui. `R-05` e `R-06` continuam válidas como
> retratações. O que se corrige é **o que está escrito sobre elas**.

---

## 1. `R-05` — fonte RECUPERADA, coluna Evidência pode sair de `—`

**Origem localizada:** `brain/concluidas/padroes_nao_lineares/`, datada de
2026-05-11 (descoberta, red team e retratação na mesma sequência do
`LOG_PESQUISA.md`, linhas 333–475).

| artefato | papel |
| --- | --- |
| `codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/coord_multiplicativas.cpp` | produziu o "67×" original |
| `.../codigos/red_team_logspace.cpp` | 1ª rodada de red team — concluiu "genuíno" (falso negativo) |
| `.../codigos/diagnostico_im_fonte.cpp` | teste de jittering que **gerou** a retratação |
| `concluidas/padroes_nao_lineares/LOG_PESQUISA.md:344` | tabela de origem do `67×` |
| `concluidas/padroes_nao_lineares/LOG_PESQUISA.md:465` | origem do `99,8%` |

**`99,8%` confere:** `(0,43 − 0,001)/0,43 = 99,77%`. Quantidade: fração da
informação mútua **intra-spoke** que era artefato — I.M. medida 0,43 bits,
dependência sequencial genuína 0,001 bits. Colapso sob jitter σ=0,1 (0,41→0,09) e
sob embaralhamento (0,001→0,0002), que são os controles 1 e 2 do §27.

### 1.1 Dois defeitos menores na redação, ambos §43

**(a) A linha pareia duas medições diferentes.** O `67×` é da I.M. **lag-1**
(aditivo 0,002 bits × multiplicativo 0,125 bits). O `99,8%` é da I.M.
**intra-spoke** (0,43 → 0,001). São quantidades distintas, apresentadas como se
fossem a mesma. A redação corrigida deve nomear cada uma.

**(b) A razão não é recomputável dos algarismos publicados.** `0,125 / 0,002 =
62,5×`, não `67×`. Isso **não** indica erro — é consistente com arredondamento
(ex.: `0,1250 / 0,001866 = 67,0`) —, mas viola a exigência de auto-consistência do
§43 item 3. Corrige-se publicando os valores com algarismos suficientes.

**Classificação §46.2:** hoje ⏳ **PENDENTE**; vira ✅ **CONFIRMADA** com **uma
execução** de `diagnostico_im_fonte.cpp` com a saída salva. Os três `.cpp` existem
e são recompiláveis; o que falta é o log bruto — os números só existem como prosa.
É a retratação mais barata de promover do acervo inteiro.

---

## 2. `R-06` — a acusação de "Fabricado" **não** se sustenta na aritmética

### 2.1 `3.62M` está confirmado, e está mal rotulado

Duas fontes independentes (`sonda_rh_janela.cpp` e `sonda_rh_ultra.cpp`,
resultados em `pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md:19`
e `resultado_sonda_rh_ultra.md:17`) registram `3.62M` na coluna **"π na janela"**.

O método é crivo segmentado numa **janela local de 10⁸ centrada em 10¹²**, não uma
contagem cumulativa. **Verificação independente feita nesta proposta:**

```txt
10⁸ / ln(10¹²) = 3.619M   ✓ bate com o medido
π(10¹²)        = 37.607.912.018  (≈ 3,76×10¹⁰)
```

Ou seja: **o texto da própria retratação descreve mal o valor correto.** Ele diz
*"5.38M primos em 10¹² … correto: 3.62M"*, sugerindo contagem cumulativa; `3.62M`
é π numa **janela de 10⁸**. É exatamente a anatomia do §43 — número certo, rótulo
errado — desta vez dentro da correção, não do claim.

### 2.2 O `5.38M` é compatível com um bug de logaritmo, não com invenção

`5.38M` não aparece em **nenhum** script, resultado ou log do repositório — só no
texto da retratação, replicado em 9 lugares. Mas a aritmética aponta uma origem
concreta:

```txt
10⁸ / ln(10⁸)   = 5.429M      ← usar o log da JANELA em vez do log do CENTRO
razão 5.38/3.62 = 1,486
ln(10¹²)/ln(10⁸)= 1,500       ← razão prevista por esse bug
```

A razão observada fica a **0,9%** da razão prevista pela troca de logaritmo. Um
número inventado não cai a menos de 1% de um erro de cálculo específico e
plausível. **A leitura mais econômica é bug honesto** — usar `ln(janela)` onde
cabia `ln(centro)` é o erro clássico dessa conta.

⚠️ Não é prova: `5.429M` não é exatamente `5.38M`. Fica como **hipótese
sustentada por aritmética**, pendente do script original, que não foi localizado.

### 2.3 Consequência para as duas redações divergentes

| documento | causa registrada | sustentação |
| --- | --- | --- |
| `RETRACTIONS.md:9`, `REGISTRY.md:225` + 5 outros | **"Fabricado"** | nenhuma — o número não aparece em código nem log |
| `brain/README.md:207` | **"contagem inválida devido a sobreposição CRT local"** | frase não aparece em nenhum log/código; **mas a direção (bug, não invenção) é a que a aritmética apoia** |

Contagem de documentos **não é evidência**: sete documentos repetem "Fabricado",
e nenhum deles traz lastro. O README está sozinho e também sem lastro para o
mecanismo específico que cita ("sobreposição CRT"), mas acerta a categoria.

**A correção proposta não escolhe nenhuma das duas:** registra
**"causa indeterminada; evidência aritmética favorece erro de cálculo (log da
janela), não fabricação"**.

> **Por que isto importa mais que higiene.** "Fabricado" é acusação de má conduta
> — no registro de pesquisa do próprio autor, num documento append-only, replicada
> em nove lugares incluindo o dashboard público (`index.html`) e o grafo
> (`graph.json`). Manter uma acusação dessas sem lastro, quando a aritmética
> aponta erro honesto, é o tipo de dano que o §43 existe para evitar. A direção da
> correção é a segura: **reduz** uma acusação, não promove um resultado.

---

## 3. Enação proposta (só após aprovação no chat)

Nada aqui **reescreve** linha datada — §43 e a regra append-only do
`RETRACTIONS.md` mandam **clarificar com nota**.

1. **`REGISTRY.md` §3, linha `R-05`** — preencher a coluna Evidência, hoje `—`:
   `padroes_nao_lineares/LOG_PESQUISA.md:344,465; coord_multiplicativas.cpp; red_team_logspace.cpp; diagnostico_im_fonte.cpp (§27 jitter+shuffle)`.

2. **`REGISTRY.md` §3, linha `R-06`** — preencher Evidência com:
   `⚠️ P-018: causa INDETERMINADA. "5.38M" sem fonte no repositório; "3.62M" = π em janela de 10⁸ centrada em 10¹² (sonda_rh_janela.cpp, sonda_rh_ultra.cpp), NÃO contagem cumulativa. Aritmética favorece bug de logaritmo (10⁸/ln(10⁸)=5.429M) sobre fabricação`.

3. **`RETRACTIONS.md`** — acrescentar **ao final** (append-only) um bloco de nota
   `# NOTA P-018 (02/ago/2026)` cobrindo os itens 1 e 2, **sem tocar** nas linhas
   `R-05` e `R-06` originais.

4. **`brain/README.md:207`** — alinhar com a redação indeterminada. ⚠️ **§11: o
   agente não modifica README sem autorização explícita** — por isso está aqui e
   não foi feito.

5. **`index.html` e `data/graph.json`** — as duas cópias de `R-06` dizem
   "Fabricado". O `graph.json` é regenerado por `rebuild_db.js` a partir do
   REGISTRY; o `index.html` tem a lista **hardcoded** e precisa de edição manual.
   Registrar isso: é uma cópia de dado de retratação fora da SSoT, que não se
   atualiza sozinha.

6. `node obsidian/scripts/audit.js` após cada passo (§40); `rebuild_db.js` ao fim.

---

## 4. Red Team desta proposta (§29)

**O argumento do bug de logaritmo pode estar errado?** Pode. `5.429M ≠ 5.38M`
(0,9%). Outras origens produzem valores próximos e não foram descartadas. Por isso
a proposta pede **"indeterminado"**, não "bug" — trocar uma afirmação sem lastro
por outra sem lastro não seria ganho.

**Risco de estar reabilitando um número ruim?** Nenhum: `5.38M` continua retratado.
Só se discute **por que** estava errado.

**A recuperação de `R-05` pode ser ilusória?** O risco é os `.cpp` de hoje não
serem os que geraram os números de mai/2026 — não há histórico incremental no git
(15 commits; tudo veio no baseline). Por isso `R-05` só vira ✅ CONFIRMADA **após
execução com saída salva**, não pela mera existência dos arquivos.

**Conclusão:** aprovar as anotações; manter as duas retratações; promover `R-05` a
CONFIRMADA quando o log bruto existir.

---

## 5. Decisão pedida ao dono

Aprovar a enação da §3 — ou recusar com motivo. Sem aprovação, nada entra no
`REGISTRY`, `RETRACTIONS.md`, `README.md` ou `brain.db` (§41).
