---
id: PROP-T-227
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T227-s1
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

### oportunidade: Draft da Frente C atribui a Iwaniec 1978 a cota quadratica O(n^2) e chama de decrescente uma razao que sua propria tabela mostra nao monotona
- decidido_por: critico-T227-s1
- tipo: defeito
- classe: passivo-cientifico
- porque: `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex` l.178 diz "The quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec", e openai/math 021a (l.84-85, excerto) atribui ao mesmo Iwaniec 1978 [15] a cota h(k) << k^2 log^2 k; a l.76 diz "decreasing from 0.583 to 0.411", e a tabela tab:validation do mesmo draft (l.59-68) da razoes K_crit/n^2 que sobem em n=8 (0.5102 -> 0.5156, saida de verifica-t227.js) e n=11 (0.4500 -> 0.4711, idem) (T-227 outbox/codigo/verifica-t227.js, secao D). O draft e o texto listado como preprint da Frente C ("Submeter ao arXiv" no RESUMO); sem registro, a atribuicao errada vai junto se ele for retomado. A nota de T-227 so cobre os dois RESUMO e a celula de C-020; artigos/ e outra superficie, fora do escopo dela.

### oportunidade: LOG_PESQUISA e ROADMAP_PROXIMOS_PASSOS da Frente C carregam "validado analiticamente" e nao tem superficie para nota
- decidido_por: critico-T227-s1
- tipo: registro
- porque: as duas fontes que originam o 0.43 (LOG_PESQUISA.md l.6 "validando os limites teoricos de Iwaniec"; ROADMAP_PROXIMOS_PASSOS.md l.24 "validado analiticamente em alinhamento com a cota do limite de Jacobsthal por Iwaniec (1978)") so existem no historico git (329f324e^, blobs 5e3d1573 e 47bed78f) e nao sao origem declarada em fontes-legadas/; a nota de T-227 nao tem onde ser aplicada nelas. Quem as ler pelo git nao vera o rebaixamento. Decidir se basta a remissao das notas dos RESUMO ou se o manifesto de propriedade deve declara-las.

## Decisão de critico-T227-s1 em 2026-10-09

- **encaminhada** 1 (Draft da Frente C atribui a Iwaniec 1978 a cota quadratica O(n^2) e chama de decrescente uma razao que sua propria tabela mostra nao monotona): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (LOG_PESQUISA e ROADMAP_PROXIMOS_PASSOS da Frente C carregam "validado analiticamente" e nao tem superficie para nota): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
