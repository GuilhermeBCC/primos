# N-005. Como a fatoração finita produz a lei coletiva `1/ln x`

## Autor

Guilherme Farias Lima

## Status

**Derivação expositiva de resultados conhecidos + sanity check R1.**

Não há descoberta teórica nova, prova alternativa do Teorema dos Números
Primos (PNT) ou evidência para RH. O avanço deste ciclo é localizar precisamente
qual parte da lei vem da exclusão finita e qual parte não vem.

Briefing: `B-005-ponte-fatoracao-um-sobre-log.md`  
Validação: `b005_factorization_log_bridge.js`  
Resultado: `b005_factorization_log_bridge_2026-08-03.json`

## Resposta curta

A impossibilidade de fatorar um número `n` por primos até `sqrt(n)` produz uma
família de exclusões multiplicativas. Ao tomar logaritmos, essas exclusões se
somam como `sum 1/p ~ ln ln x`; ao exponenciar, surge a escala `1/ln x`.

Mas isso, sozinho, não produz a constante correta. O produto marginal crivado
até `sqrt(x)` dá

\[
2e^{-\gamma}\frac{x}{\ln x},
\]

aproximadamente `1,1229 x/ln x`, e não `x/ln x`. A redução da constante para 1
é informação global sobre a distribuição dos menores fatores primos. Ela pode
ser organizada pela recursão de Buchstab e, em forma analítica, é precisamente
o conteúdo principal do PNT: `psi(x)~x`.

## 1. A condição finita exata

Todo composto `n` possui um fator primo `p<=sqrt(n)`. Logo, para `n>=2`,

\[
n\text{ é primo}
\iff
p\nmid n\quad\text{para todo primo }p\le\sqrt n.
\]

Para `z=floor(sqrt(x))`, defina

\[
\Phi(x,z)=\#\{1\le n\le x:p\nmid n\text{ para todo }p\le z\}.
\]

Não pode existir composto sobrevivente: se `n<=x` fosse composto, teria um
fator primo até `sqrt(n)<=sqrt(x)`. Portanto,

\[
\boxed{\Phi(x,\sqrt x)=1+\pi(x)-\pi(\sqrt x).}
\]

Esta igualdade é finita e exata. Ela não usa probabilidade nem limite.

## 2. Como o contínuo aparece: inclusão-exclusão e logaritmo

Escreva o primorial truncado

\[
P(z)=\prod_{p\le z}p.
\]

Por inclusão-exclusão,

\[
\Phi(x,z)
=
\sum_{d\mid P(z)}\mu(d)\left\lfloor\frac{x}{d}\right\rfloor.
\]

Se substituirmos temporariamente `floor(x/d)` por `x/d`, obtemos

\[
x\sum_{d\mid P(z)}\frac{\mu(d)}d
=
x\prod_{p\le z}\left(1-\frac1p\right).
\]

O produto vira uma soma sob o logaritmo:

\[
\ln\prod_{p\le z}\left(1-\frac1p\right)
=-
\sum_{p\le z}\frac1p
+O\!\left(\sum_p\frac1{p^2}\right).
\]

Como

\[
\sum_{p\le z}\frac1p=\ln\ln z+B+o(1),
\]

exponenciar transforma `ln ln z` em `1/ln z`. O Teorema do Produto de
Mertens fornece a constante:

\[
\prod_{p\le z}\left(1-\frac1p\right)
\sim\frac{e^{-\gamma}}{\ln z}.
\]

É aqui que aparecem `e` e `ln`: multiplicação torna-se soma pelo logaritmo, a
soma harmônica dos obstáculos cresce como `ln ln`, e a exponencial devolve um
produto que decai como `1/ln`.

## 3. O erro crucial da independência ingênua

Na profundidade necessária para certificar primalidade, `z=sqrt(x)`. Mertens
então prevê para o produto marginal

\[
x\prod_{p\le\sqrt x}\left(1-\frac1p\right)
\sim
2e^{-\gamma}\frac{x}{\ln x}.
\]

Mas o PNT afirma

\[
\pi(x)\sim\frac{x}{\ln x}.
\]

O fator excedente é

\[
2e^{-\gamma}=1,122918967\ldots
\]

O motivo é concreto. O produto dos fatores marginais é a densidade exata dos
resíduos coprimos dentro de um período CRT completo de tamanho `P(z)`. Para
`z=sqrt(x)`,

\[
\ln P(z)=\vartheta(z)\asymp z,
\]

de modo que `P(sqrt(x))` é enormemente maior que o intervalo `[1,x]`. Esse
intervalo não contém nem de longe um período completo. Substituir todos os
`floor(x/d)` por `x/d` acumula erros sobre `2^{pi(z)}` termos; não existe uma
cota útil obtida somando cada erro separadamente.

