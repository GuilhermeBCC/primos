---
id: OP-922
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-243
papel_alvo: agente-cientifico
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-922 — montar-contexto.js (T-243): linha '## ' dentro de ## Instrucoes ainda encerra a secao em silencio e perde o resto das instrucoes; o candidato so recusa titulo canonico repetido

## Oportunidade
section() de montar-contexto.js termina a secao ## Instrucoes na primeira linha "## " seguinte; instrucoes com um "## Qualquer" proprio perdem em silencio tudo depois dele, e o candidato de T-243 so recusa titulo canonico repetido. Reproducao (critico-T243-s1, regex de section() aplicada a corpo plantado com "## Nota interna"): resultado "linha A" - a "linha B final" some sem erro.

<!-- uma frase falseável -->

## Por que vale
E a mesma falha silenciosa de OP-901 (instrucoes cortadas sem erro) por outra porta; so os padroes de String.replace com cifrao+crase/apostrofo ficaram cobertos.

<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado
Pequeno: recusar cabecalho "## " nao canonico dentro da regiao de Instrucoes, ou lista de titulos permitidos (9 manifestos existentes tem outra secao depois de Instrucoes por desenho, medido pelo executor).

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte
Morre se uma instrucao com "## X" plantada deixar de perder texto ou de ser recusada, e se a remontagem dos manifestos existentes seguir igual.

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata
oportunidades.js listar e leitura de OP-901/OP-908: sem OP sobre cabecalho "## " dentro de Instrucoes.

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
