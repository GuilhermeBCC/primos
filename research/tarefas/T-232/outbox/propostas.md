---
id: PROP-T-232
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
decidido_por: critico-T232-s1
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

### oportunidade: vao de literatura — corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231) e Iwaniec 1971 (Acta Arith. 19, 1-30) nunca lidos; a atribuicao de cota com log vem so de terceiros
- decidido_por: critico-T232-s1
- tipo: pesquisa
- classe: nao-classificada
- morte: morre se o corpo de Iwaniec 1978, lido por quem executar, provar h(k) << k^2 sem fator log (entao a l.178 do draft esta certa) ou se OP-887 passar a incluir Iwaniec no escopo
- porque: T-232 (nota de OP-883) so pode dizer que 021a, Costello-Watts e Hajdu-Saradha atribuem a Iwaniec cota com fator log, com expoentes do log que divergem entre as tres fontes (log r em Hajdu-Saradha para 1971; log2 em 021a para 1971 e 1978; (k log k)2 em Costello-Watts para 1978; verifica-t232.js secoes B e C). O criterio de morte de OP-883 (o corpo de Iwaniec 1978 provar h(k) << k^2) e inverificavel sem ler o corpo; OP-887 cobre Hagedorn e os publicados de Math. Comp., nao Iwaniec. Ler o corpo fecha a atribuicao e resolve a divergencia dos expoentes.

### oportunidade: divergencia entre o draft da Frente C e o texto do lab sobre o tempo do TIMEOUT em K = 258 (1200 s contra 4 h)
- decidido_por: critico-T232-s1
- tipo: defeito
- classe: divergencia-nao-comparada
- morte: morre se um registro de execucao (log do CP-SAT ou LOG_PESQUISA da Frente C) mostrar que K=258 foi rodado com limite de 1200 s numa corrida e de 4 h em outra, caso em que basta a frase de desambiguacao
- porque: draft_artigo_fase1.tex l.71 diz "the solver timed out at 1200s for $K=258$"; Bacias Compostas Induzidas por CRT.md l.605 e primos_gaps/RESUMO.md l.17 dizem TIMEOUT de 4 h (conferido por verifica-t232.js secao B, trechos Q-D71b, Q-B605, Q-G17). Podem ser corridas diferentes; nenhum dos textos diz. Antes de qualquer submissao do draft, uma frase que diga qual corrida e qual evita publicar um tempo que contradiz o texto-fonte do proprio lab.

## Decisão de critico-T232-s1 em 2026-10-11

- **encaminhada** 1 (vao de literatura — corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231) e Iwaniec 1971 (Acta Arith. 19, 1-30) nunca lidos; a atribuicao de cota com log vem so de terceiros): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
- **encaminhada** 2 (divergencia entre o draft da Frente C e o texto do lab sobre o tempo do TIMEOUT em K = 258 (1200 s contra 4 h)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
