---
id: RC-SHD-CONTRIBUICOES-ORIGINAIS-V1
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: SHD-CONTRIBUICOES-ORIGINAIS-V1
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-SHD-CONTRIBUICOES-ORIGINAIS-V1 — o validador citado como evidencia de 12 das 13 contribuicoes nao existe em lugar nenhum do repositorio

## Contrato e execução

Promete listar 13 contribuicoes originais (C01 a C13), cada uma com validacao computacional declarada.

## Achados

**Bloqueante.** `validar_contribuicoes_originais.py`, citado como validador de C01 a C12 (doze das treze), nao existe em lugar nenhum do repositorio; verificado por `find` sobre a arvore inteira. A fonte citada por C11 tambem nao existe. Apenas C13 tem suporte real: quatro arquivos `.cpp` confirmados em disco.

**Menor conserto:** rebaixar C01 a C12 a nao verificadas, ou recuperar o validador.

## Explicação rival

Nao ha rival: a ausencia do arquivo e verificavel diretamente e nao admite leitura alternativa.

## O que não caiu

C13 sobrevive integralmente — os quatro `.cpp` existem e o resultado (popcount igual a phi do primorial) e conferivel.

## Oportunidades

O mesmo validador fantasma e citado por outros quatro documentos desta linhagem; vale oportunidade unica cobrindo os cinco.
