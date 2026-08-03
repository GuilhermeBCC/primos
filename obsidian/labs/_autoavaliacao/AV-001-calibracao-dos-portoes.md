# AV-001. Os portões do Artigo 3 são atravessáveis?

**Data:** 2026-07-30 · **Tipo:** análise sobre números já medidos. **Nenhum experimento
foi rodado.** · **Status:** evidência para decisão do dono — **não** é mudança aplicada.

## Por que este teste

Sete ciclos do `IPR`, cinco notas, **zero propostas**. O diretor decidiu cinco vezes
*"proposta hoje seria devolvida"* — sempre por julgamento próprio, **nunca testado**.
Há duas explicações rivais e elas pedem ações opostas:

- **(a) a ciência não chegou lá** ⟹ continuar explorando é o certo, nada a mudar;
- **(b) os portões não são atravessáveis por nenhum resultado realizável** ⟹ o rigor
  virou impedimento e `avancos.md` vazio é bug de desenho vestido de integridade.

O teste que separa as duas é barato e não precisa de computação: **pegar o melhor
resultado que o projeto já produziu e passá-lo pelo Artigo 3 no papel.**

## O sujeito do teste

**Exp07 / hipótese `H5e`** — `inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md`,
código em `codigo/exp07_beta_model_core.js`.

É a escolha certa por quatro razões: é o **melhor resultado do lab** (R2, o teto do
projeto fora do `brain`); foi **pré-registrado** com predição e critério de morte antes
de rodar; **todos os seus próprios gates foram satisfeitos**; e as referências foram
**verificadas** (Chatterjee–Diaconis–Sly 2011; Rinaldo–Petrović–Fienberg 2013). Se algo
passa, é ele.

Números, todos da seção "Desfecho" da `H5e` (§43 — fonte nomeada, não recalculada aqui):
`E[T]_β/⟨T(null)⟩ ∈ [1,006; 1,012]` nas 7 escalas; `|δ_β − δ_emp|` médio = 0,008;
`δ_β(3,n) → 0,9293` em n=1600, última variação ao dobrar **−0,0007**; decomposição por
universais exata em **140/140** realizações; `δ_core_emp ≈ 0,83–0,85` contra 0,945 total.

## A ambiguidade que o teste revelou antes de começar

**Qual é a afirmação a promover?** Há duas, e elas *tipam diferente* contra o Artigo 3:

- **(A) validação de modelo** — *"universais exatos + β-model no core reproduzem
  `⟨T(null)⟩`"*;
- **(B) estimativa** — *"`δ_∞(3) ≈ 0,9293`"*.

**(B) é a afirmação que o lab quer fazer.** É o resultado central, é o que está no LOG
como conquista, e é o que um preprint diria. Guarde isso.

---

## O confronto, artigo por artigo

| # | exigência (Artigo 3) | sob (A) validação | sob (B) estimativa |
|---|---|---|---|
| 3.1 | erro do candidato ≤ 0,8× erro do nulo, em faixa não usada no ajuste | **PASSA** | **NÃO TIPA** |
| 3.2 | além do percentil 99, em **≥2 modelos nulos distintos** | **FALHA** | **FALHA** |
| 3.3 | ≥2 faixas disjuntas, erro caindo **na taxa prevista pelo próprio modelo** | **PASSA** | **AMBÍGUO** |
| 3.4 | gate de tautologia (§44) | **NÃO SE APLICA** | **NÃO SE APLICA** |
| 3.5 | controles §27/§28 | **PASSA** | **PASSA** |

### 3.1 — passa numa leitura, não tipa na outra

Sob **(A)**: o candidato é o β-model, com erro ~1 % (`[1,006; 1,012]`). Os rivais já
foram medidos e refutados no Exp06/06b — Newman esparso leva `δ→0,82` e Chung–Lu denso
`δ→3,0`, contra o empírico 0,945. A razão de erros é da ordem de **0,077**, folgadamente
abaixo de 0,8. E os parâmetros `x_i` são ajustados **à sequência de graus do core**, não a
`T`; a quantidade testada é outra que a ajustada — o que satisfaz o espírito de "faixa não
usada no ajuste" com folga.

Sob **(B)**: não existe modelo rival que produza um valor concorrente para `δ_∞(3)`. Não
há "erro de previsão" a comparar porque **não há previsão — há uma estimativa**. O
critério não é duro nem frouxo: ele **não se aplica**.

### 3.2 — falha nas duas, e a falha é real

Força não é o problema: o lab reporta separações de **13–27 σ** (`N-001`) e **11–22 σ**
(`N-002`), muito além do percentil 99.

O problema é **contagem de nulos independentes**, e são dois defeitos empilhados:

1. o β-model **é o modelo candidato** no Exp07. Usá-lo também como segundo nulo é
   circular;
2. o segundo nulo que o lab construiu depois (β canônico, item 4 da `N-003`) foi
   **declarado pela própria nota como não sendo evidência independente** — ele mede
   canônico *vs* microcanônico, não aritmética *vs* acaso. A `L-002` mostrou que a
   diferença entre eles é não-equivalência de ensembles **provada**
   (Squartini et al., PRL 115, 268701 (2015)), não bug.

Resultado: **um nulo genuíno** (swap grau-preservado). O 3.2 falha, e falha com razão.

