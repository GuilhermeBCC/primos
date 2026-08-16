---
id: AUD-ZETA23
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-022
fonte_avaliada: research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# AUD-ZETA23 — impacto do resultado externo sobre os 79 claims do REGISTRY

Executada em 2026-08-12 a pedido do dono, fora do fluxo de tarefas. Responde `OP-022` e a
pergunta específica: **a rota forma quadrática de Weil / inércia de Sylvester / rank–traço via
traço de von Neumann foi explorada nesta pesquisa?**

## 1. Método

Busca por termo sobre `obsidian/` e `research/` inteiros (`*.md`), mais leitura dirigida dos
claims adjacentes a ζ, RH, GRH e L-funções. Universo: **79 claims**; adjacentes por triagem
textual: **17** (C-017, C-040, C-042, C-045, C-046, C-072, C-073, C-088, C-090, C-091, C-097,
C-100, C-101, C-105, C-108, C-109, C-111).

## 2. Resposta direta: a rota NÃO foi explorada

Contagem de arquivos com ocorrência, em todo o corpus:

| termo | arquivos |
|---|--:|
| lei da inércia de Sylvester | **0** |
| desigualdade rank–traço | **0** |
| desigualdade do traço de von Neumann | **0** |
| espaço de Kreĭn / índice de Pontryagin | **0** |
| fórmula explícita de Weil, como técnica nomeada | **≥ 1** — ver §7, errata 1 |
| correlação de pares (como termo técnico) | **0** |
| positividade / forma definida positiva (como técnica de prova) | **0** |
| forma quadrática | 2 — ambas em outro sentido (forma quadrática modular em geração de primos; forma quadrática em `(A,B)` num somando de cliques) |
| von Neumann | 4 — **entropia** de von Neumann (analogia quântica) e **arquitetura** de von Neumann (gargalo de CPU) |

### 2.1 A armadilha do nome

`Weil` aparece em **77 arquivos**, e isso não contradiz o acima: em todos, é o **bound de Weil
para somas de caracteres** (RH para curvas sobre corpos finitos / Hasse–Weil / Kloosterman),
usado no trabalho de Paley e cliques e nas somas do crivo. Amostra verbatim do corpus: *"as
$k+2$ condições são quasi-independentes por Weil"*, *"precisaríamos de bounds sub-Weil para
somas de Kloosterman"*.

**Em quase todos é outro teorema do mesmo autor.** Mas *quase* não era o que estava escrito
aqui: ver §7, errata 1. O que permanece verdadeiro, e foi reconferido, é o mais específico:
a forma hermitiana de Weil cuja positividade em $C_c^\infty(\mathbb R)$ é **equivalente à RH**
— critério de Weil (1952), com Bombieri (2000) e Yoshida (1992) — não aparece uma vez sequer,
e `Sylvester`, `rank–traço` e `traço de von Neumann` continuam em zero.

Mesma armadilha em `Montgomery`, presente em 67 arquivos: quase todos são o *truque de
Montgomery* (aritmética modular em ECC) ou Goldston–Montgomery. A correlação de pares de
Montgomery (1973) aparece como **estatística GUE / repulsão de níveis**, nunca como
maquinaria de prova.

## 3. Impacto sobre os claims: nenhum

**Nenhum dos 79 claims muda de enunciado, estado epistêmico ou rigor.** A razão é simples e
vale registrar: **nenhum claim deste projeto afirma coisa alguma sobre a proporção de zeros na
linha crítica.** O salto 5/12 → 2/3 não contradiz nem supera nada aqui.

Verificações dirigidas nos três candidatos mais próximos:

| claim | veredito | por quê |
|---|---|---|
| `C-109` (No-Go de Parseval) | **intacto** | O Teorema E dá ≥ 2/3 dos zeros de uma L-função de Dirichlet primitiva na linha; **não prova GRH(mod q)**. C-109 é um *se e somente se* sobre a condição plena `RH ∧ GRH(mod q)`, e proporção parcial não a estabelece. |
| `C-111` (redução condicional BTT) | **intacto** | Depende de CUN e de bounds para $\max_{\chi\neq\chi_0}\|\psi(x,\chi)\|$. O resultado externo é sobre localização de zeros, não sobre esses bounds. |
| `C-108` (muro R-09, M₂ de $L(E,s)$) | **intacto** | O Teorema E cobre L-funções de **Dirichlet**, não de curva elíptica. Nada toca o argumento da variância diagonal. |

