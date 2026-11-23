---
id: T-288
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-288
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/p007-lei-parabolica-r3
classe: pesquisa
prioridade: 5
criterio_de_morte: Morre se a medicao em escala maior se afastar sistematicamente da previsao corrigida (limite mais parcelas i>=3), se o passo 1 for falso, ou se a constante ja estiver publicada (vira citacao).
criado_em: 2026-11-23T19:18:08.499Z
atualizado_em: 2026-11-23T19:39:43.173Z
---

# T-288 — Forma fechada do ruido de Kummer: C_inf = (k-1)/2 - zeta(1/2)(soma sqrt(theta_j) - 1) (OP-981)

## Objetivo

Levar pela barra a hipotese de OP-981: para proporcoes racionais fixas theta_j (soma 1), (1/sqrt N) * soma_{p<=sqrt N} v_p(N!/prod (theta_j N)!) ln p -> (k-1)/2 - zeta(1/2)(soma_j sqrt(theta_j) - 1). Entregar: (1) o passo 2 (parcelas i=2, via teorema dos numeros primos e Mellin) escrito com constantes; (2) decisao sobre o passo 1 (media (k-1)/2 da parcela i=1, que pede equidistribuicao de N/p modulo m sobre primos em [sqrt N/L, sqrt N]) por prova, por literatura lida no corpo, ou declarado como hipotese explicita da qual o resultado fica condicional; (3) busca de precedencia mais funda que a da nota (com marcador de profundidade, AGENTS 2.11); (4) reconferencia numerica independente, incluindo a previsao corrigida (limite + parcelas i>=3) em casos novos; (5) texto de proposta para o lab e, se cabivel, nota datada em C-091 e no lab generalizacao-ruido-central, com lugar exato de aplicacao.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, levar'. Origem: OP-981. Entradas: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md (derivacao, testes, revisao exploratoria), experimentos/forma-fechada-ruido.js e forma-fechada-ruido-correcao.js com saidas, research/evidencias/brain/C-091/evidencia.md, o lab generalizacao-ruido-central. Nao reaproveitar os numeros da nota sem reexecutar. Resultado condicional e aceitavel desde que a condicao seja enunciada. Se a constante ja estiver publicada, o resultado vira citacao (criterio de morte de OP-981). Toda referencia externa com marcador de profundidade; ausencia de precedencia exige corpo lido. Proibido grep com -i e -F juntos. NAO escrever em fontes-legadas/ nem em dossie: quem aplica e o revisor-integrador.
