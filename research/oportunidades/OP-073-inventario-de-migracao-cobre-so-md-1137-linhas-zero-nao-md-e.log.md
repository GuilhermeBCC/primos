---
id: research.historico.oportunidades-op-073-inventario-de-migracao-cobre-so-md-1137-linhas-zero-nao-md-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-073-inventario-de-migracao-cobre-so-md-1137-linhas-zero-nao-md-e.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-073-inventario-de-migracao-cobre-so-md-1137-linhas-zero-nao-md-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-036 | criacao | achado em T-036: inventario de migracao cobre so .md: 1137 linhas, zero nao-.md, e o script que gera as constantes C_3..C_6 do documento migrado fica sem rota de migracao | 3003187133d8 |
| 2 | 2026-08-15 | revisor-critico | manual | correcao | corpo preenchido por agente-2 apos o esqueleto: oportunidade, por que vale, custo, criterio de morte (varredura de artefatos nao-.md citados por documento migrar=sim; morre se zero em todo o corpus) e busca de duplicata refeita contra os quatro documentos que citam inventario-bruto (OP-050, OP-048, OP-016) e contra OP-008 | fab41a1f1855 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 2d57c5bb76a6 |
| 4 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | A medicao atual confirmou 1218 linhas em 20 inventarios, todas .md, e o caso concreto permanece material: script_ruido_k_central.py nao existe em fontes-legadas nem no bundle T-036. Como o acervo completo ja foi excluido, foi adotada a politica (b) prevista pela OP: cada linha migrar=sim pode declarar lastro_nao_markdown com caminho historico, estado e funcao; preparar-linhagem.js transcreve a lista e, quando ela falta, escreve explicitamente 'nao aferido', nunca 'inexistente'. GRC-01 registra o script como nao_preservado e o inventario guarda sua funcao sobre C_3..C_6. Regressao OP-073 passou. | 2e67ed7c4fd5 |
