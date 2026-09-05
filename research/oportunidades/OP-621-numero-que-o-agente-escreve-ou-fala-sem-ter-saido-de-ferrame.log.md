---
id: research.historico.oportunidades-op-621-numero-que-o-agente-escreve-ou-fala-sem-ter-saido-de-ferrame
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-621-numero-que-o-agente-escreve-ou-fala-sem-ter-saido-de-ferrame.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-621-numero-que-o-agente-escreve-ou-fala-sem-ter-saido-de-ferrame.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | sessao 2026-09-05/06 (OP-620 encerrada): o corpo de OP-620 saiu com 3 numeros repassados do texto do usuario e 1 contado a olho errado; nada no harness conferiu | criacao | achado em sessao 2026-09-05/06 (OP-620 encerrada): o corpo de OP-620 saiu com 3 numeros repassados do texto do usuario e 1 contado a olho errado; nada no harness conferiu: numero que o agente escreve ou fala sem ter saido de ferramenta na mesma sessao nao e barrado por nada: gancho PostToolUse e Stop que confere Write, Edit, heredoc e texto final contra o transcript | 8f64a997c902 |
| 2 | 2026-09-05 | sistema | sessao 2026-09-05 | correcao | corpo preenchido com medicao (gancho rodado sobre o transcript da sessao 5d469e7d e varredura das 18 sessoes locais); origem corrigida para 2026-09-05 | 523a92ba4262 |
| 3 | 2026-09-05 | sistema | oportunidades.js encerrar | reclassificacao | Derrubada por revisao adversarial no mesmo dia, por comando: (1) o predicado continua presenca-por-token, so com piscina maior — os 9 'presentes' de OP-620 sao todos inteiros ate 22, coincidencia; (2) 'acusa exatamente os quatro' e falso: a revisao de OP-620 contestou pelo menos 7 numeros, o gancho pegou 4, e so porque OP-620 os escreveu sem crase — em crase (estilo da casa) o gancho stripava codigo inline e acusava 0; (3) a afirmacao sobre a sessao 51628ed8 e falsa: o tokenizador engolia linha de CSV como um numero; 30 dos 41 'ausentes' de MED-C093 estao em saida de ferramenta daquela sessao, e a fonte regeneravel existe (research/evidencias/omega-central-binomial.c); (4) dos casos historicos OP-517/OP-553/OP-599/T-152 o gancho pega no maximo 1 numero de OP-517; (5) FUNCIONAMENTO.md:200 fala do agendador do autocommit, nao dos agentes; e as rodadas agendadas rodam com cwd C:/Users/guilh (transcripts em ~/.claude/projects/C--Users-guilh/), entao gancho no .claude/ deste projeto nao as alcanca. O gancho fica como ferramenta pessoal local, fora do repositorio, com tokenizador de CSV, numero em crase e filtro de prosa consertados; instancia 'numero repassado de relato do usuario' vai como evidencia nova para OP-501 (protocolo s7). | d6d3e5cc7ed6 |
