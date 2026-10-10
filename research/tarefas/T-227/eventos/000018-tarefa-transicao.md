---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-10T13:57:46.993Z
atualizado_em: 2026-10-10T13:57:46.993Z
id: 898ade00-934e-4937-a703-e78ae8e49a90
evento_id: 898ade00-934e-4937-a703-e78ae8e49a90
tarefa_id: T-227
sequencia: 18
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-10T13:57:46.993Z
hash_anterior: af3b2b8b9c7de4b98ba98948acc09bb3f544024f79ef0eb703dfbe9d9021386a
hash: e8941088e1a5c80572de60942953dd4665aa9f6c04b5d1f34187dbf4be1de266
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (RC-T-227-r2 B1, menor, aberto): research/tarefas/T-227/outbox/nota-datada.md l.54 afirma 'nenhum deles dá 0,43' e l.89 (entrada de historico do §1) repete 'nenhum 0,43'; o original escreve 0,43 com duas casas e o par B=71 da 0.4325, que arredonda a 0,43 - refutado por node research/tarefas/T-227/outbox/codigo/verifica-t227.js, secao D, linha 'draft:67 n=20 B=71 K_crit=173 razao K_crit/n^2=0.4325' (saida reexecutada pelo integrador, identica a tabelas/verifica-t227.txt). O integrador nao conserta o texto que integra (revisor-integrador §7/§11), por isso devolve em vez de aplicar com edicao. Sugestao nao vinculante (do proprio RC-T-227-r2): 'nenhum deles da 0,43 com quatro casas; o mais proximo e B = 71 (0,4325)', ou cortar a frase; ajustar a l.89 de forma coerente. Nada mais bloqueia: RC-T-227 resolvida, script com 0 falhas. Pendencias para a proxima conformidade: OP-885 e OP-877 encerram-se so na aceitacao.
ator: integrador-T227-s1
outbox_sha256: 9c6debb169d4ebea6a8410bcb0426f117a66806c6a66e08f311a6a89c91742f0
outbox_markdown_sha256: como-regenerar.md=f1151740b89b1e4614dae4e4680e32d8ff64f230eaf80154955b86290f90655e;nota-datada.md=29e0ee7c4bf3fb2cbdf368e78474d3d358ce5d554c730876a228b01f74725842;propostas.md=56f81e94cb26caf0d4eec3e367d23ab82cd55258dd12e6915288f7c2020e5d05;resultado.md=7d053aad77fb7e939222da4d96646fe583f577211bb5aded98f45dea96b0f696
outbox_codigo_sha256: verifica-t227.js=9902738f972f50d4288ae91043446e97d00f70bce900688588b6af1a16d108fa
---

# Evento 000018 — tarefa.transicao

## Motivo

return_for_formal_fix (RC-T-227-r2 B1, menor, aberto): research/tarefas/T-227/outbox/nota-datada.md l.54 afirma 'nenhum deles dá 0,43' e l.89 (entrada de historico do §1) repete 'nenhum 0,43'; o original escreve 0,43 com duas casas e o par B=71 da 0.4325, que arredonda a 0,43 - refutado por node research/tarefas/T-227/outbox/codigo/verifica-t227.js, secao D, linha 'draft:67 n=20 B=71 K_crit=173 razao K_crit/n^2=0.4325' (saida reexecutada pelo integrador, identica a tabelas/verifica-t227.txt). O integrador nao conserta o texto que integra (revisor-integrador §7/§11), por isso devolve em vez de aplicar com edicao. Sugestao nao vinculante (do proprio RC-T-227-r2): 'nenhum deles da 0,43 com quatro casas; o mais proximo e B = 71 (0,4325)', ou cortar a frase; ajustar a l.89 de forma coerente. Nada mais bloqueia: RC-T-227 resolvida, script com 0 falhas. Pendencias para a proxima conformidade: OP-885 e OP-877 encerram-se so na aceitacao.
