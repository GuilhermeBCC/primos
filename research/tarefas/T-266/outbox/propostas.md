---
id: PROP-T-266
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T266-s1
decididas: 1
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

### tarefa: fracao de a_p positivos em funcao de x=|a_p|/(2 sqrt p) no psiE original, com faixas finas em torno de x=0.5
- decidido_por: critico-T266-s1
- objetivo: medir, no psiE original a 10^8, a fracao f+(x) de a_p>0 em faixas de largura 0.01 de x=|a_p|/(2*sqrt(p)) (a_p diferentes de zero), e testar se f+ em x<0.5 (observado 0.49981, 480084 pos de 960528 [node -p 480084+480444; contagens: soma das faixas 0-4 de out_perm.txt, linha DESC]) e compativel com Binomial(n, 1/2) e se f+ em x>=0.5 (observado 0.67004 [node -p 960401/(960401+472943), com 960401 e 472943 = totais pos/neg menos as faixas 0-4]) fica fora de [p2,5;p97,5] da fracao sob permutacao global de rotulos (M>=1000), localizando a faixa onde f+ sai de 1/2
- morte: a leitura 'o excesso de a_p positivos esta concentrado em x>=0.5 e ausente em x<0.5' e abandonada se f+ em x<0.5 cair fora de [p2,5;p97,5] da Binomial(n_x<0.5, 1/2) OU se f+ em x>=0.5 cair dentro de [p2,5;p97,5] da fracao sob permutacao global (fonte: tabelas da outbox)
- classe: pesquisa
- papel: agente-cientifico
- porque: T-266 (tabelas/out_perm.txt, linha DESC): f+ por faixa de x de largura 0.1 vale 0.4996-0.5004 nas faixas 0 a 4 e 0.5462-0.8996 nas faixas 5 a 9, uma quebra nitida em x=0.5 (|a_p|^2 = p) que a permutacao global nao localiza; localiza-la e pre-requisito para qualquer hipotese de mecanismo (guarda do defeito, T-249), que T-266 deixa so como hipotese

## Decisão de critico-T266-s1 em 2026-10-14

- **recusada** 1 (fracao de a_p positivos em funcao de x=|a_p|/(2 sqrt p) no psiE original, com faixas finas em torno de x=0.5): recusada por '--aceitar nenhuma'
