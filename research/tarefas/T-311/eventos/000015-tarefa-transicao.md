---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-11-28T20:58:46.504Z
atualizado_em: 2026-11-28T20:58:46.504Z
id: bc0b2785-886b-47ac-a5ba-8fda712873c2
evento_id: bc0b2785-886b-47ac-a5ba-8fda712873c2
tarefa_id: T-311
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-11-28T20:58:46.504Z
hash_anterior: 51b8becadc6a8a6993734a769a256ca9bde440dc86071d3ebc654cb988944a42
hash: 6867028e75bb6466dfa81109037aa9e74c7b7641d2ce83c11ae1cfa5f9a83206
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Conformidade da reentrega: unico defeito formal e a contagem. research/governanca/DECISOES.md linha 160 (nota de 2026-11-28 em DEC-013 item 1) diz que as remocoes sao 27 (25 + 2) e nao 25; medido por mim: git diff --name-status 348f3182 HEAD -- research/governanca/ filtrando ^D e sem .log.md da 25, e git ls-files research/governanca sem .log.md lista 10 arquivos vivos (DECISOES, FLUXO, sete papeis, piloto), sem DEC-006 nem protocolos/oportunidades.md. Corrija a nota para 25 (os dois ja estao dentro dos 25 contados contra 348f3182, nao somam), medindo de novo com esse comando, e reescreva o trecho sem a soma 25 + 2; nao toque o texto do dono. Os demais itens conferem e nao precisam de conserto: catraca PASSOU 28 ancoras; npm test 566 testes, 558 pass, 0 fail, 8 skipped; link FUNCIONAMENTO.md nao existe e nada em research cita esse nome fora de pareceres e historico (ls e grep -rn FUNCIONAMENTO); excecao retroativa de agente-cientifico esta escrita em revisor-integrador.md linha 100 e FLUXO.md linha 300. A reconferencia dos tres atos fica comigo e a faco na conclusao: estados relidos agora (OP-681, OP-598, OP-694 em sem_desfecho; T-176 falhou por_criterio_de_morte sim; T-150 e T-179 canceladas pelo diretor), criterio difere conferido contra a secao Criterio de morte de cada OP; registro no historico delas depois da transicao terminal.
ator: integrador-T311-s1
outbox_sha256: e5efcfa40651d0df203be33a6391b06c4227ab004e8a44ebb08fa4885b5ddd4a
outbox_markdown_sha256: propostas.md=a275ba5869d9b4f4d84a2a5064cd60053cf43e63db4b32cf2ffd9dbdc1f5ddae;resultado.md=27a900b4b0b76e35bc65b11272b85564469cdeb3e29ebe4f264a5bd6bfa2b3d6
outbox_codigo_sha256: guarda-triar.js=718f1a167063181a84ed1fc5bbf4f84ccc320b8c974ddf70d4032c68e285dffd;medir-faixa.js=187c5ccee69ade77e2d720050d95b4018e2ba4a1d73479f2ed7546bb8bb2f582;medir-guarda.js=9ecd738c2ce167d574531e813686106931b42fba2684b028a7ffa6872a174474
---

# Evento 000015 — tarefa.transicao

## Motivo

Conformidade da reentrega: unico defeito formal e a contagem. research/governanca/DECISOES.md linha 160 (nota de 2026-11-28 em DEC-013 item 1) diz que as remocoes sao 27 (25 + 2) e nao 25; medido por mim: git diff --name-status 348f3182 HEAD -- research/governanca/ filtrando ^D e sem .log.md da 25, e git ls-files research/governanca sem .log.md lista 10 arquivos vivos (DECISOES, FLUXO, sete papeis, piloto), sem DEC-006 nem protocolos/oportunidades.md. Corrija a nota para 25 (os dois ja estao dentro dos 25 contados contra 348f3182, nao somam), medindo de novo com esse comando, e reescreva o trecho sem a soma 25 + 2; nao toque o texto do dono. Os demais itens conferem e nao precisam de conserto: catraca PASSOU 28 ancoras; npm test 566 testes, 558 pass, 0 fail, 8 skipped; link FUNCIONAMENTO.md nao existe e nada em research cita esse nome fora de pareceres e historico (ls e grep -rn FUNCIONAMENTO); excecao retroativa de agente-cientifico esta escrita em revisor-integrador.md linha 100 e FLUXO.md linha 300. A reconferencia dos tres atos fica comigo e a faco na conclusao: estados relidos agora (OP-681, OP-598, OP-694 em sem_desfecho; T-176 falhou por_criterio_de_morte sim; T-150 e T-179 canceladas pelo diretor), criterio difere conferido contra a secao Criterio de morte de cada OP; registro no historico delas depois da transicao terminal.
