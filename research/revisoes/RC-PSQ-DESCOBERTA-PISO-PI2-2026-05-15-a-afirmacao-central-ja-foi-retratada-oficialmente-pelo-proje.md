---
id: RC-PSQ-DESCOBERTA-PISO-PI2-2026-05-15
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: PSQ-DESCOBERTA-PISO-PI2-2026-05-15
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-PSQ-DESCOBERTA-PISO-PI2-2026-05-15 — a afirmacao central ja foi retratada oficialmente pelo projeto na R-08 por vies de confirmacao, mas o corpo segue tratando a claim como valida

## Contrato e execução

Apresenta como Resultado Principal um piso de dispersao igual a 1 menos 6 sobre pi ao quadrado, isto e 0,3921.

## Achados

**Bloqueante.** A afirmacao ja foi retratada oficialmente pelo projeto: `legacy/brain/.research/RETRACTIONS.md`, entrada `R-08` de 16/mai/2026, registra exatamente esse valor e essa claim (`C-034`, `dispersao_v2.cpp`), com a causa declarada — drift em ln(x) mais vies de confirmacao. O titulo do documento carrega a marca de retratado, mas o corpo inteiro segue apresentando a claim como estabelecida, inclusive nas secoes de significado teorico e implicacoes para RH.

**Menor conserto:** propagar a retratacao para o corpo do documento.

## Explicação rival

A rival ja foi estabelecida pelo proprio projeto na R-08 e e a leitura vigente.

## O que não caiu

O metodo de medicao de dispersao continua utilizavel; o que cai e o valor-piso e sua leitura.

## Oportunidades

Segundo caso de retratacao oficial que nao alcancou o corpo do documento migrado.
