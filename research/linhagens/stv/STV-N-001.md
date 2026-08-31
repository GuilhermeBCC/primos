---
id: STV-N-001
tipo_documento: avaliacao.reproducao_independente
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md`
> - **digest da origem:** `014d558fa9edcbef…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `reproducao_resultado_conhecido`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c5_final_verify.js, auditoria_incidencia_k5_fator_40.py, auditoria_mapa_complemento_512_v2.py, auditoria_mapa_complemento_512_final.py, B001_cross_check_c075_vs_stv.js

---
# N-001. Validacao numerica de C-075: a cadeia `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a MESMA formula

Briefing de origem: B-001 (`B-001-normalizacao-v2-precedente-c075.md`)
Executada em: 2026-07-27
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

## Sumario

A verificacao formal termo a termo (tarefa 1) e a checagem numerica cruzada
(tarefa 2) foram executadas. **Nao houve divergencia de sinal, constante ou
termo.** As duas formulacoes sao a mesma expressao, com notacao propria de cada
lado. Classificacao recomendada: **validacao numerica de C-075**, nunca
descoberta.

---

## Ground truth primeiro (AGENTS.md §30)

Antes de reusar qualquer resultado do lado C-075, o script de referencia foi
**re-executado nesta sessao**:

- Script: `obsidian/labs_archive/ramsey_paley_clique/src/c5_final_verify.js`
- Saida: `Results: 147/147 PASS, 0 FAIL`, `Status: ALL VERIFIED`, `Time: 23.5s`
- Faixa: 147 primos do `c5_data_2000.json`, `p=5` ate `p=1997`
- Quantidade exata verificada: **contagem de primos aprovados** (147 de 147),
  criterio `|c3_formula - c3_direto| < 0.5` por primo, i.e. concordancia
  inteira exata em `c_3(Gamma)`.

Confirma o registro do `REGISTRY.md` (C-075, fronteira F-09, confirmado
24/mai/2026). Ground truth valido, reuso autorizado.

**Ressalva de rastreabilidade (§43), registrada por honestidade:** no
`c5_final_verify.js` o criterio de aprovacao compara **apenas** `c3_formula`
contra `d.c3`; a variavel `c5_formula` e calculada na linha 48 mas **nao entra
no teste**. Logo o "147/147" e estritamente concordancia em `c_3(Gamma)`, nao
em `c_5`. O passo `c_5 = p(p-1)/40 · c_3(Gamma)` e que fecha a cadeia esta
validado **independentemente neste lab** por dupla contagem de incidencias
(`validacoes/auditoria_incidencia_k5_fator_40.py`, com contagem direta de `K_5`
em `p in {29,37,41,53}`). Isso nao e uma divergencia entre as formulas — e uma
observacao sobre a cobertura de cada script. Os dois lados juntos cobrem a
cadeia inteira.

---

## Faixas de dados tocadas (contaminadas)

- **Leitura, sem calculo novo:** `c5_data_2000.json` (147 primos, `p=5..1997`),
  `resultados/auditoria_normalizacao_global_s512_k5.txt`,
  `resultados/auditoria_incidencia_k5_fator_40.txt`.
