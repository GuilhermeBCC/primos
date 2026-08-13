---
id: OP-021
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: decisao de OP-017 (rota a), 12/ago
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-021 — as 11 tarefas de linhagem mandam escrever onde a rota (a) de OP-017 passou a proibir

## Oportunidade

As 11 tarefas de migracao de linhagem vivas (T-002..T-007, T-016..T-020) carregam, nas instrucoes, duas linhas que a decisao de OP-017 tornou falsas: "Saidas: documentos em research/linhagens/<prefixo>/ e linhas em research/migracao/propriedade.md" e "Ferramenta: preparar-linhagem.js --prefixo <PFX> --lista <jsonl>" — sem --destino. A rota (a) partiu a ferramenta em dois atos e proibiu ao executor escrever na superficie canonica. Um agente que siga a instrucao viola o proprio papel; um que siga o papel contradiz a instrucao e bloqueia. As duas saidas queimam rodada.

## Por que vale

A instrucao esta congelada no evento de criacao pelo hash instrucoes_sha256: reescrever tarefa.md faria a projecao divergir da cadeia em silencio, o que e pior que a instrucao errada porque nada verifica esse hash hoje. A saida limpa e cancelar e recriar — e recriar conserta tres coisas de uma vez: instrucao correta, classe migracao explicita (a cota hoje depende de palpite pelo titulo) e prioridade declarada.

## Custo estimado

Baixo e mecanico: 11 cancelamentos pelo caminho legitimo da maquina de estados (ate bloqueada, citando esta oportunidade, e dai a cancelada) e 11 criacoes com a instrucao dos dois atos. O criterio de morte que o diretor escreveu para as filhas de T-001 (tamanho do bundle acima de 1.000.000 bytes) vai preservado dentro das instrucoes.

## Busca de duplicata

OP-017 e a origem: ela achou o conflito de autoridade e foi encerrada quando a rota (a) foi implementada. Esta e o residuo que a implementacao criou e que OP-017 nao cobria — a instrucao das tarefas ja existentes. OP-016 trata do estouro de bundle de T-001, outro eixo.

## Decisão

**Encerrada em 2026-08-12.** As 11 tarefas foram canceladas pelo caminho da maquina de
estados (ate `bloqueada`, citando esta oportunidade, e dai a `cancelada`) e recriadas como
T-021..T-031 com a instrucao dos dois atos, `classe: migracao` explicita e prioridade
declarada. O criterio de morte que o diretor escreveu para as filhas de T-001 foi preservado.
