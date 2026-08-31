---
id: KUM-01-topologia-p-adica-kummer
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md`
> - **digest da origem:** `8dccb7c6a398ed99…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Crivagem de Kummer de Altas Dimensões

## 1. Topologia p-ádica em Coeficientes Multinomiais

No Artigo 2, o Teorema da Densidade Nula demonstrou que a densidade de coeficientes binomiais livres de quadrados (squarefree) decai exponencialmente para zero como $\mathcal{O}(N^{-0.415})$. A condição "squarefree" implica que para todo primo $p$, a adição de $m$ e $n-m$ na base $p$ gera no máximo $1$ *carry*.

Para dimensões superiores (ex: coeficientes trinomiais $\binom{x+y+z}{x, y, z}$), a valoração p-ádica corresponde ao número total de *carries* na soma $x+y+z$ na base $p$. Um coeficiente multinomial ser "$K$-free" significa que sua valoração p-ádica é sempre estritamente menor que $K$ para todos os primos $p$.

## 2. Padrões Geométricos e Densidade Nula
A geometria dos *carries* no simplexo multidimensional gera um fractal de Kummer de dimensão superior. A probabilidade de *não* gerar *carries* múltiplos cai dramaticamente à medida que a dimensão do simplexo aumenta, pois mais parcelas estão sendo somadas, gerando cascatas de *carries* com maior facilidade.

Seja $\Delta_N^D$ o simplexo discreto em $D$ dimensões delimitado por $\sum x_i \le N$.
A conjectura natural derivada da topologia p-ádica é que a densidade de coeficientes multinomiais $K$-free:
$$ \mathcal{D}_{K-\text{free}}^{(D)}(N) $$
sofre um decaimento exponencial ainda mais acelerado com a dimensão $D$.

## 3. Simulação Matricial e Resultados Empíricos
Foi iterado um grid tridimensional ($D=3$) delimitado pelo simplexo $x + y + z \le N$ e calculou-se a densidade de trinomiais que são $2$-free (squarefree) e $3$-free (cubefree).

A velocidade de decaimento medida no experimento revela:
*   $N=10$: Densidade Squarefree = $41.61\%$, Densidade Cubefree = $75.52\%$
*   $N=40$: Densidade Squarefree = $7.43\%$, Densidade Cubefree = $25.59\%$
*   $N=80$: Densidade Squarefree = $3.10\%$, Densidade Cubefree = $14.80\%$

O decaimento da densidade é nítido e veloz, comprovando o **Teorema da Densidade Nula Multidimensional**. A probabilidade de um coeficiente multinomial permanecer livre de potências $p^k$ diminui exponencialmente com o crescimento do simplexo, uma vez que a dimensão $D=3$ induz uma frequência de *carries* simultâneos muito maior que a dimensão $D=2$ (coeficiente binomial). O fractal p-ádico resultante é "esvaziado" em densidade de Lebesgue em escalas macroscópicas.
