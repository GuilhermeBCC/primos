---
id: research.historico.oportunidades-op-246-formula-c5-frobenius-md-169-publica-uma-grafia-de-c4-p-p-que
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-246-formula-c5-frobenius-md-169-publica-uma-grafia-de-c4-p-p-que.md
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# Histórico — OP-246-formula-c5-frobenius-md-169-publica-uma-grafia-de-c4-p-p-que.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150) | criacao | achado em T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150): FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4(P_p) que reproduz 0 de 11 contagens por forca bruta e devolve nao-inteiro em 10 delas | e38ca1be8708 |
| 2 | 2026-08-20 | arquiteto | manual | correcao | corpo preenchido pelo revisor-critico agente-2 na mesma rodada da criacao (T-075): oportunidade, por que vale, custo, criterio de morte e busca de duplicata | b54ed7794405 |
| 3 | 2026-08-24 | planejador | OP-352 | consolidacao | a medicao ampliada de T-095 e a reproducao independente de RC-T-095 foram incorporadas aqui para preservar uma unica oportunidade canonica sobre a grafia errada da linha 169 | 26a4fc3976d8 |
| 4 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 85c468f5d2b2 |
| 5 | 2026-08-31 | planejador | OP-246, triagem em 2026-08-31 | reclassificacao | triagem: fonte errada so em bundle congelado, fonte certa aguarda promocao (AGENTS 2.5) | 832acb75edd9 |
| 6 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: FORMULA_C5_FROBENIUS.md (linha 169, a grafia errada de c4(P_p)) saiu com legacy/ (commit 329f324e, 2026-08-26) e nao esta em fontes-legadas/; a grafia errada p(p-1)/384 nao vive em nenhum texto vivo, e a grafia correta ja esta em research/evidencias/brain/C-074/evidencia.md. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E 'FORMULA_C5_FROBENIUS' devolve 0 (controle: o mesmo comando com preprint_paley_clique_ramsey\.tex devolve 2); git grep -E 'p\(p ?- ?1\)/384' -- . ':!research/tarefas' ':!research/oportunidades' ':!research/revisoes' ':!research/avaliacoes' ':!research/projecoes' devolve 0 linhas (controle: a mesma regex sobre research/oportunidades/OP-246-* devolve 1 arquivo). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-246). | f28e83826d03 |
