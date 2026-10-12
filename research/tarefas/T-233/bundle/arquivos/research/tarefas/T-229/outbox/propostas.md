---
id: PROP-T-229
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T229-s1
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

### oportunidade: m2_ec_fast.cpp — o caminho "Cornacchia O(log p)" devolve false em 85,53% dos primos p = 1 mod 3 ate 10^6 e cai no fallback O(sqrt p)
- decidido_por: critico-T229-s1
- tipo: defeito
- classe: nao-classificada
- porque: T-229 compilou a funcao `cornacchia` copiada verbatim da copia congelada de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 4a367ad3...) com um main de contagem (`research/tarefas/T-229/outbox/codigo/a09-gera-cornacchia-verbatim.js`, saida em `outbox/tabelas/a09-cornacchia-verbatim.txt`): de 39231 primos p = 1 mod 3 em [7, 10^6], `cornacchia` devolve false em 33553; 13042 deles porque o menor nao-residuo quadratico g e cubo mod p (w = g^((p-1)/3) = 1, a linha 21 pressupoe "g is non-residue" no sentido cubico), e 20511 por outra causa nao diagnosticada na reducao euclidiana. O chamador cai em `eisenstein_bf`, O(sqrt p). O cabecalho (l.1) anuncia "Cornacchia O(log p)"; qualquer tempo de parede ou afirmacao de custo derivada das corridas M2 ate 10^9 mede o fallback na maioria dos primos. Correcao do fallback NAO foi medida. Perder: custo declarado do pipeline M2/EC fica errado sem ninguem saber.

### oportunidade: preprint 09 (Paley-Clique-Ramsey) l.146 e Proposicao de complexidade (ii) l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)
- decidido_por: critico-T229-s1
- tipo: defeito
- classe: passivo-cientifico
- porque: lido em T-229 (bundle, `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`): l.146 "to be close to $2\log_2 p$" atribui ao gap espectral uma conclusao que o gap nao da (ele da so omega <= sqrt p) e que o proprio projeto declara falsa assintoticamente (REGISTRY l.30 e l.130, cadeia omega >= n(p) + Graham-Ringrose); l.857 condiciona o O(p (log p)^2) a omega = O(log p). T-229 nao verificou se o preprint ja carrega aviso (OP-106/OP-178 trataram REGISTRY, lab e PREPRINT_DRAFT, nao este .tex, pelo que o bundle mostra). Perder: preprint publicavel com enunciado que o registro ja derrubou.

### oportunidade: anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A — a rota omega >= n(p) nunca refuta omega = O(polylog p)
- decidido_por: critico-T229-s1
- tipo: registro
- porque: T-229 classificou A-01/A-02/A-03/A-05 como complementadas: o Corolario 1.2 (003a l.285-288, nao formalizado em Lean, review unchecked) limita por cima o que a cadeia omega >= n(p) pode dar, entao o "alvo vivo" O(polylog p) fica intocado por essa rota inteira, nao so pelo Graham-Ringrose. A implicacao e atribuida por 003b l.81 ao metodo de Rodosskii [42] na forma de Montgomery-Vaughan [33, Thm 13.12]: so o semiplano livre de zeros e novo. Perder: o proximo leitor de F-03 pode tentar refutar polylog por segmentos iniciais.

## Decisão de critico-T229-s1 em 2026-10-10

- **encaminhada** 1 (m2_ec_fast.cpp — o caminho "Cornacchia O(log p)" devolve false em 85,53% dos primos p = 1 mod 3 ate 10^6 e cai no fallback O(sqrt p)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (preprint 09 (Paley-Clique-Ramsey) l.146 e Proposicao de complexidade (ii) l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 3 (anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A — a rota omega >= n(p) nunca refuta omega = O(polylog p)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
