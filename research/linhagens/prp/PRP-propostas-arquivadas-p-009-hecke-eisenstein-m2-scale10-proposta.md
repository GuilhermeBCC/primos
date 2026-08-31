---
id: PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md`
> - **digest da origem:** `2931559a0023d787…`
> - **o original declara:** *"Status:** ✅ **ENCERRADA E ARQUIVADA (2026-07-20)** — Claim 1 → **C-106**; Claim 2 → **C-108** (reformulado como obstrução)"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fatoracao_hecke_eisenstein.py, m2_ec_logdetrend_scale10.cpp, fatoracao_hecke_gauss.py

---
# Proposta P-009: Fatoração de Hecke em Eisenstein e Análise M₂ em Escala 10¹⁰

**Data:** 2026-05-28 (Auditada em 30-mai-2026)  
**Autor:** Guilherme Farias Lima  
**Status:** ✅ **ENCERRADA E ARQUIVADA (2026-07-20)** — Claim 1 → **C-106**; Claim 2 → **C-108** (reformulado como obstrução)  
**Frentes:** F-02 (Curvas Elípticas & CM), O-07 (Hecke L-factorization)

---

## ⚖️ DECISÃO 2026-07-16 (avaliação Guilherme + verificação independente do agente)

**Claim 1 (Hecke/Eisenstein CM) — ✅ ENACTADO como C-106** (NÃO "C-075", que já é o c₅ de Paley — ID reatribuído). Verificação independente: assinatura CM em **221/221 inertes** ($a_p=0$) + **206/206 split** ($4p-a_p^2=3b^2$), 0 violações (excl. má redução {2,3,7}). Postura epistêmica exemplar (atribui a Deuring/Ireland–Rosen; reivindica só a verificação computacional). Adições incorporadas ao claim: caso inerte, primos de má redução {2,3,7}, convenção primário/sinal ($\pi\equiv 2 \bmod 3$).

**Claim 2 (M₂ em 10¹⁰, proposto como "C-076" — também ocupado) — ❌ DEVOLVIDO.** Duas exigências antes de enactar:
1. **Seção de conformidade com R-09.** A F-02 já retratou exatamente esta metodologia (R-09: "Σa_p/√p é soma correta para M₂ EC" — a variância era o termo trivial $O(X/\ln X)$, não sinal GRH). A proposta não cita R-09 nem demonstra que o estimador atual **remove o termo trivial**. É condição de enação.
2. **Justificar ou remover o fator $\sqrt{\ln X}$ de Kummer** (0.41→0.44) — parece terminologia importada da frente binomial sem derivação aqui.

Reapresentar com θ no formato do C-040 (por década, com estabilidade de janela), idealmente já em 10¹¹–10¹² usando a própria engine (C-107, registrada como artefato técnico da F-02).

### ✅ ATUALIZAÇÃO 2026-07-17 — Muro R-09 VERIFICADO (a exigência #1 foi executada)

Rodei a verificação (lab `curvas_elipticas_schoof/verify_r09_wall_resultado.md`) em vez de assumir por analogia.
**Resultado: o estimador de C-076 mede a variância trivial, provadamente.** Mecanismo: $\mathrm{Var}(S(X))$ é
dominada pela diagonal $\sum_{p\le X}a_p^2/p$, que por Sato-Tate $\sim X/\ln X$ (razão medida $\approx 1.09$, constante
em 4 escalas) e é **invariante à ordem** (soma de quadrados). Logo $|S(X)|\sim\sqrt{X/\ln X}$ força $\theta\to 0.5^-$
(os 0.41–0.44) **com ou sem GRH**. O sinal dos zeros está nas covariâncias off-diagonais que o M₂ não resolve.

**Decisão final: C-076 ENCERRADO como resultado negativo VERIFICADO** (não abandonado por suspeita). Vai para o
paper de O-06 como **obstrução documentada** (não como evidência de GRH). O fator $\sqrt{\ln X}$ (exigência #2) é
um ajuste ad-hoc dentro desse regime trivial — irrelevante dado o encerramento. **Engine C-107 sobrevive.**

---

## Contexto

Esta proposta consolida os dois avanços principais obtidos na sessão de pesquisa de 27-28/mai/2026:

1. **Extensão da Fatoração de Hecke** do domínio de Gauss $\mathbb{Z}[i]$ (já validado em C-016) para o domínio de Eisenstein $\mathbb{Z}[\omega]$, validando-a para a curva criptográfica secp256k1 ($y^2 = x^3 + 7$, com CM por $D = -3$).
2. **Análise estatística $M_2$ em escala estendida $10^{10}$** usando o método algébrico da fatoração de Hecke como engine de cálculo rápido de $a_p$.

Ambos os resultados decorrem diretamente da frente F-02 e do objetivo O-07 registrados no REGISTRY.md.

---

## Claim 1: Fatoração de Hecke Exata sobre $\mathbb{Z}[\omega]$

**ID Proposto:** C-075  
**Tipo:** Resultado Validado Numericamente (R3)  
**Descrição:**

A L-função da curva elíptica $E: y^2 = x^3 + 7$ (secp256k1) se fatora exatamente como L-função de Hecke sobre os inteiros de Eisenstein $\mathbb{Z}[\omega]$. Para primos split $p \equiv 1 \pmod 3$, o rastro de Frobenius é dado pela fórmula do resíduo sêxtuplo (Ireland & Rosen, Cap. 18, §3, Teorema 4):

$$ a_p = - 2\mathrm{Re}(\bar{\pi} \cdot \chi_6(4D)) $$

onde:
- $\pi \in \mathbb{Z}[\omega]$ é o gerador primário ($\pi \equiv 2 \pmod 3$) tal que $p = \pi\bar{\pi}$
- $\chi_6(4D) = (4D)^{(p-1)/6} \bmod \pi$ é o símbolo de resíduo sêxtuplo
- $D = 7$ é o parâmetro da curva

A expansão dos coeficientes de Dirichlet $a_n(E)$ (da curva) e $b_n$ (do caráter de Hecke $\psi$) usando multiplicatividade aritmética confirma a igualdade exata $a_n = b_n$ para todo $n \le 10000$ com **erro absoluto zero** (0 mismatches).

**Evidência:**
- [fatoracao_hecke_eisenstein.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_eisenstein.py) — 168 primos split testados por contagem direta, 10000 coeficientes de Dirichlet comparados
- A fórmula é um resultado clássico (Deuring 1936, Ireland & Rosen 1990). A contribuição é a implementação e validação numérica completa para a curva criptográfica da rede Bitcoin.

**Observação sobre Originalidade:**  
A fatoração de Hecke para curvas CM é um teorema clássico (Deuring). Este claim documenta a **verificação computacional explícita** para a curva secp256k1, incluindo a aritmética de normalização primária em $\mathbb{Z}[\omega]$ e a expansão completa da série de Dirichlet — que não existia anteriormente neste repositório.

---

## Claim 2: Estatística $M_2$ para $L(E, s)$ em Escala $10^{10}$

**ID Proposto:** C-076  
**Tipo:** Resultado Validado Numericamente (R3)  
**Descrição:**

A estatística $M_2$ log-detrended para a L-função da curva secp256k1 foi calculada pela primeira vez até a escala $10^{10}$ (455 milhões de primos). O expoente crítico $\theta$ foi estimado como:

- $\theta_{\text{log-log}} = 0.41$ (slope direto)
- $\theta_{\text{corrigido}} = 0.44$ (com fator de Kummer $\sqrt{\ln X}$)

Ambos são consistentes com convergência lenta para o expoente GRH $\theta = 1/2$.

**Evidência:**
- [m2_ec_logdetrend_scale10.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp) — Engine C++ com crivo segmentado e cálculo algébrico de $a_p$
- [m2_scale10_results.txt](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_scale10_results.txt) — Log de saída completo

**Observações Red Team:**
- A coluna $a = 0.50$ na tabela de janelas **não demonstra estabilidade verdadeira** (variação de 15× entre janelas). O expoente $\alpha = 0.50$ mostra a menor taxa de crescimento entre os candidatos, mas não constância.
- O valor $\theta = 0.44$ está 12% abaixo de $0.50$, indicando que a convergência é lenta e possivelmente requer escalas $> 10^{12}$ para se estabilizar.
- A claim NÃO afirma "confirmação" da GRH, apenas **consistência direcional**.

---

## Subproduto Técnico: Engine Algébrica 60× Mais Rápida

A fórmula do resíduo sêxtuplo elimina completamente a aritmética de curvas elípticas do cálculo de $a_p$ para curvas CM com $D = -3$, substituindo-a por:
1. Cornacchia Euclidiano: $O(\log^2 p)$
2. Uma exponenciação modular: $O(\log^2 p)$
3. Lookup em 6 raízes de unidade: $O(1)$

Isso permitiu processar 455M primos em **389 segundos** (~6.5 min), comparado com ~37 min para apenas $10^9$ na abordagem por point counting anterior.

---

## Inventário de Artefatos Produzidos nesta Sessão

### Scripts Permanentes (obsidian/labs/)
| Arquivo | Descrição |
|---------|-----------|
| [fatoracao_hecke_gauss.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_gauss.py) | Fatoração de Hecke sobre $\mathbb{Z}[i]$ para $y^2 = x^3 - x$ (sessão anterior) |
| [fatoracao_hecke_eisenstein.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_eisenstein.py) | Fatoração de Hecke sobre $\mathbb{Z}[\omega]$ para $y^2 = x^3 + 7$ (secp256k1) |
| [m2_ec_logdetrend_scale10.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp) | Engine C++ de alta performance para $M_2$ até $10^{10}$ |
| [m2_scale10_results.txt](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_scale10_results.txt) | Resultados da análise $M_2$ em escala $10^{10}$ |

### Propostas Atualizadas (obsidian/brain/propostas/)
| Proposta | Status |
|----------|--------|
| [P-006 PROPOSTA_PROVA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md) | Prova formal da multiplicatividade espectral em $\mathbb{Z}[i]$ — redigida nesta sessão |
| [P-007 PROPOSTA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-007_ruido_multinomial_linear/PROPOSTA.md) | Lei parabólica de carries — auditada e rebaixada para R2 nesta sessão |
| [P-008 PROPOSTA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-008_densidade_nula_multidimensional/PROPOSTA.md) | Decaimento sub-exponencial trinomial — escala estendida a $N=120$ nesta sessão |

### Oportunidades Cadastradas no REGISTRY.md
| ID | Descrição | Status |
|----|-----------|--------|
| O-07 | Hecke L-factorization | 🟢 EM FOCO → ✅ EXECUTADO |
| O-08 | Carries estocásticos $C(m)$ para binomiais | 🟡 ABERTA |
| O-09 | Generalização dimensional de expoentes $\alpha_D$ | 🟡 ABERTA |

---

## Red Team Consolidado

### O que foi validado com sucesso (R3)
1. ✅ Fatoração de Hecke em $\mathbb{Z}[\omega]$ com erro exato zero até $N=10000$
2. ✅ Cálculo de $M_2$ para 455M primos em escala $10^{10}$, estimando $\theta \in [0.41, 0.44]$

### O que foi rejeitado ou rebaixado
1. ❌ Claim C-074 (R2) — removido do REGISTRY.md por violar regra de rigor mínimo $\ge$ R3
2. ⚠️ A afirmação original de "estabilidade em $a=0.50$" na análise $M_2$ — rejeitada por análise Red Team (dados mostram tendência decrescente, não constância)

### Riscos pendentes
1. A prova formal em [PROPOSTA_PROVA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md) contém gaps heurísticos no Passo 2 (a multiplicatividade é argumentada por analogia com Perron-Frobenius, não demonstrada axiomaticamente). Isso mantém P-006 como claim empírico R3, não como teorema formal R4.

---

## Ação Solicitada

1. **Injetar C-075** no REGISTRY.md (Fronteira F-02, nível R3)
2. **Injetar C-076** no REGISTRY.md (Fronteira F-02, nível R3, com a redação conservadora auditada)
3. **Atualizar O-07** de "🟢 EM FOCO" para "✅ EXECUTADO"
4. **Atualizar F-02** para refletir os 2 novos claims

---

## ✅ ENCERRAMENTO (2026-07-20) — proposta arquivada, 2 claims enactados

Decisão do Guilherme (chat, §41): cada proposta pendente vira **claim + arquivo** ou **volta ao lab + exclusão**.
Esta foi pela primeira via — ambos os claims foram enactados no REGISTRY.

| claim da proposta | destino | ID |
|---|---|---|
| Claim 1 — Hecke/Eisenstein CM (secp256k1) | ✅ enactado (verificação: 221/221 inertes + 206/206 split) | **C-106** (+ **C-107**, engine) |
| Claim 2 — M₂ em 10¹⁰ ("θ=0.44 como evidência de GRH") | ⚠️ **reformulado** e enactado como **obstrução** | **C-108** |

**Sobre o Claim 2 — a exigência #1 foi cumprida e o resultado foi negativo.** A condição de enação era demonstrar
que o estimador remove o termo trivial. A verificação (2026-07-17, `labs/curvas_elipticas_schoof/`) mostrou o
**oposto**: o estimador *é* o termo trivial — a diagonal $\sum a_p^2/p\sim X/\ln X$ domina, é invariante à ordem
(confirmado por shuffle) e força $\theta\approx0.44$ **independentemente de GRH**. Logo:

- ❌ o Claim 2 **não** se sustenta como evidência de GRH (era o que ele reivindicava);
- ✅ mas o **mecanismo verificado** é um resultado negativo sólido e citável → **C-108**;
- a exigência #2 (fator $\sqrt{\ln X}$ de Kummer) tornou-se **moot** — o estimador foi descartado como sonda de GRH.

**Onde a linha continua:** lab `curvas_elipticas_schoof` (ativo). Para ressuscitar M₂-EC seria preciso um
estimador que **subtraia a diagonal** e meça só o termo fora-da-diagonal — problema em aberto, não agendado.
