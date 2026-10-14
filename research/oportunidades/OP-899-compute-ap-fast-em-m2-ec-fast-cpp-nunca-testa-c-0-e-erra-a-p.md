---
id: OP-899
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: RC-T-235 achado 1
criado_em: 2026-10-11
atualizado_em: 2026-10-14
---

# OP-899 — compute_ap_fast em m2_ec_fast.cpp nunca testa -c[0] e erra a_p em cerca de 18% dos primos 1 mod 3 testados

## Oportunidade

Em compute_ap_fast (m2_ec_fast.cpp), a guarda que pula c[i]==-c[0] impede testar -c[0]; corrigi-la faz a_p coincidir com a contagem de pontos por forca bruta em 1605 de 1609 primos 1 mod 3 (13<=p<30000), contra 1319 antes.

## Por que vale


Medido em RC-T-235 (scratchpad critico-t235, t2.cpp e t3.cpp): original correto em 1319 de 1609; com a guarda corrigida, 1605. Alem disso a funcao fica sensivel a ordem de (s,t) devolvida por cornacchia.
<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

Morte: se, com a guarda corrigida, a_p nao subir de 1319 para ao menos 1600 acertos de 1609 contra forca bruta.

## Busca de duplicata

Nao buscado alem da fila padrao; registrado por critico, sem triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
