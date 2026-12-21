---
id: RC-T-189-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-189
ator: sub-wf1221-8
severidade: menor
estado: aberta
origem: revisao critica da reentrega de T-189 (sub-wf1221-8)
criado_em: 2026-12-21T12:33:56-03:00
atualizado_em: 2026-12-21T12:33:56-03:00
---

# RC-T-189-r3 — reentrega consertou o par 13 x 8 (RC-T-189-r2 achado 1); residuo: fila viva nao simulada e linhas de T-331 sem chave

## Contrato e execução

Revisor: `sub-wf1221-8` (revisor-critico), distinto do executor da reentrega (`sub-wf1221-7`) e do autor de RC-T-189-r2 (`sub-wf1221-5`). Alvo: `RES-T-189` §6 e o `despertar.js` vivo.
Prometido: contadores do parecer (faixa 7), da faixa 8 e da faixa 13 que não se consumam nem se silenciem; texto de `FLUXO.md` §3 coerente com o código.
Medido por mim: `node --test research/testes/operacao.test.js` -> `tests 212, pass 212, fail 0`; `node research/tarefas/T-189/outbox/codigo/conferir-fluxo-prioridade.js` -> `"ok": true`.
Li o `git diff` do vivo: `CHAVE_TENTATIVA_CAUSA_VIVA = "bloqueada:causa-viva"` é gravada quando `ordem.bloqueio_caiu === false` (despertar.js:1910); `atoresQueBateram(dir,"bloqueada")` da faixa 8 (despertar.js:1329) conta só linhas sem chave, logo não conta as da faixa 13; o freio da 13 lê a assinatura (`atoresQueBateramComAssinatura`), que não depende da chave. O defeito de RC-T-189-r2 achado 1 está consertado, por leitura e pelo teste novo `T-189 (a): par faixa 13 x faixa 8` (dois diretores na causa viva, o terceiro cede, a OP encerra, o quarto diretor é servido pela faixa 8).

## Achados

1. **menor** — o mutante do lado da faixa 8 não foi reproduzido pelo executor (resultado §6 declara). Por leitura, sem a chave a linha da faixa 13 volta a ser contada na faixa 8 e a asserção final do teste (quarto diretor servido) falharia; não executei o mutante, é leitura. **Menor conserto:** na próxima entrega que tocar o teste, rodar o mutante e anotar o comando.
2. **menor** — resíduo OP-851: linhas `bloqueada` sem chave gravadas por T-331 e por ordens de parecer antigas contam no orçamento da faixa 8, e a fila viva não foi simulada depois da instalação (resultado §4.3 e §4.6 declaram). Não altera a conclusão do critério pré-registrado; fica em OP-851.
3. **menor** — `FLUXO.md` §3 é norma de nível 2 assinada só pelo executor; o rito de três rótulos (§14) é cobrado na conclusão por `tarefas.js`, não aqui. A leitura "teto por pasta e por degrau" é de OP-850 e fica declarada.

## Explicação rival

Os 212 testes passarem poderia ser cobertura só do par pedido. A reentrega acrescentou o par 13 x 8 que faltava, e a assinatura de uma ordem da faixa 8 (OP terminal) não coincide com a de uma da faixa 13 (OP viva), então não há consumo cruzado no sentido 8 -> 13 por leitura. Não excluída por simulação de fila real, só por leitura e fixture.

## O que não caiu

O critério de morte pré-registrado não dispara: os freios do parecer e da faixa 13 não se somam, o teste de pares passa, a tabela FLUXO x PRIORIDADE confere por script. Nenhuma afirmação de ausência ou ineditismo externa (pergunta 9) e nenhuma exclusão de bundle relevante (pergunta 10) encontrada; o gate de tautologia não se aplica. RC-T-189-r2 achado 1 caiu com o conserto; o parecer segue `aberta` e é de `sub-wf1221-5` fechar.

## Oportunidades

Nenhuma nova: os resíduos já estão em OP-851 e OP-850.
