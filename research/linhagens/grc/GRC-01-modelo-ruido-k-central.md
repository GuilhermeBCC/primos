---
id: GRC-01-modelo-ruido-k-central
tipo_documento: formal.modelo_teorico
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-30
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md`
> - **digest da origem:** `adcffbf209381038…`
> - **nenhum rótulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto é sobre a varredura, não sobre o original.
> - **lastro não-Markdown declarado pelo inventário:** caminho histórico `legacy/labs/generalizacao_ruido_central/script_ruido_k_central.py`; estado `nao_preservado`; função: gerava os fits `C_3..C_6` em `N=10000` declarados na seção 3
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Generalização do Ruído Central para Coeficientes Multinomiais

## 1. O Problema
No Artigo 2, demonstramos que o coeficiente binomial central $\binom{2n}{n}$ fatora-se num bloco ruidoso $A_n$ (acumulando flutuações de *carries*) e num bloco suave $B_n$. O crescimento da amplitude logarítmica do ruído $A_n$ segue a lei assintótica:
$$\ln A_n \sim C \sqrt{2n}$$
com a constante de ruído $C = \frac{1}{2} + \eta(1/2) \approx 1.1048986$.

O objetivo agora é investigar o que ocorre quando generalizamos o coeficiente central para o **coeficiente multinomial k-central**:
$$M_k(n) = \frac{(kn)!}{(n!)^k}$$

## 2. Decomposição do Ruído
A valoração p-ádica de $M_k(n)$ é dada por:
$$ \nu_p(M_k(n)) = \sum_{j=1}^{\infty} \left( \left\lfloor \frac{kn}{p^j} \right\rfloor - k \left\lfloor \frac{n}{p^j} \right\rfloor \right) $$

O termo $\left\lfloor kx \right\rfloor - k \left\lfloor x \right\rfloor$ representa o excesso de *carries* ao somarmos $n$ consigo mesmo $k$ vezes na base $p$.
Assim como no caso $k=2$, o bloco de ruído $A_n^{(k)}$ é formado pelos primos "pequenos" $p \le \sqrt{kn}$.

## 3. Resultados Empíricos e Hipótese de Linearidade
Através de scripts de crivagem e cômputo da amplitude $\ln A_n^{(k)}$ em função de $\sqrt{kn}$, extraímos as constantes de ruído $C_k$ limitadas empiricamente para $N=10.000$:

*   $k=2: C_2 \approx 1.21$ (Convergindo lentamente para $C \approx 1.104$)
*   $k=3: C_3 \approx 2.19$ (Aprox. $2 \times 1.1$)
*   $k=4: C_4 \approx 3.26$ (Aprox. $3 \times 1.1$)
*   $k=5: C_5 \approx 3.96$
*   $k=6: C_6 \approx 4.92$

Percebe-se empiricamente uma dependência estrutural. A razão é que o multinomial $M_k(n)$ pode ser escrito como um produto telescopico de coeficientes binomiais generalizados:
$$ M_k(n) = \prod_{i=1}^{k-1} \binom{(i+1)n}{n} $$

Como a valoração p-ádica é completamente aditiva, o ruído total $\ln A_n^{(k)}$ é a soma dos ruídos logarítmicos de cada termo binomial da produtória. Cada termo individual gera um ruído proporcional a $C$, levando a uma aproximação linear onde o ruído de Kummer generalizado escala conforme a dimensão $k$.

**Conclusão do Lab 2:** O comportamento assintótico da constante de ruído $C$ não apenas se estende para as dimensões superiores $k$, mas se multiplica de forma linear-aditiva, obedecendo ao Teorema Fundamental da Fatoração de blocos binomiais. O ruído generalizado $C_k$ é governado pelas propriedades de *carries* da soma $(k-1) \times n$.
