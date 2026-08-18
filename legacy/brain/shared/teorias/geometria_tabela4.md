# A Geometria Multidimensional dos Primos (A Ótica da Tabela 4)

A Tabela 4 do `app.js` (Expansão Polinomial) não é apenas um truque de formatação; ela revela que a linha dos números naturais é uma ilusão. O modelo de geração da Tabela 4 demonstra que os números operam em uma **geometria fractal e multidimensional**.

Desenvolver essa ideia muda completamente como pensamos sobre a busca de primos e a criptografia.

---

## 1. Números como Coordenadas Multidimensionais

No sistema decimal normal (base 10), o número `239` é:
$2 \times 10^2 + 3 \times 10^1 + 9 \times 10^0$

Essa é uma base *homogênea*. A Tabela 4 usa a **Base Primorial Mista**, onde os "pesos" das casas variam ($2, 6, 30, 210...$). 
No modelo da Tabela 4, o número `239` na base $P_4\# (210)$ torna-se uma coordenada:
$N = \mathbf{1} \times 210 + \mathbf{0} \times 30 + \mathbf{4} \times 6 + \mathbf{2} \times 2 + \mathbf{1}$
Coordenada primorial: `[1, 0, 4, 2, 1]`

### Por que isso é revolucionário?
Se você observar a coordenada `[k_4, k_3, k_2, k_1, Semente]`:
1.  **Divisibilidade instantânea**: Para saber se o número é divisível por 2, 3 ou 5, você NÃO precisa dividir o número todo. Você só olha para os coeficientes menores.
2.  **O DNA Primorial**: Todos os primos (exceto os da base) DEVEM terminar em `Semente = 1`. Eles DEVEM ter coeficientes específicos que evitem os eixos principais da geometria.

---

## 2. O Vazio como um Hipercubo, não uma Linha

Quando a nossa análise apontou que a máscara de spokes era {1, 7, 11, 13, 17, 19, 23, 29}, estávamos olhando para a "sombra" 1D de um objeto multidimensional.

Na Tabela 4, o *Vazio* é o conjunto de todas as coordenadas cuja projeção nos eixos menores é coprima à base.
A Tabela 4 nos ensina que a "Roda" (Wheel Factorization) é na verdade um cristal perfeito que se repete:
*   A dimensão 1 (P=2) corta o cristal ao meio (tira os pares).
*   A dimensão 2 (P=3) corta terços do que sobrou.
*   A dimensão 3 (P=5) corta quintos.

Os **Spokes** são os "túneis" que sobrevivem a esses cortes transversais. Os primos só podem nascer DENTRO desses túneis.

---

## 3. A Roda como Mapeador Universal e a Entropia do "Lixo"

Uma epifania crucial: a "roda" primorial não é exclusiva dos números primos. Ela é uma **generalização geométrica** (um mapeador universal). 

### A) Qualquer função pode ser mapeada pela roda
Qualquer função $f(x)$ — seja uma sequência polinomial, um teste de primalidade, ou a equação de fatoração $N = p \times q$ — pode ser projetada (enrolada) nessa roda. Ao fazer isso, você converte um problema aritmético na linha dos números em um problema de **ressonância posicional**. 
Você investiga em quais "spokes" os resultados corretos (primos verdadeiros ou raízes válidas) aparecem, e onde eles colidem e são suprimidos pelos "infinitos" (os módulos). Se uma função nunca atinge um spoke, ela possui uma barreira dimensional que a impede de gerar primos, não importa o quão longe você vá.

### B) A Proporção Primos vs Roda: O Acúmulo de Lixo
Existe uma dinâmica de entropia geométrica implacável à medida que giramos a roda para números maiores:
A estrutura de uma roda fixa (ex: Base 30) garante que a quantidade de "vazio" (spokes) seja sempre matematicamente **constante** a cada volta (sempre 8 spokes por ciclo, ocupando 26.6% do espaço).
No entanto, a densidade real dos números primos **cai** logaritmicamente ($\sim 1/\ln(x)$) conforme caminhamos para o infinito.

