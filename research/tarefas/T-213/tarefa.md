---
id: T-213
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-213
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 2
criterio_de_morte: a tarefa falha se (1) `./divap_escala.exe 10000000 100000` (terceiro argumento ausente, oraculo ligado na faixa inteira) nao terminar em 4 horas de tempo de parede de um unico processo nesta maquina, contadas do inicio ao fim do processo; (2) antes da corrida longa, `./divap_escala.exe 1000000 100000` nao reproduzir research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt em toda linha exceto a de `tempo total`; (3) na saida de 10^7 com oraculo, alguma linha FORA do bloco da Fase 4 e da linha `tempo total` diferir de research/tarefas/T-092/outbox/tabelas/saida_10e7.txt sem que a entrega nomeie, linha a linha, por que a diferenca decorre de o oraculo estar ligado; (4) o sha256 de um dos dois fontes compilados diferir de 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf (T-091) ou c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 (T-092). O criterio so nomeia gatilho observavel; a leitura de causa vai na entrega
criado_em: 2026-10-02T22:36:39.816Z
atualizado_em: 2026-10-04T04:17:43.736Z
---

# T-213 — OP-805: medir a Fase 4 do instrumento de T-092 em p <= 10^7 com o oraculo ligado na faixa inteira

## Objetivo

A Fase 4 do instrumento congelado de T-092 (mu_oraculo e erros de cada motor contra o oraculo), com o oraculo ligado em toda a faixa p <= 10^7, termina em menos de 4 horas de tempo de parede nesta maquina e sai com as demais fases iguais as ja publicadas; falso se nao terminar ou se o instrumento divergir do congelado.

## Instrucoes

Origem: research/oportunidades/OP-805-*.md (pesquisa, registrada por agente-1 em 2026-10-02 a partir do achado 1 de RC-T-092-r2). Triada e aceita por planejador-g1 em 2026-10-02; respostas na secao Decisao da OP.

CONTEXTO. RES-T-092 (research/tarefas/T-092/outbox/resultado.md, tarefa `concluida`) fica em R2 porque a Fase 4 (mu contra o oraculo, erros de cada motor contra ground truth) nao foi medida em p <= 10^7 (secoes 0, 3 e 7.3), e a razao escrita e o custo do oraculo: 514,7 s em 10^6. OP-805 mediu em copia isolada, uma execucao de cada: 37,0 s com oraculo e 10,4 s sem, em 10^6; 72,3 s sem oraculo em 10^7. A extrapolacao para 10^7 com oraculo (cerca de 38 min pela lei X^2/ln X) e EXTRAPOLACAO da OP, nao medicao; nada foi rodado em 10^7 com o oraculo ligado.

ENTRADAS, por caminho (conferidas pelo planejador por `sha256sum` em 2026-10-02): research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp (1536011459ea...0e8eaf); research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp (c1301f7d5331...129996); research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js; research/tarefas/T-092/outbox/tabelas/saida_10e7.txt (segundo RES-T-092 linha 249-250, produzida por `./divap_escala.exe 10000000 100000 0`) e saida_10e6_controle_congelado.txt (linha 226: congelado, oraculo ligado); research/tarefas/T-092/outbox/resultado.md secoes 3, 4, 5 e 7.3. As duas tarefas produtoras estao `concluida`.

O QUE FAZER. (1) Compilar o fonte de T-092 sem alteracao com `g++ -O2 -std=c++17` e registrar versao do compilador e sha256 do fonte. (2) Controle do criterio (2) em 10^6. (3) Antes da corrida longa, registrar a carga da maquina (outros processos de compilacao ou numericos do projeto em execucao) e repetir o registro ao fim: tres agendas autonomas dividem os nucleos, e o mesmo codigo ja rendeu 4,4916x de parede entre sessoes (planejador.md secao 5, OP-440). (4) Rodar `./divap_escala.exe 10000000 100000` com saida para outbox/tabelas/saida_10e7_oraculo.txt, medindo tempo de parede; matar o processo se passar de 4 horas e registrar ate onde chegou. Se o ambiente de execucao nao sustentar processo por esse tempo, lance-o destacado gravando em arquivo e declare como mediu o tempo. (5) `diff` da saida contra saida_10e7.txt, classificando cada linha diferente em: bloco da Fase 4, `tempo total`, ou outra (criterio 3). (6) outbox/resultado.md com a tabela da Fase 4 em 10^7 tal como o instrumento imprime, o tempo de parede, a carga declarada, os comandos, o que NAO foi medido e o limite do que afirma.

NAO FACA. Nao altere nenhum dos fontes nem passe o terceiro argumento (teto ORA_MAX): a proposta com teto e outra medicao. Nao rode em 10^8. Nao edite research/tarefas/T-092/outbox/ nem RES-T-092, e nao declare que a entrega de T-092 passa a R3: rigor de entrega alheia nao e desta tarefa. Nao promova claim, nao classifique, nao escreva em fontes-legadas/ nem em research/evidencias/. Nao interprete os erros dos motores alem do que a tabela imprime sem medicao propria; em particular, se o criterio (1) disparar, o resultado e `nao terminou em 4 h sob a carga declarada` e a frase `a lei X^2/ln X subestima` vai para a secao de leitura, como hipotese. Nao trate OP-806 (bandas, qui-quadrado) nem OP-807 (frases de RES-T-092). Nao deixe processo orfao rodando ao fim da rodada.

Criterio de aceitacao: outbox/tabelas/saida_10e7_oraculo.txt existe com a Fase 4 medida (ou a entrega registra a morte pelo criterio 1 com o tempo e o ponto alcancado); o controle de 10^6 reproduz; o diff contra saida_10e7.txt esta classificado linha a linha; sha256 dos fontes e comando de compilacao publicados; a entrega declara o que mediu, o que nao mediu, a carga da maquina e o limite do que afirma.
