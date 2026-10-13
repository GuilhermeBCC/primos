---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-13T15:44:35.036Z
atualizado_em: 2026-10-13T15:44:35.036Z
id: 361dbe4b-45ee-40bb-ba68-5ca9147b50e9
evento_id: 361dbe4b-45ee-40bb-ba68-5ca9147b50e9
tarefa_id: T-241
sequencia: 16
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-13T15:44:35.036Z
hash_anterior: 985ca602cd9153f514f39a426823aca8311028a0f9b9ae44f2fcb7066a4bb615
hash: 54c1ca7e00dc67c4d475934730f43d35faa0d9e3b84c777b68ee3a718e3654b2
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (conformidade, FONTES-E-ESCRITA §7.2; defeito na outbox/nota-datada.md; mérito do RC-T-241 não julgado). Afirmação que falhou: nota-datada.md l.37 diz que a nota do draft é 'comentário LaTeX % (invisível no PDF; FONTES-E-ESCRITA.md §7.2)' e o bloco das l.92-112 é todo de linhas '%' com marcadores '% --- dated note T-241 / OP-904 (2026-10-12) ... ---' e '% --- end of dated note ---'. A norma diz o contrário: bundle/arquivos/research/governanca/FONTES-E-ESCRITA.md@d0dd0b50...(vivo idêntico, sha256 d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c):l.83-90, §7.2 'O que se escreve: nota datada VISIVEL. Um bloco que compila e aparece no documento, marcado no próprio texto como nota datada interna (data, tarefa e OP de origem, com a ressalva de que não é texto do autor), delimitado por duas linhas-marcador: em .tex % --- nota datada T-NNN / OP-NNN (data) --- e % --- fim da nota datada T-NNN ---'. Comando: grep -n -E 'VISIVEL|compila e aparece|fim da nota datada' research/governanca/FONTES-E-ESCRITA.md -> l.83-87; precedente conforme pós-§7: artigos/05_riemann_geometric_constraint/en/main.tex l.101-117 (T-228, bloco \noindent\emph{Dated note ...} visível, marcadores '% --- nota datada T-228 / OP-878 ...' e '% --- fim da nota datada T-228 ---'). O bloco de T-232 no draft (comentário) é anterior a §7 (T-237) e não é precedente. Conserto exigido: (a) bloco LaTeX visível que compila (\noindent\emph{Dated note (2026-10-12; T-241, from OP-904).} com a ressalva de que é nota interna e não texto do autor; sem pacote novo, texto escapado para LaTeX) com os dois marcadores exatos da §7.2; (b) corrigir l.37 e a entrada 2 do histórico (descrever nota visível, PDF .pdf do draft, se existir, fica defasado: §7.4 manda dizer isso na entrada de histórico); (c) manter o conteúdo/inferências já aprovadas no mérito. Sugestão não vinculante: reaproveitar o texto atual dos comentários como corpo da nota. Os PSQ (markdown, regime de overlay) não mudam. Alerta de serialização: T-244 aplica nos mesmos arquivos; âncora por conteúdo, digest recalculado no ato. OP-904/OP-905 permanecem abertas.
ator: integrador-T241-s2
outbox_sha256: 1e0a0f082d6fa6f1383a2646832e47a16dccb64358e6518c41d9989cb7cf6626
outbox_markdown_sha256: como-regenerar.md=89d900c5320080a51b5db2d1b63013105ed852c16df0875f8415f475e572f381;nota-datada.md=11e8ae1da25454126cb0a27a480071cfead0165ffe268e7b03e578b908f7ded5;propostas.md=fe47032f5ef8c87f4d41ef26f7a41a5a1e99c2e508f4592183298e6cc30cdca4;resultado.md=507903765e60b43ce95c30ad5aef25fc72a5086bc84831aa76adc867c1778e4e
outbox_codigo_sha256: verifica-t241.js=31a7dd5ea013ffff3ad19ea4d6e5c6d8d59402554d83dcee238a0785c2cd9078
---

# Evento 000016 — tarefa.transicao

## Motivo

return_for_formal_fix (conformidade, FONTES-E-ESCRITA §7.2; defeito na outbox/nota-datada.md; mérito do RC-T-241 não julgado). Afirmação que falhou: nota-datada.md l.37 diz que a nota do draft é 'comentário LaTeX % (invisível no PDF; FONTES-E-ESCRITA.md §7.2)' e o bloco das l.92-112 é todo de linhas '%' com marcadores '% --- dated note T-241 / OP-904 (2026-10-12) ... ---' e '% --- end of dated note ---'. A norma diz o contrário: bundle/arquivos/research/governanca/FONTES-E-ESCRITA.md@d0dd0b50...(vivo idêntico, sha256 d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c):l.83-90, §7.2 'O que se escreve: nota datada VISIVEL. Um bloco que compila e aparece no documento, marcado no próprio texto como nota datada interna (data, tarefa e OP de origem, com a ressalva de que não é texto do autor), delimitado por duas linhas-marcador: em .tex % --- nota datada T-NNN / OP-NNN (data) --- e % --- fim da nota datada T-NNN ---'. Comando: grep -n -E 'VISIVEL|compila e aparece|fim da nota datada' research/governanca/FONTES-E-ESCRITA.md -> l.83-87; precedente conforme pós-§7: artigos/05_riemann_geometric_constraint/en/main.tex l.101-117 (T-228, bloco \noindent\emph{Dated note ...} visível, marcadores '% --- nota datada T-228 / OP-878 ...' e '% --- fim da nota datada T-228 ---'). O bloco de T-232 no draft (comentário) é anterior a §7 (T-237) e não é precedente. Conserto exigido: (a) bloco LaTeX visível que compila (\noindent\emph{Dated note (2026-10-12; T-241, from OP-904).} com a ressalva de que é nota interna e não texto do autor; sem pacote novo, texto escapado para LaTeX) com os dois marcadores exatos da §7.2; (b) corrigir l.37 e a entrada 2 do histórico (descrever nota visível, PDF .pdf do draft, se existir, fica defasado: §7.4 manda dizer isso na entrada de histórico); (c) manter o conteúdo/inferências já aprovadas no mérito. Sugestão não vinculante: reaproveitar o texto atual dos comentários como corpo da nota. Os PSQ (markdown, regime de overlay) não mudam. Alerta de serialização: T-244 aplica nos mesmos arquivos; âncora por conteúdo, digest recalculado no ato. OP-904/OP-905 permanecem abertas.
