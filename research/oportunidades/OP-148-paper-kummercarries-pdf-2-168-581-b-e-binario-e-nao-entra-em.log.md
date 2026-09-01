---
id: research.historico.oportunidades-op-148-paper-kummercarries-pdf-2-168-581-b-e-binario-e-nao-entra-em
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-148-paper-kummercarries-pdf-2-168-581-b-e-binario-e-nao-entra-em.md
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# Histórico — OP-148-paper-kummercarries-pdf-2-168-581-b-e-binario-e-nao-entra-em.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-17 | sistema | T-054 | criacao | achado em T-054: paper_kummercarries.pdf (2.168.581 B) e binario e nao entra em bundle, entao a unica superficie publicada para fora do projeto nunca foi conferida contra o .tex que a gera | 1f7ee2aa4111 |
| 2 | 2026-08-17 | revisor-critico | T-054 | extensao | corpo preenchido por agente-3 (revisor-critico) no mesmo ato do parecer RC-T-054: oportunidade, por que vale, custo estimado, criterio de morte e busca de duplicata | f1cf698ec571 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 338b3c4de116 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Passa nas seis perguntas, defeito de ferramenta com conserto nomeado; fila de tarefas no teto (22/12). | 029b301d7154 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Aplicado o conserto barato do custo estimado: extraido texto de paper_kummercarries.pdf via pdftotext -layout -enc UTF-8 e gravado em artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf.txt (UTF-8, comando de regeneracao documentado no cabecalho) -- agora conferivel por montar-contexto.js e qualquer bundle futuro, ao contrario do PDF binario. Criterio de morte satisfeito com achado positivo: o texto extraido contem 'lim Omega(2n/n)/pi(n) = 2 ln 2 ~ 1.386294' (Teorema 8, eq. 36), batendo com a linha 395 de paper_kummercarries.tex; nenhuma ocorrencia de '3/2' ou '1.5' no texto extraido -- o PDF publicado NAO esta desatualizado em relacao ao valor corrigido em T-054. Nao generalizei a extracao para os demais PDFs do repositorio (fora do escopo desta oportunidade, que e especifica a este arquivo). | 3aca66679508 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 048eb14757af |
