---
id: T-195
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-195
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: migracao
prioridade: 3
criterio_de_morte: a tarefa falha se algum dos 7 terminar de novo `indecidivel` sem nomear a linha exata do fonte que faltou; e falha se, somados aos 6 localizados de RES-T-184 e aos 28 B, o total atingir 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar.
criado_em: 2026-09-23T19:13:32.336Z
atualizado_em: 2026-09-24T21:18:07.149Z
---

# T-195 — decidir os 7 indecidiveis de RES-T-184 lendo o fonte inteiro dos candidatos que o indice ja nomeou

## Objetivo

para C-016, C-018, C-021, C-045, C-063, C-107 e C-110, decidir `localizado` / `nao localizado` pela regra da secao 1.2 de RES-T-184, congelando no bundle o fonte INTEIRO (de `4dcad5c4`) dos blobs que a secao 5 de RES-T-184 nomeia para cada um (funcao_L_v2.cpp, cm_engine.cpp, verificacao_eisenstein.js, sato_tate.js, curvature_capstone.cpp, validacao_forte_rh.cpp, validador_massivo.cpp e os validadores RH vizinhos, exp13_padic.py e irmaos de orbit_structure, fatoracao_hecke_eisenstein.py, btt_cun_investigation.py, btt_r3_validation.py), e devolver a nova soma com os 28 B de RES-T-129.

## Instrucoes

Proposta pelo executor de T-184, confirmada por agente-1. Motivo declarado: RES-T-184 mediu 6 localizados, 7 indecidiveis e 1 nao localizado; o total estrito e 34, a UM de disparar o ramo 2 de T-129, e o teto e 41. Os 7 indecidiveis tem candidato nomeado; o que faltou foi o fonte inteiro (a faixa 2 do indice so mostra linhas com hit). E exatamente a pergunta que decide o ramo 2, e cabe num bundle: os 15 blobs nomeados acima somam 191.603 B pelos cabecalhos `· N B ·` do indice congelado de T-184 (somados por `node -e` sobre `bundle/arquivos/research/tarefas/T-184/fontes/indice-candidatos.txt` em 2026-09-23; a lista de validadores RH "vizinhos" nao entra nessa soma). CRITERIO DE MORTE: a tarefa falha se algum dos 7 terminar de novo `indecidivel` sem nomear a linha exata do fonte que faltou; e falha se, somados aos 6 localizados de RES-T-184 e aos 28 B, o total atingir 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
