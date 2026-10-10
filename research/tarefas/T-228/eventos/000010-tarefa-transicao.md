---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-10T13:53:30.114Z
atualizado_em: 2026-10-10T13:53:30.114Z
id: 4cf7ab99-39d1-4259-bf1f-e9e8b426833b
evento_id: 4cf7ab99-39d1-4259-bf1f-e9e8b426833b
tarefa_id: T-228
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-10T13:53:30.114Z
hash_anterior: 71d9c7897a30d34afc9712159a8e989352c4bde91b5d8278745b4c014aafc70c
hash: f9b3be24111aa05471d322ea737deff4d6407c1873b26aaaab5cd343a4193fe8
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (integrador-T228-s1): defeito de contrato na outbox. (1) research/tarefas/T-228/outbox/resultado.md l.269-285 (bloco LaTeX de A4, sha256 do resultado 794690a8...): falta o conteudo obrigatorio de bundle/instrucoes.md §4(i) (sha256 4e7d3801..., l.100-102) - enunciado verbatim do excerto congelado de 003a com linha e marcador [LIDO - excerto ...] (AGENTS.md §2.11, marcador junto da afirmacao). Comando: sed -n 269,285p outbox/resultado.md | grep -c -E 'LIDO|excerpt|has no zero' -> 0; controle positivo no mesmo bloco grep -c -E 'Theorem~1.1' -> 1. Mesmo achado RC-T-228 (4). Aplicar o bloco como esta publicaria em artigos/05.../en/main.tex referencia a fonte externa sem profundidade; o integrador nao conserta o que integra (revisor-integrador.md §11). (2) No mesmo reenvio, por serem retoque de texto antes da aplicacao e nao reexecucao, tratar RC-T-228 (2) - nucleo comum l.~148-160 e bloco A4 nao dizem que o Lean nao foi compilado/verificado pelo projeto nem que o catalogo nao declara sorry_count (resultado §2 l.~95 diz, as notas nao) - e RC-T-228 (3) - nota A5 (§4.3) atribui a 003 a ponte para Vinogradov-Korobov; 003a l.93 fala de Hecke L-functions, a ponte VK e leitura do projeto e deve ser marcada como tal. Sugestao NAO vinculante (o executor mede antes): no LaTeX, citar ''has no zero in $\Re s > 7/8$.'' (003a excerpt, l.102; excerpt read: \S1--\S2) e acrescentar ''the Lean was not compiled or checked by this project''. Nada mais reprovou: proveniencia (verif-bundle 64/64), trechos 36/0, criterio de morte, lugares A2-A5 e relacao A1 conformes; parecer RC-T-228 menor, de outro ator. OP-878 permanece em_tarefa.
ator: integrador-T228-s1
outbox_sha256: ec4fb07bab7fae57fd9e6845a3bd680b8e0a375faccd4060f1ec6ae78db763ad
outbox_markdown_sha256: propostas.md=0f7366393fe2eaafb0f8a63fe4026eb477e0d576d6dfbfdbbf14f55e01b680c3;resultado.md=794690a8525922ddb6d98aa1ba0bc8d937d6ddc0c7506562129b781a123d0b54
outbox_codigo_sha256: conferir-oam.js=512845787ad2ebe2b71618b288770e2c4ce7b10b217eaca3c0cf78af7ac6af47;verif-bundle.js=bee0e9104e9fe02b736239953b2961864a8e0a708279ce51df5c7d73793f3a80;verifica-trechos.js=08a5f1ff4b16af86104895a8211f176e2b9f44e007f3304ed4e7992265fd9d84
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (integrador-T228-s1): defeito de contrato na outbox. (1) research/tarefas/T-228/outbox/resultado.md l.269-285 (bloco LaTeX de A4, sha256 do resultado 794690a8...): falta o conteudo obrigatorio de bundle/instrucoes.md §4(i) (sha256 4e7d3801..., l.100-102) - enunciado verbatim do excerto congelado de 003a com linha e marcador [LIDO - excerto ...] (AGENTS.md §2.11, marcador junto da afirmacao). Comando: sed -n 269,285p outbox/resultado.md | grep -c -E 'LIDO|excerpt|has no zero' -> 0; controle positivo no mesmo bloco grep -c -E 'Theorem~1.1' -> 1. Mesmo achado RC-T-228 (4). Aplicar o bloco como esta publicaria em artigos/05.../en/main.tex referencia a fonte externa sem profundidade; o integrador nao conserta o que integra (revisor-integrador.md §11). (2) No mesmo reenvio, por serem retoque de texto antes da aplicacao e nao reexecucao, tratar RC-T-228 (2) - nucleo comum l.~148-160 e bloco A4 nao dizem que o Lean nao foi compilado/verificado pelo projeto nem que o catalogo nao declara sorry_count (resultado §2 l.~95 diz, as notas nao) - e RC-T-228 (3) - nota A5 (§4.3) atribui a 003 a ponte para Vinogradov-Korobov; 003a l.93 fala de Hecke L-functions, a ponte VK e leitura do projeto e deve ser marcada como tal. Sugestao NAO vinculante (o executor mede antes): no LaTeX, citar ''has no zero in $\Re s > 7/8$.'' (003a excerpt, l.102; excerpt read: \S1--\S2) e acrescentar ''the Lean was not compiled or checked by this project''. Nada mais reprovou: proveniencia (verif-bundle 64/64), trechos 36/0, criterio de morte, lugares A2-A5 e relacao A1 conformes; parecer RC-T-228 menor, de outro ator. OP-878 permanece em_tarefa.
