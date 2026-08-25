---
id: research.historico.oportunidades-op-134-criar-imprime-lembrete-e-nao-regenera-a-projecao-a-fila-que-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-134-criar-imprime-lembrete-e-nao-regenera-a-projecao-a-fila-que-.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-134-criar-imprime-lembrete-e-nao-regenera-a-projecao-a-fila-que-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-044 (agente-2, revisor-critico), medido ao encaminhar as propostas do executor | criacao | achado em T-044 (agente-2, revisor-critico), medido ao encaminhar as propostas do executor: criar imprime lembrete e nao regenera a projecao: a fila que a triagem le estava 8 IDs atras do disco (OP-126..OP-133) | 30d0d480ae93 |
| 2 | 2026-08-16 | revisor-critico | T-044 (agente-2) | correcao | corpo preenchido no mesmo ato do registro: projecao em 125 contra 133 no disco, as 8 ausentes nomeadas, e o precedente de OP-017 no mesmo arquivo | fb5216835ac7 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | c9232f4b3d5f |
| 4 | 2026-08-25 | arquiteto | OP-134 | correcao | encerrada porque toda criacao agora regenera a fila pela mesma operacao do comando fila, com falha explicita e sem apagar o canonico | 70a6c1243c43 |
