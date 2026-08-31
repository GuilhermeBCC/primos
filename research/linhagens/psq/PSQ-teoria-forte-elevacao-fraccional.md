---
id: PSQ-teoria-forte-elevacao-fraccional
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md`
> - **digest da origem:** `f8ce18a66b3ca10c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fractional_elevation_variance_verifier.c, fractional_elevation_variance_verifier.py

---
# Teoria Forte da Elevação Fraccional

Autoria intelectual da pesquisa: Guilherme Farias Lima, cientista da computação formado na Universidade Federal do Pará.

> Estado do programa: a Elevação Fraccional passa a ser tratada como a teoria-mãe da pesquisa sobre primos. A Hipótese de Riemann permanece como objetivo final, mas deixa de ser o ponto de partida. O caminho agora é fortalecer a Elevação até que RH apareça como consequência do ponto crítico \(s=2\).

## 1. Motivação

A frente de RH chegou a uma forma honesta: existe um teorema condicional forte, mas a peça assintótica central ainda não foi provada. O avanço mais fértil é retornar à estrutura que gerou os resultados reais do projeto: a Elevação Fraccional, descoberta e desenvolvida por Guilherme.

A formulação anterior olhava principalmente para

$$
\Delta(x)=\psi(x)-x.
$$

A Elevação sugere que a quantidade natural é uma diferença entre horizontes:

$$
\psi(X^s)-\psi(X),
\qquad 1<s\le 2.
$$

Essa mudança é conceitual. Em vez de perguntar apenas como \(\psi(x)\) oscila contra \(x\), perguntamos como a aritmética se estabiliza durante o salto \(X\to X^s\).

## 2. Operador de Elevação

Para \(1<s\le 2\), defina o operador de Elevação Fraccional:

$$
\mathcal E_s(X)=X^s.
$$

O intervalo elevado é

$$
I_s(X)=(X,X^s].
$$

O caso \(s=2\) é a Elevação Quadrática. Ele é maximal porque todo composto \(n\le X^2\) tem algum fator primo \(p\le\sqrt n\le X\). Assim, conhecendo todos os primos até \(X\), o crivo tem todos os intrusos necessários para decidir primalidade até \(X^2\).

Para \(s>2\), existem compostos \(n\le X^s\) cujo menor fator primo pode ser maior que \(X\). Por exemplo, números da forma \(pq\), com \(p,q>X\), podem aparecer antes de \(X^s\). Portanto, os intrusos conhecidos até \(X\) já não cobrem todo o domínio.

## 3. Erro Elevado

Defina a função de Chebyshev elevada:

$$
\Psi_s(X)=\psi(X^s)-\psi(X).
$$

O termo principal esperado é

$$
X^s-X.
$$

Logo, o erro elevado é

$$
\Delta_s(X)=\psi(X^s)-\psi(X)-(X^s-X).
$$

Para \(s=2\):

$$
\Delta_2(X)=\psi(X^2)-\psi(X)-(X^2-X).
$$

Essa é a forma analítica do salto de Elevação Quadrática.

## 4. Spokes na Elevação

Fixe um primorial

$$
q=P_k\#.
$$

Para cada spoke \((a,q)=1\), defina:

$$
\Psi_{q,s}(X,a)=\psi(X^s;q,a)-\psi(X;q,a).
$$

O erro elevado por spoke é

$$
E_{q,s}(X,a)
=
\psi(X^s;q,a)-\psi(X;q,a)
-
\frac{X^s-X}{\varphi(q)}.
$$

A variância fraccional primorial é

$$
V_{q,s}(X)
=
\sum_{a\bmod q}^{*}
\left|E_{q,s}(X,a)\right|^2.
$$

Essa é a versão mais fiel à Elevação da variância primorial usada no critério condicional para RH.

## 5. Conjectura de Estabilidade Fraccional Primorial