**Na direção oposta — algum resultado deste projeto impacta o estudo? Não.** Nenhum claim
fornece insumo à cadeia BGSTB24 → GS25/GS26 → compressão finita, e nenhum contradiz o teorema.

## 4. O ponto de contato que eu apontei — FECHADO como vazio em 2026-08-12

> **Este parágrafo está superado. Ver §7, erratas 2 e 3.** O Gap 3 não precisa da PCC:
> Landau/Phragmén já dá, incondicionalmente, que um zero com $\mathrm{Re}\,\rho=\Theta>1/2$
> força $\psi(x)-x=\Omega_\pm(x^{\Theta-\varepsilon})$ ao longo de uma sequência, e uma
> sequência basta para a contradição pretendida. E a rota morre antes disso por circularidade
> com o próprio `C-109`. Mantido abaixo como registro do que foi pensado.

### Texto original (superado)

`obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md`, §7,
tabela "Status Formal", linha **"Não-cancelamento de zeros"**: marcada `⚠️ Empírico ($10^{10}$)`,
com a nota de que *"a prova incondicional do não-cancelamento requer a Montgomery Pair
Correlation Conjecture (PCC)"*.

**Lead a verificar, e é só isso — não é conclusão.** O insumo do resultado externo é a avaliação
do lado dos primos de Montgomery com função-teste de suporte de Fourier $\le 1$, que
`BGSTB24` tornou **incondicional**. O Gap 3 daquele documento se apoia em number variance GUE
medida para $L < 1$, que é o mesmo regime de banda limitada. Se o não-cancelamento que aquele
argumento precisa for expressável nessa banda, o gap muda de *"requer a PCC"* (conjectura
aberta, equivalente à hipótese GUE) para *"requer insumo que hoje é incondicional"* — que é uma
mudança de natureza, não de grau.

**Três ressalvas, e cada uma pode matar o lead:**

1. o paper **não prova a PCC** e não afirma isso em lugar nenhum;
2. a maquinaria externa **conta zeros na linha**; ela não exclui zeros fora dela, e o argumento
   do `fronteira3` é por contradição a partir de um zero suposto fora — estruturas diferentes;
3. aquele documento carrega gap próprio anterior a este, na mesma tabela: *"CRT → coprimos, não
   primos"*, marcado `⚠️ Ponte parcial`. Contar coprimos não é contar primos, e esse defeito é
   a montante do Gap 3.

Não é claim, não tem `C-ID`, e o documento é análise, não resultado. Registrado como lead.

## 5. A lacuna que a auditoria expôs

O catálogo de equivalências da RH deste projeto — `C-045` ("6 equivalências RH validadas") e o
critério de Nicolas usado em `artigos/10_rh_primorial_obstructions` — **não contém o critério
de positividade de Weil**, que é a equivalência sobre a qual o resultado externo inteiro é
construído.

E o contraste de método vale mais que a lacuna:

- **`C-109` lê uma isometria.** Decompõe $V_q$ na base unitária de caracteres e conclui, por
  Parseval, que a norma é invariante — logo nenhuma reorganização primorial/CRT a reduz. É um
  **no-go**: o invariante não cede.
- **O resultado externo lê uma assinatura.** Toma uma forma cuja positividade global *é* a RH,
  restringe a um subespaço de dimensão finita, e mede o **déficit de assinatura** — quantos
  blocos $(1,1)$ cabem. Extrai **contagem** de um objeto que, inteiro, seria tudo-ou-nada.

São o mesmo gesto — comprimir e ler a forma — com leituras opostas. Este projeto usou a
primeira e nunca a segunda.

## 6. Veredito

