---
id: PROP-T-094
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- objetivo: medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas (`[500,5K]`, `[5K,50K]`, `[50K,500K]`, `[500K,5M]`), para decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com a escala
- morte: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados
- porque: T-094 mediu `ambas - baseline = -3.050803e-3` a 10^7 (`outbox/tabelas/saida_ambas_1e7.txt` e `saida_baseline_1e7.txt`, linhas `REFINO LINEAR`) contra `+6.638792e-4` a 10^6 e `+4.989895e-4` a 10^9, com `vv = 4, 5, 6, 7` respectivamente: as quatro medicoes nao vem da mesma funcao objetivo, e nenhum documento do corpus separa as duas causas

### tarefa: localizar a troca de sinal da separacao entre 10^6 e 10^7
- objetivo: medir `ambas - baseline` refinado em 3 escalas intermediarias entre 10^6 e 10^7 (`2e6`, `3.16e6`, `6e6`), todas com `vv = 4` ou `vv = 5` declarado, para decidir se a troca de sinal e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada
- morte: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa
- porque: T-094 mediu troca de sinal entre 10^6 (`+6.638792e-4`) e 10^7 (`-3.050803e-3`) sem nenhum ponto entre as duas escalas, e o unico evento estrutural conhecido nesse intervalo e a janela `[5M,50M]` passar de vazia a povoada (`n = 0` a 10^6, `n = 83` a 10^7, lidos das tabelas `M2` das duas saidas)
