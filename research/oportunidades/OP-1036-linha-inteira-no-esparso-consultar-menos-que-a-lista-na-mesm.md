---
id: OP-1036
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md §16d.3
destino: lab
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# OP-1036 — Linha inteira no esparso: consultar menos que a LISTA na mesma ordem

## Oportunidade

Existe um método exato para a linha inteira de toda aresta que faz menos consultas que a LISTA na mesma ordem dos vértices, em G(n,p) com p = 0.3 e n de 20 a 40, e que por isso fica abaixo dela no modelo de custo do §14.

## Por que vale

O §16d.3 do relatório pascal-porcentagem-2026-11-28 mostra que escrever melhor não basta: com as consultas da LISTA, a linha inteira perde sempre que a saída passa das visitas. Esse é o único regime testado em que a linha inteira ainda perde de uma LISTA justa. Sem isto, a pergunta do Guilherme ("mais barata que a lista também no esparso") fica respondida só em parte.

## Custo estimado

Horas de experimento no lab. Pode ser caro de decidir: no modelo do §14 toda consulta de adjacência custa 1, venha da matriz ou de lista guardada, então reaproveitar consultas pode ser proibido pela própria definição do modelo.

## Critério de morte

Morre se nenhum método exato ficar abaixo da LISTA na mesma ordem, na média de G(n,p) com p = 0.3 e n = 20, 25, 30 e 40 (as linhas em que F21 perdeu, saídas pascal-porcentagem-linha-esparso*.saida.txt), sem cobrar menos que o modelo do §14. Também morre se ficar mostrado que o modelo impede consultar menos que a LISTA na mesma ordem.

## Busca de duplicata

Não foi feita busca nas oportunidades abertas. A OP-1032 (ler o resto de Jain-Seshadhri 2020) é vizinha, mas trata de precedência, não de consultas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
