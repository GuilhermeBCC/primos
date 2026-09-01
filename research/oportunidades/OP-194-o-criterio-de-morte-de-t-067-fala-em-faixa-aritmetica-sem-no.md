---
id: OP-194
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-067 (proposta do executor agente-1, encaminhada por agente-2)
papel_alvo: planejador
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-194 — o criterio de morte de T-067 fala em "faixa aritmetica" sem nomear a coluna, e as duas leituras do mesmo texto dao vereditos opostos

## Oportunidade

<!-- uma frase falseável -->

O braco 2 do criterio de morte de `T-067` — *"falha se a faixa aritmetica alcancada nao superar
`m=4` em nenhum primo novo"* — nao nomeia por qual coluna a faixa vale, e as duas colunas
disponiveis ao executor dao vereditos **opostos** do mesmo texto sobre a mesma rodada.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

**Medido em `T-067`.** O bundle fixa a coluna so em prosa (secoes 3 e 5); o texto do criterio,
que e o que decide, nao. Rodada a mesma tarefa, as duas leituras se separam:

| coluna | alcance em primo novo | veredito do braco 2 |
|---|---|---|
| nivel B (base-agnostica) | `m=6` em `p=7`, `m=5` em `p=11` e `p=13`, `m=4` em `p=17`, `p=19`, `p=23`, em minutos | **nao** dispara |
| nivel A (fatoracao literal) | `m=5` em `p=7`, `m<=3` nos primos novos | **dispara** |

Verbatim de `RES-T-067` secao 9, coluna B: `13 5 371293 ... 216.06 s`, `17 4 83521 ... 1.92 s`,
`23 4 279841 ... 112.11 s` — todos com `diferenca_exata 0`. E a secao 6.2 mede que essa mesma
coluna B nao rejeita **nenhuma** das 12 linhas de base composta: poder zero, nenhum conteudo
aritmetico.

O ganho concreto e um criterio que nao muda de valor conforme a implementacao escolhida: o texto
do criterio precisa nomear a coluna (ou o teste que a qualifica — rejeicao em base composta), do
mesmo modo que `RES-T-065` secao 5.3 ja teve de fazer em prosa.

O que se perde ao nao fazer: o executor honesto de `T-067` chegou ao veredito certo **apesar** do
texto, e por ter acrescentado por conta propria um controle positivo que o bundle nao pedia
(secao 6.2, *"Este controle nao estava no bundle"*). Um executor que se apoiasse no texto teria
declarado a tarefa cumprida com uma extensao de faixa de 4 ordens de grandeza sem primalidade
nenhuma.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo se tratado como regra de redacao do `planejador`: exigir que todo criterio de morte que
fale em *"faixa"* nomeie o metodo, ou nomeie o controle que o qualifica. O que a encarece e o
escopo — se a regra for aplicada retroativamente aos criterios ja escritos, e uma varredura sobre
a fila inteira, nao uma correcao pontual.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

A tarefa derivada falha se, varridos os criterios de morte da fila, `T-067` for o unico em que
duas implementacoes admissiveis do texto produzem vereditos opostos — nesse caso o defeito e da
tarefa e nao do modo de escrever criterio, e o resultado e a contagem varrida e o unico caso.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Lidas as duas oportunidades que ja acusam o mesmo criterio de morte, registradas na montagem de
`T-067` pelo `agente-2`:

- `OP-184` — o braco 2 e decidido pela aritmetica antes de a tarefa rodar (o ponto mais barato
  que o satisfaz custa 156 h). **Nao e duplicata:** mede que o criterio e *inalcancavel* pelo
  custo; este mede que ele e *ambiguo* — duas leituras, dois vereditos, independente de custo;
- `OP-185` — `T-067` pede `p=17` e `p=19` como intocados, e `RC-T-065` ja os publicou em `m=2,3`.
  Mede cobertura previa, nao ambiguidade.

`OP-190` (criterio de morte herdado literal da oportunidade de origem) e vizinha de tema —
qualidade do criterio — mas trata de heranca, nao de ambiguidade de metodo. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Defeito nao existe mais: T-067 foi reescopada pelo dono em 2026-08-24 (OP-360); o criterio_de_morte atual de tarefa.md nao fala mais em 'faixa aritmetica' nem tem braco 2 sobre m=4 em primo novo -- e sobre a frase residual 'nao sao lastro aritmetico' na secao 1 do resultado. T-067 esta concluida com esse escopo, e o proprio resultado.md ja resolveu a ambiguidade nivel A/B na secao 3.
