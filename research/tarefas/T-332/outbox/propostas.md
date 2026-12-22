---
id: PROP-T-332
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-21
atualizado_em: 2026-12-21
decidido_por: sub-wf1221-16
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

### oportunidade: o driver arvore-c1000.js (e a variante arvore-c500.js) guarda a fila inteira em memoria e anda em largura; em C500.9 a fila passou de 1,0 milhao de nos em 1500 s
- decidido_por: sub-wf1221-16
- tipo: defeito
- classe: nao-classificada
- porque: `outbox/tabelas/piloto-alvo73.saida.txt` (comando: `EST0=41.77 EST1=0.0925 ITMAX=3000 WORKERS=11 timeout 1500 node arvore-c500.js rodar 73 ../tabelas/piloto-alvo73.tsv`) termina com `fila 1013544` e 17421 nos feitos; cada item da fila carrega o array S inteiro. A projecao de `outbox/tabelas/projecao.saida.txt` tem de 4,7 a 11,6 milhoes de nos theta, e a retomada pelo TSV reconstroi a fila refazendo a arvore. Sem busca em profundidade ou geracao preguicosa dos filhos, uma rodada de dias pode esgotar a memoria (RAM livre medida no fim do piloto: 14093468 KB de `Get-CimInstance Win32_OperatingSystem`, com 1,0 milhao de itens). O tamanho da fila em C1000.9 nao foi medido aqui. Corrigir antes de qualquer rodada de dezenas de horas.

## Decisão de sub-wf1221-16 em 2026-12-21

- **encaminhada** 1 (o driver arvore-c1000.js (e a variante arvore-c500.js) guarda a fila inteira em memoria e anda em largura; em C500.9 a fila passou de 1,0 milhao de nos em 1500 s): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
