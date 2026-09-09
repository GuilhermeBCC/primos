---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-09T01:15:36.286Z
atualizado_em: 2026-09-09T01:15:36.286Z
id: d44665f9-889d-4f3f-b586-57f172415bad
evento_id: d44665f9-889d-4f3f-b586-57f172415bad
tarefa_id: T-100
sequencia: 20
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-09T01:15:36.286Z
hash_anterior: 73beebe600d9ad9cd5e9e2c16106c40bb94e08f24c9d6724c9b32eb695b04d68
hash: 1e47fa5438487238fa02e8a850f168c6ad5998bd983daf9c9d5e94a6d15d0aca
estado_anterior: reivindicada
estado_destino: executando
motivo: Bundle conferido antes de tocar em dado: 49 fontes congeladas, 0 referencias nao resolvidas, contexto.md sha256 LF 6134aad0bb3d3e52... Portoes de reconferencia PASSARAM contra as fontes congeladas, nao contra o repositorio: achado 5 medido em escala-13-3.csv (modo redundante tem n=3 nos 7 valores de W; modo ipc tem n=1 nos 4 -- o cabecalho generalizava n=3 sobre pontos com n=1); achado 6 medido nos TRES CSV da entrega (as unicas linhas modo=serial sao 11,4 com 1730,727 s e as duas de 17,3 com 53,683 e 65,524 s; para 13,3 nao existe nenhuma, e a celula 1,458 e a mediana exata de [1,482; 1,424; 1,458] de redundante_w1_13_3); achado 4 medido por grep no bundle congelado (os tres nomes .cpp dao UMA ocorrencia fora deste arquivo e do proprio parecer, em RES-T-065 l.609 -- era l.577 em 26/ago, +32 linhas exatas dos blocos aditivos de 2026-08-31, o que confirma de forma independente a deriva que a montagem examinou -- e ZERO em REGISTRY.md, onde grep -i de paralel/thread/openmp/nucleo tambem da zero); achado 3 medido lendo l.386-387 e a proposta 3 congelada, que afirmam os extremos contra a l.81.
ator: agente-1
---

# Evento 000020 — tarefa.transicao

## Motivo

Bundle conferido antes de tocar em dado: 49 fontes congeladas, 0 referencias nao resolvidas, contexto.md sha256 LF 6134aad0bb3d3e52... Portoes de reconferencia PASSARAM contra as fontes congeladas, nao contra o repositorio: achado 5 medido em escala-13-3.csv (modo redundante tem n=3 nos 7 valores de W; modo ipc tem n=1 nos 4 -- o cabecalho generalizava n=3 sobre pontos com n=1); achado 6 medido nos TRES CSV da entrega (as unicas linhas modo=serial sao 11,4 com 1730,727 s e as duas de 17,3 com 53,683 e 65,524 s; para 13,3 nao existe nenhuma, e a celula 1,458 e a mediana exata de [1,482; 1,424; 1,458] de redundante_w1_13_3); achado 4 medido por grep no bundle congelado (os tres nomes .cpp dao UMA ocorrencia fora deste arquivo e do proprio parecer, em RES-T-065 l.609 -- era l.577 em 26/ago, +32 linhas exatas dos blocos aditivos de 2026-08-31, o que confirma de forma independente a deriva que a montagem examinou -- e ZERO em REGISTRY.md, onde grep -i de paralel/thread/openmp/nucleo tambem da zero); achado 3 medido lendo l.386-387 e a proposta 3 congelada, que afirmam os extremos contra a l.81.
