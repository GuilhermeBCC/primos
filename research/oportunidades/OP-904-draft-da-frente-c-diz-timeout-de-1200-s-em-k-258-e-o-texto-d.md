---
id: OP-904
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-232 / RC-T-232 proposta 2
criado_em: 2026-10-11
atualizado_em: 2026-10-13
---

# OP-904 — Draft da Frente C diz TIMEOUT de 1200 s em K=258 e o texto do lab diz 4 h; nenhum dos dois nomeia a corrida

## Oportunidade

`draft_artigo_fase1.tex` l.71 diz que o solver deu timeout em 1200 s para K=258; o texto do lab (Bacias CRT l.605, primos_gaps/RESUMO.md l.17) diz TIMEOUT de 4 h. Podem ser corridas diferentes; nenhum dos textos diz qual [relato: propostas.md 2 de T-232, trechos Q-D71b, Q-B605, Q-G17 de verifica-t232.js; não re-medido por RC-T-232].

## Por que vale

Antes de qualquer submissão do draft, uma frase que diga qual corrida é qual evita publicar um tempo que contradiz o texto-fonte do próprio lab.

## Custo estimado

Baixo: leitura do log do CP-SAT ou do LOG_PESQUISA da Frente C.

## Critério de morte

Morre se um registro de execução mostrar K=258 rodado com limite de 1200 s numa corrida e de 4 h em outra; basta então a frase de desambiguação.

## Busca de duplicata

Não re-medida por RC-T-232; origem é a proposta 2 de T-232.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
