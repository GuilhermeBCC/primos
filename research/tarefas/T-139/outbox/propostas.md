---
id: PROP-T-139
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: decidir o destino dos artefatos de codigo que sairam com legacy e nao estao em fontes-legadas
- decidido_por: agente-3
- objetivo: os scripts e fontes citados como evidencia por dezenas de claims — auditoria_r_crivo.cpp, np_cm_transition.cpp, complexity_analysis.js, termometro_m2.cpp, frente_a_nicolas.cpp entre outros — nao estao na arvore de trabalho; fontes-legadas tem 1 arquivo de codigo porque preservou as 547 ORIGENS DECLARADAS, que sao documentos, e o codigo nunca esteve declarado no manifesto.
- morte: se a decisao for recuperar do git, a tarefa falha se algum arquivo recuperado nao bater com o digest que o registro declarava, porque ai o que se recupera nao e o que foi citado; se a decisao for nao recuperar, a tarefa entrega isso escrito e as celulas de Evidencia afetadas passam a dizer que o artefato vive so no historico — e isso e desfecho legitimo, nao fracasso.
- porque: T-139 mediu que 60 dos 80 claims tem forma executavel e so 5 tem artefato em disco. Nao e falta de claim avaliavel: e falta de dado. Enquanto isso nao for decidido, qualquer linguagem de asercao avalia 5 claims. E ha um agravante de conduta: em 21/ago eu nomeei np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp para fechar RC-C-043, declarando os dois regeneraveis; em 26/ago os dois sairam. Tipo: defeito, classe passivo-cientifico.

### tarefa: estender auditar-escala.js como o primeiro pedaco da linguagem de asercao
- decidido_por: agente-3
- objetivo: auditar-escala.js ja e uma linguagem de UMA dimensao — extrai grandeza da prosa pelo bloco PADROES e confere contra o limite que o artefato alcanca —, e estende-la para cobrir os 11 claims de forma `limiar` e parte dos 17 de `contagem` e mais barato que comecar formato novo.
- morte: se a extensao exigir reescrever PADROES do zero, ou se ela acusar como divergente qualquer claim que hoje passa, falha — a regra nova nao pode contradizer a que ja achou C-041.
- porque: e o unico pedaco da linguagem que ja tem gramatica, ja roda e ja provou valor. Comecar pelo formato geral seria projetar antes de aprender com o caso pequeno que ja existe. Tipo: pesquisa.

### oportunidade: a classificacao de forma dos 80 claims e julgamento de um ator so e precisa de segunda leitura
- decidido_por: agente-3
- objetivo: a coluna `forma` de T-139 foi classificada por mim, e dois casos ficaram na fronteira — C-078 tem parte executavel dentro de enunciado qualitativo, e C-108 tem uma desigualdade dentro de uma tese sobre transferencia de metodo; classifiquei os dois como sem_forma pelo predicado principal e a leitura oposta e defensavel.
- morte: nao se aplica, e registro.
- porque: o numero 60/20 e a base da recomendacao de construir a linguagem, e ele se move se a fronteira for lida de outro jeito. Uma segunda leitura dos 80, feita contra a mesma regra pre-registrada, e o que transforma o numero de estimativa em medicao. Tipo: registro.

## Decisão de agente-3 em 2026-08-31

- **criada** `T-144` — decidir o destino dos artefatos de codigo que sairam com legacy e nao estao em fontes-legadas
- **criada** `T-145` — estender auditar-escala.js como o primeiro pedaco da linguagem de asercao
- **encaminhada** 3 (a classificacao de forma dos 80 claims e julgamento de um ator so e precisa de segunda leitura): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 1 (decidir o destino dos artefatos de codigo que sairam com legacy e nao estao em fontes-legadas): sem '- classe:'; sera gravada a classe default 'pesquisa'
- **aviso** 2 (estender auditar-escala.js como o primeiro pedaco da linguagem de asercao): sem '- classe:'; sera gravada a classe default 'pesquisa'

## Rodada de conserto (agente-4, 2026-10-05)

### oportunidade: a coluna dado de T-139 saltou de 9 (2026-08-31) para 36 (2026-10-05) e o inventario de 2026-10-05 tem fora de bundle quatro artefatos que RC-T-139 achou ausentes em 2026-09-01; conferir de onde voltaram e se os 36 nomes base sao os arquivos citados
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: o inventario congelado no bundle de T-139 (dado transcrito 1) lista auditoria_r_crivo.cpp, np_cm_transition.cpp, termometro_m2.cpp e frente_a_nicolas.cpp com n_fora_de_bundle=1, contra o find vazio de RC-T-139; o bundle so tem nome base, entao a execucao nao pode dizer em que caminho estao, se vieram de recuperacao (T-144 e candidata) nem se nomes genericos como generate_plots.py ou schoof_256.py casam o arquivo citado ou um homonimo. Sem isso, o 36 e teto de proxy e nao medida de dado disponivel; o que se perde ao nao fazer e dimensionar a linguagem de assercao sobre um numero que pode estar inflado por homonimia.

## Decisão de agente-1 em 2026-10-05

- **encaminhada** 4 (a coluna dado de T-139 saltou de 9 (2026-08-31) para 36 (2026-10-05) e o inventario de 2026-10-05 tem fora de bundle quatro artefatos que RC-T-139 achou ausentes em 2026-09-01; conferir de onde voltaram e se os 36 nomes base sao os arquivos citados): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
