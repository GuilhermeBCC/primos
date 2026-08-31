---
id: MER-N-001
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md`
> - **digest da origem:** `7ef129ee494cd966…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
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
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: pesquisa.js, B001-explora.js, B001-floaterror.js

---
# N-001. Estrutura do residuo de segunda ordem

Briefing de origem: B-001
Executada em: 2026-07-19
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Definicao usada: `residual(p) = total_inf(p) - (1 - e^-gamma/ln p) = e^-gamma/ln p - restante(p)`,
com `restante(p) = prod_{q<=p}(1 - 1/q)` (identica a `lib/pesquisa.js`).

## Faixas de dados tocadas (contaminadas)

Todas DENTRO da faixa autorizada pelo B-001 (ate 10^6). A partir daqui, faixa
contaminada — qualquer proposta derivada tera de confirmar em 10^6..10^7 ou
contra oraculos independentes.

- Limites de crivo: **10^5, 5*10^5, 10^6** (os tres limites autorizados).
- Filtro de trabalho: primos `p >= 100` (descarte de ln instavel para p pequeno);
  ajustes rivais restritos a `p >= 1000`.
- Janelas finais replicando `research:second-order`: ultimos 200, 500, 1000,
  2000, 5000, 20000, 50000 primos.
- Bins logaritmicos: 12 fatias iguais em `ln(p)` sobre cada faixa.
- NAO toquei faixas acima de 10^6. NAO rodei `research:nulos` (nao era
  necessario para esta caracterizacao; fica para a fase de confirmacao, com
  outra seed).

Scripts descartaveis (somente em `pesquisa/lab/scratch/`):
- `pesquisa/lab/scratch/B001-explora.js` — bins, ajustes rivais, forma do remanescente.
- `pesquisa/lab/scratch/B001-floaterror.js` — guarda numerica (Artigo 4) via BigInt.

## Observacoes numericas

### Guarda numerica (Artigo 4), gerada por `B001-floaterror.js 1000000`

- em 10^6: `restante = 4.0638e-2`, erro relativo float `5.13e-15`, erro absoluto
  `2.09e-16`, sinal minimo promovivel (1000x) = **2.09e-13**.
- O menor sinal manipulado nesta nota (residual em 10^6 ~ `1.63e-6`; MAE dos
  ajustes ~ `3.6e-6`) esta ~8 milhoes de vezes acima do erro de float e ~4
  ordens acima do piso promovivel. **A estrutura discutida abaixo NAO e artefato
  de ponto flutuante.**

### c2_local por bin de ln(p) (de `B001-explora.js`)

`c2_local = mean(residual * ln(p)^2)` num bin. Se `c/ln^2` fosse a forma
completa, `c2_local` seria constante. Ele NAO e — cai monotonicamente com p, e
o mesmo formato se repete nos tres limites:

| ln(p) ~ | c2_local @10^5 | c2_local @5*10^5 | c2_local @10^6 |
| --- | ---: | ---: | ---: |
| ~5.5 | 4.16e-2 | 3.47e-2 (5.68) | 3.30e-2 (5.77) |
| ~7.2 | 1.69e-2 | 1.72e-2 (7.10) | 1.56e-2 (7.30) |
| ~9.5 | 4.77e-3 | 5.30e-3 (9.22) | 4.34e-3 (9.60) |
| ~11.1 | 2.02e-3 (11.23) | — | 2.03e-3 (11.13) |

Colapso em uma curva unica de `ln(p)`: por exemplo `ln(p) ~ 11.1..11.2` da
`c2_local ~ 2.02e-3` tanto em 10^5 quanto em 10^6, apesar dos limites de crivo
serem 10x diferentes. Regressao `c2_local ~ a + b*(1/ln)`:

| faixa | a (c2 assintotico?) | b (~c3) | r2 |
| --- | ---: | ---: | ---: |
| 10^5 | -4.33e-2 | 4.55e-1 | 0.955 |
| 5*10^5 | -3.65e-2 | 4.11e-1 | 0.936 |
| 10^6 | -3.42e-2 | 3.96e-1 | 0.928 |

### Ajustes rivais (faixa `p >= 1000`, MAE)

| limite | baseline | A: `c2/ln^2` | B: `c2/ln^2 + c3/ln^3` |
| --- | ---: | ---: | ---: |
| 10^5 | 3.67e-5 | 2.38e-5 (0.649x), c2=4.70e-3 | 8.31e-6 (0.226x), c2=-2.20e-2, c3=2.62e-1 |
| 5*10^5 | 1.36e-5 | 1.13e-5 (0.833x), c2=2.52e-3 | 4.52e-6 (0.332x), c2=-1.57e-2, c3=2.05e-1 |
| 10^6 | 8.84e-6 | 7.81e-6 (0.883x), c2=1.89e-3 | 3.62e-6 (0.410x), c2=-1.35e-2, c3=1.83e-1 |

O termo `c3/ln^3` sempre reduz o MAE ~2.2x sobre o modelo A. Mas os
coeficientes ajustados **derivam com a escala** (c2 vai de -2.20e-2 -> -1.35e-2;
c3 de 2.62e-1 -> 1.83e-1) e nao estabilizam.