| pergunta de `OP-022` | resposta |
|---|---|
| algum claim muda? | **não**, nenhum dos 79 |
| algum claim impacta o estudo? | **não** |
| a rota Weil/Sylvester/von Neumann foi explorada? | **não**, e nem o critério de positividade de Weil está catalogado |
| há algo a perseguir? | um lead não-claim (§4) e uma lacuna de catálogo (§5) |

O critério de morte de `OP-022` exigia apontar a linha do claim ou da rota que muda, e proibia
concluir impacto por adjacência temática. **Nenhuma linha de claim foi apontada.** O que
sobreviveu está fora do conjunto de claims, e por isso a resposta a `OP-022`, na parte que ela
perguntava, é **sem impacto medido** — que é resultado, não fracasso.

---

## 7. Errata — 2026-08-12, após revisão adversarial independente

Uma segunda leitura adversarial (subagente em modelo distinto, instruído a atacar as três
conclusões desta auditoria) achou o que segue. Cada item foi **reconferido à mão** antes de
entrar aqui; nenhum entrou por confiança no revisor.

### Errata 1 — a linha "fórmula explícita: 0 arquivos" era FALSA

Existe `obsidian/artigos/07_selberg_duplication/preprint_selberg_duplication.tex`, cujo
título é *"Spectral Duplication in the Weil Explicit Formula: The Quadratic Elevation
Operator Ê₂"* e que usa a fórmula explícita de Weil **nomeada e como técnica** (pares de
Fourier, operador de dilatação no lado orbital). `C-042` é a fórmula explícita usada como
técnica de reconstrução espectral contra 100K zeros de Odlyzko.

Logo o absoluto de §2.1 — *"em todos, é o bound de Weil para somas de caracteres"* — também
era falso. **Defeito meu de método:** contei ocorrências de termos em português e não busquei
o termo em inglês nem inspecionei `.tex`. Busca por termo mede vocabulário, não ideia, e eu
apresentei uma como se fosse a outra.

### Errata 2 — o Gap 3 do `fronteira3` é falso problema, não lacuna

A linha 252 daquele documento afirma que a prova incondicional do não-cancelamento *"requer
a Montgomery Pair Correlation Conjecture"*. Não requer. Por Landau/Phragmén, se existe zero
com $\mathrm{Re}\,\rho=\Theta>1/2$ então $\psi(x)-x=\Omega_\pm(x^{\Theta-\varepsilon})$, e
isso é clássico e incondicional. Como o bound superior pretendido é reivindicado **para todo**
$N$, uma sequência basta. A PCC nunca foi necessária ali, e o lead que registrei em §4 —
*"o insumo de banda limitada hoje é incondicional, então o gap muda de natureza"* — perseguia
um buraco que não existe. Some-se a isso que o insumo incondicional de `BGSTB24` é uma
avaliação **integrada em $[T,2T]$** e não produz bound pontual num $N$ dado, que é o que
aquele argumento pediria.

### Errata 3 — a rota do `fronteira3` é circular, e quem a refuta é `C-109`

**É o achado mais importante desta errata, e ele é interno ao projeto.**

As linhas 104-107 de `fronteira3_limite_crt.md` invocam Bombieri–Vinogradov *"via
Barban–Davenport–Halberstam"* para afirmar, **com o módulo primorial FIXO**:

