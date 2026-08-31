---
id: PSQ-18-cobertura-modular
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_gaps/18_cobertura_modular.md`
> - **digest da origem:** `80ee209d50a9df54…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Teoria da Cobertura Modular e Amplificação de Bacias Compostas

Este documento consolida a formulação teórica e empírica para o estudo de Prime Gaps induzidos por Otimização Modular (Covering Systems).

## 1. O Fenômeno e a Hipótese Central

A heurística otimiza fases residuais módulo $p \le B$ para maximizar a cobertura de um intervalo alvo $K$. A conversão pelo Teorema Chinês dos Restos (CRT) produz um inteiro $X$.

**Descoberta Central:** Soluções condicionadas a cobrir $K$ tendem a se inserir em regiões compostas significativamente maiores que $K$ (Amplificação Espontânea). No entanto, o grau de amplificação depende estritamente do objetivo da função de energia e da folga modular disponível.

Existem três eixos independentes na arquitetura geométrica de uma solução:
1. **Viabilidade:** A janela $K$ está coberta ($H_K = 0$)?
2. **Robustez Interna:** Quão densa e redundante é a cobertura dentro de $K$ (baixo $F$, alto $R_K$)?
3. **Elasticidade Lateral:** Quão extensa é a bacia composta natural fora de $K$ (alto $A_c$)?

## 2. Taxonomia dos Regimes de Cobertura

O Excesso de Redundância Local ($E_R = R_K - \sum 1/p$) define a "folga modular":

*   **Aleatório ($B \dots$):** CRT não-condicionado produz $A_c$ fortemente negativo. A amplificação não é artefato natural dos números gigantescos.
*   **Crítico Condicionado ($E_R \approx 0$):** O sistema apenas redistribui a densidade natural. Cobrir $K$ consome toda a liberdade combinatória. Qualquer solução viável já força uma bacia moderada, sem espaço para otimização profunda.
*   **Supercrítico ($E_R > 0$):** Há massa de cobertura sobressalente. A heurística pode escolher ativamente entre fortalecer o centro (Robustez) ou alargar a bacia (Elasticidade).

## 3. O Efeito Elástico da Redundância

Observou-se experimentalmente o **trade-off entre densidade interna e elasticidade lateral**. 
Ao penalizar a fragilidade interna, a heurística concentra excessivamente as sombras dos primos umas sobre as outras dentro de $K$. Isso cria uma "rolha" altamente redundante no centro, mas comprime a malha, puxando as "caudas laterais" para dentro e encolhendo o Gap Real. 
A primeira solução válida não-otimizada preserva uma malha frouxa (elástica), permitindo vazamento lateral mais agressivo.

## 4. Métricas Oficiais

*   **Fator de Amplificação ($A_c$):** Mede o excedente absoluto de compostos: $A_c = \frac{C_{real} - K}{K}$
*   **Redundância Média ($R_K$):** Sombra média por posição em $K$.
*   **Fragilidade Relativa ($F_1$):** Fração das posições cobertas que possuem apenas $1$ sombra.
*   **Coeficiente de Elasticidade Lateral ($\Lambda$):** Mede o "vazamento lateral". Quantos compostos extras aparecem nas margens por unidade de densidade interna gasta:
    $$ \Lambda = \frac{C_{real} - K}{K \cdot R_K} $$

## 5. Experimento de Controle Quadríplice (A/B/C/D)

Para comprovar a taxonomia e o trade-off, medimos quatro grupos sob mesmo $B, K$ e sementes:

*   **Grupo B (Baseline Natural):** Fases aleatórias. Mede o gap natural ao redor de um ponto CRT no módulo $B$.
*   **Grupo C (Primeira Solução Válida):** Otimiza apenas até $H_K = 0$ e para. Mede a amplificação elástica espontânea.
*   **Grupo A (Otimização Robusta):** Após $H_K=0$, continua otimizando para minimizar a fragilidade interna ($F_1$).
*   **Grupo D (Basin-Driven Annealing):** Após $H_K=0$, otimiza ativamente para **minimizar buracos nas margens laterais**, forçando a expansão da bacia. $E_D = 10000 \cdot H_K + H_{side}$.

**Expectativa Final (Gap Real):** $D > C > A \gg B$.
