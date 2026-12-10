---
id: PROP-T-327
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
decidido_por: sub-orq1209-b
decididas: 5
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

### tarefa: planejador arquiva as oportunidades aceitas obsoletas, uma a uma, cada uma com o comando que prova a obsolescencia
- decidido_por: sub-orq1209-b
- objetivo: das oportunidades em estado `aceita`, arquivar com `oportunidades.js arquivar --papel planejador` so as cujo alvo ou premissa deixou de existir ou foi superado, e deixar `aceita` as demais, com a lista das duas faixas e o comando que decidiu cada uma
- morte: a tarefa falha se, reexecutado por ator distinto o comando que o `--motivo` de uma OP arquivada cita, ele nao confirmar a obsolescencia; ou se arquivar OP citada por tarefa viva (candidatas a excluir: `OP-566`, citada em `T-189`, hoje `bloqueada`, em `tabelas/medir-oportunidades.txt`); ou se nenhuma das candidatas tiver comando que a prove (zero arquivadas e resultado, nao erro)
- classe: plataforma
- papel: planejador
- porque: e a segunda metade da ordem do dono de 2026-12-09 ("passe as obsoletas para la"), que o contrato de `T-327` deixou para tarefa propria. `node research/ferramentas/oportunidades.js listar --estado aceita` devolve 224 oportunidades numa copia da arvore (`tabelas/medir-oportunidades.txt`: 224 de 1078 lidas, 41 citadas em `tarefa.md` de qualquer estado, 1 em tarefa viva). `T-327` nao arquivou nenhuma.

### oportunidade: o painel nao conhece o estado arquivada: coluna no fim da lista e faixa neutro, e dois testes fixam a ordem sem ele
- decidido_por: sub-orq1209-b
- tipo: defeito
- classe: residuo-de-conserto
- porque: `T-327` criou o estado e nao tocou o painel (fora do escopo). `research/ferramentas/painel/quadro.js` tem `ORDEM_OPORTUNIDADE` de seis estados; `colunas()` poe estado desconhecido no fim, entao `arquivada` aparece depois de `encerrada`. `publico/formato.js` tem `FAIXA` sem `arquivada` e `faixaDe()` devolve `neutro` ("sem estado conhecido", segundo o comentario de `painel.css` linhas 14-19), e `painel.css` lista os estados da faixa lateral em prosa. Dois testes fixam a ordem: `operacao.test.js` (`deepEqual` de `ORDEM_OPORTUNIDADE`, teste de `DEC-006`/`T-170`) e `painel.test.js` linha ~539. Conserto: posicionar `arquivada` (proposta: logo depois de `recusada`, a direita do que "ainda espera alguem", e faixa `lateral`) e atualizar os dois testes. Hoje nenhuma OP real esta `arquivada`, entao o efeito e latente; vira visivel na primeira arquivada.

### oportunidade: validar.js nao cobra o rastro do ato para arquivada: documento posto em arquivada a mao, com a secao ## Decisao preenchida, passa
- decidido_por: sub-orq1209-b
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: o contrato de `T-327` pediu so o motivo escrito em `## Decisao` (como `recusada`). Diferente de `sem_desfecho`, que exige entrada de historico com origem `oportunidades.js sem-desfecho`, `arquivada` passa no validador sem nenhuma entrada com origem `oportunidades.js arquivar`: o teste `T-327: validar.js aceita arquivada com motivo escrito em ## Decisao` constroi o documento so com a entrada de criacao do historico e o validador o aceita (`tabelas/novo-teste-com-conserto.txt`, teste 8 de 11). O estado nasce terminal e sem aresta de volta, entao arquivar a mao e irreversivel pelas ferramentas e sem rastro do `--papel`. Conserto: exigir a entrada `oportunidades.js arquivar` no `.log.md` para OP arquivada, com data de corte se alguma arquivada a mao existir antes (hoje 0, `listar --estado arquivada`). Arquivo de nivel 3: quorum de 3 linhagens.

### oportunidade: o guarda de recusada em validar.js mede a secao ## Decisao com o comentario do template e passa com a secao intocada
- decidido_por: sub-orq1209-b
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido por `codigo/medir-recusada-placeholder.js` numa arvore enxuta: OP `recusada` com a secao `## Decisao` so com o comentario HTML do template (mais de 20 caracteres) PASSA, e a `arquivada` na mesma fixture REPROVA (`tabelas/medir-recusada-placeholder.txt`). No acervo real o efeito e zero: das 100 `recusada` lidas, 100 tem texto real na secao e 0 passam so pelo comentario (`tabelas/medir-oportunidades.txt`, linha `recusada: n=100`). Conserto de uma linha em `validateOpportunity` (descontar `<!-- ... -->` como o guarda novo faz). Nao feito em `T-327` por estar fora do escopo.

### oportunidade: texto de norma e comentario que contam estados e decisoes ficaram velhos com DEC-016
- decidido_por: sub-orq1209-b
- tipo: registro
- classe: nao-classificada
- porque: `AGENTS.md` §1 diz "`DEC-001` a `DEC-015`" (agora ha `DEC-016`) e e arquivo de nivel 3, que `T-327` nao pode editar; `research/ferramentas/evidencia.js` linha 30 diz que `aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada` "sao os seis canonicos" (agora sao sete); a tabela de `research/governanca/DECISOES.md` lista `DEC-001` a `DEC-013` e nao tem `DEC-014` nem `DEC-015` (`T-327` acrescentou so a linha de `DEC-016`). Nenhum dos tres muda comportamento.

## Decisão de sub-orq1209-b em 2026-12-10

- **criada** `T-329` — planejador arquiva as oportunidades aceitas obsoletas, uma a uma, cada uma com o comando que prova a obsolescencia
- **encaminhada** 2 (o painel nao conhece o estado arquivada: coluna no fim da lista e faixa neutro, e dois testes fixam a ordem sem ele): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 3 (validar.js nao cobra o rastro do ato para arquivada: documento posto em arquivada a mao, com a secao ## Decisao preenchida, passa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 4 (o guarda de recusada em validar.js mede a secao ## Decisao com o comentario do template e passa com a secao intocada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 5 (texto de norma e comentario que contam estados e decisoes ficaram velhos com DEC-016): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro --classe nao-classificada'
