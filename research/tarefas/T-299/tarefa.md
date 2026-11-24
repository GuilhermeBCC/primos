---
id: T-299
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-299
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/p007-lei-parabolica-r3
classe: pesquisa
prioridade: 3
criterio_de_morte: Abandona se, montada a cadeia, algum passo ficar sem fonte (nem prova no repositorio revista por critico, nem teorema publicado lido no original), alem das caixas-pretas declaradas; ou se o enunciado que as pecas provam diferir do enunciado da forma fechada (normalizacao, faixa de theta ou de N). Vira rascunho de claim se a cadeia fechar.
criado_em: 2026-11-24T16:34:07.217Z
atualizado_em: 2026-11-24T18:33:05.071Z
---

# T-299 — Montar a prova completa da forma fechada C_inf (P-007) e o rascunho de claim para a barra (OP-981)

## Objetivo

Juntar numa unica demonstracao dedutiva a forma fechada C_inf(theta_1..theta_k) = (k-1)/2 - zeta(1/2)(Sum sqrt(theta_j) - 1) do ruido de Kummer de P-007, com o enunciado exato (qual quantidade, qual normalizacao, quais theta: racionais fixos em (0,1] com soma 1, k>=2, N tal que theta_j N inteiros), copiado de RES-T-288 secao 3-4 e da nota forma-fechada-ruido-2026-11-23.md. Pecas: Teorema A (passo i>=2, T-288), Proposicao B e a reducao do passo 1 a H1* (T-288 sec. 4), H1* por Sander, J. reine angew. Math. 430 (1992), Teorema 3 (RES-T-298 sec. 5, com as correcoes de RC-T-298: c=c(eps), (4+J)gamma+c<=1/6, borda sigma>1-4Delta por monotonia). Entregar na outbox: (1) prova.md no formato de research/evidencias/_templates/prova.md, cada passo com fonte (arquivo e secao do repositorio, ou teorema publicado com marcador de profundidade de leitura AGENTS 2.11); (2) evidencia.md rascunho no schema research/schemas/evidencia.schema.md para um claim novo, propondo tipo_enunciado, estado_epistemico, rigor e modo_sustentacao com justificativa contra research/taxonomia/, originalidade nao_avaliada; (3) a lista exata de dependencias externas tomadas como caixa-preta (Sander Lemas 1-8 via Karatsuba [8]; o que mais houver); (4) creditos: eta(1/2) a Sarkozy 1985 (via Sander, Mathematika 39), H1* a Sander, autoria da forma a Guilherme Farias Lima.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar a barra'. Origem: OP-981. Nao refazer derivacoes ja aceitas (T-288, T-290..T-296, T-291, T-298): citar. Escrever cada passo de modo que um leitor confira sem abrir outro arquivo alem das fontes citadas; marcar qualquer passo que nao tenha fonte como LACUNA. Se a constante for qualitativa (delta nao efetivo), dizer. Nao declarar originalidade nem 'inedito'. Nao escrever em research/evidencias/, dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS: o rascunho fica na outbox e quem cria o claim e o revisor-integrador, se a barra (AGENTS 2.5) for cumprida. Se nao existir rito para criar claim nativo (nao migrado do legado) em research/evidencias/brain/ e research/migracao/propriedade.md, registrar isso como achado em propostas.md em vez de inventar o rito.
