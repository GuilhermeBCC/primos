---
id: research.historico.oportunidades-op-832-bundle-de-t-215-congelou-sem-as-7-fontes-de-t-212-resultado-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-832-bundle-de-t-215-congelou-sem-as-7-fontes-de-t-212-resultado-.md
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# Histórico — OP-832-bundle-de-t-215-congelou-sem-as-7-fontes-de-t-212-resultado-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-05 | sistema | T-215 (bundle/prova-contexto.md, Referencias nao resolvidas, 7 linhas) | criacao | achado em T-215 (bundle/prova-contexto.md, Referencias nao resolvidas, 7 linhas): bundle de T-215 congelou sem as 7 fontes de T-212 (resultado, propostas, modelo.js, contagem.js, grade.js, contagem_saida.txt, grade_pre_registrada.json) porque a montagem nao declarou origem_estado=falhou; montar-contexto.js build devolveu bundle com 7 referencias nao resolvidas e contexto_pronto aceitou, entao T-215 precisa voltar a contexto_pendente e ser remontada | 04438b361e3f |
| 2 | 2026-10-05 | agente-cientifico | T-215 | extensao | corpo preenchido por quem detectou (planejador-g1 como agente-cientifico de T-215): medicao das 7 fontes ausentes por sha256sum -c e leitura das linhas 205 e 465-479 de montar-contexto.js | 8e40f076c0b4 |
| 3 | 2026-12-20 | agente-cientifico | T-215 | extensao | remontagem de T-215 por sub-wf1210-16 (contexto_pronto, bundle:f1c57713): com origem_estado=falhou nas 7 linhas as fontes entram (find em bundle/arquivos acha as 7). Evidencia nova do lado da ferramenta: uma linha de Arquivos com coluna extra (6 colunas em vez de 5) foi descartada em silencio por build, sem Referencia nao resolvida nem erro (build anterior no mesmo dia congelou so RES-T-082 de 8 linhas manuais). OP-832 segue aberta para o conserto da ferramenta | 8e40f076c0b4 |
