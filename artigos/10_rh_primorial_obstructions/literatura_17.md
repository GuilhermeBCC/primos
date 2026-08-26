# §17 — Varredura de Literatura (2026-07-20)

> **Veredito curto:** o Teorema 1 e o Corolário 2 **já estão na literatura** — e não como folclore vago, mas
> como passo explícito de um paper de 2022 sobre exatamente este objeto. A §2 **não pode** ser apresentada
> como contribuição. O paper continua viável, mas o eixo tem de mudar. Detalhes abaixo.

---

## 1. O objeto tem nome: variância de Hooley

O nosso $V_q(x)$ é objeto clássico e ativo. Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837,
eq. 1), definem **exatamente** a nossa quantidade:

$$V_\Lambda(x;q):=\sum_{\substack{a\bmod q\\(a,q)=1}}\Big|\sum_{\substack{n\le x\\ n\equiv a\,(q)}}\Lambda(n)-\frac{1}{\varphi(q)}\sum_{\substack{n\le x\\(n,q)=1}}\Lambda(n)\Big|^2$$

(a única diferença para o nosso é a **centralização**: eles centram na média verdadeira $\psi(x,\chi_0)/\varphi(q)$,
nós em $x/\varphi(q)$ — por isso na versão deles o termo $\chi_0$ simplesmente **não aparece**.)

**Literatura associada que não estávamos citando:**

| referência | conteúdo |
|---|---|
| Barban; Davenport–Halberstam | origem do estudo da variância |
| Hooley (série de 19 artigos + 2 surveys) | **Conjectura de Hooley**: $G(x;q)\ll x\log q$ para $q\to\infty$, $x\ge q$ |
| Keating–Rudnick | conjectura de Hooley **provada** sobre corpos de funções (via Katz) |
| Fiorilli (arXiv 1301.5663) | distribuição de $e^{-y}V_\Lambda(e^y;q)$ sob GRH + independência linear |
| **Fiorilli–Martin (2008.05837)** | **refutam** a conjectura de Hooley: $G(x;q)$ chega a $x(\log q+\log_3 x)^2/4$ |
| Littlewood; Davidoff | oscilação $\psi(x,\chi)=\Omega_\pm(x^{1/2}\log_3 x)$ — motor das refutações |
| Selberg; Goldston–Montgomery | análogo em intervalos curtos |

## 2. ⚠️ O Corolário 2 é um passo publicado, não uma contribuição

Fiorilli–Martin, §1 (descrição dos métodos), escrevem que o primeiro passo do paper é mostrar que
**"the upper bound (4) (in certain ranges) implies GRH"** — e o argumento é *o nosso*: se $L(s,\chi)$ tem
zero fora da linha crítica, $|\theta(x,\chi)|$ fica grande por Landau, e então **aplica-se a identidade de
Parseval**. Eles observam explicitamente que isso "works well for fixed moduli $q$".

E a identidade que eles usam (p. 2) é **literalmente a nossa**:
$$V_\Lambda(x;q)=\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}|\psi(x,\chi)|^2$$
chamada por eles, sem cerimônia, de *"Parseval's identity"* — ferramenta de rotina.

**Consequência para o paper:**

| peça nossa | status real |
|---|---|
| Identidade ($\star$) | ❌ **clássica** — Fiorilli–Martin eq. (13); Davenport cap. 27–28 |
| Cor. 1 (bound ⟹ RH) | ❌ **conhecido** (imediato por Cauchy–Schwarz + von Koch) |
| Cor. 2 (bound ⟺ RH ∧ GRH) | ❌ **publicado** — é o §2 de Fiorilli–Martin (direção ⟹ GRH) |
| Cor. 3 (unitariedade ⟹ nenhuma reorganização primorial ajuda) | ⚠️ **provavelmente folclore** — é consequência imediata de a identidade ser isometria. Sem evidência de que alguém tenha escrito *nesta forma*, mas ninguém escreveria: é óbvio para quem conhece a identidade |
| Tabela do colapso de $\chi_0$ (6.98%→0.016%) | ⚠️ observação **diagnóstica/pedagógica** nossa; não é teorema |

## 3. Resultados da literatura que são MAIS FORTES que os nossos

Vale citar, e enfraquecem qualquer pretensão de novidade da §2:

- **Fiorilli–Martin, Teorema 1.2:** para **todo módulo fixo** $q\ge3$,
  $$G(x;q)=\Omega\big(x(\log\log\log x)^2\big),$$
  e $\Re(\theta(x,\chi))=\Omega_-(x^{1/2}\log_3 x)$ para todo $\chi\ne\chi_0$ fixo. Ou seja: já se sabe
  **incondicionalmente** que a variância de módulo fixo oscila acima de $x$ — nossa análise nem chega perto disso.
- **Teorema 1.1:** a conjectura de Hooley é falsa para $q\asymp\log\log x$.
- **Remark 1.4:** sob GRH valem oscilações análogas para *todos* os módulos.

## 4. §4 (Nicolas) — verificação da pendência do coeficiente 2