- **Avaliacao da formula fechada (autorizada pelo briefing, `p<=200`):** os
  **15 primos `p == 1 mod 4` ja tabelados neste lab**, exatamente
  `13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
  Todos `<= 200`.
- **Nenhuma contagem nova de cliques ou de tracos de Frobenius em escala nova.**
  O unico calculo executado foi a avaliacao da formula fechada (incluindo `T5`,
  que e parte da formula) nesses 15 primos ja contaminados.
- **Nao tocado:** `c_6`, `W_3`, `c_7`, `exploratorio_c6/`.

---

## Tarefa 1 — Verificacao formal da identidade algebrica

### Lado A — C-075 (`REGISTRY.md`, F-09, confirmado 24/mai/2026)

```txt
c_5(P_p)       = p(p-1)/40 * c_3(Gamma)
3072*c_3(Gamma) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15*T5
T5              = sum_x chi(x)*a_x^2 + (p-3)
a_x             = traco de Frobenius de E_x: Y^2 = z(z-1)(z-x)
u               = a^2 - b^2,  p = a^2 + b^2  (Gauss)
```

### Lado B — este lab (`teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`)

```txt
S_512(p)   = p^3 - 54p^2 + 866p - 3579 + 12*u_p*p - 228*u_p + 15*T5(p)
c_3(Gamma) = S_512/3072
K_5(P_p)   = p(p-1)*S_512/122880
```

### Comparacao termo a termo

| # | Termo | Lado A (C-075) | Lado B (STV) | Veredito |
| --- | --- | --- | --- | --- |
| 1 | cubico | `p^3` | `p^3` | identico |
| 2 | quadratico | `-54p^2` | `-54p^2` | identico |
| 3 | linear | `+866p` | `+866p` | identico |
| 4 | constante | `-3579` | `-3579` | identico |
| 5 | termo em `u` | `+12u(p-19)` | `+12*u_p*p - 228*u_p` | identico (`12u(p-19) = 12up - 228u`, pois `12*19 = 228`) |
| 6 | termo em `T5` | `+15*T5` | `+15*T5(p)` | identico |
| 7 | normalizador de `c_3` | `3072*c_3(Gamma) = (...)` | `c_3(Gamma) = S_512/3072` | identico (mesma equacao reordenada; `S_512` do lado B **e** o lado direito de A) |
| 8 | incidencia para 5-cliques | `c_5 = p(p-1)/40 * c_3(Gamma)` | `K_5 = p(p-1)*c_3(Gamma)/40` | identico |
| 9 | forma composta | `c_5 = p(p-1)*S_512/122880` (apos substituir) | `K_5 = p(p-1)*S_512/122880` | identico (`40*3072 = 122880`) |
| 10 | definicao de `T5` | `sum_x chi(x)*a_x^2 + (p-3)` | `sum_{v=2}^{p-1} chi[v]*a_v^2 + p - 3` | identico, **incluindo o limite inferior `x>=2`** e o termo `+(p-3)` |
| 11 | traco `a_x` | `-Sum_z chi(z(z-1)(z-x))` | `-sum_t chi(t(t-1)(t-v))` | identico (so renomeia `z->t`, `x->v`) |
| 12 | `u` | `a^2-b^2`, `p=a^2+b^2` | `u_for_prime`: retorna `impar^2 - par^2` | identico (mesma convencao: o quadrado impar menos o par) |

Confronto feito contra o **codigo**, nao so contra a prosa:

- Lado A, `c5_final_verify.js`: `pureP(p) = (p-2)(p-3)(p-4) + 180(p-7) +
  300(p-4) - 45(p-3)(p-4) + 45(p-3) - 60 - 360`. Expandindo:
  `p^3` ; `p^2: -9-45 = -54` ; `p: 26+180+300+315+45 = 866` ;
  `const: -24-1260-1200-540-135-420 = -3579`. Ou seja
  `pureP(p) = p^3 - 54p^2 + 866p - 3579`, exatamente o prefixo do lado B.
  A identidade `pureP(p) == p^3-54p^2+866p-3579` tambem foi checada
  numericamente nos 15 primos (erro maximo absoluto `0`).
- Lado A, `computeT5`: laco `for (x = 2; x < p; x++)`, acumula
  `chi(x)*a_x*a_x`, retorna `weightedSum + (p - 3)`.
- Lado B, `validacoes/auditoria_mapa_complemento_512_v2.py`, `t5_value`:
  `sum(chi[v]*av[v]*av[v] for v in range(2, p)) + p - 3`; `a_values`:
  `-sum(chi[(t*(t-1)*(t-v)) % p] for t in range(p))`.
- Lado B, `validacoes/auditoria_mapa_complemento_512_final.py`,
  `formula_total(p,u,t5) = p**3 - 54*p*p + 866*p - 3579 + 12*u*p - 228*u + 15*t5`.

### Veredito da tarefa 1

**IDENTICAS.** Nenhuma diferenca de sinal, constante, termo ou limite de
somatorio. A cadeia `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a formula de
C-075 escrita com outra notacao: `S_512` e simplesmente o nome que este lab da
ao lado direito de `3072*c_3(Gamma)`, e `122880` e o nome que este lab da a
`40*3072`. Nao houve necessidade de acionar a parada da cautela 4 do briefing.

