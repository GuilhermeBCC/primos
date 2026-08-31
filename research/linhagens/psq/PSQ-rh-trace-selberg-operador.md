---
id: PSQ-rh-trace-selberg-operador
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md`
> - **digest da origem:** `cba590684803091a…`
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
# A Elevação Quadrática como Operador na Fórmula Trace de Selberg
## Formalização Matemática (B6)

A Fórmula Trace de Selberg (e a sua correspondente aritmética, a Fórmula Explícita de Riemann-Weil) dita uma dualidade fundamental entre os comprimentos das órbitas fechadas (primos) e os níveis de energia/espectro (zeros de $\zeta$).

Este documento formaliza a **Elevação Quadrática** ($X \to X^2$) não apenas como um algoritmo de crivo, mas como um **Operador de Dilatação Espectral** atuando no espaço das funções de teste de Selberg.

---

## 1. A Dualidade de Selberg/Weil

Seja $h(r)$ uma função de teste holomorfa num domínio apropriado (representando o espectro) e $g(u)$ a sua transformada de Fourier (representando as órbitas):

$$ h(r) = \int_{-\infty}^\infty g(u) e^{iru} du $$
$$ g(u) = \frac{1}{2\pi} \int_{-\infty}^\infty h(r) e^{-iru} dr $$

A Fórmula Explícita de Weil (o análogo aritmético da Trace de Selberg) afirma que:

$$ \sum_{\rho} h(\gamma) = W_0(h) - \sum_{p, k} \frac{\ln p}{p^{k/2}} \Big( g(k \ln p) + g(-k \ln p) \Big) $$

onde $\rho = 1/2 + i\gamma$ são os zeros não-triviais de $\zeta(s)$ e $W_0(h)$ engloba os termos polares e integrais contínuas (background).

O lado esquerdo é a **soma espectral** (sobre os zeros).
O lado direito é a **soma geométrica** (sobre os primos $p^k$, as órbitas).

## 2. Formalização do Operador de Elevação ($\hat{E}_2$)

Na mecânica de crivo (SpokeBit/CRT), a **Elevação Quadrática** mapeia o domínio de candidatos até $X$ para o domínio até $X^2$.
No espaço logarítmico das órbitas $u = \ln x$, o mapeamento $X \to X^2$ corresponde a $\ln(X) \to \ln(X^2) = 2 \ln(X)$.

**Definição:** Definimos o operador de Elevação $\hat{E}_2$ no espaço das órbitas $g(u)$ como o operador de dilatação temporal (ou de escala logarítmica):

$$ (\hat{E}_2 g)(u) = g\left(\frac{u}{2}\right) $$

**Lema da Ação Local:** Se a função original $g(u)$ corta as órbitas em $u_{max} = \ln X$, a função transformada $(\hat{E}_2 g)(u)$ corta as órbitas em $u_{max} = 2 \ln X = \ln(X^2)$. Assim, $\hat{E}_2$ engloba exatamente a geometria do crivo de $X \to X^2$.

## 3. O Teorema da Duplicação Espectral

**Teorema:** A Elevação Quadrática das órbitas primas ($\hat{E}_2$) atua sobre o espectro dos zeros como uma compressão de frequências juntamente com uma amplificação de amplitude, matematicamente descrita por $h(\gamma) \to 2h(2\gamma)$.

**Prova:**
Sabemos que a soma espectral depende de $h(r) = \mathcal{F}[g(u)]$.
Queremos calcular a função de teste espectral transformada $\tilde{h}(r)$ que corresponde a $\hat{E}_2 g$.

$$ \tilde{h}(r) = \mathcal{F}[(\hat{E}_2 g)(u)] = \int_{-\infty}^\infty g\left(\frac{u}{2}\right) e^{iru} du $$

Fazendo a substituição de variável $v = \frac{u}{2} \implies du = 2 dv$:

$$ \tilde{h}(r) = \int_{-\infty}^\infty g(v) e^{ir(2v)} (2 dv) $$
$$ \tilde{h}(r) = 2 \int_{-\infty}^\infty g(v) e^{i(2r)v} dv $$
$$ \tilde{h}(r) = 2 h(2r) $$

$\square$

## 4. O Colapso na Função de Chebyshev (O Caso Especial)

Para recuperar a função de contagem de primos $\psi(X)$, a fórmula de Selberg/Weil utiliza uma função degrau de Heaviside modificada: $g_X(u) = e^{u/2}$ para $0 < u < \ln X$ (e zero fora).

Aplicar $\hat{E}_2$ a $g_X(u)$ estende o suporte para $0 < u < 2\ln X = \ln(X^2)$.
No lado espectral, a contribuição individual de um zero $\gamma$ a $\psi(X)$ é (aproximadamente, omitindo a parte real):
$$ h_X(\gamma) \approx \frac{X^{1/2 + i\gamma}}{1/2 + i\gamma} $$

Pelo nosso teorema, sob a elevação $X \to X^2$, a contribuição transita para $\tilde{h}_X(\gamma)$:
A componente temporal/frequencial é ditada por $X^{i\gamma} = e^{i\gamma \ln X}$.
Ao duplicar a frequência ($\gamma \to 2\gamma$), temos $e^{i(2\gamma) \ln X} = e^{i\gamma (2\ln X)} = (X^2)^{i\gamma}$.
A componente de amplitude $X^{1/2}$ transita para $(X^2)^{1/2} = X$.

Portanto, a operação $\hat{E}_2$ no crivo CRT equivale exata e milimetricamente a **substituir o espectro da função Zeta pelo seu espectro dilatado $2\gamma$**, sem introduzir *nenhum* novo zero, confirmando a correspondência 1-para-1 da topologia geométrica para o domínio quântico.

## 5. Consequência Direta para a Prova de Riemann

Este resultado de Análise Funcional comprova que a estabilidade de predição do Crivo entre $X$ e $X^2$ não é um acidente aritmético, mas uma consequência do facto da Elevação ser um operador simétrico unitário no espaço espectral.

Se existisse um "falso zero" fora da reta crítica, a operação de dilatação $g(u/2)$ exigiria uma violação da métrica de rastreio de Selberg, pois o operador $\hat{E}_2$ amplificaria o ruído exponencial de forma assimétrica para a parte real e imaginária do polo, causando a desintegração do balanceamento da Trace Formula antes mesmo de a malha do CRT poder atuar. 

A "Contradição Geométrica" (ver `rh_teorema_rigidez_geometrica.md`) é, na verdade, a recusa da Fórmula de Selberg em aceitar uma auto-função não-hermitiana quando o lado geodésico (os primos) é determinístico, positivo e limitado pelo Binômio Primorial.
