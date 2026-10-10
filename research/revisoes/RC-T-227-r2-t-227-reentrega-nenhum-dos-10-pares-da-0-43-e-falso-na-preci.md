---
id: RC-T-227-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-227
ator: critico-T227-s1
severidade: menor
estado: resolvida
origem: T-227
criado_em: 2026-10-10T10:56:00-03:00
atualizado_em: 2026-10-10T10:59:10-03:00
---

# RC-T-227-r2 — T-227 reentrega: nenhum dos 10 pares da 0,43 e falso na precisao do original (B=71 da 0,4325)

## Contrato e execução

Reentrega de T-227 depois de `RC-T-227`. Os achados A1, A2 e A3 de `RC-T-227` caíram (nota datada de
2026-10-10 naquele parecer). Este parecer registra um defeito novo, que a reentrega introduziu.

## Achados

**B1 — menor.** `outbox/nota-datada.md` l.54: *"nenhum deles dá 0,43"*. O original escreve 0,43 com
duas casas, e nessa precisão o par de B = 71 dá 0,43: `verifica-t227.js` (seção D) imprime
`draft:67 n=20 B=71 K_crit=173 razao K_crit/n^2=0.4325`, que arredonda para 0,43. O próprio
`resultado.md` §5.2 já dizia que o ponto mais próximo era B = 71. Não muda a conclusão: a nota segue
dizendo que a origem exata do 0,43 não foi reconstruída e que 0,43 não é limite.
*Menor conserto:* trocar por "nenhum deles dá 0,43 com quatro casas; o mais próximo é B = 71
(0,4325)", ou cortar a frase. Pode ser feito pelo integrador ao aplicar, sem nova rodada, se o rito dele
permitir; senão, registra e segue.

## Explicação rival

Não se aplica: o achado é de redação, não de medição.

## O que não caiu

Tudo o que `RC-T-227` registrou como sobrevivente, mais os três consertos. O script reexecutado dá 0
falhas e saída idêntica à entregue.

## Oportunidades

Nenhuma nova.
