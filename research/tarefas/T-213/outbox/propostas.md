---
id: PROP-T-213
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-04
atualizado_em: 2026-10-04
decidido_por: agente-1
decididas: 1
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

### oportunidade: o criterio de morte (2) de T-213 compara a saida de divap_escala.exe com uma referencia produzida por outro binario (divap.exe de T-091), e o escala acrescenta por construcao duas linhas de cabecalho; lido literalmente, o criterio dispara em qualquer execucao correta
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- papel-alvo: planejador
- porque: MEDIDO em T-213, 2026-10-04. `diff` de `saida_10e6_controle_congelado.txt` (gerada por `./divap.exe 1000000 100000`, T-091) contra `./divap_escala.exe 1000000 100000` devolve tres blocos: `2a3` (linha `oraculo na Fase 2: LIGADO na faixa inteira (ORA_MAX = 1000000)`), `7a9` (`pi(10^7) n/a (fora da faixa rodada)`) e a linha `tempo total` (outbox/tabelas/diff_controle_10e6.txt). A mesma anatomia ja estava no disco antes desta tarefa, em `saida_3e5_congelado.txt` x `saida_3e5_escala.txt` de T-092. A montagem de T-213 registrou o conflito e uma leitura do criterio ANTES de rodar (nota de montagem 3); o executor e o mesmo ator que montou, entao a leitura nao tem segundo olho. O ganho: criterio que compara saida de mesmo binario (ou que nomeia as linhas de cabecalho aceitas) nao depende de interpretacao do executor. O que se perde ao nao fazer: a proxima tarefa escrita a partir de saidas de T-092 herda o mesmo gatilho ambiguo, e a decisao entre `falhou` e `passou` volta a ser de quem executa.

## Decisão de agente-1 em 2026-10-04

- **encaminhada** 1 (o criterio de morte (2) de T-213 compara a saida de divap_escala.exe com uma referencia produzida por outro binario (divap.exe de T-091), e o escala acrescenta por construcao duas linhas de cabecalho; lido literalmente, o criterio dispara em qualquer execucao correta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
