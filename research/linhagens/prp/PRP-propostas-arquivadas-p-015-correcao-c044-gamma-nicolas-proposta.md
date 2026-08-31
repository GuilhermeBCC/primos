---
id: PRP-propostas-arquivadas-p-015-correcao-c044-gamma-nicolas-proposta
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md`
> - **digest da origem:** `a57a5a6174ac6d0c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: entropia_salto_quadratico.js, verifica_gamma.cpp, check_o06.js, frente_a_nicolas.cpp

---
# Proposta P-015 — Correção de C-044 (4ª lei) + rótulo de γ + critério de Nicolas

> **Tipo:** Retratação parcial (C-044) + 2 correções documentais (γ, Nicolas)
> **Origem:** verificação dos resumos O-05 e O-06 para o Fable (Guilherme) + arqueologia dos scripts (agente)
> **Data:** 2026-07-13
> **ID:** esta é a **proposta P-015** (convenção local `P-NNN`). Se enactada, a retratação parcial de C-044
> recebe o ID **R-12** no REGISTRY §3 (próximo da sequência R-01…R-11). *Não confundir a proposta (P-015)
> com a retratação resultante (R-12).*
> **Decisão:** ⏳ Revisada por Guilherme; findings aceitos. **Enação pendente** — a retratação de C-044 e a
> correção de Nicolas em F-05 **só entram no REGISTRY/F-05 por ação do Guilherme via chat (§41)**.
> **Status do agente:** NÃO editei REGISTRY.md nem brain.db. A **varredura documental de γ (13 arquivos)
> foi aplicada** (autorizada explicitamente); a retratação de C-044 e o Nicolas de F-05 permanecem intocados.
> **⚠️ Verificação final (14/jul):** ampliou o Achado 1 — a fonte do ³ é um **slip algébrico** em
> `horizonte_eventos_primos.md:119` (não só a conclusão em obj_5:20). Mapa e checklist atualizados. Isto
> **confirma** a retratação (o ³ é erro, não alternativa) mas mostra que **havia um 2º alvo não mapeado** —
> por isso a proposta **não estava pronta para enação cega**; agora está completa.

---

## Resumo em uma linha

**Três** erros de **documentação** (não de código, não fabricação), todos da mesma classe *(validação sã,
doc errada)*: (1) a **4ª lei de C-044** está algebricamente errada ($(\ln\ln X)^2$, não $^3$); (2) os
**percentuais de erro de γ** são erros absolutos rotulados como %; (3) o **critério de Nicolas** em F-05
está enunciado com a função de Robin e direção invertida (Achado 3, da revisão de O-06).

---

## Achado 1 — 4ª lei de C-044: expoente errado (retratação parcial)

**Como está registrado (C-044, "4 Leis Termodinâmicas Primorial"):**
> 4ª lei: $H\cdot T \sim (\ln\ln X)^3$ — "quase-constante aritmética"

**Problema (álgebra + código):**
- 1ª lei (código `entropia_salto_quadratico.js`, `H_bit = binaryEntropy(p_prime)`, $p_{\text{primo}}\propto 1/\ln X$): $H \sim \dfrac{\ln\ln X}{\ln X}$.
- 2ª lei (mesmo script, `T = W/I_new`, projeção linha 273 e **conclusão explícita linha 289**): $T \sim \ln X\cdot\ln\ln X$. **CONFIRMADA pelo código.**
- Produto: $H\cdot T \sim \dfrac{\ln\ln X}{\ln X}\cdot \ln X\ln\ln X = (\ln\ln X)^2$ — **identicamente**, não $(\ln\ln X)^3$.

**O script `entropia_salto_quadratico.js` nunca calcula nem afirma $(\ln\ln X)^3$.** O "³" existe só na
documentação de C-044. A 2ª lei está correta; **o erro está isolado na 4ª lei.**

