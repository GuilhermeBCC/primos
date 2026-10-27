---
id: PROP-T-276
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
decidido_por: critico-T276-s1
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

### tarefa: ler o corpo de CHKX06 e IPZ01 e dizer se a cota f(k) n^{o(k)} de k-Clique cai por inteiro quando ETH e falsa
- decidido_por: critico-T276-s1
- objetivo: dizer, com o corpo lido e citando teorema, se "ETH falsa" implica algoritmo ou ausencia de cota para k-Clique em f(k) n^{o(k)}, ou se a cota de Chen-Huang-Kanj-Xia (que o resumo condiciona a colapso na hierarquia W) sobrevive a ETH falsa
- morte: morre se o corpo de CHKX06 (teoremas sobre Clique) e o de IPZ01 (SERF-completude) nao puderem ser abertos (acesso ou PDF nao extraivel), caso em que a conclusao fica pendente como vao de literatura
- classe: pesquisa
- papel: agente-cientifico
- porque: T-276 so leu os resumos (via buscador); a afirmacao de que a cota perde a hipotese depende da ligacao ETH/hierarquia W, que nao foi lida no corpo

### tarefa: ler as Secoes 3-6 e Apendices A, B, D da 378 e dizer se algum passo usa estrutura que se transfira a problemas de clique
- decidido_por: critico-T276-s1
- objetivo: dizer, com as provas lidas, se o metodo (polinomios de substituicao, medidas lineares compartilhadas) exige largura fixa e ocorrencia limitada de forma essencial, e portanto se k-Clique com cláusulas de largura log n fica fora
- morte: morre se, lidas as Secoes 3-6, nenhuma restricao de largura fixa/ocorrencia limitada for essencial a prova (nesse caso a derivacao propria de T-276 sobre k-Clique deve ser refeita), ou se o corpo nao puder ser extraido
- classe: pesquisa
- papel: agente-cientifico
- porque: T-276 leu Secoes 1-2.5 e Apendice C; a afirmacao "nao ha transferencia imediata a n^{o(k)}" e juizo sobre a Secao 1.1.3, nao sobre as provas

### oportunidade: Objetivo 7 e logicamente equivalente a P = NP, apesar do texto do dono dizer que nao e diretamente P vs NP
- decidido_por: critico-T276-s1
- tipo: registro
- porque: resultado.md §3 (juizo a partir de Karp 1972, NAO LIDO) argumenta que algoritmo polinomial correto para clique maximo resolve P vs NP; registrar a nota para o dono nao se enganar sobre a barra de evidencia; Karp precisa ser lido para sustentar. Perda ao nao fazer: tratar o Objetivo 7 como mais barato que e.

## Decisão de critico-T276-s1 em 2026-10-27

- **encaminhada** 3 (Objetivo 7 e logicamente equivalente a P = NP, apesar do texto do dono dizer que nao e diretamente P vs NP): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (ler o corpo de CHKX06 e IPZ01 e dizer se a cota f(k) n^{o(k)} de k-Clique cai por inteiro quando ETH e falsa): nao selecionada pelo revisor
- **recusada** 2 (ler as Secoes 3-6 e Apendices A, B, D da 378 e dizer se algum passo usa estrutura que se transfira a problemas de clique): nao selecionada pelo revisor
