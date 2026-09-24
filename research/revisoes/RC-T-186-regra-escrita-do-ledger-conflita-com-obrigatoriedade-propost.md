---
id: RC-T-186
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-186
ator: codex-ator-d
severidade: maior
estado: resolvida
origem: T-186, parecer de merito independente
criado_em: 2026-09-24T17:58:49-03:00
atualizado_em: 2026-09-24T18:11:14-03:00
---

# RC-T-186 — Regra escrita do ledger conflita com obrigatoriedade proposta

## Contrato e execução

T-186 pede que `propriedade.js` recuse linhas sem `origem_legada` e `hash_legado` em todas as fases, mantendo aprovadas as linhas reais. A entrega mede um patch em cópia isolada, não a instalação no arquivo vivo, e declara execução `passou`, rigor R3. `outbox/tabelas/ledger-real.json`, gerada por `outbox/codigo/medir-t186.js ledger`, registra zero issues no ledger congelado para os gates antigo e corrigido. `outbox/tabelas/fixtures.json`, gerada por `medir-t186.js fixtures`, registra que a ausência conjunta passa no antigo e reprova no corrigido nas quatro fases testadas. Lendo `outbox/resultado.md` §§2–4 e `outbox/tabelas/suite.txt`, as corridas em cópia isolada preservam o estado dos testes existentes e acrescentam um teste verde no tratamento final. Não reexecutei a cópia histórica; esta conferência é da fonte, saída salva e controles impressos.

A entrega declara expressamente que nada foi instalado e criou proposta para essa etapa, agora T-199 (`propor.js listar --task-dir research/tarefas/T-186` e `outbox/propostas.md`, decisão de agente-4). Portanto o resultado é validação do patch, ainda não mudança do gate vivo.

## Achados

### Achado 1 — a regra escrita do ledger não acompanha o gate (`maior`)

`rg -n 'Hash legado|Origem legada' research/tarefas/T-186/bundle/arquivos/research/migracao/propriedade.md` localiza na linha 712 a regra condicional: o hash usa SHA-256 **quando** a origem legada for informada. `rg -n 'nao ha escopo|nao achei conflito' research/tarefas/T-186/outbox/resultado.md` localiza em §6 a conclusão de que não há conflito nem escopo a decidir. Já `outbox/codigo/propriedade-corrigido.js` exige as duas colunas incondicionalmente em toda fase, como confirma `fixtures.json` para o caso sem ambas. Assim, os testes de código passam, mas a afirmação de ausência de conflito normativo é mais forte do que as fontes congeladas permitem. O menor conserto é declarar este limite no resultado e vincular a instalação T-199 à atualização da regra da tabela, com histórico; não é necessário alterar as contagens ou repetir o experimento. `OP-772` já encaminha esse conserto, e esta revisão não decide seu mérito por delegação.

O achado restringe a conclusão de prontidão para instalar; não refuta a medição do comportamento do patch em cópia isolada.

## Explicação rival

A explicação mais barata para a suite estável é que os testes existentes não observam issues adicionais nas fixtures, embora o validador as produza. A entrega testou isso com `outbox/codigo/sonda-fixtures-nucleo.js`: as saídas `sonda-nucleo-congelado.json` e `sonda-nucleo-corrigido.json` registram issues novas para TST-PROVA e C-999, e o gerador do teste corrigido preenche essas origens. Esse controle reduz a chance de um verde falso da suite. Ele não responde à divergência entre regra escrita e gate.

## O que não caiu

As linhas reais do ledger congelado aceitam o gate proposto sem nova issue (`medir-t186.js ledger` → `ledger-real.json`), e os casos sem colunas são recusados nas quatro fases enquanto controles com as duas são aceitos (`medir-t186.js fixtures` → `fixtures.json`). O caso legado ausente do ledger não foi confundido com uma linha em fase `legado`. A entrega limita a transferência por analogia e não promove claim. Lendo `bundle/prova-contexto.md` e `bundle/manifesto.md`, `test/run.js` foi referência não resolvida; a saída de suite é comparação pareada do mesmo runner na cópia isolada, e o texto do runner não parece necessário para o achado 1. `OP-771` registra a falha de montagem para essa omissão.

## Oportunidades

`OP-772` registra a divergência normativa para T-199; `OP-771` registra a referência não resolvida do bundle. Não criei duplicatas. A suite histórica vermelha descrita na proposta 3 teve decisão por agente-4; a corrida atual `node test/run.js` terminou com `fail 0`, sem refutar nem reescrever aquela medição datada.
