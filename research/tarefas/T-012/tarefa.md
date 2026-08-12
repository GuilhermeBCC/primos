---
id: T-012
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-012
estado_operacional: resultado_entregue
papel: agente-cientifico
criado_em: 2026-08-12T03:18:31.728Z
atualizado_em: 2026-08-12T03:46:24.944Z
---

# T-012 — Decidir qual causa produz o sobreajuste de W3, ou se as duas operam

## Objetivo

Resolver OP-003. DOSSIE_C6.md secao 2 atribui o sobreajuste a estatistica (34 features / 34 pontos); a hipotese H-002 atribui a erro de grau polinomial mais espaco de Hecke multidimensional. Nao sao equivalentes e implicam correcoes diferentes.

## Instrucoes

As duas causas se distinguem por experimento, e este e o ponto da tarefa: se for saturacao estatistica, reduzir features com os mesmos pontos deve derrubar o sobreajuste; se for grau errado, mudar o grau com as mesmas features deve derrubar. Rodar as duas manipulacoes separadamente, e a combinada, sobre o mesmo conjunto. Criterio de morte: se nenhuma das duas manipulacoes alterar o sobreajuste de forma distinguivel do nulo, ambas as causas estao erradas e o achado e esse. Precedente a checar no mesmo passo: R-06 carrega o mesmo defeito de duas causas ('Fabricado' x 'sobreposicao CRT'). Criterio de aceitacao: as tres condicoes medidas no mesmo conjunto de pontos, com nulo, e a conclusao declarada em termos do que foi manipulado.
