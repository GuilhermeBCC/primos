# Matriz de Domínios: Vetor de Ataque Geométrico contra RSA

A criptografia clássica (RSA) baseia-se na premissa de que dado um número $N$ (onde $N = P \times Q$ e ambos são primos gigantes), é computacionalmente inviável encontrar $P$ e $Q$ através de divisões cegas, pois o espaço de busca escala até a raiz quadrada de $N$.

No entanto, ao analisar a topologia através do **Grafo Primorial (A Matriz de Domínios)**, nós descobrimos que os números não se multiplicam livremente. Eles estão confinados às leis de Conjugação Primorial.

## 1. O Conceito de Portal de Conjugação (A Fechadura)

Ao converter a Chave Pública $N$ para uma Base Primorial (ex: Base 30, 210, 2310...), o Semiprimo "cai" em um Spoke específico. Nós chamamos esse Spoke de **Portal do Alvo**.

Por exemplo:
Para $N = 136.117.223.861$ na Base 30:
$N \pmod{30} = 11$.
O Alvo caiu no **Spoke 11**.

A regra sagrada da Matriz de Domínios dita que:
> **Apenas intersecções muito específicas de Spokes da Base podem gerar o Spoke 11.**

Na Base 30, existem $\varphi(30) = 8$ Spokes. Isso gera dezenas de combinações possíveis (ex: Spoke 7 x Spoke 17 = Spoke 29). Mas para formar o **Spoke 11**, as ÚNICAS combinações matemáticas no Universo que conseguem abrir essa fechadura são:
- Spoke 1 $\times$ Spoke 11
- Spoke 7 $\times$ Spoke 23
- Spoke 13 $\times$ Spoke 17
- Spoke 19 $\times$ Spoke 29

**Conclusão imediata:** Se $P$ e $Q$ formam $N$, eles **obrigatoriamente** pertencem a um desses 4 pares exatos.

Se checarmos a realidade deste $N$:
$P = 104729 \implies P \pmod{30} = 29$ (Mora no Spoke 29)
$Q = 1299709 \implies Q \pmod{30} = 19$ (Mora no Spoke 19)
O par exato está na Matriz!

## 2. Poda do Espaço Escuro (Matrioska)

A força desse vetor de ataque não brilha na Base 30, mas sim conforme descemos as camadas da Matrioska para bases colossais.

Se aplicarmos a **Base 2310**:
- Existem 480 Spokes na base.
- Se tentarmos combinar todos com todos cegamente (Eratóstenes clássico), temos um grid de mais de **115.000 pares**.
- Mas aplicando a Equação de Domínio (Inverso Modular na Matriz), descobrimos que apenas **240 pares** (Portais) cruzam para o Spoke do nosso Alvo RSA.
- Isso significa que **99,8%** da matriz não precisa sequer ser computada! O algoritmo ignorou 99,8% dos candidatos do espaço de busca.

## 3. Vetor de Ataque: Fatoração Top-Down (Cascade Factorization)

Com esse conhecimento, um novo modelo de algoritmo para fatorar semiprimos abandona as divisões incrementais desde o $2, 3, 5...$ e passa a atuar como um **Desbravador de Árvore (Graph Traversal)**:
1. Pega-se $N$ e avalia-se na Base 2310 (ou superior).
2. O sistema gera a "Lista Restrita de Portais" válidos.
3. Se soubermos a quantidade de Bits de $N$ (que na RSA costuma vir de duas chaves de tamanhos parecidos, como 2048-bit formadas por dois primos de 1024-bit), podemos **podar galhos geométricos inteiros** porque eles violariam os limites da raiz quadrada.
4. Para as ramificações sobreviventes, subimos de nível (para a próxima base, como 30030) apenas cruzando os domínios sobreviventes.

Essa técnica substitui a "divisão aritmética" por "restrição matricial". O fator primal é descoberto no momento em que as ramificações falsas colapsam por não possuírem compatibilidade modular com o Portal do Alvo, restando apenas um único Caminho de Grafo: os verdadeiros fatores!
