---
id: OP-790
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: Z-085; RC-T-208 e RC-T-208-r2
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-790 — T-208: abertura de em_revisao e aquisicao da lease de veredito nao sao atomicas

## Oportunidade

Na copia de `despertar.js` da T-208, a abertura de `em_revisao` por `transitionTask` precede `acquireLease`; um segundo despertar pode adquirir a marca nessa janela. Os pareceres RC-T-208 e RC-T-208-r2 registram a leitura, ainda sem fixture concorrente.

## Por que vale

Sem exclusao mutua no par abertura/marca, a ordem de merito pode ser entregue ao ator errado e o abridor pode receber ordem sem token no ramo `catch`. A copia ainda esta na outbox de T-208; o conserto requer revisar o protocolo concorrente da entrega, fora do ato de zeladoria.

## Custo estimado

Conserto localizado, mas exige fixture com pausa entre transicao e aquisicao, dois processos de despertar e conferência do ramo `catch`; a escolha de exclusao mutua deve preservar as guardas de `tarefas.js`.

## Critério de morte

Falha se, numa fixture que pause X apos abrir `em_revisao` e antes de adquirir a marca, Y obtiver a lease ou X receber ordem de merito sem token utilizavel. Passa somente se a visita e a marca tiverem posse coerente nas duas intercalacoes.

## Busca de duplicata

Lidos `Z-085`, `RC-T-208`, `RC-T-208-r2` e `OP-624` por `Get-Content`. `OP-624` trata do ator errado na abertura da visita e foi encaminhada para T-208; esta oportunidade registra a janela introduzida pela copia de T-208, ainda nao coberta pelo teste serial.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
