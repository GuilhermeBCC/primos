# Mais Descobertas sobre Domínios Primoriais (Parte 2)

> Sessão de pesquisa — 2026-04-21
> Arquivos relacionados: `estudo_intrusos.js`, `estudo_intrusos_grande.js`
> Continuação de: `descobertas_dp.md`

---

## 8. Anatomia dos Intrusos

Para cada domínio primorial $P_k\#$, os intrusos formam o conjunto de primos $p$ tal que:

$$P_k < p \leq \sqrt{P_{k+1}\#}$$

Eles são chamados "intrusos" porque não fazem parte da base do primorial, mas são pequenos o suficiente para que seus múltiplos caiam dentro do domínio atual (gerando "lixo").

### 8.1. O Menor Intruso (A Base da Zona Segura)

> **O menor intruso é SEMPRE o próximo primo, $P_{k+1}$.**

Isso ocorre porque, pelo Postulado de Bertrand, $P_{k+1} \leq P_k\#$ para todo $k \geq 2$.  
Como ele é o menor intruso, ele determina o **primeiro lixo** do domínio:

$$Primeiro Lixo = (P_{k+1})^2$$

Isso define o limite exato da **Zona Segura**. Qualquer candidato gerado menor que $P_{k+1}^2$ é garantidamente primo sem necessidade de divisões.

### 8.2. O Maior Intruso (O Teto do Lixo)

> **O maior intruso é o maior primo $p \leq \sqrt{P_{k+1}\#}$.**

Ele determina o **último lixo** do domínio (o maior múltiplo de intrusos antes do final do primorial).
O último lixo é aproximadamente o quadrado do maior intruso. Como o maior intruso está muito próximo de $\sqrt{P_{k+1}\#}$, temos:

$$Último Lixo \approx (\sqrt{P_{k+1}\#})^2 = P_{k+1}\#$$

**Conclusão:** O lixo não se concentra apenas no início ou meio; ele se estende até o limite absoluto do domínio. A razão $\frac{Último Lixo}{P_{k+1}\#}$ tende rapidamente a $0.9999$ conforme $k$ aumenta.

---

## 9. A Divergência dos Intrusos e a Redução da Zona Segura

A característica mais marcante dos intrusos é como eles se espalham.

### 9.1. Crescimento Assimétrico

- O **menor intruso** ($P_{k+1}$) cresce logaritmicamente: $\sim k \ln(k)$
- O **maior intruso** ($\approx \sqrt{P_{k+1}\#}$) cresce exponencialmente: $\sim e^{\sqrt{k \ln(k)}}$

Isso cria uma **divergência fundamental**. A razão entre o maior e o menor intruso cresce sem limites:

$$\frac{\text{Maior Intruso}}{\text{Menor Intruso}} \approx \sqrt{\frac{P_k\#}{P_{k+1}}}$$

### 9.2. A Zona Segura Encolhe

A consequência direta do crescimento lento de $P_{k+1}$ frente ao crescimento explosivo de $P_{k+1}\#$ é que a **Zona Segura se torna irrelevante** em domínios maiores.

| Nível (k) | Base         | Fração do Domínio na Zona Segura |
| --------- | ------------ | -------------------------------- |
| 3         | {2,3,5}      | 23.3%                            |
| 4         | {2,3,5,7}    | 5.2%                             |
| 5         | {2,3,5,7,11} | 0.56%                            |
| 6         | {2,...,13}   | 0.057%                           |
| 7         | {2,...,17}   | 0.0037%                          |

> **Paradigma:** Para $k \geq 5$, a "Estratégia de Ponte" não é apenas uma otimização; ela **é** o algoritmo. Quase todo o domínio está fora da zona segura e precisa ser filtrado contra intrusos.

---

## 10. Prova de Auto-suficiência (Bootstrap Chain)

> **A cascata de zonas seguras SEMPRE fornece todos os intrusos necessários antes de precisar deles.**

Para filtrar o domínio $P_{k+1}\#$, precisamos de todos os primos até $\sqrt{P_{k+1}\#}$. A prova de que sempre teremos esses primos sem "olhar para frente" baseia-se no Postulado de Bertrand:

1. Sabemos que $P_{k+1} < P_k\#$ para $k \geq 2$.
2. Portanto, $\sqrt{P_{k+1}\#} = \sqrt{P_k\# \times P_{k+1}} < \sqrt{P_k\# \times P_k\#} = P_k\#$.
3. O algoritmo no nível $k$ sempre mapeia completamente o domínio até $P_k\#$.
4. Como os intrusos do nível $k+1$ estão todos abaixo de $P_k\#$, eles **já foram descobertos** no passo anterior.

A cadeia nunca trava. Cada nível gera o combustível (intrusos) necessário para o próximo.

---

## 11. Verificação Empírica de $\sqrt{P_{k+1}\#}$

Fizemos uma verificação profunda (até $k=24$, onde $\sqrt{P_{25}\#} \approx 1.5 \times 10^{18}$):

**O maior intruso é o primo mais próximo de $\sqrt{P_{k+1}\#}$?**

- **NÃO necessariamente.** Em ~30% dos casos, o primo logo _acima_ de $\sqrt{P_{k+1}\#}$ está mais perto da raiz do que o maior intruso (que está estritamente abaixo).
- **Exceções incríveis:** Para $k=2$ ($\sqrt{30} \to 5$) e $k=5$ ($\sqrt{30030} \to 173$), a parte inteira da raiz do primorial **é exatamente um número primo**, fazendo o gap ser literalmente zero.

**O Gap de Cramér:**
Mesmo quando não é exato, o "gap" (a distância entre a raiz do primorial e o maior intruso) é minúsculo. Para um alvo de $1.5 \times 10^{18}$, o erro foi de apenas $67$. Isso valida a conjectura de Cramér na prática e confirma que, para fins computacionais, o maior intruso é efetivamente $\sqrt{P_{k+1}\#}$.

### 12 Bits

O tamanho em bits do primorial é proporcional ao próprio primo da base.

Ou seja: se você me disser "o primorial tem 1000 bits", eu sei imediatamente que o maior primo da base é aproximadamente 1000 × ln(2) ≈ 693. E vice-versa: se o maior primo é 997, o primorial ocupa ~1438 bits.

---

## 13. Cascata de Módulos: A Hierarquia Restrita do DNA Primorial

Na Tabela 4 (Expansão Polinomial / DNA Primorial), observou-se empiricamente uma regra de exclusão fascinante: **É impossível um número primo ter a coluna da Base 2 e da Base 30 preenchidas, mas a coluna da Base 6 vazia.** As bases funcionam em uma ordem estrita e interdependente.

Isso acontece porque a decomposição em bases primoriais é exatamente a aplicação sucessiva do módulo da maior base para a menor (um processo *top-down*).

Exemplos clássicos de decomposição (ignorando a semente `+ 1` final):
- **37**: $37 \pmod{30} = 7 \implies 7 \pmod{6} = 1 \implies 1 < 2 \implies \mathbf{30 + 6}$
- **41**: $41 \pmod{30} = 11 \implies 11 \pmod{6} = 5 \implies 5 \pmod{2} = 1 \implies \mathbf{30 + 6 + (2 \times 2)}$ (onde $2 \times 2 = 4$)

### Por que a Base 6 nunca pode ser "pulada" se a Base 2 existir?

Para que um número **não tenha** coeficiente na Base 6, o resto que sobra da Base 30 ($r_{30}$) precisa ser **menor que 6** ($r_{30} < 6$). 

Os únicos números menores que 6 são: `1, 2, 3, 4, 5`.
No entanto, como estamos lidando com primos maiores que 5, o resto $r_{30}$ **precisa ser coprimo a 30**.
- 2, 3 e 4 não são coprimos (são divisíveis por 2 ou 3).
- 5 não é coprimo (divisível por 5).

Portanto, a única forma de a Base 6 ficar vazia é se **$r_{30} = 1$**.

Se o resto que entra na próxima etapa é $1$, quando tentamos extrair a Base 2, fazemos $1 \pmod{2}$, o que significa que o coeficiente da Base 2 será $0$ (pois $1 < 2$).

**Conclusão Matemática:** Se a Base 6 está vazia, o resto obedece obrigatoriamente a $r=1$, o que força a Base 2 a também ficar vazia. Essa cascata prova que as colunas do DNA Primorial não são variáveis independentes, mas sim **engrenagens travadas pela regra de coprimalidade**. Você não pode "ativar" uma engrenagem menor (Base 2) sem que o dente da engrenagem intermediária (Base 6) tenha sido girado.
