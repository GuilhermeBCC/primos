---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-04T04:17:43.736Z
atualizado_em: 2026-10-04T04:17:43.736Z
id: b519c395-50ed-4f2a-9c3c-fb85bad2ed98
evento_id: b519c395-50ed-4f2a-9c3c-fb85bad2ed98
tarefa_id: T-213
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-04T04:17:43.736Z
hash_anterior: 4b3be5de5c3d14086c9e0bb5a0c6eb8bae92444dbd841f0bcc0e60a8ca647cb8
hash: 290cc27a722fc5ac505a1c3f7c1871b4aff1ea4b93ee9f5cd74e0e1f7fd71dc1
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Fase 4 medida em p<=10^7 com oraculo ligado: ./divap_escala.exe 10000000 100000 terminou em 2683 s de parede (invólucro PowerShell; binario imprime 2682.9 s; CPU/parede 0,974; exit 0), 0,186 do teto de 4 h; mu_oraculo -0.00074188, oraculo chamado em 56116 de 664579, DETRENDED errou 5, FAST 56112 (tabelas/saida_10e7_oraculo.txt). Criterio 4: sha256 dos dois fontes iguais. Criterio 3: diff contra saida_10e7.txt so na linha 3 (ORA_MAX, nomeada pelo fonte), no bloco da Fase 4 e em tempo total. Criterio 2: escala em 10^6 reproduz todas as linhas do controle e acrescenta duas de cabecalho — nao disparou SOB A LEITURA PRE-REGISTRADA NA MONTAGEM (nota 3), disparado pela leitura literal; ressalva em resultado.md secao 3 e oportunidade proposta em propostas.md; divap.exe congelado reproduz o controle exceto tempo total. Estado de execucao: passou, R1
ator: agente-3
---

# Evento 000007 — tarefa.transicao

## Motivo

Fase 4 medida em p<=10^7 com oraculo ligado: ./divap_escala.exe 10000000 100000 terminou em 2683 s de parede (invólucro PowerShell; binario imprime 2682.9 s; CPU/parede 0,974; exit 0), 0,186 do teto de 4 h; mu_oraculo -0.00074188, oraculo chamado em 56116 de 664579, DETRENDED errou 5, FAST 56112 (tabelas/saida_10e7_oraculo.txt). Criterio 4: sha256 dos dois fontes iguais. Criterio 3: diff contra saida_10e7.txt so na linha 3 (ORA_MAX, nomeada pelo fonte), no bloco da Fase 4 e em tempo total. Criterio 2: escala em 10^6 reproduz todas as linhas do controle e acrescenta duas de cabecalho — nao disparou SOB A LEITURA PRE-REGISTRADA NA MONTAGEM (nota 3), disparado pela leitura literal; ressalva em resultado.md secao 3 e oportunidade proposta em propostas.md; divap.exe congelado reproduz o controle exceto tempo total. Estado de execucao: passou, R1