Assim, a cegueira não está na divisão. Está em confundir:

- independência exata sobre um ciclo CRT completo;
- com uniformidade dos mesmos resíduos num segmento inicial muito menor.

## 4. A correção de Buchstab

Se

\[
u=\frac{\ln x}{\ln y},
\]

a função de Buchstab organiza recursivamente os inteiros pelo menor fator primo.
Para `u>1`, a forma assintótica conhecida é

\[
\Phi(x,x^{1/u})
\sim
u\,\omega(u)\frac{x}{\ln x}.
\]

Em `1<=u<=2`, vale `u omega(u)=1`. Portanto, na borda `y=sqrt(x)`, `u=2` e

\[
\Phi(x,\sqrt x)\sim\frac{x}{\ln x}.
\]

Comparada ao produto de Mertens, a correção é

\[
\frac{\omega(2)}{e^{-\gamma}}
=
\frac{e^\gamma}{2}
=0,8905362089\ldots
\]

Porém isto não é uma prova independente do PNT: nessa borda, `Phi` já é
`1+pi(x)-pi(sqrt(x))`. Usar sua assintótica para derivar o PNT seria apenas
reescrever o passo difícil. Buchstab explica **como organizar** a correção por
menor fator; não faz a dificuldade desaparecer.

## 5. A ponte rigorosa via von Mangoldt

A fatoração única produz o produto de Euler

\[
\zeta(s)=\prod_p(1-p^{-s})^{-1},\qquad \Re(s)>1.
\]

Derivar seu logaritmo fornece a identidade

