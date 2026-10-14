---
id: PROP-T-257
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T257-s1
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

### tarefa: v3 contra forca bruta em primos amostrados de 4e5 a 1e9
- decidido_por: critico-T257-s1
- objetivo: compute_ap_fast_v3 (formula sextica relatada de memoria, calibrada em p<=1000) devolve o a_p da contagem de pontos O(p) em 2000 primos p=1 mod 3 amostrados com seed declarada em [4e5, 1e9].
- morte: qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados (tabelas da outbox); com isso o desempate de T-257 deixa de ter sustentacao fora de p<=4e5 e a clausula de aceitacao "valor de v3 deve estar entre os sobreviventes de v2" passa a ser a unica guarda.
- classe: pesquisa
- papel: agente-cientifico
- porque: T-257 validou o sucessor por forca bruta so ate 4e5 (16891 primos; fonte: tabelas/teste_4e5_sucessor.txt l.5) e por mu a 1e8; o desempate por v3 so atua nas abstencoes de v2 (p=13 e p=181 ate 1e8), logo a faixa onde v3 e exercido e minuscula, e a confianca em v3 em escala vem de uma formula nao relida.

### tarefa: sucessor de m2_ec_logdetrend.cpp com o mesmo conserto
- decidido_por: critico-T257-s1
- objetivo: m2_ec_logdetrend (copia recuperada por T-211, com a mesma guarda -c[0]) trocando cornacchia e compute_ap_fast pelos sucessores de T-257 reproduz a_p da forca bruta em todo p=1 mod 3, 13<=p<=4e5, e o seu mu_linear a 1e8 coincide com o do v2 de T-245 (out_logd_v2_8) a 1e-8.
- morte: qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8.
- classe: pesquisa
- papel: agente-cientifico
- porque: T-239 §6 classificou m2_ec_logdetrend.cpp como produtor afetado pela mesma guarda; T-257 resolveu so m2_ec_fast.cpp (OP-899), e o resultado de logdetrend publicado (mu_linear=0.12652340) segue sem sucessor.

## Decisão de critico-T257-s1 em 2026-10-14

- **criada** `T-260` — v3 contra forca bruta em primos amostrados de 4e5 a 1e9
- **criada** `T-261` — sucessor de m2_ec_logdetrend.cpp com o mesmo conserto
