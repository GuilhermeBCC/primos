---
id: OP-291
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-061
papel_alvo: revisor-critico
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-291 — propor.js confirmar manda encaminhar toda proposta tipo oportunidade por 'oportunidades.js criar', mas propostas.md nao tem campo classe e oportunidades.js recusa --tipo defeito sem --classe: os 3 comandos 'prontos' de defeito de T-061 nao rodam, e a classe acaba escolhida pelo revisor que admite, nao por quem mediu

## Oportunidade

`propor.js confirmar` grava, para toda proposta de tipo `oportunidade`, o motivo "encaminhar por `oportunidades.js criar`" (`propor.js:149`), mas `oportunidades.js criar` recusa `--tipo defeito` sem `--classe`, e `propostas.md` nao tem campo `classe`: os comandos "prontos" que o executor escreve nao rodam.

## Por que vale

Medido em `T-061`: dos 5 comandos prontos de `outbox/propostas.md`, os 3 de tipo `defeito` falharam com `--classe obrigatoria em tipo defeito`, e a classe acabou escolhida pelo revisor que admitiu (`agente-2`: `passivo-cientifico`, `passivo-cientifico`, `residuo-de-conserto`) e nao por quem mediu o defeito. A classe e um dos campos pelos quais a fila e triada, e esta sendo atribuida por quem tem menos contexto sobre o achado. Nao fazer mantem a classificacao decidida no degrau errado.

## Custo estimado

Baixo. Ou `propostas.md` ganha campo `classe` que `propor.js` transporte para o motivo de `L149`, ou `oportunidades.js criar` aceita `nao-classificada` como padrao em `--tipo defeito` — valor que a propria ferramenta ja lista.

## Critério de morte

Escrever uma proposta de tipo `oportunidade` sobre um defeito em `propostas.md` sem campo `classe`, rodar `propor.js confirmar` e depois o comando que ele imprime; morre se o comando rodar sem erro (a lacuna nao existe), ou se `propostas.md` ja aceitar campo `classe` que chegue ao comando impresso.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. `OP-150` mede que `propor.js confirmar` carimba `recusada` em toda proposta de tipo `oportunidade` mesmo aceita — e o carimbo, nao o comando que ele imprime. Vizinha, e na mesma linha `propor.js:149`, mas outra medicao.

## Decisão

Encerrada em 2026-08-25. O template de `propostas.md` passou a declarar `- classe:` nas
oportunidades e a marcar o campo como obrigatório para defeito. `confirmar` transporta
`--tipo` e `--classe` para o comando de encaminhamento; se o defeito não declara classe, a
decisão registra a ausência em vez de deixar o revisor inventar o valor. A regressão
`OP-291: classe do defeito viaja da proposta ao comando de encaminhamento` passou pelo
comando `node --test --test-name-pattern "OP-291" research/testes/operacao.test.js` (1 teste,
0 falhas).
