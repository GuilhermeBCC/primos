---
id: T-305
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-305
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre o item que so passar afrouxando a allowlist para caminho arbitrario, ou deixando de rodar E3.7/E3.8 no repositorio real; os outros itens seguem e o caido e registrado.
criado_em: 2026-11-27T18:22:36.708Z
atualizado_em: 2026-11-27T18:47:00.936Z
---

# T-305 — Montagem deriva a allowlist da outbox do contrato; testes T-174 E3 sem .git; celula() escapa barra antes do pipe (OP-1010, OP-1012, Z-107)

## Objetivo

Tres consertos de ferramenta do fluxo, cada um medido antes e com teste: (1) OP-1010: research/ferramentas/montar-contexto.js usa options.outbox || ['resultado.md'] (por volta da linha 981, segundo RC-T-301 A7); medir de onde a allowlist pode ser derivada sem afrouxar (contrato da tarefa, manifesto-montagem.md, ou declaracao explicita do executor) e fazer o padrao aceitar os entregaveis que o contrato nomeia (prova.md, evidencia.md, tabelas/, codigo/, propostas.md) sem liberar caminho arbitrario; teste com uma tarefa ficticia de claim e com uma de pesquisa simples; (2) OP-1012: T-174 E3.7 e E3.8 em research/testes/frente-cientifica.test.js chamam git show e falham em copia sem .git; fazer pular com motivo escrito (t.skip com mensagem) quando nao houver .git, sem deixar de rodar no repositorio real; provar nas duas situacoes; (3) Z-107: celula() em research/ferramentas/projetar-espinha.js escapa | sem escapar a barra invertida antes; escapar \ antes de |, e mudar o teste de contagem para um divisor que consome o par, com o ataque a\|b de RC-T-304-r2 achado 1. Ensaio em copia fora do repositorio (com .git clonado para o item 2 no caso real e sem .git para o caso copia).

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Antecedentes: RC-T-301 A7, RC-T-302, RC-T-304-r2. Nao tocar validar.js (nivel 3), AGENTS, README, MANIFESTO, OBJETIVOS, C-113. Se montar-contexto.js for nivel 3 pela catraca (research/ferramentas/catraca-normativa.js ARQUIVOS_N3), parar o item 1 e registrar; os outros seguem. Diffs na outbox; quem aplica e o revisor-integrador. Declarar a outbox completa na montagem. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; nao matar node alheio; contas longas em background.
