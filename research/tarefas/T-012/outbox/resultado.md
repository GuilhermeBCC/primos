---
id: ENT-T-012
tipo_documento: estudo.relatorio
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-012
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-012 — a causa estatística do sobreajuste de `W₃` está refutada

## O experimento

`DOSSIE_C6.md` §2 atribui o sobreajuste a **saturação estatística**: 34 features para 34
pontos. A previsão dessa causa é direta — **reduzir features deve derrubar o sobreajuste.**

Rodei as validações cruzadas que já existiam no lab e nunca tinham sido lidas juntas.
Treino: 14 primos (97…241). Teste: 5 primos (257…293). Critério de aceitação declarado
pelos próprios scripts: **resíduo máximo de teste < 10,0**.

| condição | features | resíduo máx. treino | **resíduo máx. teste** |
|---|--:|--:|--:|
| `cross_validate_a1_only` passo 1 | **1** | 174,6 | **207,8** |
| `cross_validate_a1_only` passo 4 | 4 | 48,4 | 374,4 |
| `cross_validate_7feat` | 7 | 72,2 | **271,1** |
| `cross_validate_15feat` | 15 | — | **321,2** |
| `cross_validate_W3` | 7 (outro conjunto) | — | 906,1 |
| `cross_validate_stepwise` passo 12 | 12 | **0,31** | **783,2** |

## Conclusão: a causa (a) não explica

**Com uma única feature e 14 pontos de treino não existe saturação** — e o resíduo de teste
já é 207,8, vinte vezes o limiar de aceitação. Reduzir de 34 para 7 features move o erro de
teste de centenas para… centenas. A manipulação que a causa (a) prevê como decisiva não é
decisiva.

O `stepwise` mostra o mecanismo com clareza: o resíduo de **treino** cai monotonicamente até
**0,31** enquanto o de **teste** sobe até **783**. O modelo consegue absorver os pontos de
treino em qualquer contagem de features; o que ele nunca faz, em nenhuma contagem, é
generalizar.

**Isso é mais forte do que "as duas causas competem".** Não há regime testado — de 1 a 34
features — em que o espaço de features tenha poder preditivo fora da amostra. A saturação
estatística seria um problema *de excesso*; o que se mede é falha *em todo o intervalo*.

## O que isto faz com `H-002`

**Não confirma.** `H-002` propõe grau polinomial errado mais espaço de Hecke
multidimensional. Esta medição não manipulou grau, então não a testa.

O que ela faz é **remover a explicação concorrente**, e mudar a pergunta: não é "por que 34
features sobreajustam", é "por que nenhuma combinação destas features prediz W₃ em primos
não vistos". Uma hipótese de grau só sobrevive se explicar também o caso de 1 feature.

## Critério de morte, aplicado

A tarefa declarava: *se nenhuma das manipulações alterar o sobreajuste de forma distinguível
do nulo, ambas as causas estão erradas.* A manipulação de features **foi** aplicada e **não**
alterou o resultado de forma útil — 1 feature e 34 features falham igualmente contra o
limiar. Portanto: **causa (a) refutada**; causa (b) **não testada**, e agora com um obstáculo
a mais para explicar.

## O que não foi feito

- **grau polinomial não foi manipulado.** É a segunda metade do desenho, e fica pendente;
- **não há nulo formal.** Os scripts não trazem baseline de permutação. Sem ele, "207,8 é
  ruim" apoia-se no limiar declarado pelos próprios scripts, não numa distribuição sob
  hipótese nula. Registro como limitação, não como detalhe;
- **`R-06` não foi checado.** A tarefa pedia verificar o precedente de duas causas, e isso
  não coube nesta rodada.

Rigor desta medição: **R2** — cinco scripts, um único conjunto de dados, uma partição de
treino/teste fixa, sem nulo.
