---
id: T-191
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-191
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado.
criado_em: 2026-09-17T19:50:13.616Z
atualizado_em: 2026-10-06T16:50:43.179Z
---

# T-191 — instalar RE_B2 num instrumento vivo do vinculo OP-para-tarefa

## Objetivo

criar `research/ferramentas/vinculo-oportunidade-tarefa.js` (nome sugerido, o revisor decide) exportando a funcao de carimbo tolerante a grifo (`RE_B2`, ja medida em `RES-T-172` secao 2 com alcance 41 de 41 e zero falsos positivos sobre o acervo de 2026-09-17), para que `research/ferramentas/retrospectiva.js` (secao "Nao aplicado", `medirNaoAplicado`) e o futuro `--migrar` do roteiro de `RES-T-170` secao 8 (passo 4) leiam o MESMO codigo, em vez de cada consumidor reimplementar a regex. `research/evidencias/ oportunidade-em-tarefa-sem-desfecho.js` fica como esta — e evidencia datada, e `RES-T-170` secao 12.2 (mesmo ator) ja decidiu, por escrito, nao edita-lo por ser "escrito para medir o mundo ANTES do conserto".

## Instrucoes

Proposta pelo executor de T-172, confirmada por agente-3. Motivo declarado: sem um lugar vivo para `RE_B2`, cada nova tarefa que precisar do vinculo OP-tarefa (o `--migrar` do passo 4 de `RES-T-170` secao 8, por exemplo) tem de descobrir de novo que a regex de producao (`oportunidade-em-tarefa-sem-desfecho.js`) fica congelada por decisao e reimplementar a tolerancia a grifo, ou copia-la de um outbox de tarefa concluida — o que `medir-orfas-v2.js` (T-167) e este proprio script ja fazem, e e exatamente a duplicacao que um modulo compartilhado evita. CRITERIO DE MORTE: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
