# Roadmap & Próximos Passos: Transição de Fase NP/CRT

Este documento descreve os passos técnicos para materializar a pesquisa sobre como as Bacias Primoriais geram complexidade computacional estruturada e Transições de Fase de Dificuldade Crítica (Critical Hardness) equivalentes aos problemas NP-Difíceis aleatórios clássicos.

---

## Fase 1: Coleta de Dados do Pico de Dificuldade (Critical Hardness)
**Objetivo:** Obter dados granulares sistemáticos que provem a transição de dificuldade do regime polinomial para o exponencial à medida que nos aproximamos do limite de cobertura modular (fronteira de Jacobsthal).

* [x] **Ação 1:** Desenvolver um script orquestrador em Python usando o CP-SAT (`ortools`) focado puramente em estressar as restrições modulares.
* [x] **Ação 2:** Varrer limites $B$ variados sistematicamente (ex: calcular para os primos até $B = 30, 40, 50, 70, 97, 130...$).
* [x] **Ação 3:** Para cada $B$, executar a busca iterando progressivamente o gap $K$ a cobrir (do menor gap para o maior) até atingir o tempo de limite do SAT/UNSAT.
* [x] **Ação 4:** Registrar rigorosamente:
  * O tamanho $K$.
  * O Status Final (SAT, UNSAT, TIMEOUT).
  * O `Tempo de resolução` em milissegundos.
  * O número de `Nós (branches) avaliados pelo solver` (a explosão de galhos será a assinatura termodinâmica da fronteira NP).

## Fase 2: Análise Matemática da "Constante de Colapso"
**Objetivo:** Encontrar a regra ou o rácio universal que define o ponto exato da transição na Teoria dos Números. Em Random 3-SAT (onde as cláusulas são geradas aleatoriamente), a complexidade "morre" ao atingir exatamente a proporção de $\approx 4.26$ cláusulas por variável. No determinismo dos primos, precisamos descobrir qual é a proporção matemática desse colapso.

* [x] **Ação 1:** Plotar o gráfico universal "Tempo Computacional vs Distância de $K$ para a Capacidade Máxima". Esperamos enxergar uma curva horizontal seguida de um pico formidável e abrupto.
* [x] **Ação 2:** Comparar $K_{crit}$ com a soma harmônica de Euler ($\sum \frac{1}{p}$), com a função de contagem de primos $\pi(B)$, e com $B$. Testar e publicar qual destas métricas prevê a "Muralha de Dificuldade".
  * *Conclusão:* A muralha NP nas bacias primoriais obedece a um comportamento **quadrático**: $K_{crit} \approx 0.43 \cdot \pi(B)^2$. Isto foi consolidado na tabela empírica e validado analiticamente em alinhamento com a cota do limite de Jacobsthal por Iwaniec (1978).

## Fase 3: Conexão com "Fragilidade e Entropia"
**Objetivo:** Correlacionar a explosão no tempo de computação com as propriedades físicas/estatísticas da bacia primorial.

* [x] **Ação 1:** Integrar aos scripts a métrica de **Fragilidade** e o cálculo do **Excesso de Redundância ($E_R$)** da malha CRT logo antes da solução.
* [x] **Ação 2:** Demonstrar que o solver engasga, de forma exponencial, exatamente no ponto em que o sistema esgota os "graus de liberdade redundantes" das sombras numéricas (quando os restos viram um cobertor curto determinístico e perfeito).
  * *Conclusão:* A integração confirmou que o Excesso de Redundância fica rigidamente fixado perto de zero ($E_R \approx 0$). Sem poder extrair nova densidade para cobrir a janela $K$ crescente, o solver induz oscilações intensas na fragilidade até esgotar as permutações e quebrar a barreira polinomial (UNSAT).

## Fase 4: O Preprint Acadêmico
**Objetivo:** Transformar os resultados e o dataset num artigo LaTeX de vanguarda no ramo da Ciência da Computação Teórica (CS.CC) e Física Estatística.

* [x] **Ação 1:** Definir título e Abstract. Título: *"Hardness Phase Transitions in Deterministic Modular Covering Systems: A Prime Geometry Approach"*.
* [x] **Ação 2:** Elaborar a Introdução apresentando o grande diferencial metodológico: Substituir o *Randomness* dos laboratórios de complexidade (Random K-SAT) pelo gerador natural pseudo-aleatório mais perfeito do universo (Progressões Aritméticas dos Primos via CRT).
* [x] **Ação 3:** Seções completas: Modelagem CSP, Transição de Fase empírica, Escala Quadrática, Termodinâmica, Degenerescência Algébrica, Related Work, Conclusão e Bibliografia (7 refs).
  * *Resultado Principal:* Contagem exata de soluções no ponto crítico revela que o grupo de simetria se decompõe como $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2$ para $n=9$, com travamento hierárquico dos primos menores. Este resultado é novo na literatura.

