---
id: T-301
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-301
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/p007-lei-parabolica-r3
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se errata ou citacao posterior invalidar ou restringir o Teorema 3 de Sander na faixa usada (J=1, P=sqrt(N), x>=theta0 N), ou se a reproducao numerica em 2 escalas e 3 configuracoes contradisser a forma fechada alem do termo de correcao N^(-1/6) explicito; vira rascunho R3 se os dois passarem e as correcoes entrarem.
criado_em: 2026-11-26T23:39:12.015Z
atualizado_em: 2026-11-26T23:53:46.348Z
---

# T-301 — Levar a cadeia da forma fechada C_inf (T-299) de R2 a R3 para o rito de claim nativo (OP-981)

## Objetivo

Fechar o que separa o rascunho de claim de T-299 (R2) de R3 pela letra de research/governanca/papeis/revisor-integrador.md par. 5 (R3 exige reproducao: 2+ escalas, ou 3+ configuracoes, ou metodo alternativo independente, ou 5+ pontos de dados) e de research/governanca/protocolos/claim-nativo.md par. 6 e 8. Itens: (1) REPRODUCAO: reexecutar a verificacao numerica do limite C(N) -> (k-1)/2 - zeta(1/2)(Sum sqrt(theta_j) - 1) em pelo menos 2 escalas de N e pelo menos 3 configuracoes de theta (incluindo ao menos uma fora da amostra usada para achar a forma, como 2/5 e 3/7, e um k>=3), com o script de T-288 ou um novo, saida salva, controles e ground truth, declarando que numerica nao substitui a prova e o que ela mede (convergencia lenta, termo N^(-1/6)); dizer qual criterio do par. 5 fica cumprido e por que. Se houver segunda rota independente de H1* (cadeia LWY + prova propria, T-290, T-293..T-296), dizer se ela conta como metodo alternativo independente e o que nela ainda esta aberto, sem inflar. (2) LACUNA L1 de T-299: procurar errata, corrigenda ou retratacao de Sander, J. reine angew. Math. 430 (1992) Teorema 3, e citacoes posteriores que o usem ou corrijam; declarar motor, denominador e controle positivo para a ausencia (AGENTS 2.10, 2.11). (3) CORRECOES vinculantes de RC-T-299: expoente N^(1/2-c/64), nao c/32; nao escrever 'tres atores independentes'; tipo_enunciado coerente com research/taxonomia/enunciados.md; coluna P1 tautologica fora ou trocada por teste real de Legendre. (4) Entregar prova.md e evidencia.md novos (rascunho do dossie C-113) com rigor proposto e a justificativa de R3, ou a declaracao de por que nao atinge R3.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-26: 'Sim, levar a R3'. Origem: OP-981; antecedentes T-288, T-298, T-299, T-300 (rito instalado). Citar, nao refazer, o que ja foi aceito. Nao inflar rigor: se a numerica so cobrir uma escala ou a segunda rota tiver lacuna, dizer R2 e parar. Credito: eta(1/2) a Sarkozy 1985 (via Sander, Mathematika 39), H1* a Sander (Crelle 430); a forma e hipotese do Guilherme Farias Lima. Originalidade nao_avaliada. Nao escrever em research/evidencias/, fontes-externas/, fontes-legadas/, README, OBJETIVOS; o dossie e criado pelo revisor-integrador pelo rito claim-nativo.md se a barra passar. Nunca grep com -i e -F juntos; sem git commit; contas longas em background.
