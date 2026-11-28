---
id: RC-T-312
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-312
ator: sub-orq-b
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-11-28T19:33:24-03:00
atualizado_em: 2026-11-28T19:33:24-03:00
---

# RC-T-312 — T-312 sobrevive: filtro de nome de papel e nominal (acento, sub-critico) e 28 ancoras lido como nenhuma ancora tocada

## Contrato e execução

Prometido: `linhagensDaTarefa` conta o rótulo completo (DEC-014), sem tocar ANCORAS, ANCORAS_SHA256 nem `linhagemDe`. Medido por mim: `node research/ferramentas/catraca-normativa.js` dá PASSOU com 29 âncoras; `npm test` dá tests 569, pass 561, fail 0, skipped 8; `node --test research/testes/linhagem-rotulo.test.js research/testes/catraca-normativa.test.js` dá tests 24, pass 24, fail 0. O teste novo contra `catraca-normativa.js` de `57ee5eca` (sem `rotuloDe`, copiado para o scratchpad) dá (a) e (c) falhando e (b) passando: (b) guarda não regressão, como a entrega admite. `catraca-normativa.js quorum --id T-312` dá 1 linhagem (só o executor) antes deste parecer.

## Achados

1. **menor** — o filtro de nome de papel é nominal. Rodei `linhagensDaTarefa` (script `edge.js` no scratchpad): `Crítico` (acento) conta como linhagem (`crítico`), `sub-critico` e `sub-diretor` contam; maiúscula e espaço nas pontas são tratados (`Diretor`, `  integrador  ` caem em nomeDePapel). Não é bloqueante: o orquestrador já pode inventar `sub-orq-x` livremente, que é o que DEC-014 autoriza, então o filtro nunca foi a barreira; a barreira é independência de contexto, que nenhum código confere (DEC-014 e resultado §4 dizem isso). Menor conserto: aplicar o mesmo `normalize("NFD")` de `linhagemDe` em `rotuloDe` e documentar que `sub-<papel>` conta.
2. **menor** — critério de morte "28 âncoras". A catraca hoje dá 29. `git diff 57ee5eca 8c5c1460 -- research/ferramentas/catraca-normativa.js` mostra que a âncora nova `agents-2.0-nao-dispensa`, ANCORAS_MINIMAS 29, o novo ANCORAS_SHA256 e o `.normalize("NFD")` em `linhagemDe` vieram de outra sessão no mesmo commit de autocommit; os hunks de T-312 são só `rotuloDe`, os três usos em `linhagensDaTarefa` e comentários. Julgo que "28" deve ser lido como "T-312 não alterou ANCORAS nem ANCORAS_SHA256", porque a intenção do critério era impedir que o conserto de contagem afrouxasse guarda; ele não pretende congelar a contagem contra edição alheia. Registre isso na conformidade, para o critério literal não virar falso alarme.
3. **observação (não gravada)** — `linhagemDe` agora normaliza acento (outra sessão) e a âncora T-176 ainda passa; `linhagemDe` já não decide quórum, então a divergência entre ele e `rotuloDe` é a causa do achado 1.

## Explicação rival

Rival: os ajustes em T-196 e T-177 teriam afrouxado a asserção. Lendo `git diff 57ee5eca HEAD -- research/testes/catraca-normativa.test.js research/testes/operacao.test.js`: `linhagens.length === 1` e `QUORUM_N3_INSUFICIENTE` seguem iguais; só trocaram os atores (`agente-a|b|c` por `sub-orq-a`, `critico`, `integrador`, `diretor`). Os testes continuam exercendo a recusa por 1 linhagem. Perdeu-se a cobertura ponta a ponta de que `agente-a|b|c` colapsam, mas é o que DEC-014 reverte. Rival excluído.

## O que não caiu

Texto de FLUXO.md §1 e §14 bate com o código (rótulo completo, trim e minúsculas, papel exato não conta) e com DEC-014. A frase de erro em tarefas.js deixou de ser falsa e não é âncora. Nenhuma âncora aponta FLUXO.md. Teste novo reprova a versão anterior. Suíte sem falha.

## Oportunidades

Teste para `Crítico`, `sub-critico`: não é condição de parecer; fica como sugestão ao planejador.
