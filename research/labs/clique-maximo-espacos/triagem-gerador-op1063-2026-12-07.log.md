---
id: research.historico.labs-clique-maximo-espacos-triagem-gerador-op1063-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — triagem-gerador-op1063-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | pedido do Guilherme em chat, 2026-12-07 | criacao | Triagem da OP-1063 pedida pelo Guilherme ('segue com OP-1063'): ciclo único de período 10466, viés de densidade em n >= 100, regeneração de 22 scripts com mulberry32 em 3 sementes, teste de posto (efeito sistemático só em G(n,p) com n >= 100), conclusões citadas conferidas. Rascunho: classifica.js não rodado, notas nos relatórios e revisão pendentes. | 715fb261553c |
| 2 | 2026-12-08 | arquiteto | revisão adversarial (subagente revisor crítico, 2026-12-08): núcleo sobreviveu, nada bloqueante | correcao | Revisão: frase de p=0,9 era falsa (efeito some em p>=0,9, acompanha densidade); teste de posto passa a dar t por linha e por script e exclui teto-limiar (n>=146: t 5,5 linha, 4,0 script; 100-145 fraco); cobertura da troca com fonte (confere-troca.js, resto 0) e forma >>>0 declarada fora (5 scripts, classes 0/B); classifica.js rodado (70: 23 A, 37 B, 10 0); 70 x 71 explicado; X24 adversarial n=40 não se mantém em 2 de 3; X10 com número da rodada oficial; aglomerados-log na §3.3 | bb974938102e |
