---
id: RC-PSQ-RH-ELEVACAO-FRACCIONAL-FASES
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: PSQ-RH-ELEVACAO-FRACCIONAL-FASES
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-PSQ-RH-ELEVACAO-FRACCIONAL-FASES — trata o expoente de elevacao do crivo e a parte real de um zero na faixa critica como a mesma coordenada num diagrama de fases

## Contrato e execução

Descreve um diagrama de fases em que o expoente de elevacao do crivo `s` em (1,2] atravessa regimes liquido e cristalino.

## Achados

**Bloqueante.** O documento trata `s`, expoente de alcance do crivo, e `sigma`, parte real de um zero hipotetico na faixa critica, como se fossem a mesma coordenada — afirmando que um falso zero em sigma=0,75 impediria a fase liquida de cristalizar em s=1,5. Sao variaveis matematicamente distintas e nao ha ponte demonstrada entre elas. Alem disso zeta(s) para s real em (1,2] e trivialmente livre de zeros.

**Menor conserto:** separar as duas variaveis e rebaixar o diagrama a metafora declarada.

## Explicação rival

A rival — que a coincidencia de intervalo e acidente de notacao — explica todo o fenomeno sem nenhum mecanismo novo.

## O que não caiu

A definicao operacional do expoente de elevacao e util e independe da moldura de fases.

## Oportunidades

Mesmo padrao de confusao entre coincidencia numerica e necessidade matematica visto em `PSQ-CONEXAO-ZETA2-ELEVACAO`.
