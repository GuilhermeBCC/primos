---
id: research.historico.oportunidades-op-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Histórico — OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-14 | sistema | revisao do sistema de papeis, 2026-08-14 | criacao | achado em revisao do sistema de papeis, 2026-08-14: recriacao de tarefa zera o relogio de parada e o gargalo criada cresce sem disparar fila-parada | 7a1f5ef25761 |
| 2 | 2026-08-14 | arquiteto | revisao do sistema de papeis, 2026-08-14 | extensao | o esqueleto gerado pela ferramenta exige corpo preenchido antes da triagem; preenchidos defeito, ganho, custo, criterio de morte e busca de duplicata com a evidencia da revisao de papeis | bbfb401324ef |
| 3 | 2026-08-15 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-047; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 9330657c287a |
| 4 | 2026-08-16 | arquiteto | medicao ao registrar OP-105/T-052 | extensao | evidencia nova na mesma linha (protocolo 7): contexto_pronto acumula junto de criada (3 tarefas, 10,3-16,3h, T-050 p0 entre elas) e despertar serve ordem executavel a 4/4 atores, logo a selecao nao e a causa | edc9b0904c4d |
| 5 | 2026-09-01 | sistema | oportunidades.js encerrar | reclassificacao | OP-055 absorvida pela causa-raiz posterior OP-223/OP-224/OP-225 e pelas entregas T-072/T-073: retrospectiva.js separa tarefa viva parada de espera historica por estado, preserva intervalos fechados entre recriacoes e emite gargalo-espera-recente por gatilho proprio. A regressao de vazao confirma as duas populacoes e a serie historica | afdc23e217f8 |
