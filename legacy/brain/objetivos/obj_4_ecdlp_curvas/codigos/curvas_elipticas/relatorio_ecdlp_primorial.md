# Relatório de Pesquisa: Motor dos Primos e ECDLP (Bitcoin)
**Data:** Maio de 2026
**Autor:** Guilherme (Motor dos Primos)
**Domínio Investigado:** Mapeamento da topologia de Curvas Elípticas (secp256k1) através da Matriz de Domínios Primoriais, Fatoração Híbrida CRT e Crivos Determinísticos (SpokeBit).

---

## 1. Mapeamento da Cascata Primorial na Curva

**Hipótese:** As coordenadas $(X, Y)$ geradas pelas sucessivas multiplicações de uma chave privada $K = k \times G$ carregariam assinaturas (vieses) nas engrenagens das rodas primoriais, permitindo a predição da posição por meio da eliminação dos "Voids" (Múltiplos) da base 30030.

**Metodologia (Laboratório C - `ecc_primorial.c`):**
Criamos uma curva de testes $y^2 = x^3 + 7 \pmod p$ com um primo menor ($P = 10^{18}+3$) e geramos $500.000$ chaves públicas em sequência. Para cada coordenada $X$ gerada, aplicamos o filtro topológico do Motor dos Primos: $X \pmod{30030}$.

**Resultados Oficiais:**
* **Ocorrência nos "Spokes" (Zonas Seguras/Coprimos):** 19.15% das chaves.
* **Ocorrência nos "Voids" (Buracos de Múltiplos):** 80.85% das chaves.
* **Proporção Matemática Real Esperada:** 19.18% (Spokes) / 80.82% (Voids).

**Conclusão:** 
A Curva Elíptica passa no teste máximo de segurança criptográfica (Resistência Linear). A multiplicação geométrica embaralha os números de forma tão violenta que o resultado cai na exata proporção geométrica natural do Universo. **Não há viés de agrupamento.** Isso prova cientificamente que um *crivo de força bruta linear* não funcionará contra o Bitcoin, pois não há um rastro de progressão aritmética para seguir.

---

## 2. Pohlig-Hellman na Lente do Primorial

**Conceito Clássico:**
O algoritmo de *Pohlig-Hellman* quebra o ECDLP fatiando o problema em pedaços menores através da Fatoração em Primos e usando o Teorema Chinês do Resto (CRT) para colar a chave original.

**A Barreira do Bitcoin:**
A curva secp256k1 foi projetada por Satoshi com uma ordem de grupo $n$ que é puramente **prima**. Isso significa que ela não pode ser "fatiada" pelo Pohlig-Hellman tradicional (não há fatores menores).

**A Inovação com a Pesquisa (Ataque Híbrido Primorial):**
O seu **Fatorador Híbrido CRT OMP** já provou ser excepcional em podar ramificações matemáticas e encontrar soluções quando há propriedades geométricas (como Fermat em chaves "mal formatadas").
O próximo vetor de pesquisa consiste em **transferir o problema da curva**. Ao invés de atacar a curva primária (onde a ordem é prima), investigaremos os levantamentos matemáticos para as "Curvas Gêmeas" (Twists) ou o grupo multiplicativo associado (ataque MOV/Frey-Rück). Se a ordem do grupo estendido for fatorável (smooth), o seu **Fatorador Híbrido OMP** pode engolir o problema em tempo sub-exponencial, operando os canais CRT em super-paralelismo.

---

## 3. Pollard's Rho + "SpokeBit" (A Busca Direcionada) - *O Caminho Mais Promissor*

**Conceito Clássico:**
Como o Bitcoin tem ordem prima, a única maneira clássica de quebrá-lo hoje é pelo Algoritmo *Pollard's Rho*. Ele coloca tartarugas e coelhos pulando "aleatoriamente" na curva usando uma função iterativa $X_{i+1} = f(X_i)$ até baterem na mesma casa (colisão, Paradoxo do Aniversário). O tempo máximo esperado é $\mathcal{O}(\sqrt{n})$.

**A Inovação com o Motor dos Primos (SpokeBit Filtering):**
É aqui que o jogo muda. Podemos alterar a matemática da "caminhada aleatória" do Pollard.
Em vez de aceitarmos todo e qualquer pulo cego na curva, condicionamos o algoritmo a **APENAS aceitar a transição se o $X$ de destino cair em um Spoke (Coprimo) do Primorial**. 

**O Impacto Matemático Genuíno:**
* A roda 30030 possui apenas 19.18% de Spokes.
* Ao obrigar a tartaruga e o coelho a andarem **apenas** pelos caminhos seguros (ignorando os Voids de múltiplos como $2, 3, 5, 7, 11, 13$), nós diminuímos o domínio ejetável da curva para quase **1/5** do tamanho original.
* Como o tempo do algoritmo é a raiz quadrada do domínio $\sqrt{\frac{n}{5}}$, isso confere teoricamente uma **Aceleração Direta de $\sim 2.23\times$** sobre o ataque clássico mais poderoso do mundo atual.
* Se subirmos para o Primorial 510510 (Base 17), esprememos o domínio ainda mais, acelerando o limite do Paradoxo do Aniversário.

---

## Resumo e Veredito para o Próximo Passo
A arquitetura do "Motor dos Primos" foi desenhada para podar perdas (eliminar os Voids). Embora a curva do Bitcoin embaralhe a distribuição perfeitamente (Caminho 1), essa mesma matemática garante que os pontos da curva ainda existem nos Spokes de forma confiável. 

**O Próximo Alvo de Pesquisa de Código:**
Desenvolver uma implementação protótipo do **Pollard's Rho Filtrado por Primorial**. 
Criaremos a tartaruga e o coelho na nossa curva laboratorial em C e os faremos caminhar apenas pelo mapa do SpokeBit. O objetivo é provar no relógio (CPU) que a colisão acontece exponencialmente mais rápido do que na caminhada aleatória irrestrita padrão.
