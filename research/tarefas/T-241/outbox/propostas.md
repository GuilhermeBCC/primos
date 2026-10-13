---
id: PROP-T-241
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
decidido_por: critico-T241-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: duas convencoes de numero de linha para o mesmo trecho de Hagedorn (arquivo de extrato x texto integral), sem rotulo, em OP-905 e RES-T-236
- decidido_por: critico-T241-s1
- tipo: defeito
- classe: nao-classificada
- morte: morre se o protocolo de citacao de linha em research/governanca ja exigir o rotulo extrato-ou-integral (conferir com busca-literal.js por "extrato" e "integral" em protocolos/, com controle positivo)
- porque: OP-905 e RES-T-236 citam "linha 86" de Hagedorn; essa e a linha 86 do ARQUIVO de extrato de T-236, enquanto a numeracao do pdftotext integral para o mesmo trecho e 77 (verifica-t241.js, secao F). T-232 usa a convencao oposta para Ziller ("linha 544 do integral"). Quem for conferir "linha 86" no texto integral nao acha o trecho. Rotular a convencao (extrato ou integral) em cada citacao de linha evita a busca em falso.

### oportunidade: qual modelo CP-SAT resolve K = 255..257 de B = 97 em ate 1200 s (orquestrador x solver_bs_multi)
- decidido_por: critico-T241-s1
- tipo: pesquisa
- classe: nao-classificada
- morte: morre se a reexecucao dos dois modelos em K = 255 (9 s no lab) e K = 256 mostrar o mesmo tempo de parede ordem de grandeza nos dois, de modo que o tempo nao distingue os modelos; ou se o ortools nao estiver disponivel nesta maquina
- porque: nenhum log das corridas de K = 258 existe (T-241, extrato S1), entao a unica forma de ligar o limite de 1200 s ou o de 4 h a uma formulacao por medida, e nao por constante de codigo, e reexecutar os dois scripts recuperados do git em K pequenos e comparar tempo e ramos. Custo real: horas de CPU em maquina compartilhada (agente-cientifico.md 5, OP-440); o ganho e so a desambiguacao de uma legenda, portanto a oportunidade pode ser recusada sem perda.

## Decisão de critico-T241-s1 em 2026-10-12

- **encaminhada** 1 (duas convencoes de numero de linha para o mesmo trecho de Hagedorn (arquivo de extrato x texto integral), sem rotulo, em OP-905 e RES-T-236): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (qual modelo CP-SAT resolve K = 255..257 de B = 97 em ate 1200 s (orquestrador x solver_bs_multi)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
