---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-13T15:40:21.949Z
atualizado_em: 2026-10-13T15:40:21.949Z
id: 44f79e57-39ce-4186-91db-9acd5e0472a2
evento_id: 44f79e57-39ce-4186-91db-9acd5e0472a2
tarefa_id: T-241
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-13T15:40:21.949Z
hash_anterior: 8d6a446685490eeeee1b18526ac7bbbec4bc078fe140b50cec2341aa8ca3f3ea
hash: 034057971f51cda92f7af3286cabb94723d39fba828e4a7dec107269949a35e8
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (RC-T-241, achados 1 e 2 maiores, nao rebaixados; defeito na outbox/nota-datada.md). (1) l.97 do bloco LaTeX (e l.67-69 da Leitura, l.139 do texto dos PSQ: 'o modelo do Experimento 10 (8 threads, booleanas one-hot, phi_2 = 0) e o de solver_bs_multi.py'): a formulacao nao vem de Bacias §14. Refuta: grep -c -E 'thread|one-hot|phi_2|phi2|ortools|OR-Tools' sobre bundle/arquivos/fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md -> 0 (Experimento 10 = l.594); a formulacao esta em bundle/arquivos/artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex l.271 ('Experiment 9', mesmo experimento, 8 threads/1060 Boolean/one-hot). solver_bs_multi.py mira B=101..109 com 300 s: ligacao por semelhanca de formulacao, nao de uso. Dizer isso no LaTeX (l.97-98) e nos PSQ (l.139). (2) l.94-98 do bloco LaTeX: frases de identidade ('1200 s is timeout_sec...', '4 h is ... the model of') com rotulo de inferencia so em l.99-101; falta a explicacao rival H1' (legenda tomou o 1200 s do orquestrador para um K=258 que veio da corrida de 4 h; RESUMO da Frente C l.24 diz 4 h). Marcar 'inferred' nas duas atribuicoes e citar H1' numa linha. Menores (3,4): dizer que a ausencia de log vale para a historia inteira do git (git log --all --name-only, achado 3 do RC) e que Experimento 10 (Bacias) = Experiment 9 (Frente G). Sugestoes nao vinculantes; medir de novo. Alerta de serializacao: T-244 aplica no mesmo draft/PSQ; ao reentregar nao fixar digest babf8bb551a4 nem linhas 73/74 sem reconferir. OP-904/OP-905 permanecem abertas.
ator: integrador-T241-s1
outbox_sha256: cdcb734a247bd0f97cc2d726bee631ae61ba96949f859658559b04d5b1b33151
outbox_markdown_sha256: como-regenerar.md=89d900c5320080a51b5db2d1b63013105ed852c16df0875f8415f475e572f381;nota-datada.md=1fcc762b196b39bf1224c03694b999073a4447f7ed8073c2ab28ce0967f59e43;propostas.md=fe47032f5ef8c87f4d41ef26f7a41a5a1e99c2e508f4592183298e6cc30cdca4;resultado.md=f9cb76349f42262c818823dbe6d3265da3ddc757246f6eaf542d65989cf396dd
outbox_codigo_sha256: verifica-t241.js=31a7dd5ea013ffff3ad19ea4d6e5c6d8d59402554d83dcee238a0785c2cd9078
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (RC-T-241, achados 1 e 2 maiores, nao rebaixados; defeito na outbox/nota-datada.md). (1) l.97 do bloco LaTeX (e l.67-69 da Leitura, l.139 do texto dos PSQ: 'o modelo do Experimento 10 (8 threads, booleanas one-hot, phi_2 = 0) e o de solver_bs_multi.py'): a formulacao nao vem de Bacias §14. Refuta: grep -c -E 'thread|one-hot|phi_2|phi2|ortools|OR-Tools' sobre bundle/arquivos/fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md -> 0 (Experimento 10 = l.594); a formulacao esta em bundle/arquivos/artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex l.271 ('Experiment 9', mesmo experimento, 8 threads/1060 Boolean/one-hot). solver_bs_multi.py mira B=101..109 com 300 s: ligacao por semelhanca de formulacao, nao de uso. Dizer isso no LaTeX (l.97-98) e nos PSQ (l.139). (2) l.94-98 do bloco LaTeX: frases de identidade ('1200 s is timeout_sec...', '4 h is ... the model of') com rotulo de inferencia so em l.99-101; falta a explicacao rival H1' (legenda tomou o 1200 s do orquestrador para um K=258 que veio da corrida de 4 h; RESUMO da Frente C l.24 diz 4 h). Marcar 'inferred' nas duas atribuicoes e citar H1' numa linha. Menores (3,4): dizer que a ausencia de log vale para a historia inteira do git (git log --all --name-only, achado 3 do RC) e que Experimento 10 (Bacias) = Experiment 9 (Frente G). Sugestoes nao vinculantes; medir de novo. Alerta de serializacao: T-244 aplica no mesmo draft/PSQ; ao reentregar nao fixar digest babf8bb551a4 nem linhas 73/74 sem reconferir. OP-904/OP-905 permanecem abertas.