---

## Tarefa 2 — Checagem numerica cruzada

Script de scratch: `pesquisa/lab/scratch/B001_cross_check_c075_vs_stv.js`.
Ele **nao reconta cliques**: reimplementa a formula fechada de C-075 (usando
`pureP` na forma **fatorada original**, para nao depender da expansao feita a
mao acima) e compara contra numeros ja tabelados dos dois lados.

Primos comparados: **15** (`13,17,29,37,41,53,61,73,89,97,101,109,113,137,149`).
O `c5_data_2000.json` tem 16 primos `<=149`; o extra e `p=5`, que nao consta da
lista deste lab e foi deixado de fora da comparacao.

| Quantidade comparada | Fonte A | Fonte B | Erro maximo absoluto |
| --- | --- | --- | --- |
| `u` | formula C-075 (`uForPrime`) | coluna `u` de `auditoria_normalizacao_global_s512_k5.txt` | **0** |
| `T5` | `computeT5` de C-075 | coluna `T5` do mesmo `.txt` | **0** |
| `S_512` | `pureP(p) + 12u(p-19) + 15*T5` (forma fatorada) | coluna `S512` do mesmo `.txt` | **0** |
| `pureP` fatorado vs expandido | `c5_final_verify.js` | `p^3-54p^2+866p-3579` | **0** |
| `c_3(Gamma)` | `S_512/3072` via C-075 | coluna `c3` do `.txt` **e** campo `c3` de `c5_data_2000.json` (contado direto) | **0** |
| `c_5` / `K_5` | `p(p-1)/40 * c_3` via C-075 | coluna `K5` do `.txt`, `K5_40` de `auditoria_incidencia_k5_fator_40.txt`, e `p(p-1)S_512/122880` | **0** |

Todos os erros sao **diferencas absolutas inteiras**, nao relativas; todos
exatamente zero. `primos_com_divergencia: 0`. Status do script:
`CONCORDANCIA INTEIRA EXATA`.

Concordancia adicional digna de nota: os campos `u` e `c3` do
`c5_data_2000.json` (lab arquivado, mai/2026) coincidem **item a item** com as
colunas `u` e `c3` da tabela deste lab (jul/2026) nos 15 primos — inclusive os
quatro primos com `c_3(Gamma)=0` (`13,17,29,37`) e os valores
`41->5, 53->20, 61->20, 73->40, 89->100, 97->180, 101->144, 109->220,
113->275, 137->585, 149->700`. Os dois labs contaram o mesmo objeto e obtiveram
os mesmos inteiros, por caminhos independentes.

---

## O que parece estrutura

- A identidade e **exata e algebrica**, nao aproximada: os dois lados sao a
  mesma expressao apos renomear simbolos. Nao ha aqui nenhuma medicao de
  dependencia estatistica, entao os controles do §27 (shuffle, jitter,
  sensibilidade a binning) nao se aplicam — e nada surgiu durante a execucao
  que os exigisse.
- A concordancia numerica exata em 15 primos e **consequencia** da identidade
  formal, nao evidencia independente dela. O valor probatorio real da tarefa 2
  e servir de **teste de sanidade contra erro de transcricao** entre as duas
  notacoes — e ele passou.
- Os dois lados se complementam em cobertura: C-075 valida `c_3(Gamma)` ate
  `p<=1997` (147 primos); este lab valida o fator de incidencia `/40` por dupla
  contagem com `K_5` direto em `p in {29,37,41,53}`.

## O que parece ruido ou transiente

- Nada. Nao houve residuo, discrepancia, nem caso de borda. Os quatro primos
  com `S_512 = 0` (`13,17,29,37`) sao degenerados por `c_3(Gamma)=0` e
  concordam trivialmente dos dois lados; a concordancia nao-trivial vem dos 11
  primos com `c_3(Gamma) > 0`.
