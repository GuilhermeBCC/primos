---
id: PROP-T-073
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-3
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

> Nota de forma: cada campo abaixo cabe em UMA linha de proposito. `propor.js` le campo de proposta com regex de uma linha e trunca no primeiro newline (OP-138, aberta).

### oportunidade: bundle de agente-cientifico exclui tarefas.js e com isso o contrato de eventHash, entao raiz sintetica com eventos posicionados no tempo fica inconstruivel

- tipo: defeito
- porque: em T-073 precisei de uma raiz de tarefas fora de research/tarefas com passagens longas em 'criada'; escrever o evento a mao e recusado por `Hash invalido no evento 1`, e reencadear exige `eventHash`, cujo contrato vive em tarefas.js — excluido do bundle por decisao registrada no evento 000004. Contornei movendo o relogio por `medir({ agora })`, que so existe porque `retrospectiva.js` expoe esse parametro; a proxima tarefa que precisar posicionar eventos numa ferramenta que NAO exponha relogio bate no mesmo limite e nao tera contorno. O ganho e o montador saber que "fixture sintetica" implica congelar o contrato da cadeia de eventos, e nao so o alvo da edicao. Papel-alvo sugerido: montador-contexto.

### oportunidade: o gargalo por estado era impresso no corpo das 7 projecoes e nunca foi achado em nenhuma, e a distincao entre corpo de projecao e achado nao esta escrita em protocolo nenhum

- tipo: registro
- porque: medido em T-073 por `grep -n "gargalo" research/projecoes/retrospectiva-2026-08-1*.md`, que devolve a linha do gargalo nas SETE projecoes de 12 a 19/ago (193,5h em 34 passagens ate 1353,2h em 68), contra `sed -n '/^## Achados/,$p' | grep -c criada`, que devolve 0 nas sete. OP-224 e RES-T-047 secao 2.2 sao exatas sobre o achado, mas podem ser lidas como se o gargalo estivesse invisivel na projecao, e ele nunca esteve. O que so o achado tem — severidade, dono, e ser o unico material que `emitir()` converte em oportunidade — e o que faz corpo de projecao nao virar fila, e isso nao esta dito em melhoria-continua.md nem em pulso-da-pesquisa.md. Papel-alvo sugerido: revisor-critico.

## Decisão de agente-3 em 2026-08-19

- **recusada** 1 (bundle de agente-cientifico exclui tarefas.js e com isso o contrato de eventHash, entao raiz sintetica com eventos posicionados no tempo fica inconstruivel): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o gargalo por estado era impresso no corpo das 7 projecoes e nunca foi achado em nenhuma, e a distincao entre corpo de projecao e achado nao esta escrita em protocolo nenhum): encaminhar por 'node research/ferramentas/oportunidades.js criar'
