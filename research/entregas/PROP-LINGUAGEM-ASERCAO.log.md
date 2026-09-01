---
id: research.historico.entregas-prop-linguagem-asercao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/entregas/PROP-LINGUAGEM-ASERCAO.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — PROP-LINGUAGEM-ASERCAO.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | arquiteto | ordem direta do dono em 2026-08-31; ideia dele, medicoes de T-138 e T-139 | criacao | a proposta de linguagem de asercao existia so espalhada em tres entregas e numa conversa: os numeros em RES-T-139, o teste de viabilidade em T-138 e a fronteira com o harness em nenhum lugar escrito, o que ja tinha me feito errar a leitura do harness uma vez | f10e57932a86 |
| 2 | 2026-08-31 | arquiteto | avaliacao critica da proposta, 2026-08-31 | correcao | o numero da vitrine estava errado por um filtro p<29 que eu apliquei e nao declarei, e o erro escondia que tres linhas do CSV tem numerador zero e passam com qualquer denominador: a proposta recriava na propria saida a falha que ela existe para matar, um veredito com cara de conteudo que nao e conteudo | 55f92dbfe589 |