$\sum_{a}\left|\psi(N;P_k\#,a)-\frac{N}{\varphi(P_k\#)}\right|^2 \ll N\,P_k\#\,(\ln N)^B$

BDH é média sobre $q\le Q$; para $q$ **fixo** não entrega isso. O que a linha assume é
exatamente $V_q$ com $q$ fixo — **o objeto de `C-109`** — e o Corolário 2 de
`theorem1_proof.md` prova que esse bound é equivalente a `RH ∧ GRH(mod q)`. A rota supõe o
que quer provar.

Corolário revelador: se o bound do §4 valesse para todo $N$, a RH sairia de imediato por von
Koch, e os §§5-7 daquele documento seriam supérfluos. Isso é sintoma de que o bound **é**
RH-e-mais, não insumo para ela.

Registro adicional na mesma tabela: o Gap 1, marcado `✅ FECHADO` via Siegel–Walfisz, não
fecha — SW dá erro $O(N e^{-c\sqrt{\ln N}}) = N^{1-o(1)}$, ordens de grandeza acima do
$\sqrt N(\ln N)^{B/2}$ de que o §5 precisa.

**O projeto tinha, desde `C-109`, o teorema que mata esta rota, e ninguém os pôs lado a
lado.** Encaminhado como `OP-024`.

### Errata 4 — o contraste "isometria vs assinatura" de §5 não se sustenta

Mantenho o diagnóstico, mas a moldura estava errada em três pontos e a formulação
"mesmo gesto, leituras opostas" é retórica:

1. **não é o mesmo gesto.** Plancherel é mudança unitária **completa** de base: nada é
   descartado. A do paper é **restrição** a um subespaço de dimensão finita, e o método
   inteiro vive no que sobrevive à restrição (monotonicidade da inércia sob pull-back). Em
   `C-109` não há compressão alguma;
2. **os papéis estão trocados.** Em `C-109` os zeros estão no **vetor** e a forma é o produto
   interno padrão; no paper os zeros estão na **forma** e os vetores são funções-teste
   escolhidas;
3. **"invariante não cede vs assinatura cede" é errado.** A inércia também é invariante — é
   literalmente a lei de Sylvester.

E o bloqueio real para ler assinatura em $V_q$ **não é a unitariedade**: é o módulo ao
quadrado. $|\psi(x,\chi)|^2$ destrói o sinal antes de qualquer escolha de base.

**Formulação correta**, e ela é a do próprio paper (§1.4): há um lado (P), de **magnitude**,
clássico e já incondicional, e um lado (Z), de **sinal/inércia**, que é o ingrediente novo.
$V_q$ é objeto inteiramente do lado (P). Por isso `C-109` e o método do paper são
**ortogonais**, não opostos — e por isso `C-109` **não** é um no-go para a ponte: ele
restringe enunciados de magnitude, e nunca teve dado de sinal para restringir.

### Errata 5 — "nunca usou a leitura de assinatura" era amplo demais

No domínio de ζ e L, permanece verdadeiro. **Fora dele, não:** o lab de cliques usa o
**Hoffman bound**, que é literalmente ler o autovalor mais negativo de uma forma indefinida
para limitar uma contagem, e `LOG_DE_PESQUISA.md` §17 prova um *"Teorema (Impossibilidade)"*
— nenhuma distribuição de autovalores na janela de Hoffman certifica $\omega\le 4$ para
$V=42$ — que é o **gêmeo estrutural** da Observação 1.1 do paper (o teto de 0,68185 do
próprio certificado). O projeto provou o análogo combinatório de um resultado do mesmo tipo.

Também não catalogado: `P-005`/`C-101` escreve *"a assinatura espectral é $(-1)^{|S|}$"* e
prova identidades exatas de traço e energia — o par $(\mathrm{tr}, \mathrm{tr}^2)$ que
carrega o certificado do paper.

### Errata 6 — o "Passo A" da síntese RH é inválido como está

`sintese_caminho_rh_2026.md` §3 Passo A: o operador de reflexão $R|k\rangle=|P\#-k\rangle$
tem $R^2=I$, logo espectro $\{\pm 1\}$. A frase seguinte — que as frequências do crivo
correspondem a esses autovalores, *"logo $\gamma$ é real"* — é **non sequitur**: nenhum mapa
entre esse espectro e os zeros de ζ chega a ser definido. Não é claim e não tem `C-ID`;
registrado para que não vire um.

## 8. O que a errata NÃO muda

O veredito de `OP-022` permanece: **nenhum dos 79 claims muda**, e `C-109`, `C-111` e `C-108`
seguem intactos. A revisão adversarial confirmou os três e **reforçou** `C-108`: a Observação
7.2(ii) do paper mostra que, para uma L-função de GL(2) individual, o método dá $c=6/13<1/2$
— isto é, nada. O paper declara em §1.5 não ter relação com a RH em nenhuma das direções.

E a resposta à pergunta que originou tudo continua **não**: a rota forma de Weil + inércia de
Sylvester + rank–traço nunca foi aplicada a ζ ou L neste projeto, e o critério de positividade
de Weil continua fora do catálogo de equivalências.
