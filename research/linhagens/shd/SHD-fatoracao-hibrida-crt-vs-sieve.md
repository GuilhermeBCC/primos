---
id: SHD-fatoracao-hibrida-crt-vs-sieve
tipo_documento: avaliacao.veredito
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md`
> - **digest da origem:** `5d3fef5711b748d4…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fatorador_crt_omp.c, fatorador_sieve_510510.c

---
# Fatoração Híbrida: O Paradoxo da Roda Gigante (Wheel Oversieving)
**Análise de Topologia CRT vs Array Sieve para Ataque de Fermat**

Durante o desenvolvimento do **Objetivo 3** (Fatoração de Chaves RSA usando Roda Primorial e o Método de Fermat), conduzimos um experimento fundamental para medir o impacto da "Roda 510510" acoplada a duas abordagens arquitetônicas distintas. Os resultados expuseram uma das limitações teóricas mais contraintuitivas da teoria dos números: o **Wheel Oversieving Paradox**.

## 1. O Experimento
O alvo foi um semi-primo de $\approx 10^{38}$:
$$N = 100010000000000000320050999999999999031$$
Cujos fatores conhecidos estão a uma distância de $\approx 500$ Trilhões um do outro, resultando em um alvo $A$ localizado a aproximadamente **12.5 Bilhões** de passos da raiz quadrada $\sqrt{N}$.

Testamos dois algoritmos para encontrar $A$:
1. **Fatorador Híbrido OMP (Topologia CRT)**: `fatorador_crt_omp.c`
   Utiliza a base primorial $M_1 = 30030$ e um primo arbitrário $M_2 = 215443$. Ele gera as ramificações de resíduos quadráticos válidos e usa o Teorema Chinês do Resto (CRT) para saltar diretamente para os números que satisfazem as condições de Fermat.
2. **Fatorador Sieve OMP (Bitmap/Janela)**: `fatorador_sieve_510510.c`
   Utiliza uma janela segmentada (Sieve) de $256$ KB em cache L2, alocada na memória RAM, "riscando" as raízes inválidas para 95 pequenos primos de forma análoga ao Crivo de Eratóstenes.

### Resultados Empíricos (Distância $D = 12.5$ Bilhões)
* **Topologia CRT (M1 = 30030):** $\approx 80$ milissegundos
* **Sieve Array (95 Primos):** $\approx 17.5$ segundos
* **Veredito:** O algoritmo topológico (Sem Memória) foi mais de **200 vezes mais rápido**.

---

## 2. O Paradoxo do Oversieving (Roda Gigante)

Quando tentamos aplicar a roda suprema $M_1 = 510510$ (incluindo o primo 17) na Topologia CRT, o programa sofreu um retardo massivo. A explicação reside na expansão do ciclo fundamental ($M_{tot}$):

* Com $M_1 = 30030$ e $M_2 = 215441$, $M_{tot} = 3.2$ Bilhões.
* Com $M_1 = 510510$ e $M_2 \approx 200000$, $M_{tot} \approx 55$ Bilhões.

Na Fatoração de Fermat, diferentemente da geração linear de primos, nós estamos buscando apenas **um único candidato $A$** num raio predefinido. 
Se a janela de busca $D$ for menor do que a roda $M_{tot}$ (ex: $D = 12.5$ Bilhões e Roda = $55$ Bilhões), a topologia CRT gera bilhões de combinações válidas cujos resultados simplesmente "caem fora" do limite superior da nossa busca. O processador despende 90% do tempo gerando saltos que ultrapassam o alvo. 
**Regra de Ouro:** A Roda Primorial ($M_{tot}$) não pode ser ordens de grandeza maior que a distância esperada $D$ dos fatores.

---

## 3. Matemática da Destruição: Adição vs Multiplicação

Por que o CRT original de 30030 superou o Bitmap Sieve tão drasticamente, mesmo o Sieve usando Cache L1/L2 e operações bitwise?

### O Custo do Sieve (Aditivo)
O Bitmap Sieve avalia **100%** do espaço numérico (cada $A$). 
Para descartar candidatos, ele executa um número de escritas de RAM diretamente proporcional à densidade de raízes.
O custo computacional é: $O\left(D \times \sum \frac{1}{p}\right)$
Como a soma do inverso dos pequenos primos excede $1.5$, o processador acaba realizando em média **$\approx 1.5$ escritas na memória para CADA candidato**.

### O Custo da Topologia CRT (Multiplicativa)
A topologia não armazena o espaço de busca na RAM. Ela cria as colisões válidas no espaço puramente algébrico através da congruência.
A densidade de números válidos $A$ cai multiplicativamente a cada primo adicionado à roda ($\approx \frac{1}{2}$ para cada primo):
* Na roda de $30030$, a densidade resultante de combinações válidas é de apenas **$\approx 4.8\%$**.
O algoritmo CRT salta em espaços $O(1)$ sobre $95.2\%$ da reta numérica sem gastar um único ciclo de clock ou byte de memória para "testar" esses números. O processador só avalia os $4.8\%$ da "nata" residual.

---

## 4. Conclusão da Pesquisa

A aplicação de L1/L2 e Bitmaps (como no SpokeBit V8 Harmonic) é a arquitetura imbatível para a **Geração Exaustiva de Primos** (Objetivo 1), pois nela não há limite de busca superior, o que recompensa o esforço cumulativo do "risco na memória".

Entretanto, para **Fatoração de Semi-Primos Modulares (Ataque de Fermat)** (Objetivo 3), onde queremos identificar uma agulha específica (colisão exata), a estratégia de Sieve sucumbe à ineficiência algorítmica da avaliação sequencial ($100\%$ do espaço de busca é tocado).
Neste cenário, a **Fatoração Híbrida via Topologia CRT (Zero-Memory)** sagrou-se como a abordagem matematicamente suprema, agindo como um "Telescópio Modular" capaz de transpor Bilhões de números com frações de milissegundos sem esbarrar no limite de latência de memória de silício.