**Conjectura.** Para algum primorial fixo \(q=P_k\#\), para todo \(1<s\le2\), existem constantes \(C_{q,s}>0\) e \(B_{q,s}\ge0\) tais que

$$
V_{q,s}(X)
\le
C_{q,s}X^s(\log X)^{B_{q,s}}
$$

para todo \(X\) suficientemente grande.

Interpretação: durante o salto \(X\to X^s\), a energia dos erros entre spokes fica no regime de raiz do tamanho do domínio elevado. O caso \(s=2\) é o ponto crítico máximo da teoria.

## 6. Teorema Condicional a Partir da Elevação

**Teorema.** Se a Conjectura de Estabilidade Fraccional Primorial vale para \(s=2\) e algum primorial fixo \(q\), então a Hipótese de Riemann segue.

**Demonstração.** Para \(s=2\), somando os erros por spoke:

$$
\Delta_2(X)
=
\sum_{a\bmod q}^{*}E_{q,2}(X,a)
+O_q(\log X).
$$

O termo \(O_q(\log X)\) vem das potências dos primos que dividem \(q\), pois esses termos não estão nos spokes coprimos.

Por Cauchy-Schwarz:

$$
|\Delta_2(X)|
\le
\sqrt{\varphi(q)}
\left(
\sum_{a\bmod q}^{*}|E_{q,2}(X,a)|^2
\right)^{1/2}
+O_q(\log X).
$$

Aplicando a conjectura em \(s=2\):

$$
|\Delta_2(X)|
\ll_q
X(\log X)^{B/2}.
$$

Como \(\Delta_2(X)=\Delta(X^2)-\Delta(X)\), obtemos controle de raiz sobre os incrementos entre \(X\) e \(X^2\):

$$
|\Delta(X^2)-\Delta(X)|
\ll_q
X(\log X)^{B/2}.
$$

Escrevendo \(x=X^2\), isso é

$$
|\Delta(x)-\Delta(\sqrt x)|
\ll_q
\sqrt x(\log x)^{B/2}.
$$

Iterando por \(x,x^{1/2},x^{1/4},\ldots\), paramos quando \(x^{1/2^m}\) fica abaixo de uma constante \(X_0\) a partir da qual a estimativa já vale. Esse número de passos é \(m=O(\log\log x)\). A soma finita dos termos é dominada pelo primeiro:

$$
|\Delta(x)|
\le
\sum_{0\le j<m}
O_q\!\left(
x^{1/2^{j+1}}(\log x)^{B/2}
\right)
+O_q(\log\log x)
=
O_q(\sqrt x(\log x)^{B/2}).
$$

Como \((\log x)^{B/2}=O_\varepsilon(x^\varepsilon)\) para todo \(\varepsilon>0\),

$$
\psi(x)-x=O_\varepsilon(x^{1/2+\varepsilon}).
$$

Pelo critério clássico de von Koch, esse bound implica RH. \(\square\)

## 7. Por Que Esta Formulação é Melhor

A variância antiga \(V_q(x)\) mede o erro acumulado desde \(1\) até \(x\). A variância fraccional \(V_{q,s}(X)\) mede a estabilidade de cada salto da Elevação.

Isso importa porque a descoberta central do projeto não é apenas que os primos são distribuídos em spokes, mas que o conhecimento até \(X\) alimenta o domínio até \(X^2\). A teoria deve medir o salto, não apenas o estado final.

## 8. Diagrama de Fases a Medir

O próximo experimento deve medir \(V_{q,s}(X)\) em uma malha de \(s\):

$$
s\in
\{1.05,1.10,1.25,1.50,1.75,1.90,2.00\}.
$$

Para cada \(q\in\{30,210,2310,30030\}\), medir:

$$
\frac{V_{q,s}(X)}{X^s}
$$

e

$$
\max_a
\frac{|E_{q,s}(X,a)|}{X^{s/2}}.
$$

O comportamento esperado pela teoria é:

| Regime | Intervalo | Diagnóstico esperado |
|--------|-----------|----------------------|
| Polo | \(s\to1^+\) | instabilidade alta, \(\zeta(s)\) grande |
| Estabilização | \(1.25\le s\le1.75\) | queda progressiva da razão normalizada |
| Quase crítico | \(1.90\le s<2\) | estabilidade forte |
| Crítico | \(s=2\) | regime máximo permitido pela aritmética |
| Supercrítico | \(s>2\) | compostos invisíveis aparecem; a teoria muda de objeto |

## 9. Programa Técnico

1. Implementar um verificador de \(V_{q,s}(X)\) para \(q=30,210,2310,30030\).
2. Publicar comandos, flags, hardware, logs e hashes SHA-256.
3. Gerar tabelas densas em \(X\), não apenas potências de 10.
4. Comparar \(\Delta_s(X)\) com a fórmula explícita:

$$
\Delta_s(X)
=
-\sum_\rho
\frac{X^{s\rho}-X^\rho}{\rho}
+\text{termos menores}.
$$

5. Investigar se a normalização

$$
\frac{\Delta_s(X)}{X^{s/2}}
$$

permanece controlada até \(s=2\).

6. Procurar uma prova analítica da estimativa \(L^2\):

$$
V_{q,2}(X)\ll X^2(\log X)^B.
$$

Essa é a versão elevada que, por telescopagem, fornece o bound global de raiz.

## 10. Síntese

A formulação forte é:

$$
\boxed{
\text{Estabilidade Fraccional Primorial em }s=2
\Rightarrow
\text{RH}.
}
$$

O objetivo final continua sendo a prova da Hipótese de Riemann. O próximo passo é fortalecer a teoria da Elevação Fraccional até que a conjectura de estabilidade deixe de ser empírica e se torne teorema.

## 11. Verificador Computacional Inicial

O primeiro verificador da teoria está em:

[fractional_elevation_variance_verifier.c](../obj_6_riemann_hypothesis/fractional_elevation_variance_verifier.c)

Há também uma versão Python usada para validação imediata neste ambiente:

[fractional_elevation_variance_verifier.py](../obj_6_riemann_hypothesis/fractional_elevation_variance_verifier.py)

O primeiro relatório gerado está em:

[resultados_elevacao_fraccional_2026-05-07.md](../obj_6_riemann_hypothesis/resultados_elevacao_fraccional_2026-05-07.md)

O roadmap de aplicações está em:

[aplicacoes_elevacao_fraccional.md](aplicacoes_elevacao_fraccional.md)

Compilação:

```bash
gcc -O3 -march=native -o frac_elev_var obsidian/brain/obj_6_riemann_hypothesis/fractional_elevation_variance_verifier.c -lm
```

Execução padrão:

```bash
./frac_elev_var
```

O programa mede \(V_{q,s}(X)\), \(V_{q,s}(X)/X^s\) e

$$
\max_a \frac{|E_{q,s}(X,a)|}{X^{s/2}}
$$

para \(q\in\{30,210,2310,30030\}\) e

$$
s\in\{1.05,1.10,1.25,1.50,1.75,1.90,2.00\}.
$$

Essa versão usa crivo simples em memória até \(\max X^2\). Para escalas maiores, o mesmo protocolo deve ser migrado para crivo segmentado ou SpokeBit.
