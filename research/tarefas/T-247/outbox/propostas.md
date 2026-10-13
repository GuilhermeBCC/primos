---
id: PROP-T-247
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
decidido_por: critico-T247-s1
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

### tarefa: nota de errata nos dois documentos que consomem a_p de funcao com 290 erros em 1609 (efeito nos numeros publicados nao medido; errata condicionada a medicao) (psiE e logdetrend_v2)
- decidido_por: critico-T247-s1
- objetivo: propor a quem decide, sem retratar claim, uma nota datada em resultados_m2_ec_2026-05-16.md (linhas S1/psi_E/S3) e em resultados_m2_ec_logdetrend_v2_2026-05-17.md dizendo que o produtor tem compute_ap com 290 erros em 1609 primos p=1 mod 3, 13<=p<30000 (T-247/outbox/tabelas/saida-medicao-psiE.txt e saida-medicao-ldv2.txt)
- morte: a tarefa falha se a re-execucao de psiE a 10^8 com a_p corrigido (compute_ap_fast_v2 de T-239) mantiver S1, psi_E e S3 dentro de 1% dos publicados (o defeito nao move os numeros dos documentos); duas escalas (10^6 e 10^7) antes de pivotar
- classe: pesquisa
- papel: agente-cientifico
- porque: T-247 mediu 1319 de 1609 em psiE e em logdetrend_v2 (identicos primo a primo ao m2_ec_fast.cpp); o efeito nos numeros publicados a 10^8 e 10^9 nao foi medido

## Decisão de critico-T247-s1 em 2026-10-13

- **criada** `T-248` — nota de errata nos dois documentos que consomem a_p de funcao com 290 erros em 1609 (efeito nos numeros publicados nao medido; errata condicionada a medicao) (psiE e logdetrend_v2)
