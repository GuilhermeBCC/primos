---
id: PROP-T-279
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
decidido_por: critico-T279-s1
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

### oportunidade: horas em bloqueada das R05 sao bimodais; falta separar espera por ator de espera por decisao (T-279)
- decidido_por: critico-T279-s1
- tipo: pesquisa
- porque: horas_r05.tsv (medir_t279.js) da, para as 40 R05 com saida, mediana 114,6 h, Q1 9,5 h, Q3 490,8 h; por `awk` sobre a coluna 9 do tsv, 9 de 40 saem em <= 4 h, 15 em <= 24 h e 17 em >= 168 h; por era (numero da tarefa) 16 de T<100, 20 de 100-199 e 4 de T>=200. A mediana mistura espera que a aresta A atacaria (ator disponivel) com espera por decisao do dono ou congelamento de pesquisa; sem separar, a mediana nao e o custo da saida lateral. Perde-se, ao nao fazer, a diferenca entre custo evitavel e espera inevitavel. Nao mede conserto.

### oportunidade: pareceresEm varre research/ inteira a cada chamada (T-279)
- decidido_por: critico-T279-s1
- tipo: defeito
- classe: nao-classificada
- porque: `pareceresEm` (research/ferramentas/revisao-critica.js) chama `varrerPareceres`, que lista e parseia todos os .md de research/ por consulta de alvo. medir_t279.js chamou-a uma vez por tarefa citada (cache por tarefa) e a execucao levou cerca de 3 min de parede (log: saida gravada 13:18, inicio 13:15, horario local, `ls -la` de /tmp/t279_saida.txt). Um indice unico por varredura tornaria medicoes futuras sobre pareceres baratas. Nao verifiquei o custo por chamada isoladamente.

## Decisão de critico-T279-s1 em 2026-10-29

- **encaminhada** 1 (horas em bloqueada das R05 sao bimodais; falta separar espera por ator de espera por decisao (T-279)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 2 (pareceresEm varre research/ inteira a cada chamada (T-279)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