### Forma do residuo remanescente (faixa `p >= 1000`)

| apos | RMS | frac_pos | trocas_sinal | corr com gap/ln | slope vs 1/ln (r2) |
| --- | ---: | ---: | ---: | ---: | ---: |
| A `c2/ln^2` @10^6 | 1.71e-5 | 0.100 | 395 | -0.009 | 1.57e-3 (0.544) |
| B `+c3/ln^3` @10^6 | 7.06e-6 | 0.649 | 734 | -0.025 | -2.25e-4 (0.066) |

(10^5 e 5*10^5 dao o mesmo padrao: A deixa remanescente fortemente enviesado
para negativo com tendencia clara; B remove quase toda a tendencia.)

### Sinal e monotonicidade do residual bruto

- `residual > 0` em toda a faixa `p >= 100` nos tres limites (estritamente
  positivo, monotono decrescente): 1.52e-5 @10^5 -> 5.13e-6 @5*10^5 ->
  1.63e-6 @10^6. Nao oscila.

## O que parece estrutura

1. **A "instabilidade" de c2 reportada em `segunda-ordem-1000000` NAO e ruido nem
   transiente de janela: e uma funcao suave e reprodutivel de `ln(p)`.**
   `c2_local(ln p)` colapsa na mesma curva nos tres limites (mesmo `ln(p)` da
   mesmo `c2_local`, independente do limite de crivo). A variacao entre janelas
   do script oficial e apenas reflexo de janelas maiores alcancarem p menores.
2. **Existe estrutura real alem de `c/ln^2`.** Um proximo termo do tipo `c3/ln^3`
   captura quase toda a tendencia remanescente: o slope do remanescente vs `1/ln`
   cai de r2=0.54 (apos A) para r2=0.07 (apos B), e o MAE cai ~2.2x, de forma
   consistente nas tres escalas. A forma funcional `c/ln^2 + d/ln^3` e claramente
   melhor que `c/ln^2` sozinho.
3. **O residuo bruto e estritamente positivo e monotono** (restante fica abaixo do
   termo lider de Mertens em toda a faixa), sem oscilacao — nao correlaciona com
   os gaps locais (corr ~ -0.01 a -0.08, encolhendo com a escala, compativel com 0).

## O que parece ruido ou transiente

1. **Os valores numericos de c2 e c3 nao sao constantes fixaveis nesta faixa.**
   Tanto o ajuste direto de duas bases quanto a regressao dos bins dao
   coeficientes que derivam monotonicamente com a escala (ex.: c3 ajustado
   2.62e-1 -> 1.83e-1). Isso e o esperado de uma serie assintotica truncada cedo
   demais: aqui `1/ln(p)` in [0.072, 0.20] ainda e grande, entao termos de ordem
   >= 4 nao sao despreziveis e "vazam" para dentro de c2/c3. O intercepto negativo
   das regressoes (a ~ -0.03) e sinal disso, nao de um c2 verdadeiro negativo.
2. **O vies residual apos o modelo B (frac_pos ~0.65, nao 0.5)** indica que ainda
   sobra um termo pequeno de ordem superior; a serie nao termina em `1/ln^3`.
3. **Correlacao com gaps** e efetivamente ruido (nao ha acoplamento com a
   estrutura local de gaps na faixa testada).

## Recomendacao

**explorar mais (novo briefing).** Ha estrutura genuina de segunda ordem (a
forma `c/ln^2 + d/ln^3` e melhor e o padrao colapsa por escala), mas nenhum
coeficiente e estavel na faixa 10^2..10^6 porque `1/ln` ainda e grande. Nao ha
base para propor uma lei com constante fixa agora. Um proximo passo natural
(fora desta faixa contaminada) e ajustar `c2/ln^2 + c3/ln^3` em 10^6..10^7 e
verificar se os coeficientes comecam a estabilizar (escada de escalas, Artigo
3.3), ou tratar a serie via `residual*ln^2` como funcao de `1/ln` e checar
convergencia dos coeficientes contra confronto teorico (expansao de Mertens de
ordem superior). Nao promover: os coeficientes ajustados falham exatamente o
teste de estabilidade entre escalas.

## Desfecho

Virou **P-001** (`pesquisa/propostas/P-001-expoente-residuo-absoluto.md`) em
2026-07-19. O diretor nao seguiu a recomendacao literal desta nota
("explorar mais") porque o levantamento bibliografico L-001
(`direcoes.md`, ciclo ocioso anterior) ja fornecia um candidato de lei de
potencia unico e independente (`c3/ln(p)^3`, motivado por Rosser-Schoenfeld
1962 / Dusart) que reenquadra a instabilidade de `c2` observada aqui como
sintoma de ajustar o expoente errado, nao como falta de dados. Esse
candidato e testavel diretamente por predicao fora da amostra na faixa
limpa 10^6..10^7 (D-002), sem precisar de uma segunda exploracao — que
alem disso estouraria a proporcao exploracao:confirmacao do Artigo 6.1
(1 exploracao ja consumida, 0 confirmacoes concluidas ainda).