\[
-\frac{\zeta'(s)}{\zeta(s)}
=
\sum_{n\ge1}\frac{\Lambda(n)}{n^s},
\]

onde `Lambda(p^k)=ln p` e vale zero fora das potências de primos. Esta é a
tradução exata da fatoração multiplicativa para uma soma aditiva ponderada.

Defina

\[
\psi(x)=\sum_{n\le x}\Lambda(n).
\]

O núcleo analítico do PNT prova

\[
\psi(x)\sim x.
\]

Na prova clássica, o polo simples de `zeta(s)` em `s=1` fornece o termo principal
e a ausência de zeros na reta `Re(s)=1` impede uma oscilação de mesma ordem. Não
é necessário supor RH; RH apenas daria controle muito mais forte do erro.

As potências `p^k`, `k>=2`, têm contribuição de ordem inferior, então

\[
\vartheta(x)=\sum_{p\le x}\ln p\sim x.
\]

Por soma parcial,

\[
\pi(x)
=
\frac{\vartheta(x)}{\ln x}
+
\int_2^x\frac{\vartheta(t)}{t(\ln t)^2}\,dt.
\]

Substituindo `theta(t)~t`, o primeiro termo é `x/ln x` e a integral é de ordem
`x/ln^2 x`. Logo

\[
\boxed{\pi(x)\sim\frac{x}{\ln x}.}
\]

Esta fórmula mostra por que o peso desaparece como `1/ln x`: próximo de `x`,
cada primo carrega peso `ln x`; se a massa logarítmica total cresce com densidade
1, a quantidade de átomos necessária para carregar essa massa é

\[
\frac{1}{\ln x}.
\]

É uma afirmação sobre medidas médias: `d pi(t) ~ dt/ln t`, não uma derivada
pontual de uma função em degraus.

## 6. Validação numérica

Todos os ground truths passaram:

- `pi(10^6)=78.498`;
- `pi(10^7)=664.579`;
- `pi(10^8)=5.761.455`;
- `pi(10^9)=50.847.534`;
- contagem direta de `Phi` coincidiu com `1+pi(x)-pi(sqrt(x))` em `10^4`,
  `10^5` e `10^6`: `1.205`, `9.528`, `78.331`.

| `x` | `pi/(x/ln x)` | `Phi/(x/ln x)` | produto marginal `/(x/ln x)` | `Phi/produto` |
|---:|---:|---:|---:|---:|
| `10^4` | 1,131951 | 1,109846 | 1,108163 | 1,001519 |
| `10^5` | 1,104320 | 1,096952 | 1,111221 | 0,987159 |
| `10^6` | 1,084490 | 1,082183 | 1,118576 | 0,967464 |
| `10^7` | 1,071175 | 1,070458 | 1,121842 | 0,954196 |
| `10^8` | 1,061299 | 1,061073 | 1,121537 | 0,946088 |
| `10^9` | 1,053727 | 1,053657 | 1,122513 | 0,938658 |
| alvo | 1 | 1 | `2e^-gamma = 1,122919` | `e^gamma/2 = 0,890536` |

O produto marginal já está a `0,036%` de sua constante errada em `10^9`. A
contagem exata ainda converge lentamente para 1, mas está mais perto de 1 que o
produto marginal. A razão `Phi/produto` moveu-se em todas as escalas desde
`10^6` na direção de `e^gamma/2`.

Anomalia leve: o produto afastou-se uma vez de seu alvo entre escalas adjacentes
(`10^7` para `10^8`), antes de voltar a aproximar-se em `10^9`. Isso é
compatível com a convergência oscilatória/lenta de produtos de Mertens e não
altera o sanity check.

## 7. Red Team de circularidade

1. A identidade `Phi=1+pi(x)-pi(sqrt(x))` é exata, mas não estima `pi(x)`.
2. Mertens explica a ordem `1/ln x`, mas entrega `2e^-gamma`, não 1, na borda.
3. Buchstab em `u=2` reexpressa a normalização correta; não é prova independente.
4. `psi(x)~x` é equivalente ao conteúdo principal do PNT. Assumi-lo e depois
   “deduzir” o PNT seria circular.
5. RH não é usada no termo principal. Ela controla a escala do erro em torno de
   `x/ln x`.
6. `I(y)`, produto de Euler e Mertens são três notações da mesma massa marginal;
   somá-los como evidências independentes repetiria o erro de dupla contagem de
   `R-12`.

## 8. Correção conceitual local

O texto `brain/shared/teorias/implicacoes_teoria_primos.md` afirma que aplicar
Mertens à herança recursiva dá “exatamente o PNT”. Isso está forte demais: o
produto explica a escala, mas na profundidade `sqrt(x)` conserva o fator
`2e^-gamma`. A constante 1 exige a correção global acima.

Esta nota não altera `brain/`, pois não há autorização e o texto não aparece
como claim próprio no `REGISTRY`. A inconsistência fica registrada no lab para
revisão futura do autor.

## 9. Exploração proativa

**Resultado obtido:** a origem de `1/ln x` foi separada em escala marginal e
normalização global.

**Três perguntas que ninguém fez:**

1. O termo finito `Phi/M-e^gamma/2` segue quantitativamente a expansão uniforme
   de de Bruijn em todo o regime `u≈2`, ou a borda exige termo separado?
2. Em teoria da informação, `-log M` mede apenas a soma das entropias marginais;
   a correção de Buchstab pode ser medida como correlação total das classes de
   divisibilidade condicionada ao intervalo `[1,x]`?
3. Em linguagem de renormalização, curvas de `Phi(x,x^(1/u))` para escalas
   diferentes colapsam numa função universal de `u`; o fluxo de Buchstab pode
   ser recuperado numericamente sem usar os rótulos primos individualmente?

**Conexão inesperada mais promissora:** interpretar a razão `Phi/M` como custo
de dependência induzida pela janela finita, não como nova constante prima.

**Teste mínimo:** fixar `u in {2,3,4,6}`, repetir em duas escalas e comparar a
razão com `omega(u)/e^-gamma`, usando os mesmos inteiros e ground truth.

**Custo:** baixo a médio. Permanece R0 até aprovação; nenhum código foi criado.

## 10. Limitações

- Seis escalas até `10^9` validam tendências, não limites.
- A prova do PNT não foi reproduzida linha por linha; foi identificada a cadeia
  padrão de equivalências e o passo analítico decisivo.
- A fonte de Buchstab deve ser citada explicitamente antes de qualquer artigo;
  o ICG anterior só a havia validado numericamente.

## Desfecho

Resultado classificado como **PASSOU R1 — sanity check de teoria conhecida**.
H5 foi encerrada: a fatoração finita explica a forma `1/ln x`; a constante 1 é
normalização global do PNT. Não promover como descoberta nem reabrir sem mudar o
objeto para a curva em `u` proposta no E8.

## Referências verificáveis

1. F. Mertens, “Ein Beitrag zur analytischen Zahlentheorie”, *J. reine angew.
   Math.* 78 (1874), 46–62.
2. J. Hadamard, “Sur la distribution des zéros de la fonction zeta(s) et ses
   conséquences arithmétiques”, *Bull. Soc. Math. France* 24 (1896), 199–220.
3. C.-J. de la Vallée-Poussin, “Recherches analytiques sur la théorie des
   nombres premiers”, *Ann. Soc. Sci. Bruxelles* 20 (1896), 183–256.
4. S. Fan, “Numerically explicit estimates for the distribution of rough
   numbers”, arXiv:2306.03347 (2023), para a formulação uniforme via Buchstab/de
   Bruijn.
