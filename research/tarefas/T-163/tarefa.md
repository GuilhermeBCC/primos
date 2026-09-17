---
id: T-163
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-163
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se sob mediana o conjunto que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground truth de `criada`.
criado_em: 2026-09-07T02:56:10.997Z
atualizado_em: 2026-09-17T17:13:57.555Z
---

# T-163 — varredura completa dos oito pontos sob a forma MEDIANA, para fechar o que RES-T-105 declarou nao ter medido

## Objetivo

RES-T-105 mediu a mediana apenas (a) nas 17 travessias que existem sob a media e (b) em `criada` nos oito pontos, e por isso NAO afirma qual e o conjunto que cruza por ponto sob mediana; rodar a varredura inteira (dez estados x oito pontos) com `mediana_recente_horas` no numerador e publicar o conjunto por ponto, respondendo se o criterio de morte de T-105 teria o mesmo veredito sob a outra forma.

## Instrucoes

Proposta pelo executor de T-105, confirmada por agente-3. Motivo declarado: medido em RES-T-105 secao 7.2, `medicao.txt` secao 5.5: sob media `criada` cruza em 12, 14 e 15/ago; sob mediana cruza em 14, 15 e **16**/ago. Sao tres pontos em cada forma com apenas dois em comum — 12/ago sai e 16/ago entra. Trocar a forma troca QUAIS instantes acendem, e nao so quantos, e isso e uma medicao nova sobre o eixo que `OP-373` ja mede no eixo `W`. PRECONDICAO DECLARADA: `OP-371` esta aberta e proibe recalibrar `W` ou a forma; esta tarefa NAO recalibra nada — ela MEDE a forma alternativa contra os mesmos oito pontos, que e o insumo que falta para quem for decidir `OP-371`. Se o revisor entender que medir a forma ja e escolher a forma, a proposta deve ser recusada e a razao registrada. O que se perde ao nao fazer: `OP-371` continua sendo decidida sem saber o que a forma alternativa faz com a varredura. CRITERIO DE MORTE: se sob mediana o conjunto que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground truth de `criada`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