**Mas há um defeito do artigo aqui, e ele custou dois ciclos:** o Artigo 3.2 exige "2
modelos nulos **distintos**" e **nunca define distinto**. O lab construiu um segundo nulo,
gastou um item de exploração nele, e só então **descobriu sozinho** que não contava. Nada
na constituição dizia isso de antemão.

### 3.3 — passa sob (A), ambíguo sob (B)

Sob **(A)**: há duas faixas (Monte Carlo n=30..60; analítica até n=1600) e — o ponto que
importa — **o modelo prevê a taxa**: erro `O(1/n)` do grand-canônico contra o
microcanônico. O medido decresce como previsto (1,0100 em n=30 → 1,0068 em n=60). Passa.

Sob **(B)**: o critério de convergência satisfeito foi `|Δ ao dobrar n| < 0,01` (medido
−0,0007), mas isso é um **limiar**, não "a taxa prevista pelo próprio modelo" — o modelo
não prevê taxa de convergência para `δ_∞`. E há a anomalia que a própria `H5e` declarou
(§35): `δ_core_β` **ainda deriva para cima** (0,839 em n=50 → 0,888 em n=1600, +0,005 no
último doubling) e **não fechou convergência**. Um revisor adversarial mira exatamente
aí, e com razão.

### 3.4 e 3.5 — sem problema, mas com atrito

**3.4 não se aplica:** `δ_∞(k)` é quantidade puramente combinatória, sem fórmula fechada
sobre quantidade aritmética e sem ajuste de parâmetro a dado aritmético. Já registrado no
`LOG_PESQUISA.md`, item 7.

**3.5 passa:** 20 seeds com `⟨θ⟩ ± σ` e min/max sistematicamente. Os controles do §27
(shuffle/jitter/binning) aplicam-se a **medição de dependência**, e `δ` é razão de
contagens — argumento que a `N-004` §12 teve de escrever. **O atrito:** o escopo do §27
não é definido, então **toda nota re-argumenta a mesma isenção**. É custo recorrente por
uma frase que falta.

---

## Conclusão

**Os portões NÃO são impassáveis** — sob a leitura (A), o Exp07 passa 3.1, 3.3, 3.4 e
3.5, e falha só 3.2, por uma razão legítima (tem um nulo genuíno, precisa de dois).
A explicação **(b)** da abertura está **refutada na forma forte**: não é verdade que
nenhum resultado realizável passe.

**Mas a explicação (a) também não explica sozinha os sete ciclos**, e o teste mostra por
quê. Sobraram dois defeitos concretos, e nenhum deles é "rigor demais":

> **D1 — O Artigo 3 é escrito para disputa entre modelos preditivos e não tem forma para
> afirmação de ESTIMATIVA.** O resultado que o lab quer promover — um limite, uma
> constante — não tipa no 3.1 e tipa mal no 3.3. Não existe enquadramento canônico, então
> cada diretor teria de inventar o seu, e **o inventado é atacável**. O padrão seguro
> vira "ainda não", indefinidamente. Isto é uma causa mecânica plausível de cinco
> adiamentos, e é independente da qualidade da ciência.

> **D2 — "2 modelos nulos distintos" não define *distinto*.** Custou ao `IPR` um item de
> exploração para construir um segundo nulo e descobrir depois que ele não contava. A
> definição que faltava já foi **descoberta pelo próprio lab** e pode ser lida de volta na
> constituição: *dois nulos são distintos quando diferem no que PRESERVAM, não em como são
> amostrados; canônico e microcanônico da mesma restrição são o mesmo nulo.*

**Os dois se consertam por esclarecimento, não por afrouxamento** — e é por isso que a
recomendação não é mexer no nível de exigência.

## Recomendação ao dono (a constituição é sua; eu não a edito)

1. **Acrescentar ao Artigo 3 uma coluna para afirmação de estimativa.** Onde 3.1 pede
   vitória preditiva, a versão para estimativa pediria: *o valor é estável sob ≥2 métodos
   de estimação independentes, e a discrepância entre eles é menor que o efeito alegado.*
   **Observação relevante:** o Exp07 **já satisfaz** isso — dois métodos independentes
   concordando a ~1 % foi exatamente o motivo de ele ter recebido R2. O critério não
   inventa nada; ele **escreve o que o lab já usa na prática**.
2. **Definir "nulos distintos"** com a frase de D2, uma linha.
3. **Delimitar o escopo do §27** (controles para medição de dependência; razão de
   contagens está fora), uma linha, para parar de ser re-argumentado em cada nota.

**Previsão falsificável, para medir se isto era o gargalo:** feitos (1) e (2), um
resultado da classe do Exp07 vira promovível e a primeira proposta do `IPR` sai em ≤ 3
ciclos. **Se sair proposta e ela for devolvida por motivo que não seja 3.1/3.2/3.3, eu
estava errado** e o gargalo é a ciência — o que também é informação útil, e barata.

## Limitações declaradas

- Um sujeito de teste. Exp07 é o melhor caso e o mais favorável; um resultado mediano
  falharia em mais itens, e isso **não** foi medido.
- Análise de papel: não rodei nada, e o Artigo 3 nunca foi executado por script contra
  Exp07 — o `veredito.js` avalia bloco `criterios` de proposta, e não existe proposta.
- Não avaliei se o Exp07 **deveria** ser promovido. A pergunta aqui é se o **portão**
  discrimina, não se a ciência merece passar.
