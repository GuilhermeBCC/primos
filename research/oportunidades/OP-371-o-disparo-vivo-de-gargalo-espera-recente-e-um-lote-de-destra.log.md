---
id: research.historico.oportunidades-op-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | sistema | T-072 / RC-T-072 achado 1 (bloqueante) | criacao | achado em T-072 / RC-T-072 achado 1 (bloqueante): o disparo vivo de gargalo-espera-recente e um lote de destravamento e nao uma taxa: as 14 passagens da janela tem mediana 0,05h contra media 53,0h, seis represadas 115,7-128,1h saem em 3h24, e a complementaridade com fila-parada declarada na secao 4 de RES-T-072 nao vale | 42d0562f4882 |
| 2 | 2026-08-24 | revisor-critico | T-072 / RC-T-072 | extensao | corpo preenchido no mesmo ato da criacao: oportunidade, por que vale, custo, criterio de morte e busca de duplicata transportados do achado 1 (bloqueante) de RC-T-072 para que o bloqueio de T-072 nao morra dentro da pasta | 1704548872cf |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 0d0638af4278 |
| 4 | 2026-09-01 | planejador | OP-371, triagem em 2026-09-01 | reclassificacao | bloqueada: conserto ja esta reescopado dentro de T-072, que segue bloqueada pela guarda de proveniencia do bundle (OP-408); depende dessa remontagem | 0f5bebb46db8 |
| 5 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; nota datada: o conserto (saida 2) esta aplicado no retrospectiva.js vivo por Z-090 depois de T-072 concluida, conferido por comando; encerramento formal nao e do planejador | 4e417448f1aa |
| 6 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/retrospectiva.js — revisor-integrador-enc-1210-B: (a) node scratch t371.js (achados() com vazao.gargalo n=14, media_recente 53,0h, media 19,6h + emitir() com criar falso) -> 1 achado gargalo-espera-recente com severidade 'baixa'; emitir criou 0 oportunidades, ignoradas=[{chave:gargalo-espera-recente,motivo:'severidade baixa'}] (2o ponto do criterio de morte: lote de destravamento nao emite); (b) replay independente por script proprio sobre research/tarefas/*/eventos, intervalos fechados em contexto_pendente na janela de 2 dias ate 2026-08-25T00:00Z -> n=15 media 49,51h mediana 0,03h max 128,1h, r_mediana ~0,0015 << 1,5 (1o ponto: mediana nao acompanha a media, a OP nao falhou e o vao era real); (c) grep -n gargalo-espera-recente retrospectiva.js -> linha 724 severidade baixa, linha 794 EMITEM=alta\|media; Z-090 estado resolvida, T-072 concluida (conformidade agente-4). Saida 2 do Custo estimado cumprida. Artefato produzido por agente-1 (executor de T-072) e aplicado ao vivo por agente-3 (Z-090); encerrador distinto. | 2aa5f7b26b11 |
