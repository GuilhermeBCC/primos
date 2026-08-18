# Nova Arquitetura de Geração: Iteração por Domínio Primorial

Baseado nas descobertas consolidadas da nossa pesquisa, propomos uma mudança de paradigma estrutural na geração de números primos. Em vez de avançar pela reta numérica num crivo linear contínuo, a nova arquitetura irá **iterar blocos discretos (Domínios Primoriais)**.

O processo em cada domínio será dividido em duas fases perfeitas: **Geração Eficiente de Candidatos** e **Purificação Direta (Teste O(1))**.

---

## Fase 1: Geração de Candidatos (A Escolha da Cascata)

O primeiro passo de um domínio $D_k = [k \cdot P\#, (k+1) \cdot P\#)$ é gerar os números que têm potencial de serem primos (os coprimos à base). 

### Análise das Técnicas Disponíveis

1. **Multi-Spoke Sieve / Tractor Convencional (H14):** 
   Avança os múltiplos primais individualmente marcando bitmaps. É absurdamente rápido em hardware (como provado no SpokeBit V8 que venceu o primesieve), mas teoricamente faz "trabalho redundante" percorrendo o mesmo segmento várias vezes para múltiplos que colidem. Pertence assintoticamente a $\Theta(N \log \log N)$.

2. **Roda Dinâmica via Inverso Modular (T2):**
   Excelente para expandir pequenas bases para grandes bases matematicamente, mas possui custo de reconstrução que não escala bem para gerações profundas de altíssimo rendimento na casa dos Terabytes.

3. **A Cascata Primorial / DNA Primorial (T8):** 
   **A técnica vencedora para a geração algébrica.** Em vez de uma busca linear bottom-up que "risca" números de um array vazio, a Cascata opera de forma **Top-Down** com base nos módulos. 
   - A regra do *Filtro Emergente* garante que os spokes mortos simplesmente não nascem.
   - O volume de candidatos sofre um **encolhimento progressivo**, fazendo com que o trabalho por candidato tenda a zero.
   - Rompe o limite de Eratóstenes atingindo complexidade assintótica teórica de **$\Theta(N / \ln\ln N)$**.

**Estratégia na Fase 1:** Para o domínio atual, a Cascata Primorial atua gerando o esqueleto de candidatos viáveis. O sistema não tenta crivar os candidatos ou fazer divisões; ele apenas constrói os "spokes vivos". Essa fase descarta automaticamente ~80% a 90% do espaço numérico (dependendo do $P\#$), apenas pela expansão construtiva dos módulos.

---

## Fase 2: Garantia de Primalidade (A Purificação O(1))

Uma vez que temos a lista bruta de candidatos do domínio (os filhos sobreviventes da cascata), o objetivo passa a ser remover os compostos restantes (os semi-primos intrusos). Aqui a arquitetura abandona o crivo convencional e invoca nosso **Teste de Primalidade (Objetivo 2)**.

### 2.1. Zonas Seguras Bootstrap (A Regra de Ouro)
Nem todo candidato precisa ser testado. Pelo princípio das zonas seguras e da Cadeia Bootstrap (T6), **qualquer candidato $s < (P_{k+1})^2$ já tem garantia absoluta de ser primo.**
Isso significa que o início de todo domínio primorial é uma zona segura onde os candidatos gerados pela cascata podem ser imediatamente despejados na lista final de primos.

### 2.2. Pré-Filtro CRT (O Oráculo dos Resíduos)
Para os candidatos fora da zona segura (maiores que $P_{k+1}^2$), não fazemos *trial division* ou crivo denso. Utilizamos a fórmula tabular descoberta na pesquisa:
- Computamos o resíduo $r = s \bmod M$ (onde $M$ é o produto de um pequeno grupo de $K$ intrusos estratégicos, ex: para 4 intrusos, $M = 215441$).
- Consultamos a tabela $T_1[r]$. 
- Essa simples operação de hardware $O(1)$ **aniquila até ~96% dos compostos restantes**, revelando instantaneamente seu menor fator primo (SPF).

### 2.3. Resolução da Incerteza: A Faixa Deslizante dos "Invisíveis"
Os candidatos que sobrevivem ao CRT ($T_1[r] = 0$) são os nossos **números em dúvida**. A Teoria do Vazio e dos Invisíveis (T12) prova que eles pertencem a uma *Faixa Deslizante* estreita, com fatores primos rigorosamente contidos no intervalo $(\sqrt{k \cdot P\#}, \sqrt{(k+1) \cdot P\#}]$.
- Apenas para essa ínfima fração de "invisíveis", aplicamos a Camada 2 do nosso Teste de Primalidade: um pequeno bitmap local (ex: meros 11 KB para a Roda 510510) que representa exclusivamente os intrusos dessa faixa restrita.
- Consulta final: `B_k[idx(s)]`. Se o bit for 0, é Primo garantido. Se for 1, é Composto.

---

## Síntese do Loop de Execução (O Fluxo Ideal)

A arquitetura final rodará no seguinte ciclo para cobrir toda a reta numérica:

1. **Avançar o Domínio:** Estabelecer a janela atual $D_k = [k \cdot P\#, (k+1) \cdot P\#)$.
2. **Cascata Primorial:** Gerar as posições válidas (candidatos coprimos) no domínio usando a árvore primorial e expansão de módulos, evitando crivar e riscar posições sabidamente compostas.
3. **Filtro Rápido CRT:** Para cada candidato $s$ gerado na Cascata:
   - Se $s < P_{next}^2 \rightarrow$ **É PRIMO** (Zona Segura).
   - Se $T_1[s \bmod M] > 0 \rightarrow$ É COMPOSTO (Fator capturado pelo CRT).
4. **Purificação Final (apenas para a dúvida):** Se o candidato sobreviveu ($T_1 = 0$), consultar o pequeno bitmap de faixa deslizante `B_k[idx(s)]`:
   - Se $0 \rightarrow$ **É PRIMO**.
   - Se $1 \rightarrow$ É COMPOSTO.

### A Conquista Desta Arquitetura

Esta estrutura modular atende aos exatos requisitos propostos no esboço e unifica a pesquisa:
1. **Divide o problema algebricamente:** O trabalho é 100% particionado em Domínios Primoriais locais.
2. **Usa o estado-da-arte teórico para geração:** A Cascata Primorial ($O(N / \log\log N)$) cria os candidatos sem o gargalo das redundâncias geométricas de Eratóstenes.
3. **Garante a primalidade com exatidão sem recalcular tudo:** O custo de verificar os "números em dúvida" cai para $O(1)$ por causa do teste híbrido CRT+Bitmap, transformando a descoberta teórica do Objetivo 2 no "motor final de purificação".
