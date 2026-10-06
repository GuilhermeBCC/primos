---
id: T-140
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-140
estado_operacional: cancelada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se o limiar escolhido acusar qualquer caso legitimo ja existente no repositorio, ele esta errado e a tarefa falha; se a camada for escrita como APROVACAO — similaridade alta virando "conferido" — falha tambem, porque 0,6530 para uma formula inventada mostra que alta similaridade nao prova nada.
criado_em: 2026-08-31T23:30:04.988Z
atualizado_em: 2026-10-06T01:46:19.211Z
---

# T-140 — acrescentar a camada 2, triagem de assunto por embedding, so na direcao de recusar

## Objetivo

a sonda mediu que qwen3-embedding:0.6b separa assunto certo de assunto alheio com folga (0,6956 contra 0,3404) e nao separa formula certa de errada; usar essa separacao como AVISO quando a similaridade entre efeito e trecho citado ficar abaixo de um limiar medido pega o erro de copiar a referencia errada, que as duas camadas atuais deixam passar quando os numeros por acaso batem.

## Instrucoes

Proposta pelo executor de T-138, confirmada por agente-2. Motivo declarado: e a unica das tres vias medidas que ainda nao foi usada, e ela cobre um erro que as outras duas nao cobrem. Exige rede local viva, entao a camada tem de degradar declarando que nao rodou, em vez de passar muda. Tipo: defeito, classe passivo-cientifico. CRITERIO DE MORTE: se o limiar escolhido acusar qualquer caso legitimo ja existente no repositorio, ele esta errado e a tarefa falha; se a camada for escrita como APROVACAO — similaridade alta virando "conferido" — falha tambem, porque 0,6530 para uma formula inventada mostra que alta similaridade nao prova nada. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