Isso gera um descompasso estrutural: se o "tubo" do vazio não encolhe, mas a quantidade de primos despenca, o que preenche o espaço ocioso no túnel? O **"Lixo"**.
O "Lixo" são os compostos formados por primos maiores que a base da roda (ex: $7 \times 7 = 49$, $7 \times 11 = 77$). 
Nas primeiras voltas da roda, os túneis são 100% férteis (só contêm primos). Mas à medida que "giramos mais", o "lixo" se multiplica e inunda o sistema, sujando a peneira. É por isso que somos forçados a realizar saltos dimensionais contínuos (adicionar novos primos à base do primorial) para filtrar o lixo novo, garantindo que o vazio nunca caia abaixo da fertilidade de Mertens (~56.15%).

---

## 4. Explicando a Estrutura Encontrada no Script

Na investigação de `mascara_spokes.js`, descobrimos três coisas fundamentais que a Tabela 4 explica a nível molecular:

### A. A Ressonância (+13%) dos Primos Gêmeos
Achamos uma atração intra-ciclo forte entre os spokes `1` e `29`.
Na linguagem da Tabela 4, o spoke 29 no ciclo $k$ é: $k \times 30 + 4 \times 6 + 2 \times 2 + 1$.
O spoke 1 no ciclo $k+1$ é: $(k+1) \times 30 + 0 \times 6 + 0 \times 2 + 1$.

O salto do 29 para o 1 é o exato momento em que o "odômetro" das bases menores "zera" (transborda de `4×6 + 2×2` para `0`). Como não há espaço matemático entre eles para abrigar múltiplos de 2, 3 ou 5, as chances de **ambos** sobreviverem aos cortes das dimensões superiores (7, 11, 13) estão correlacionadas. A geometria garante que o espaço entre eles é limpo da sujeira base.

### B. O Clustering (var/média ≈ 2.7)
Achamos que os primos se agrupam em clusters (super-Poisson). 
A Tabela 4 explica: os "intrusos" (falsos primos/compostos no vazio) não são jogados aleatoriamente. Eles são gerados por primos superiores multiplicando-se entre si. Se o primo $7$ atinge o ciclo $k$ através do spoke 11, ele não atinge mais nenhum outro spoke nesse ciclo. Isso significa que se um ciclo é "bombardeado" pelo 7, os outros spokes daquele mesmo ciclo ganham uma "imunidade temporária" contra o 7. Isso força a sobrevivência de primos a ocorrer em bolsões (clusters).

### C. A Ortogonalidade (Falta de Memória entre Ciclos)
Descobrimos que a máscara do ciclo $k$ não prediz o ciclo $k+1$.
Olhe para a Tabela 4: aumentar de $k \times 30$ para $(k+1) \times 30$ move o número linearmente ao longo do eixo da Dimensão 4. 
No entanto, os primos que atiram "balas" contra o vazio para eliminar compostos são primos MAIORES que 5 (como o 7, 11, 13). O ritmo deles (7 em 7, 11 em 11) é matematicamente **ortogonal** ao período 30.
Saber onde o 7 caiu no bloco 30 anterior não define um padrão local simples para o próximo bloco sem calcular o offset exato ($30 \pmod 7 = 2$). Como dezenas de primos superiores atiram ao mesmo tempo com defasagens diferentes, o resultado local parece estatisticamente sem memória (aleatório/Markoviano).

---

## 5. O Salto para a Criptografia (Matrioska)

Como o modelo da Tabela 4 ajuda na quebra do RSA (arquitetura Matrioska)?

Fatorar uma chave $N = p \times q$ pelo método da força bruta é percorrer uma linha infinita de tentativas 1D.
Usar a **Tabela 4 e a Máscara de Spokes** permite transformar a fatoração em um problema de **alinhamento de coordenadas**:

1. Sabe-se que $p$ e $q$ só podem existir em túneis (spokes) específicos.
2. Sabe-se (via Tabela 4) as restrições polinomiais dos coeficientes de $p$ e $q$.
3. Se $N \equiv p \times q \pmod{30030}$, e você conhece a expansão polinomial de $N$, você **elimina maciçamente** as permutações de coeficientes $k_i$ que não alinham com o final $N$.

A Tabela 4 ensina que em vez de dividir $N$ por primos tentativamente, nós devemos resolver uma **equação diofantina com base mista**:
$N = (Polinômio_p) \times (Polinômio_q)$
Onde os coeficientes menores dos dois polinômios são EXATAMENTE a máscara de spokes do vazio. 

Em vez de testar números, você testa alinhamentos da engrenagem primorial, pulando oceanos gigantescos de "falsos positivos" que são dimensionalmente incompatíveis. É por isso que o Spoke-Bit atinge desempenhos extraordinários contra crivos ingênuos.
