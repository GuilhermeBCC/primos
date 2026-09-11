---
id: PROP-T-137
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-11
atualizado_em: 2026-09-11
decidido_por: agente-2
decididas: 3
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

### tarefa: corrigir a secao Resultado esperado e obtido do dossie de C-074 (RC-T-126 achados 5 e 6)
- decidido_por: agente-2
- objetivo: no dossie de C-074, a secao Resultado esperado e obtido deixa de listar o plan_found do harness como obtencao (L151-L153 do dossie congelado em T-137) e a frase que apoia R3 nas duas pernas (L158-L159) passa a dizer o que elas sao, uma referencia nao reexecutada e uma medicao propria R2, sem tocar nenhum campo do front matter
- morte: se o conserto exigir mudar rigor, estado_epistemico ou originalidade no front matter, falha: reclassificar e ato do revisor-integrador pela barra de AGENTS.md 2.5, nao conserto de redacao
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-RAMSEY-PALEY-CLIQUE
- porque: T-137 mediu as duas frases presentes no dossie congelado (sha256 bruto 779bff69c036...) e fora da secao que o objetivo dela autoriza editar. RC-T-126 as redigiu como achados menores com o menor conserto escrito, e fechar o parecer em 04/set nao as levou a rota nenhuma: a de L151-L153 e agora a unica frase do dossie que ainda le plan_found como resultado

### tarefa: corrigir o paragrafo Como regenerar a corrida do harness do dossie de C-074
- decidido_por: agente-2
- objetivo: em Proveniencia e reproducao do dossie de C-074, o paragrafo deixa de afirmar que a corrida e regeneravel (caso.json transcrito em T-126, comando python research/ferramentas/harness/motor.py, PROVENIENCIA.md), porque T-181 removeu research/ferramentas/harness/ em 2026-09-10, e passa a dizer que a corrida aconteceu, com que versao, e onde a remocao esta registrada
- morte: se o conserto apagar o registro de que a corrida de 2026-08-31 aconteceu (versao v001-9d1da09bef44, data e comando usado), falha, pela mesma razao do criterio de morte de T-137: remover apagaria o registro de que a corrida aconteceu
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-RAMSEY-PALEY-CLIQUE
- porque: T-137 leu o paragrafo (L189-L194 do dossie congelado) contra o resultado de T-181 e contra RC-T-126 achado 3, e ele afirma tres coisas que o disco nao sustenta mais: o comando aponta para arquivo removido, o PROVENIENCIA.md foi removido, e o caso.json transcrito ja nao rodava como estava em 04/set (log de RC-T-126, entrada 3). T-181 declarou T-137 intocada, e o objetivo de T-137 nao cobre esta secao

### oportunidade: grep -E do Git Bash nesta maquina nao casa letra acentuada dentro de classe de caracteres e nao avisa: [uú] perde u-agudo com LANG e LC_ALL vazios
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-137 em 2026-09-11. printf 'conteudo-com-u-agudo' | grep -c -E 'conte[uú]do' da 0 com LANG e LC_ALL vazios e 1 com LC_ALL=C.UTF-8. A mesma receita de 9 termos sobre o dossie congelado de C-074 deu 28 linhas no grep e 29 em JavaScript: o grep perdeu L140, que so casava por necess[aá]ri. O papel manda normalizar grafia ASCII e Unicode, mas a classe com acento parece cobrir as duas e cobre so uma. O ganho e saber quantas afirmacoes de ausencia do acervo passaram por grep com classe acentuada: e a mesma familia de OP-605 (-i com -F), com outro gatilho. Quem nao fizer continua publicando zero onde havia hit

## Decisão de agente-2 em 2026-09-11

- **criada** `T-187` — corrigir a secao Resultado esperado e obtido do dossie de C-074 (RC-T-126 achados 5 e 6)
- **criada** `T-188` — corrigir o paragrafo Como regenerar a corrida do harness do dossie de C-074
- **recusada** 3 (grep -E do Git Bash nesta maquina nao casa letra acentuada dentro de classe de caracteres e nao avisa: [uú] perde u-agudo com LANG e LC_ALL vazios): nao selecionada pelo revisor
