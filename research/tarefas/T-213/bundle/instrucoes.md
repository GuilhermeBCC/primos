---
id: bundle:1275b7fd-c792-4571-b2f3-87e22b259d40:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1275b7fd-c792-4571-b2f3-87e22b259d40
---

# Instrucoes

Origem: research/oportunidades/OP-805-*.md (pesquisa, registrada por agente-1 em 2026-10-02 a partir do achado 1 de RC-T-092-r2). Triada e aceita por planejador-g1 em 2026-10-02; respostas na secao Decisao da OP.

CONTEXTO. RES-T-092 (research/tarefas/T-092/outbox/resultado.md, tarefa `concluida`) fica em R2 porque a Fase 4 (mu contra o oraculo, erros de cada motor contra ground truth) nao foi medida em p <= 10^7 (secoes 0, 3 e 7.3), e a razao escrita e o custo do oraculo: 514,7 s em 10^6. OP-805 mediu em copia isolada, uma execucao de cada: 37,0 s com oraculo e 10,4 s sem, em 10^6; 72,3 s sem oraculo em 10^7. A extrapolacao para 10^7 com oraculo (cerca de 38 min pela lei X^2/ln X) e EXTRAPOLACAO da OP, nao medicao; nada foi rodado em 10^7 com o oraculo ligado.

ENTRADAS, por caminho (conferidas pelo planejador por `sha256sum` em 2026-10-02): research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp (1536011459ea...0e8eaf); research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp (c1301f7d5331...129996); research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js; research/tarefas/T-092/outbox/tabelas/saida_10e7.txt (segundo RES-T-092 linha 249-250, produzida por `./divap_escala.exe 10000000 100000 0`) e saida_10e6_controle_congelado.txt (linha 226: congelado, oraculo ligado); research/tarefas/T-092/outbox/resultado.md secoes 3, 4, 5 e 7.3. As duas tarefas produtoras estao `concluida`.

O QUE FAZER. (1) Compilar o fonte de T-092 sem alteracao com `g++ -O2 -std=c++17` e registrar versao do compilador e sha256 do fonte. (2) Controle do criterio (2) em 10^6. (3) Antes da corrida longa, registrar a carga da maquina (outros processos de compilacao ou numericos do projeto em execucao) e repetir o registro ao fim: tres agendas autonomas dividem os nucleos, e o mesmo codigo ja rendeu 4,4916x de parede entre sessoes (planejador.md secao 5, OP-440). (4) Rodar `./divap_escala.exe 10000000 100000` com saida para outbox/tabelas/saida_10e7_oraculo.txt, medindo tempo de parede; matar o processo se passar de 4 horas e registrar ate onde chegou. Se o ambiente de execucao nao sustentar processo por esse tempo, lance-o destacado gravando em arquivo e declare como mediu o tempo. (5) `diff` da saida contra saida_10e7.txt, classificando cada linha diferente em: bloco da Fase 4, `tempo total`, ou outra (criterio 3). (6) outbox/resultado.md com a tabela da Fase 4 em 10^7 tal como o instrumento imprime, o tempo de parede, a carga declarada, os comandos, o que NAO foi medido e o limite do que afirma.

NAO FACA. Nao altere nenhum dos fontes nem passe o terceiro argumento (teto ORA_MAX): a proposta com teto e outra medicao. Nao rode em 10^8. Nao edite research/tarefas/T-092/outbox/ nem RES-T-092, e nao declare que a entrega de T-092 passa a R3: rigor de entrega alheia nao e desta tarefa. Nao promova claim, nao classifique, nao escreva em fontes-legadas/ nem em research/evidencias/. Nao interprete os erros dos motores alem do que a tabela imprime sem medicao propria; em particular, se o criterio (1) disparar, o resultado e `nao terminou em 4 h sob a carga declarada` e a frase `a lei X^2/ln X subestima` vai para a secao de leitura, como hipotese. Nao trate OP-806 (bandas, qui-quadrado) nem OP-807 (frases de RES-T-092). Nao deixe processo orfao rodando ao fim da rodada.

Criterio de aceitacao: outbox/tabelas/saida_10e7_oraculo.txt existe com a Fase 4 medida (ou a entrega registra a morte pelo criterio 1 com o tempo e o ponto alcancado); o controle de 10^6 reproduz; o diff contra saida_10e7.txt esta classificado linha a linha; sha256 dos fontes e comando de compilacao publicados; a entrega declara o que mediu, o que nao mediu, a carga da maquina e o limite do que afirma.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
