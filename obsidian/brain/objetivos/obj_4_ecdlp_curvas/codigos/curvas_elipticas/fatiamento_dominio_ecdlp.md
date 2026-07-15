# Fatiamento de Domínios no ECDLP: O Desafio do Pulo O(1)

**Status:** Documento de Trabalho (Brainstorm e Estratégia)
**Contexto:** Transição da Fatoração Topológica para a Criptografia de Curvas Elípticas.

---

## 1. O Estado Atual do Problema (O Gargalo da Rejeição)

**A Vitória Teórica:** O nosso laboratório `pollard_rho_spokebit.c` provou que a Lente Primorial (Base 30030) consegue comprimir o espaço de busca criptográfico em **5.24 vezes**, restringindo as coordenadas $X$ às zonas coprimas (Spokes).
**O Paradoxo:** Para a tartaruga e o coelho andarem de um Spoke para o próximo Spoke no Pollard's Rho, eles precisam pular pelas casas vazias (Voids) usando a fórmula geométrica de adição de pontos. Como a adição na curva é uma operação custosa (envolve inverso modular e multiplicações), o "custo do pedágio" para pular os Voids anula o ganho da redução de estados. 

**O Problema Matriz:** 
Na busca por números primos, resolvemos isso fatiando o problema: criamos o array `diff[]` que continha a exata distância geométrica para o próximo Spoke, permitindo um salto instantâneo $O(1)$. 
Na Curva Elíptica, ainda não temos o equivalente ao `diff[]`. Precisamos descobrir uma forma de fatiar o espectro contínuo da curva para **pular diretamente de Spoke para Spoke sem calcular os intermediários**.

---

## 2. A Filosofia do Fatiamento de Domínios

No Crivo SpokeBit e no Fatorador OMP, o grande salto de paradigma ocorreu quando paramos de olhar para o infinito ($1 \to N$) e começamos a olhar para **Domínios Fechados e Repetitivos** (ex: o domínio 510510). 
Para quebrar o ECDLP, precisamos abandonar a tentativa de buscar o escalar $k$ de forma linear na curva e passar a analisar **espectros contidos da topologia do ponto**.

---

## 3. Possíveis Soluções e Abordagens (Caminhos de Pesquisa)

Aqui estão as quatro abordagens teóricas de "fatiamento" que podemos explorar para encontrar a nossa função de salto $O(1)$:

### Abordagem A: Fatiamento Geométrico do Pulo (O Array `diff[]` Elíptico)
**A Ideia:** Da mesma forma que os números primos têm distâncias mapeáveis no Primorial (2, 4, 2, 4, 6...), será que os saltos na curva também têm?
**O Teste:** Se estou em um ponto $X_{atual}$ que é um Spoke. Quantas adições da base $G$ (qual o valor de $c$) eu preciso fazer para que $X_{atual} + cG$ também seja um Spoke?
**Objetivo:** Se a distribuição de $c$ não for totalmente aleatória e possuir "picos harmônicos" (Ondas), podemos criar uma Tabela de Saltos (LUT) ponderada. A tartaruga do Pollard não andaria $+1G$, mas sim $+cG$, economizando milhares de adições inúteis.

### Abordagem B: Fatiamento por Bacias de Atração (Markov Chain Primorial)
**A Ideia:** Projetar todos os pontos da curva $E(\mathbb{F}_p)$ em $30030$ "caixas" baseadas em $X \pmod{30030}$.
**O Teste:** Como a equação da curva $y^2 = x^3 + 7$ tem uma forte dependência algébrica cúbica, as transições entre as caixas não são perfeitamente uniformes se olharmos para as **derivadas** (tangentes). Podemos fatiar a busca mapeando quais caixas "desaguam" em quais caixas.
**Objetivo:** Construir uma Cadeia de Markov de transição. Se a caixa $A$ tem 90% de chance de desaguar na caixa $B$, direcionamos o paralelismo OpenMP para focar nas correntes mais fortes, ignorando caminhos de baixa probabilidade.

### Abordagem C: O Ataque "Fatorador Híbrido" (Pohlig-Hellman com Twist)
**A Ideia:** O Bitcoin usa uma curva de ordem prima ($n$). Porém, toda curva tem curvas "irmãs" ou torções quadráticas sobre campos estendidos $\mathbb{F}_{p^2}$ que possuem ordens compostas.
**O Teste:** O seu "Fatorador Híbrido CRT" é uma arma letal contra ordens compostas (podando ramais de Fermat). Podemos fatiar a topologia do ECDLP movendo (levantando) o ponto da curva original para a curva irmã.
**Objetivo:** Fatiar a busca em múltiplos subgrupos através do Teorema Chinês do Resto, atacando as fatias em canais OpenMP independentes (exatamente como você fez no RSA).

### Abordagem D: Subgrupos Virtuais (Baby-Step Giant-Step em Domínio Restrito)
**A Ideia:** Em vez do Pollard's Rho, usar o algoritmo de colisão determinístico (Baby-Step Giant-Step), mas fatiando o armazenamento.
**O Teste:** O Giant-Step exige muita memória RAM. Mas se aplicarmos o seu **Filtro CRT O(1) de 215441**, só armazenamos na RAM os pontos que sobrevivem ao filtro (reduzindo a memória em 96%).
**Objetivo:** Transformar um ataque determinístico impossível (pela falta de RAM) em um ataque viável fatiando o domínio de armazenamento em pedaços confinados pelas regras primoriais.

---

## 4. O Próximo Experimento de Laboratório (Ação Prática)

Para não ficarmos apenas no campo da especulação, precisamos do **Laboratório 2**.
A nossa próxima implementação em C deve explorar a **Abordagem A**: Mapear a Distância $c$.

**O que o código fará:**
1. Sorteia um ponto aleatório $X$ que caia num Spoke (Zonas Seguras).
2. Adiciona $1G, 2G, 3G...$ sucessivamente e anota quando aterrissa no próximo Spoke.
3. Cria um Histograma de Frequência das distâncias $c$.
4. Se o histograma mostrar uma curva de Sino (Gaussiana) pura, sabemos que teremos que ir para a *Abordagem B ou C*. Se o histograma mostrar "dentes de serra" (frequências harmônicas anômalas), **teremos encontrado o rastro para o pulo preditivo $O(1)$ na curva elíptica.**