**🔎 FONTE DO ERRO LOCALIZADA (verificação final, 14/jul):** o ³ nasce em
`analises/horizonte_eventos_primos.md:119`, num **slip algébrico**. A eq. de estado (linha 115) está certa:
$H\cdot T=\frac{2\varphi}{P\#}\,p\log_2(1/p)\cdot\ln X\ln\ln X$. Mas no passo "boxed" (119) a entropia foi
escrita com um fator $\ln\ln X$ **extra**: usaram $H\propto\frac{\ln\ln X\cdot\log_2(\ln X/c)}{\ln X}$ quando
$H=p\log_2(1/p)\propto\frac{\log_2(\ln X/c)}{\ln X}\sim\frac{\ln\ln X}{\ln X}$. Com o fator espúrio →
$(\ln\ln X)^3$; sem ele → $(\ln\ln X)^2$, consistente com o código. **Confirma a retratação e resolve a
ressalva do Red Team (§29.2): o ³ é erro de álgebra, não definição alternativa válida.**

**Por que não é decidível por dados (reforço):** entre $10^6$ e $10^{18}$, $\ln\ln X$ varia de 2.63 a 3.72
(fator 1.42 em 12 ordens de grandeza). Nenhum fit distingue expoente 2 de 3 nessa janela — a questão é
**algébrica, não empírica**.

**Recomendação:** corrigir a 4ª lei de C-044 para $H\cdot T \sim (\ln\ln X)^2$ **ou** marcar a 4ª lei como
retratada. Retratação **parcial**: as leis 1ª, 2ª e 3ª de C-044 permanecem válidas.

---

## Achado 2 — Medição de γ: erro absoluto rotulado como percentual (correção documental)

**Como está documentado** (`obj_5_fisica_termodinamica/README.md`, `brain/README.md`, `resultado_pnt_fita.md`):
> "γ medível via popcount: erro **23%** em P=7 → **0.43%** em P=997"

**Problema (arqueologia de `verifica_gamma.cpp` + `resultado_pnt_fita.md`):**
- O código está **correto**: calcula `erro = |gamma_est - γ|` (absoluto) **e** `erroPct = erro/γ*100` (relativo).
- O `resultado_pnt_fita.md` registrou a coluna de **erro absoluto**: 0.23296 (P=7), 0.00431 (P=997).
- Os READMEs a jusante pegaram esses **absolutos**, multiplicaram por 100 e anexaram "%":
  0.233 → "23%", 0.0043 → "0.43%". Faltou dividir por $\gamma\approx 0.5772$.

**Valores corretos:**
| P | erro absoluto (reproduzido) | erro relativo correto = abs/γ |
|:-:|:---------------------------:|:-----------------------------:|
| 7 | 0.2329 | **40.4%** |
| 997 | 0.00431 | **0.75%** |

Verificação manual P=7: $\prod_{p\le7}(1-1/p)=8/35=0.22857$; $-\ln(0.22857\times\ln 7)=0.8101$;
$|0.8101-0.5772|=0.2329$ (bate com a doc); relativo $0.2329/0.5772=40.4\%$.

**Isto NÃO é um claim registrado** (não há C-NNN para a medição de γ — é a teoria C13 fita↔PNT). Logo é
correção **documental**, não retratação de registry. O fenômeno (convergência, $\text{erro}\times\ln P\to 0$)
é **real e sólido**; só o rótulo "%" está errado.

**Sutileza importante (registrada na 2ª auditoria):** existem **três** quantidades sendo confundidas —
1. **erro absoluto do estimador** $|\hat\gamma-\gamma|$ = 0.233 (P=7), 0.0043 (P=997) — é o que a coluna "erro de γ" contém;
2. **erro relativo do estimador** $|\hat\gamma-\gamma|/\gamma$ = **40.4%**, **0.75%**;
3. **erro relativo do produto de densidade** $|density\cdot\ln P - e^{-\gamma}|/e^{-\gamma}=|\text{ratio}-1|\approx 0.4\%$ em P=997.
Os valores 0.233 e $|\text{ratio}-1|$ **coincidem numericamente** (pois $-\ln(\text{ratio})\approx 1-\text{ratio}$).
Logo "0.43%" é **defensável** como quantidade (3), mas **enganoso** se lido como (2). A leitura mais natural
de "erro de γ em %" é (2) → então os números certos são **40.4% / 0.75%**.

**Recomendação:** em cada documento, declarar explicitamente a quantidade. Se for precisão do estimador de γ,
usar "erro relativo 40.4% → 0.75%" **ou** "erro absoluto 0.233 → 0.0043". Nunca "23% / 0.43%" sem qualificar.

### Propagação (mapa completo — descoberto na 2ª auditoria)

O rótulo "23% → 0.43%" está em **~13 arquivos**. ⚠️ Alguns são **LOGs append-only / resultados históricos**
que **NÃO devem ser reescritos** (são registro do que foi feito, com carimbo de data) — apenas anotados.

**Docs atuais/autoritativos (candidatos a correção):**
- `objetivos/obj_5_fisica_termodinamica/README.md:39`
- `objetivos/obj_1_geracao_primos/README.md:41`
- `descobertas/PESQUISA.md:174`
- `.research/CONSOLIDADO_PESQUISAS.md:40`
- `.research/COMPILADO_RESULTADOS_2026.md:218`
- `shared/teorias/contribuicoes_originais_v1.md:502,509`
- `shared/teorias/fita_binaria_objeto_fundamental_v1.md:89`
- `pesquisas/ponte_mat_cs/README.md:57` *(este é a quantidade (3), erro do produto — provavelmente já correto)*

**Histórico/LOG (NÃO reescrever, no máximo anotar):**
- `concluidas/motor_binario/LOG_PESQUISA.md:155`, `concluidas/motor_binario/RESUMO.md:14`
- `concluidas/motor_binario/resultado_pnt_fita.md:38`, `pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md:38`
- `pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md:89`

**4ª lei $(\ln\ln X)^3$ — mapa CORRIGIDO (verificação final, 14/jul):** são **duas** ocorrências, não uma:
- `objetivos/obj_5_fisica_termodinamica/README.md:20` — a **conclusão** ("H·T ~ (ln ln X)³").
- `objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md:119–121` — a **derivação-fonte**,
  com o slip algébrico (fator $\ln\ln X$ extra em $H$). **Corrigir as duas:** conclusão →$(\ln\ln X)^2$; e o
  boxed:119 removendo o $\ln\ln X$ espúrio (o que faz o resultado cair para $(\ln\ln X)^2$ naturalmente).

---

## Achado 3 — Critério de Nicolas enunciado errado (correção documental)

> Descoberto na revisão do resumo O-06 (Guilherme, 2026-07-13). **Mesma classe dos achados 1 e 2:**
> validação sã, documentação errada.

**Como está escrito** (`fronteiras/F-05_teoria_rh.md:31`):
> "Nicolas sem violações: $\sigma(n) > e^\gamma \cdot n \cdot \ln\ln n$ para todo $n$ testado até 50.8M."

**Problema:** isto **mistura duas desigualdades distintas** — usa a *função de Robin* ($\sigma(n)$) com a
*direção de Nicolas* ($>$). O enunciado híbrido é **falso**: falha em 99.972 de 100.000 inteiros (1ª violação
em $n=7$: $\sigma(7)=8 < e^\gamma\cdot 7\cdot\ln\ln 7 = 8.30$). Verificado numericamente (`check_o06.js`).

**Enunciados corretos (ambos equivalentes a RH, verificados):**
- **Nicolas:** $\dfrac{N_k}{\varphi(N_k)} > e^\gamma\ln\ln N_k$ para **todo primorial** $N_k=2\cdot3\cdots p_k$
  (0 violações até $k\approx 1.5\times10^5$; margem final +0.0025).
- **Robin:** $\sigma(n) < e^\gamma\, n\ln\ln n$ para todo $n>5040$ (0 violações; as **26 exceções clássicas**
  $\le 5040$ são previstas pelo teorema).

**Validação está sã (não é retratação de claim):** o código de C-041 (`frente_a_nicolas.cpp`) testou a
**razão correta** — o log da `ponte_mat_cs` registra "Nicolas ratio = 1.01 (>1)". Logo **C-041 "0 violações"
permanece válido**; só a prosa de F-05 está errada.

**Propagação (grep):** o erro está **contido em F-05:31** apenas. Os demais arquivos enunciam Nicolas
corretamente via $\prod(p/(p-1)) > e^\gamma\ln\ln P\#$ (ex.: `roadmap_rh.md:36`, `resultado_sonda_rh.md:86`),
que é $N/\varphi(N)$. **Recomendação:** corrigir a única linha `F-05_teoria_rh.md:31`.

---

## Red Team desta correção (§29 — contra-auditoria antes de retratar)

1. **O código do Red Team (arqueologia) está correto?** Sim — `verifica_gamma.cpp` reproduz o absoluto
   0.233 em P=7 (verificado à mão); `entropia_salto_quadratico.js` linha 289 afirma $T\sim\ln X\ln\ln X$.
2. **O "³" pode vir de uma medição diferente e correta?** ✅ **RESOLVIDO (verificação final).** A fonte do ³
   foi localizada — `horizonte_eventos_primos.md:119` — e é um **erro de álgebra** (fator $\ln\ln X$ extra em
   $H$), **não** uma definição alternativa válida. A própria eq. de estado da linha 115, simplificada
   corretamente, dá $(\ln\ln X)^2$. Ressalva da 1ª versão **encerrada**; expoente correto = 2, com a origem
   do erro agora identificada.
3. **A correção de γ é robusta?** Sim — é aritmética exata (abs/γ), não estatística.

**Conclusão:** ambas as correções passam na contra-auditoria. A de γ é certa (aritmética). A da 4ª lei é
certa dada a definição de $T$ no código; a única via de reversão seria um script alternativo não localizado.

---

## Arquivos de evidência (rastreio)

- `codigo/pesquisas/ponte_mat_cs/codigo/verifica_gamma.cpp` — script de γ (correto)
- `pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md` — registra os erros absolutos 0.233 / 0.0043
- `codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js` — define $T=W/I$, conclui $T\sim\ln X\ln\ln X$

## Checklist de enação (Guilherme, via chat §41)

- [ ] **REGISTRY.md §3 (retratações):** adicionar a linha R-12 (texto pronto abaixo).
- [ ] **REGISTRY.md — C-044:** anotar na coluna Evidência que a 4ª lei foi corrigida para $(\ln\ln X)^2$ (retratação parcial; leis 1ª–3ª intactas).
- [ ] **`obj_5_fisica_termodinamica/README.md:20`:** 4ª lei $(\ln\ln X)^3 \to (\ln\ln X)^2$ (conclusão).
- [ ] **`obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md:119–121`:** remover o $\ln\ln X$
  espúrio em $H$ (boxed:119) e a conclusão:121 → $(\ln\ln X)^2$. **(descoberto na verificação final)**
- [x] ~~**`obj_5/README.md:39`** e **docs restantes de γ** (obj_1:41, PESQUISA:174, CONSOLIDADO:40, COMPILADO:218, contribuicoes_originais, fita_binaria×2, RESUMO, LOG, resultado_pnt_fita×2, ponte README):~~ **✅ FEITO pelo agente — 13 arquivos, terminologia explícita.**
- [x] ~~Confirmar outras ocorrências de $(\ln\ln X)^3$~~ **✅ verificação final (14/jul): achou a 2ª ocorrência** (`horizonte:119–121`, a derivação-fonte). Ambas já no checklist acima.
- [x] ~~**LOGs/históricos:**~~ clarificados sem reescrever o registro datado.
- [ ] **`fronteiras/F-05_teoria_rh.md:31`:** corrigir enunciado de Nicolas (Achado 3). Grep confirma que é a
  **única** ocorrência errada; C-041 permanece válido (não é retratação). Ainda **não aplicado** pelo agente
  (Guilherme pediu para propor junto de P-015, não varrer).
- [ ] **`fable/revisados/resumo_O-05_...:122` (§7):** **pós-enação**, trocar "4ª lei … ajuste empírico … R1"
  por "expoente corrigido para 2 (R-12)". (pendência achada na verificação independente do Guilherme)

### Linha R-12 pronta para o REGISTRY §3

```
| R-12 | "4ª lei: H·T ~ (ln ln X)³" (C-044) | 14/jul | **Causa: duplicação do fator assintótico na substituição 115→119** (`horizonte:119` — contou $\log_2(1/p)\sim\ln\ln X$ e o termo exato ao mesmo tempo). 3 linhas independentes dão expoente **2**: leis 1ª+2ª; eq. de estado:115 bem expandida; código. Retratação **PARCIAL** — leis 1ª–3ª e a fenomenologia intactas ("quase-constante" é *mais* verdadeiro com ² que com ³). | §29 + verificação final |
```

> **Nota do agente:** o "erro de γ" (23%/0.43%) NÃO é claim registrado (não há C-NNN), então não gera linha
> de retratação — é só correção documental. Só a 4ª lei (C-044) precisa de linha R-12.

## Registro de aplicação (o que o agente JÁ fez vs. o que resta)

**Feito pelo agente (nesta sessão):**
- Arqueologia dos scripts-fonte (γ e 4ª lei) — causas-raiz identificadas.
- Proposta P-015 documentada, com Red Team (§29) e mapa de propagação (~13 arquivos).
- Resumo O-05 (em `fable/revisados/`) atualizado com a resolução e link para esta proposta.
- ✅ **Varredura de γ APLICADA nos 13 arquivos (autorizada por Guilherme, 2026-07-13).** Cada ocorrência
  agora declara explicitamente a quantidade: erro **absoluto** |γ̂−γ| (0.233→0.0043), erro **relativo do
  estimador** (40.4%→0.75%), ou erro **relativo do produto de densidade** |ratio−1| (nos `fita_binaria`
  e `ponte_mat_cs/README`, onde 23.6%/0.43% já eram corretos para essa quantidade). LOGs históricos foram
  clarificados, não reescritos.

**Reservado ao Guilherme (§41 — não executado pelo agente):**
- Enação no REGISTRY.md/brain.db (linha R-12 + nota em C-044) via chat.
- Correção da 4ª lei $(\ln\ln X)^3 \to (\ln\ln X)^2$ em `obj_5/README.md:20` (claim-substance da retratação;
  não é γ, então não entrou na varredura desta sessão — aguarda enação junto de R-12).

---

## Re-validação numérica — a armadilha a evitar (guia)

Se alguém for "confirmar o expoente 2 nos dados", **não ajuste expoente de $\ln\ln X$**: entre $10^6$ e
$10^{12}$, $\ln\ln X$ varia só de 2.63 a 3.32 — nenhum fit distingue 2 de 3, e um fit ingênuo "confirma"
qualquer um. **Teste correto (falseável):** plotar a razão
$$\frac{H\cdot T}{\ln\ln X\cdot\log_2(\ln X/c)}$$
e verificar convergência à **constante** $\dfrac{2\varphi c}{P\#\ln 2}$. Razão→constante é falseável em faixa
finita; expoente ajustado não é. Os termos finitos ($-\log_2 c$, o $1/\ln 2$) não são desprezíveis nessa
faixa — o modelo exato os absorve. (Aplicação direta do §32 e da §43.)

## Correção exata (linhas 119 e 121 de `horizonte_eventos_primos.md`)

- **Linha 119 (boxed):** remover o $\ln\ln X$ espúrio de $H$ →
  $H\cdot T \approx \frac{2\varphi c}{P\#}\cdot\frac{\log_2(\ln X/c)}{\ln X}\cdot\ln X\ln\ln X
  = \frac{2\varphi c}{P\#}\log_2\!\big(\tfrac{\ln X}{c}\big)\ln\ln X \sim \frac{2\varphi c}{P\#\ln 2}(\ln\ln X)^2$.
- **Linha 121:** "cresce como $\ln\ln X\cdot\log_2(\ln X/c) \sim (\ln\ln X)^2/\ln 2$ — extremamente devagar."

## Sequência de enação recomendada

1. **Backup do REGISTRY.md** (commit git antes da enação — rede de segurança).
2. **Enação R-12 via chat (§41):** linha de retratação (Causa acima) + nota em C-044.
3. **Correções documentais (A)** — agente aplica: `obj_5:20`, `horizonte:119–121`, `F-05:31`.
4. **Atualizar** `fable/revisados/resumo_O-05:122` (§7) → "² (R-12)".
5. **Investigar `brain.db` zerado** como issue de integridade separada (nota abaixo).

> **`brain.db` (0 bytes) — direção de sync verificada segura:** `STATE.md:14` define REGISTRY.md como SSoT
> com sync automático **REGISTRY → brain.db**. O db vazio será **regenerado** a partir do REGISTRY (o risco
> só existiria se a direção fosse db→REGISTRY). Ainda assim, descobrir **por que** zerou é uma issue à parte:
> um sync que falha em silêncio hoje pode falhar na direção errada amanhã.