- O gate de tautologia (§44) **nao foi reaberto** para esta cadeia, conforme
  cautela 3 do briefing: C-075 ja e R3 confirmado no REGISTRY desde
  24/mai/2026. O gate segue integralmente valido para `c_6`/`W_3`/`c_7`, que
  esta nota nao toca.

---

## Classificacao recomendada

> **Validacao numerica de C-075 (`REGISTRY.md`, fronteira F-09, confirmado
> 24/mai/2026).** A composicao `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a
> **MESMA formula** de C-075, com notacao propria (`S_512` para
> `3072*c_3(Gamma)`; `122880` para `40*3072`).

Enquadramento **proibido** para esta cadeia: "resultado inedito", "R3 local
inedito", "formula original", "sem precedente direto localizado", "descoberta".
O precedente e C-075, interno ao proprio projeto (Artigo 5.3; AGENTS.md §17).

O trabalho computacional deste lab **permanece correto e integralmente valido**
— a normalizacao `/3072`, o fator de incidencia `/40` e a refutacao das
alternativas `/512`, `/20` e "soma ordenada como triangulos" seguem de pe. O
que muda e exclusivamente a **linguagem de originalidade**.

---

## Correcao de linguagem sugerida (NAO aplicada — edicao e do diretor)

`README.md` e `LOG_PESQUISA.md` sao protegidos (AGENTS.md §11 e §45). As frases
abaixo estao **listadas**, nao editadas.

### `README.md`

| Linha | Frase atual (trecho) | Correcao sugerida |
| --- | --- | --- |
| 47 | tabela, coluna "Precedencia localizada" da linha `c_3(Gamma)` / `K_5(P_p)` por aresta: *"Nenhum precedente direto localizado ate esta rodada; EPS/Wage/Atanasov param em `K_4` ou em triangulos no subgrafo dos quadrados"* | *"Precedente interno: claim **C-075** do `REGISTRY.md` (fronteira F-09, `labs_archive/ramsey_paley_clique/`, confirmado 24/mai/2026) — mesma formula. Na literatura externa, EPS/Wage/Atanasov param em `K_4` ou em triangulos no subgrafo dos quadrados."* Sugere-se tambem trocar o "Status interno" de *"manter como beta ate derivacao formal publicavel"* por *"validacao numerica de C-075; derivacao formal segue pendente"*. |
| 66 | *"Limite de linguagem: a ausencia de precedente direto encontrado nao prova originalidade. A formulacao deve permanecer como 'formula do lab validada computacionalmente e sem precedente direto localizado' ate haver derivacao formal e revisao bibliografica mais ampla."* | Substituir a formulacao obrigatoria: *"Limite de linguagem: esta cadeia **tem** precedente direto — C-075 no `REGISTRY.md` interno, confirmado em 24/mai/2026. A formulacao obrigatoria e 'validacao numerica de C-075, com notacao propria do lab'. A ausencia de precedente **externo** localizado segue sem provar originalidade e nao pode ser invocada para esta cadeia."* |
| 104 | *"Ate 23 Jul 2026, a busca registrada em `referencias/PRECEDENCIA_C5_T5.md` nao localizou formula direta para `K_5(P_p)` por aresta ou `c_3(Gamma)`."* | *"A busca registrada em `referencias/PRECEDENCIA_C5_T5.md` cobriu apenas literatura **externa** e nao localizou formula direta ate 23 Jul 2026; ela **nao** verificou o `REGISTRY.md` interno. Em 27 Jul 2026 constatou-se que o claim **C-075** (F-09, confirmado 24/mai/2026) ja contem exatamente esta formula."* |

### `LOG_PESQUISA.md`

| Linha | Frase atual (trecho) | Correcao sugerida |
| --- | --- | --- |
| 39 | tabela da camada `c₅`, ultima coluna: *"sem precedente direto localizado; EPS/Wage/Atanasov param em `K₄`"* | *"precedente interno **C-075** (REGISTRY, F-09, 24/mai/2026) — mesma formula; EPS/Wage/Atanasov (externos) param em `K₄`"*. Sugere-se tambem revisar o status 🟡 **beta**, ja que o conteudo esta confirmado como C-075. |
| 89-94 | item 6 do "o que NAO fazer": *"A busca de `K₅(P_p)`/`c₃(Γ)` nao achou precedente direto **no corpus local e em uma rodada de busca externa**... A formulacao obrigatoria continua sendo 'formula do lab validada computacionalmente e sem precedente direto localizado'."* | Este item **contradiz** o item 9 (linhas 106-123), ja corrigido. Sugere-se manter a regra geral (§17) mas remover `K₅(P_p)`/`c₃(Γ)` como exemplo dela e redirecionar: *"...(para `c₅`/`S_512`/`K₅` especificamente, ver item 9: ha precedente interno C-075 e a formulacao obrigatoria e 'validacao numerica de C-075')."* A lista de fontes sem OCR (PAR 1982, KR 1985/1987, Carlitz 1956) segue valida como ressalva bibliografica externa. |

Observacao: o item **9** do `LOG_PESQUISA.md` (linhas 106-123) **ja registra**
a correcao e o custo, e nao precisa de alteracao — esta nota o corrobora
numericamente. A inconsistencia remanescente esta entre o item 6 e o item 9, e
entre a tabela da linha 39 e o item 9.

---

## Recomendacao

**Manter como nota informativa, sem proposta nova de pesquisa** (nao propor
`STV-P-001`).

Justificativa: nao ha pergunta de pesquisa aberta aqui. A identidade e exata,
o precedente e interno e ja confirmado ha 2 meses, e a concordancia numerica e
zero-erro. Uma proposta `STV-P-001` so faria sentido para a **derivacao formal**
da cadeia (que continua pendente dos dois lados, e e um objeto diferente do que
este briefing pediu) — decisao que cabe ao diretor, nao a esta exploracao.

O que esta nota entrega para acao do diretor:

1. A confirmacao formal e numerica de que os dois objetos sao o mesmo.
2. A lista de 5 trechos (3 no `README.md`, 2 no `LOG_PESQUISA.md`) que precisam
   de correcao de linguagem de originalidade.
3. A observacao de cobertura entre `c5_final_verify.js` (valida `c_3`, `p<=1997`)
   e `auditoria_incidencia_k5_fator_40.py` (valida o fator `/40`), caso o
   diretor queira registrar a cadeia completa em algum lugar unico.

Nenhuma promocao foi feita em `hipoteses.md`, `avancos.md` ou
`propostas/fila.md`; nenhum veredito foi emitido.

## Desfecho

**ACEITA e ARQUIVADA em 2026-07-29 pelo diretor — nao virou proposta.**

Motivo: nao ha pergunta de pesquisa aberta nesta cadeia. A recomendacao da nota
foi seguida integralmente. Classificacao homologada: **validacao numerica de
C-075** (Artigo 5.3), nunca descoberta. Abrir `STV-P-001` gastaria uma
confirmacao para revalidar um claim ja R3 confirmado (`AGENTS.md` §1: claim
CONFIRMADO nao se re-pesquisa).

Acoes tomadas a partir desta nota, todas no ciclo de 29/jul:

| entrega da nota | destino |
|---|---|
| identidade formal + concordancia numerica | homologadas; linha `c₅`/`S_512`/`K₅` **encerrada** como objeto de pesquisa do loop |
| ressalva §43 (cobertura de `c5_final_verify.js`) | `LOG_PESQUISA.md` item **10** (com custo real) e `_governanca/LICOES-TRANSFERIVEIS.md` **LT-014**; nota nova na `OP-035` (o catalogo de oraculos precisa de coluna "quantidade asserida") |
| contradicao item 6 × item 9 × linha 39 | **corrigida** no `LOG_PESQUISA.md` (arquivo do diretor) |
| 3 trechos do `README.md` | **NAO aplicados** — §11 exige autorizacao explicita do dono. Escalados em `pesquisa/estado.md`, prontos para aplicar |
| derivacao formal da cadeia (apontada como pendente dos dois lados) | registrada como oportunidade **`OP-039`** no `ROADMAP.md`; quem decide se vale e o curador, nao o diretor |

Nada promovido em `hipoteses.md` / `avancos.md`; nenhum veredito emitido; nada
inserido no `brain/` (§41). `c₆`/`W₃`/`c₇` nao tocados.
