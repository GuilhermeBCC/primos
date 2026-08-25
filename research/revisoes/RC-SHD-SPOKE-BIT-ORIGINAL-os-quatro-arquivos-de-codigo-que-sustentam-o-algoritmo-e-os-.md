---
id: RC-SHD-SPOKE-BIT-ORIGINAL
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: SHD-SPOKE-BIT-ORIGINAL
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-SHD-SPOKE-BIT-ORIGINAL — os quatro arquivos de codigo que sustentam o algoritmo e os benchmarks nao existem no repositorio, e a pasta pesquisa/ do caminho citado nunca existiu

## Contrato e execução

Promete um algoritmo validado contra pi(x) do OEIS ate 100 bilhoes, com ganho de 1,66 vezes, apoiado em quatro arquivos de codigo e um comando de compilacao completo.

## Achados

**Bloqueante.** Os quatro arquivos citados — `benchmark_final2.c`, `benchmark_v3.c`, `benchmark_v4.c` e `investigacao_onda.js` — nao existem em lugar nenhum do repositorio, e a pasta `pesquisa/` do caminho impresso nunca existiu. E a citacao mais completa da linhagem apontando para o vazio. Alem disso a secao 15.2 trata a Hipotese de Riemann como demonstrada pela analogia ondulatoria do proprio documento.

**Menor conserto:** recuperar os arquivos ou rebaixar o documento a relato historico, e retirar a afirmacao sobre RH.

## Explicação rival

Nenhuma rival aplicavel a existencia de arquivo. Para a afirmacao sobre RH, a rival — analogia sem forca demonstrativa — e a leitura correta.

## O que não caiu

A descricao do esquema spoke-bit e coerente e a ideia nao esta em questao.

## Oportunidades

Caso mais grave do padrao de 16 scripts ausentes nesta linhagem.
