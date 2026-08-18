# Direções de pesquisa — MER (condensado)

Atualizado em: 2026-08-03, passe de consolidação.

> Histórico integral de D-001–D-005, observações e levantamentos L-001–L-004:
> `direcoes-historico.md`. Este arquivo contém apenas decisões vivas e
> restrições vinculantes; não é briefing nem proposta.

## Única linha viva

### D-005. Nulo de contagem casada para `δ_Mertens` — 2ª e última tentativa

**Classe provável:** D3. **Rigor atual:** R1, hipótese ainda sem resultado.
**Tentativas:** 1/2 gasta por timeout operacional de `T-008`; zero evidência
científica foi produzida.

#### Hipótese testável

Se um nulo reproduzir `π(x)` exatamente nos checkpoints, então a razão

`δ_Mertens(x) = produto_real(x) / média(produto_null(x))`

pode diferir de 1 de modo estável porque a contagem foi absorvida, enquanto a
posição fina dos elementos dentro dos blocos — e portanto o produto — não foi.

#### Predição

Na faixa contaminada `x ≤ 10^7`, dois esquemas independentes de contagem casada
produzem sinal de mesma direção e maior que o ruído, enquanto o teste
null-como-real permanece compatível com o valor neutro.

#### Critério de sucesso exploratório

- sinal estável por checkpoint e por esquema;
- real separado da distribuição nula sob resumos pré-declarados;
- o sinal sobrevive a shuffle, jitter `σ=0,1` e sensibilidade a binning;
- calibração null-como-real não produz o mesmo efeito;
- invariantes arrastadas pelo casamento de `π(x)` foram enumeradas e não
  tornam a leitura vazia por construção.

Sucesso aqui autoriza no máximo nova avaliação/proposta beta; não promove e não
libera faixa limpa.

#### Critério de morte

Arquivar `D-005` e escalar o encerramento do lab se:

1. a segunda tentativa falhar operacionalmente ou não entregar artefato;
2. `δ_Mertens` permanecer compatível com o valor neutro nos dois esquemas;
3. o sinal colapsar em qualquer controle obrigatório;
4. null-como-real reproduzir o mesmo desvio;
5. o efeito for implicado por uma invariante que o nulo já fixa.

Número máximo de novas tentativas: **1**. Custo estimado: baixo–médio.

#### Requisitos do próximo briefing (`B-004`)

1. Ler o código-fonte antes de nomear métricas; nenhuma flag `--help`.
2. Imprimir ground truth `π(10^6)=78498` e `π(10^7)=664579` antes de qualquer
   medição; falha invalida a execução.
3. Usar pelo menos 1.000 réplicas por modelo e pelo menos 20 seeds, com média,
   desvio, mínimo e máximo; declarar também mediana, assimetria e percentil.
4. Construir pelo menos dois esquemas de sorteio dentro dos blocos, na mesma
   faixa e checkpoints.
5. Aplicar os três controles do §27: shuffle, jitter `σ=0,1` e sensibilidade a
   binning. Colapso é artefato e mata a linha.
6. Calibrar o zero pondo uma realização nula no lugar do real, contra seeds
   disjuntos (`LT-012`).
7. Enumerar o que casar `π(x)` também fixa ou aproxima: cardinalidade por bloco,
   densidade acumulada, distribuição intrabloco induzida e termos do produto.
8. Gravar checkpoint incremental após cada combinação
   `(grade, esquema, seed, checkpoint x)`; estimar custo antes da escala e
   executar do barato para o caro (`LT-009`).
9. Trabalhar somente em `pesquisa/lab/scratch/`, `x ≤ 10^7`; entregar
   `pesquisa/lab/notas/N-003-null-de-contagem-casada-delta-mertens.md`.
10. Responder "Achado não previsto" e não promover nada.

#### Portão de não-tautologia da linha

O briefing deve explicar, antes de executar, por que igualdade de `π(x)` nos
checkpoints não determina o produto: a posição fina dos elementos dentro de
cada bloco continua livre. Também deve procurar o falsificador oposto — uma
granularidade tão fina que o nulo absorva o produto e force a razão a 1. Se não
for possível escrever essas duas frases sem circularidade, não despachar.

## Linhas encerradas — não reabrir

| linha | motivo | custo real |
|---|---|---|
| D-001/D-002/D-004, expoente do resíduo absoluto | 2/2 tentativas; baixa alavanca antes de `10^7`; resultado clássico | duas devoluções adversariais |
| D-003, desequilíbrio de lacunas | premissa bibliográfica sem fonte primária; correlação instável | três leituras/medições repetidas |
| erro de contagem como mecanismo específico | `MER-P-004` REFUTADA pelas nulas | duas tentativas e única faixa limpa |

## Lições de desenho vivas

1. Ajuste fora da amostra não é evidência; a distribuição nula decide
   (`LT-001`).
2. Condicionar o nulo à primeira ordem e medir o resíduo é a única rota viva
   (`LT-002`, com `LT-004` absorvida).
3. O teste nulo pertence à exploração, não apenas à confirmação.
4. Timeout sem checkpoint custa tentativa e produz zero ciência (`LT-009`);
   antes de aceitar o status, auditar o disco (`LT-020`).
5. Média sozinha não descreve nulo assimétrico (`LT-011`), e número de amostras
   limita o percentil resolvível (`LT-017`).
6. Uma restrição nova arrasta várias invariantes; listá-las antes de atribuir
   o resíduo (`LT-016`).

## Levantamentos bibliográficos — conclusões consolidadas

- Rosser–Schoenfeld/Dusart: a taxa do resíduo absoluto visada pela linha antiga
  é literatura; teto = validação numérica, não descoberta.
- A frase "excesso de lacunas curtas e longas" atribuída a Carella/Diamond–Pintz
  não foi localizada em fonte primária e está retratada no lab.
- O mecanismo publicado relacionado é uma corrida de Chebyshev governada pelos
  zeros da zeta (Lamzouri 2016, sob RH+LI), não a narrativa de lacunas.
- Detalhes, fichas e correções de atribuição permanecem em
  `direcoes-historico.md`, L-001–L-004.

## Próximo ato diretivo

No próximo ciclo elegível, escrever `B-004` a partir dos requisitos acima e
despachar `T-009` como segunda e última tentativa. Neste passe de consolidação,
nenhuma tarefa foi delegada.