Pendência anterior: *"conferir a fórmula fechada e o coeficiente 2 em arXiv 1012.3613 antes de reivindicar novidade"*.

**Li o paper inteiro (Choie–Planat–Solé, *On Nicolas criterion for the RH*).** Resultado:

- ❌ **A lei $2e^\gamma/\sqrt{\ln N}$ NÃO está lá.** O objeto deles é a **razão**
  $u_n=\frac{N_n}{\varphi(N_n)\log_2 N_n}$, com $\lim u_n=e^\gamma$ (Prop. 1) — não a **diferença** que medimos.
- O paper é sobre **monotonicidade**: Prop. 2 (se $u_n$ decrescente ⟹ Nicolas vale), Prop. 4 ($u_n>u_{n+1}$
  é violada infinitas vezes, condicional a Cramér, via oscilação de Littlewood), Prop. 5 ($u_n<u_{n+1}$
  violada infinitas vezes, incondicional). **Conclusão deles: $u_n$ não é monótona.**
- ⚠️ **Isso é diretamente relevante para a nossa §4:** a não-monotonicidade da margem é **esperada e
  publicada**, e vem da oscilação de Littlewood — o mesmo mecanismo que o nosso teste espectral enxerga.
  Nossa curva de mínimos/envelope é legítima justamente porque a sequência **não** é monótona.

### De onde vem o coeficiente 2 — verificado numericamente (`exp05_coef2_decomposicao.js`)

A hipótese levantada na validação (1 do lado $\theta$ + 1 do lado Mertens) **confere**. Decompondo
$\text{margem}=A+B$ com $A=\prod\frac{p}{p-1}-e^\gamma\ln x$ (Mertens) e $B=e^\gamma(\ln x-\ln\theta(x))$ ($\theta$):

| $x$ | $A\sqrt x/e^\gamma$ | $B\sqrt x/e^\gamma$ | **soma** |
|---:|---:|---:|---:|
| $10^4$ | 1.157 | 1.023 | 2.180 |
| $10^5$ | 1.135 | 0.969 | 2.104 |
| $10^6$ | 0.549 | 1.506 | 2.055 |
| $5\times10^6$ | 1.367 | 0.637 | **2.004** |
| $10^7$ | 0.487 | 1.526 | **2.013** |
| $1.9\times10^7$ | 1.112 | 0.888 | **1.9997** |

**A soma converge limpa para 2; as parcelas individuais oscilam ±0.5 em torno de 1, anticorrelacionadas.**
Interpretação: cada parcela carrega as flutuações de primos (os zeros), que **se cancelam quase inteiramente na
soma** — sobra a lei determinística $2e^\gamma/\sqrt{\ln N}$. O resíduo desse cancelamento imperfeito é
exatamente o que o teste espectral detecta. O "2" é, portanto, **contabilidade determinística**
(Mertens + $\psi-\theta\approx\sqrt x$): **não reivindicar**.

## 5. O que sobra de contribuição — e o eixo que o paper precisa

**Não sobra teorema.** O que sobra é honesto, mas é de outra natureza:

1. **Um mapa de obstruções aplicado a um programa concreto** — o valor é documentar *por que esta linha de
   pesquisa específica* (primorial/CRT) esbarra em muros conhecidos, com as verificações computacionais feitas.
2. **C-108 (muro $M_2$-EC)** — esta continua sendo verificação própria e não trivial; é a peça mais original.
3. **Verificação computacional em escala** — Nicolas a $\ln N=2\times10^7$; o teste espectral do resíduo.
4. **A tabela do colapso de $\chi_0$** — bom material didático para explicar *por que* a rota é GRH disfarçada.

**Recomendação editorial:** rebaixar a §2 de "teorema-âncora" para **"§2. Preliminares: a obstrução conhecida"**,
com atribuição integral a Hooley / Fiorilli–Martin / BDH, e promover a §3 (mapa de obstruções, com C-108) a
coração do paper. O gênero deixa de ser "novo teorema no-go" e passa a **relato de programa negativo** — que era,
aliás, a intenção original do O-06 (resultado negativo). Alternativa mais honesta ainda: **não submeter como
paper de pesquisa**, e manter como documento interno de encerramento da linha.

## 6. Fontes

- [Fiorilli & Martin, *Disproving Hooley's Conjecture*](https://arxiv.org/abs/2008.05837) — def. (1), identidade de Parseval (p. 2), Teoremas 1.1–1.5.
- [Fiorilli, *The distribution of the variance of primes in APs*](https://arxiv.org/abs/1301.5663)
- [*Disproving a weaker form of Hooley's conjecture*](https://arxiv.org/abs/2407.01045)
- [Choie, Planat & Solé, *On Nicolas criterion for the RH*](https://arxiv.org/abs/1012.3613)
- Nicolas, *Petites valeurs de la fonction d'Euler*, J. Number Theory 17 (1983) 375–388.
- Davenport, *Multiplicative Number Theory*, cap. 27–28.
