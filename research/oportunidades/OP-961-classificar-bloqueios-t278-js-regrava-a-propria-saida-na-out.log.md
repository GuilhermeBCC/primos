---
id: research.historico.oportunidades-op-961-classificar-bloqueios-t278-js-regrava-a-propria-saida-na-out
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-961-classificar-bloqueios-t278-js-regrava-a-propria-saida-na-out.md
criado_em: 2026-10-28
atualizado_em: 2026-10-28
---

# Histórico — OP-961-classificar-bloqueios-t278-js-regrava-a-propria-saida-na-out.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-28 | sistema | integracao de T-278 (integrador-T278-s1): rerun do critico regravou outbox/tabelas/resumo_t278.json com 3788/3496 eventos; critico restaurou 3787/3495 por sed; sha256 atual f1190562...2308 confere com resultado.md sec.5 (comando sha256sum). Script grava por padrao em outbox/tabelas (linhas 83-84, grep writeFileSync); reproducao sem --saida-dir sobrescreve; saida cresce com cada transicao nova no repositorio, entao o sha declarado so reproduz sobre o snapshot da execucao. Edicao de artefato do executor por critico e ato fora do papel; merito nao decidido aqui. | criacao | achado em integracao de T-278 (integrador-T278-s1): rerun do critico regravou outbox/tabelas/resumo_t278.json com 3788/3496 eventos; critico restaurou 3787/3495 por sed; sha256 atual f1190562...2308 confere com resultado.md sec.5 (comando sha256sum). Script grava por padrao em outbox/tabelas (linhas 83-84, grep writeFileSync); reproducao sem --saida-dir sobrescreve; saida cresce com cada transicao nova no repositorio, entao o sha declarado so reproduz sobre o snapshot da execucao. Edicao de artefato do executor por critico e ato fora do papel; merito nao decidido aqui.: classificar_bloqueios_t278.js regrava a propria saida na outbox ao ser reproduzido e a saida depende do repositorio vivo (+1 evento); revisao editou artefato do executor para restaurar sha256 | 5e1317f1f52f |
| 2 | 2026-10-28 | revisor-integrador | manual | correcao | corpo preenchido pelo integrador-T278-s1 (placeholders do criar): oportunidade, valor, custo, criterio de morte, duplicata | 212308f89699 |
