---
id: PROP-T-155
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-15
atualizado_em: 2026-09-15
decidido_por: sub-wf1210-19
decididas: 4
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

### oportunidade: criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real
- decidido_por: agente-3
- tipo: pesquisa
- classe: passivo-cientifico
- porque: `research/migracao/propriedade.md` tem zero entidades em fase `migrada` neste `git_head` (261 preparada, 374 validada). O mecanismo de `outbox/codigo/indexar-corpus.js` (T-155) que escolhe o lado `destino` quando `origem_atual = research` nunca rodou contra um par real onde essa escolha muda o resultado — so contra `preparada`/`validada`, onde o lado legado ja e o autoritativo. Quando a primeira entidade migrar, reexecutar `medir-dedup-t155.js` (ou o `censo` do indexador promovido) e conferir que a decisao de dedup para aquela entidade especifica manteve o lado `research/` fecha a lacuna. Sem isso, o criterio de morte 2 continua sendo uma afirmacao sobre o codigo, nao uma observacao do comportamento migrado.

### oportunidade: 622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com `research/linhagens`
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: `medir-dedup-t155.js` (T-155) mediu que, dos 1.603 chunks removidos pelo dedup generico (sem par de propriedade), 622 vem de grupos de duplicata que NAO tocam `research/linhagens` nenhuma — ou seja, ja existiam como duplicata exata dentro do corpus hoje indexado (fora de linhagens), antes desta tarefa. `outbox/codigo/indexar-corpus.js` (T-155) os remove como efeito colateral do dedup global, mas ninguem investigou DE ONDE vem essas 622 duplicatas (boilerplate entre documentos de `fontes-legadas`? secoes repetidas de norma?). Um censo dedicado (nos moldes de `censo-de-duplicacao.js`, filtrando so grupos sem `research/linhagens`) diria se e ruido pequeno ou um padrao que vale consertar na fonte.

### oportunidade: o instrumento de T-155 lia a raiz fontes-legadas/ que nao existe mais desde T-328 e media outro corpus (6,2 % em vez de 30,5 %, 0 decisoes), sem erro
- decidido_por: sub-wf1210-19
- tipo: defeito
- classe: residuo-de-conserto
- porque: no git_head 66d70a7d, `medir-dedup-t155.js` (versao de 2026-10-06) imprimiu reducao_pct 6.2 e total_decisoes_por_fase 0 (tabelas/deriva-t328-medir-antigo.json); `listarArquivosDe` ignora em silencio diretorio ausente e `ls -d fontes-legadas` na raiz falha. E da familia de OP-1082 (scripts de outbox que leem a arvore viva pelo nome antigo); o que ja existe recebe evidencia na mesma linha: se OP-1082 cobre scripts que dao ENOENT, falta cobrir o caso que NAO da erro e devolve numero errado. O conserto desta reentrega (RAIZ_PRESERVADA e nomeCanonico) vale para as duas copias; falta varrer os outros medidores que listam fontes-legadas por nome (censo-de-duplicacao.js de T-151, por exemplo) com grep, e comparar o numero antes/depois.

### oportunidade: o criterio de morte 1 de T-155 (reducao >= 30 %) compara uma razao com um denominador que cresce por causa de outros labs
- decidido_por: sub-wf1210-19
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: entre f9451893 e 66d70a7d os chunks brutos foram de 31308 para 37310 (+6002) e os removidos de 9557 para 9944 (+387); a reducao caiu de 30,5 % para 26,7 % sem mudar uma linha do dedup (a declaracao antiga, com rotulo canonico, tambem da 26,65 %). O criterio dispara por crescimento do corpus, nao por defeito do conserto. Falta o diretor declarar qual grandeza governa (contagem de chunks removidos em grupos que tocam linhagens, fracao so do conjunto linhagens+fontes-legadas, ou a razao atual) antes de qualquer promocao.

## Decisão de agente-3 em 2026-09-15

- **encaminhada** 1 (criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe passivo-cientifico'
- **encaminhada** 2 (622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com `research/linhagens`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'

## Decisão de sub-wf1210-19 em 2026-12-20

- **encaminhada** 4 (o criterio de morte 1 de T-155 (reducao >= 30 %) compara uma razao com um denominador que cresce por causa de outros labs): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **recusada** 3 (o instrumento de T-155 lia a raiz fontes-legadas/ que nao existe mais desde T-328 e media outro corpus (6,2 % em vez de 30,5 %, 0 decisoes), sem erro): nao selecionada pelo revisor
