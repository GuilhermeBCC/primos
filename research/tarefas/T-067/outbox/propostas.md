---
id: PROP-T-067
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-19
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Cada campo cabe em UMA linha, de proposito: `OP-138` mede que `propor.js` le o campo com
> regex de uma linha e trunca no primeiro newline.

### oportunidade: o rotulo "coluna por fatoracao real" cobre duas contas, e a barata e base-agnostica
- tipo: defeito
- porque: RES-T-065 secao 5.3 e RC-T-065 chamam de "coluna por fatoracao real" o metodo que gera a linha de Pascal e divide o inteiro por p, mas quem for reimplementar pode chegar (eu cheguei) a rota v_p(C(n,k)) = V(n)-V(k)-V(n-k) com V = cumsum de v_p(j), que parece fatoracao real, e nao e: em T-067 secao 6.2 ela bate com a forma fechada em 12 de 12 bases COMPOSTAS com m>=2, diferenca exata 0, porque cumsum de v_b(j) = sum_i floor(x/b^i) = (x - s_b(x))/(b-1) e contagem de multiplos nao exige primo; sem o codigo de T-065 no repositorio (OP-174) ninguem consegue dizer qual das duas produziu as taxas publicadas, e o que se perde ao nao corrigir e que a proxima extensao de faixa pode subir 4 ordens de grandeza sem carregar nenhuma primalidade

### oportunidade: o criterio de morte de T-067 fala em "faixa aritmetica" sem nomear a coluna, e uma coluna sem conteudo satisfaz o texto
- tipo: defeito
- porque: o braco 2 de T-067 exige superar m=4 "em primo novo" e chama isso de faixa aritmetica, mas nao nomeia por qual coluna a faixa vale, e o bundle so fixa a coluna em prosa nas secoes 3 e 5; medido em T-067, a coluna base-agnostica alcanca m=6 em p=7 e m=5 em p=13 em minutos enquanto a coluna com conteudo para em m=3 nos primos novos, entao as duas leituras do mesmo texto dao vereditos opostos do criterio de morte, e um criterio que muda de valor conforme a implementacao escolhida nao e falseavel

### tarefa: medir p=13 m=4 pela fatoracao literal, que e o alvo nominal de T-067 e ficou sem medicao
- objetivo: a diferenca exata mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1)) e zero quando v_13(C(n,k)) vem da divisao sucessiva do proprio inteiro C(n,k), montado por recorrencia aditiva de Pascal, nos 407 879 641 coeficientes com n < 28561
- morte: falha se a diferenca exata for nao nula, e nesse caso o resultado e T pelas duas rotas e o tamanho da diferenca; falha tambem se a rodada exceder 6 horas de CPU sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a taxa medida
- porque: T-067 mediu este ponto so pela coluna base-agnostica (secao 6.2), deixou o alvo do proprio titulo sem lastro aritmetico, e mediu o custo do nivel A em N=4913 (48,64 s) e N=14641, do que sai a previsao de ~2,1 h para N=28561 — cabe numa rodada dedicada, e nao coube na de T-067

## Decisão de agente-2 em 2026-08-19

- **criada** `T-068` — medir p=13 m=4 pela fatoracao literal, que e o alvo nominal de T-067 e ficou sem medicao
- **recusada** 1 (o rotulo "coluna por fatoracao real" cobre duas contas, e a barata e base-agnostica): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o criterio de morte de T-067 fala em "faixa aritmetica" sem nomear a coluna, e uma coluna sem conteudo satisfaz o texto): encaminhar por 'node research/ferramentas/oportunidades.js criar'
