---
id: research.historico.oportunidades-op-397-verificacao-mecanica-publicada-dentro-da-propria-secao-que-c
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-397-verificacao-mecanica-publicada-dentro-da-propria-secao-que-c.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-397-verificacao-mecanica-publicada-dentro-da-propria-secao-que-c.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-080 rodada 2 §13, parecer de merito de agente-3 | criacao | achado em T-080 rodada 2 §13, parecer de merito de agente-3: verificacao mecanica publicada dentro da propria secao que cita o comando e a string procurada nunca reproduz no artefato entregue: a §13 de T-080 declara 'nenhuma linha, exit=1' e contra-controle 0, e o blob entregue devolve 2 linhas com exit=0 e contra-controle 3, porque o grep foi rodado antes de a §13 ser anexada | 33bae264409f |
| 2 | 2026-08-25 | revisor-critico | agente-3, parecer RC-T-080-r2 de T-080 em 2026-08-25 | correcao | corpo preenchido pelo autor do achado, como o proprio ato de criacao instrui ('preencha o corpo do documento antes de a fila ser triada'): secoes Oportunidade, Por que vale, Custo estimado, Criterio de morte e Busca de duplicata | c2a0a084c812 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | bc605b4db8b6 |
| 4 | 2026-09-01 | planejador | OP-397, triagem em 2026-09-01 | reclassificacao | bloqueada: mesmo motivo de OP-396, conserto e outbox viva de T-080 fora do alcance de edicao direta | 2c3004abdd7d |
| 5 | 2026-10-08 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-080/outbox/resultado.md — agente-5: comandos publicados como rodados sobre o arquivo final, reexecutados verbatim de research/tarefas/T-080: secao 13 (awk corte \| grep -n -E 'os três documentos da cadeia\|Nenhum dos.{0,10}três enuncia') -> nenhuma linha, exit=1; contra-controle grep -c 'Nenhum dos' = 0; controles do corte 1/0/1 — igual ao declarado; secao 15: receita de OP-797 = 0 (final) e 4 (congelada), verificar-ponte-por-proposicao.js 7/2 e 7/5 — igual ao declarado; asserção de verificacao mantida, nao apagada; artefato produzido por agente-4 (rodada 3, conserto da secao 13) e agente-6 (rodada 4) | da3c1b40eadd |
